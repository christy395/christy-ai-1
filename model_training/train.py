"""Stream a bounded sample of OpenHermes and train Christy AI 1 Nano on CPU."""
from __future__ import annotations

import argparse
import json
import os
import random
import sys
from datetime import datetime, timezone
from pathlib import Path
from typing import Any

import torch
import torch.nn.functional as F

HERE = Path(__file__).resolve().parent
ROOT = HERE.parent
sys.path.insert(0, str(HERE))

from model import ChristyAI1Nano, ChristyNanoConfig, encode_text  # noqa: E402


DATASET_ID = "teknium/OpenHermes-2.5"


def parse_args() -> argparse.Namespace:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--dataset", default=DATASET_ID)
    parser.add_argument("--max-examples", type=int, default=3000)
    parser.add_argument("--max-bytes", type=int, default=500_000)
    parser.add_argument("--max-steps", type=int, default=600)
    parser.add_argument("--batch-size", type=int, default=8)
    parser.add_argument("--sequence-length", type=int, default=128)
    parser.add_argument("--learning-rate", type=float, default=3e-4)
    parser.add_argument("--eval-interval", type=int, default=50)
    parser.add_argument("--eval-batches", type=int, default=8)
    parser.add_argument("--threads", type=int, default=min(4, os.cpu_count() or 1))
    parser.add_argument(
        "--checkpoint",
        type=Path,
        default=HERE / "checkpoints" / "latest.pt",
    )
    parser.add_argument("--output-dir", type=Path, default=HERE / "output")
    parser.add_argument("--no-resume", action="store_true")
    return parser.parse_args()


def format_conversation(row: dict[str, Any]) -> str:
    turns = row.get("conversations")
    if not isinstance(turns, list):
        return ""

    labels = {
        "system": "SYSTEM",
        "human": "USER",
        "user": "USER",
        "gpt": "ASSISTANT",
        "assistant": "ASSISTANT",
        "tool": "TOOL",
        "function": "TOOL",
    }
    chunks: list[str] = []
    for turn in turns:
        if not isinstance(turn, dict):
            continue
        value = turn.get("value")
        if not isinstance(value, str) or not value.strip():
            continue
        role = str(turn.get("from", "other")).strip().lower()
        label = labels.get(role, "OTHER")
        chunks.append(f"<|{label}|>\n{value.strip()}\n")
    return "\n".join(chunks)


def load_training_bytes(dataset_id: str, max_examples: int, max_bytes: int) -> bytearray:
    if max_examples < 1 or max_bytes < 1:
        raise ValueError("max-examples and max-bytes must both be positive")

    try:
        from datasets import load_dataset
    except ImportError as exc:
        raise RuntimeError(
            "Missing dependency. Install model_training/requirements.txt first."
        ) from exc

    print(f"Streaming dataset: {dataset_id}", flush=True)
    stream = load_dataset(dataset_id, split="train", streaming=True)
    buffer = bytearray()
    examples_seen = 0

    for row in stream:
        examples_seen += 1
        text = format_conversation(row)
        if text:
            encoded = text.encode("utf-8", errors="replace")
            remaining = max_bytes - len(buffer)
            buffer.extend(encoded[:remaining])
            if len(buffer) >= max_bytes:
                break
        if examples_seen >= max_examples:
            break

    print(
        f"Read {examples_seen} records; collected {len(buffer):,} UTF-8 bytes.",
        flush=True,
    )
    if len(buffer) < 4096:
        raise RuntimeError(
            "The streamed sample is too small. Check the dataset connection "
            "and increase --max-examples or --max-bytes."
        )
    # Keep the mutable byte buffer so torch can view it without building a huge Python int list.
    return buffer


def get_batch(
    data: torch.Tensor, batch_size: int, sequence_length: int
) -> tuple[torch.Tensor, torch.Tensor]:
    max_start = len(data) - sequence_length - 1
    if max_start <= 0:
        raise ValueError("Not enough tokens for one training batch")
    starts = torch.randint(0, max_start, (batch_size,))
    x = torch.stack([data[int(i) : int(i) + sequence_length] for i in starts]).to(torch.long)
    y = torch.stack(
        [data[int(i) + 1 : int(i) + sequence_length + 1] for i in starts]
    ).to(torch.long)
    return x, y


@torch.no_grad()
def estimate_loss(
    model: ChristyAI1Nano,
    train_data: torch.Tensor,
    val_data: torch.Tensor,
    batch_size: int,
    sequence_length: int,
    batches: int,
) -> dict[str, float]:
    model.eval()
    results: dict[str, float] = {}
    for name, data in (("train", train_data), ("validation", val_data)):
        losses = []
        for _ in range(batches):
            x, y = get_batch(data, batch_size, sequence_length)
            logits = model(x)
            losses.append(
                F.cross_entropy(logits.reshape(-1, 256), y.reshape(-1)).item()
            )
        results[name] = sum(losses) / len(losses)
    model.train()
    return results


def save_checkpoint(
    path: Path,
    model: ChristyAI1Nano,
    optimizer: torch.optim.Optimizer,
    step: int,
    config: ChristyNanoConfig,
    metrics: dict[str, float],
) -> None:
    path.parent.mkdir(parents=True, exist_ok=True)
    temporary = path.with_suffix(".tmp")
    torch.save(
        {
            "step": step,
            "model_state_dict": model.state_dict(),
            "optimizer_state_dict": optimizer.state_dict(),
            "config": config.to_dict(),
            "metrics": metrics,
        },
        temporary,
    )
    temporary.replace(path)


def upload_to_hugging_face(output_dir: Path) -> None:
    token = os.environ.get("HF_TOKEN")
    repo_id = os.environ.get("HF_MODEL_REPO")
    if not token or not repo_id:
        print(
            "Hugging Face upload skipped: set HF_TOKEN secret and "
            "HF_MODEL_REPO repository variable to enable it.",
            flush=True,
        )
        return

    from huggingface_hub import HfApi

    api = HfApi(token=token)
    api.create_repo(repo_id=repo_id, repo_type="model", exist_ok=True)
    api.upload_folder(
        folder_path=str(output_dir),
        repo_id=repo_id,
        repo_type="model",
        commit_message="Upload Christy AI 1 Nano CPU training checkpoint",
    )
    print(f"Uploaded model files to Hugging Face repository: {repo_id}", flush=True)


def main() -> None:
    args = parse_args()
    if args.max_steps < 1 or args.batch_size < 1:
        raise ValueError("max-steps and batch-size must be positive")
    if args.sequence_length < 8 or args.sequence_length > 512:
        raise ValueError("sequence-length must be between 8 and 512")

    random.seed(42)
    torch.manual_seed(42)
    torch.set_num_threads(max(1, args.threads))
    device = torch.device("cpu")
    print(f"Training device: {device}; CPU threads: {torch.get_num_threads()}")

    raw = load_training_bytes(args.dataset, args.max_examples, args.max_bytes)
    # uint8 keeps the complete streamed corpus compact in RAM; batches are cast to
    # int64 in get_batch() immediately before they enter the embedding layer.
    tokens = torch.frombuffer(raw, dtype=torch.uint8)
    split_at = int(len(tokens) * 0.95)
    train_data = tokens[:split_at]
    val_data = tokens[split_at:]
    if min(len(train_data), len(val_data)) <= args.sequence_length + 1:
        raise RuntimeError("Not enough train/validation tokens for this sequence length")

    config = ChristyNanoConfig(context_length=args.sequence_length)
    model = ChristyAI1Nano(config).to(device)
    optimizer = torch.optim.AdamW(model.parameters(), lr=args.learning_rate)
    start_step = 0
    latest_metrics: dict[str, float] = {}

    if args.checkpoint.exists() and not args.no_resume:
        print(f"Resuming from checkpoint: {args.checkpoint}", flush=True)
        checkpoint = torch.load(
            args.checkpoint, map_location=device, weights_only=False
        )
        if checkpoint.get("config") != config.to_dict():
            raise RuntimeError(
                "Checkpoint model configuration does not match this run. "
                "Use a new checkpoint path or clear the old checkpoint cache."
            )
        model.load_state_dict(checkpoint["model_state_dict"])
        optimizer.load_state_dict(checkpoint["optimizer_state_dict"])
        start_step = int(checkpoint.get("step", 0))
        latest_metrics = checkpoint.get("metrics", {})

    total_parameters = sum(p.numel() for p in model.parameters())
    print(f"Christy AI 1 Nano parameters: {total_parameters:,}", flush=True)
    print(
        f"Training bytes: {len(train_data):,}; validation bytes: {len(val_data):,}; "
        f"additional steps this run: {args.max_steps}",
        flush=True,
    )

    model.train()
    for local_step in range(1, args.max_steps + 1):
        global_step = start_step + local_step
        x, y = get_batch(train_data, args.batch_size, args.sequence_length)
        optimizer.zero_grad(set_to_none=True)
        logits = model(x)
        loss = F.cross_entropy(logits.reshape(-1, 256), y.reshape(-1))
        loss.backward()
        torch.nn.utils.clip_grad_norm_(model.parameters(), max_norm=1.0)
        optimizer.step()

        if global_step == 1 or local_step % args.eval_interval == 0:
            latest_metrics = estimate_loss(
                model,
                train_data,
                val_data,
                args.batch_size,
                args.sequence_length,
                args.eval_batches,
            )
            print(
                f"step {global_step}: train_loss={latest_metrics['train']:.4f} "
                f"validation_loss={latest_metrics['validation']:.4f}",
                flush=True,
            )
            save_checkpoint(
                args.checkpoint, model, optimizer, global_step, config, latest_metrics
            )

    final_step = start_step + args.max_steps
    # Persist the final step even when it is not an evaluation boundary.
    save_checkpoint(args.checkpoint, model, optimizer, final_step, config, latest_metrics)
    args.output_dir.mkdir(parents=True, exist_ok=True)
    torch.save(model.state_dict(), args.output_dir / "model.pt")
    (args.output_dir / "config.json").write_text(
        json.dumps(config.to_dict(), indent=2), encoding="utf-8"
    )
    metadata = {
        "model_name": "Christy AI 1 Nano",
        "model_type": "byte-level causal Transformer",
        "parameters": total_parameters,
        "training_device": "cpu",
        "dataset": args.dataset,
        "dataset_streamed": True,
        "max_examples_requested": args.max_examples,
        "bytes_used": len(raw),
        "steps_this_run": args.max_steps,
        "total_steps_in_checkpoint": final_step,
        "metrics": latest_metrics,
        "trained_at_utc": datetime.now(timezone.utc).isoformat(),
        "note": (
            "Small research prototype. Not comparable to ChatGPT. "
            "Review dataset provenance and source terms before redistribution."
        ),
    }
    (args.output_dir / "training_metadata.json").write_text(
        json.dumps(metadata, indent=2), encoding="utf-8"
    )
    (args.output_dir / "README.md").write_text(
        "# Christy AI 1 Nano\n\n"
        "A small byte-level causal Transformer research checkpoint.\n\n"
        "This model was trained on a bounded streamed sample of "
        f"{args.dataset}. It is an experimental model, not a ChatGPT-equivalent "
        "assistant. Review upstream dataset provenance and component terms "
        "before redistribution or commercial use.\n",
        encoding="utf-8",
    )
    print(f"Saved model and metadata to: {args.output_dir}", flush=True)
    upload_to_hugging_face(args.output_dir)


if __name__ == "__main__":
    main()
