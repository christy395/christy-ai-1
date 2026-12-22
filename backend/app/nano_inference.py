"""CPU inference for the experimental Christy AI 1 Nano checkpoint."""
import json
import os
from functools import lru_cache
from pathlib import Path

import torch
from huggingface_hub import hf_hub_download
from app.nano_model import ChristyAI1Nano, ChristyNanoConfig, encode_text, decode_tokens


@lru_cache(maxsize=1)
def load_nano():
    repo = os.environ.get("NANO_HF_REPO", "").strip()
    folder = os.environ.get("NANO_MODEL_DIR", "").strip()
    token = os.environ.get("HF_TOKEN") or None
    if folder:
        config_path = Path(folder) / "config.json"
        weights_path = Path(folder) / "model.pt"
    elif repo:
        revision = os.environ.get("NANO_HF_REVISION") or "main"
        config_path = Path(hf_hub_download(repo, "config.json", revision=revision, token=token))
        weights_path = Path(hf_hub_download(repo, "model.pt", revision=revision, token=token))
    else:
        raise RuntimeError("Set NANO_HF_REPO or NANO_MODEL_DIR to load a trained Nano model.")
    config = json.loads(config_path.read_text(encoding="utf-8"))
    config.pop("tokenizer", None)
    model = ChristyAI1Nano(ChristyNanoConfig(**config))
    model.load_state_dict(torch.load(weights_path, map_location="cpu", weights_only=True))
    model.eval()
    torch.set_num_threads(max(1, int(os.environ.get("NANO_THREADS", "2"))))
    return model


@torch.inference_mode()
def generate_nano(history):
    model = load_nano()
    prompt = "".join(
        f"<|{'USER' if m['role'] == 'user' else 'ASSISTANT'}|>\n{m['content']}\n"
        for m in history
    ) + "<|ASSISTANT|>\n"
    tokens = encode_text(prompt)
    generated = []
    limit = min(256, max(1, int(os.environ.get("NANO_MAX_NEW_TOKENS", "96"))))
    for _ in range(limit):
        context = torch.tensor([tokens[-model.config.context_length:]], dtype=torch.long)
        logits = model(context)[0, -1] / 0.8
        next_id = int(torch.multinomial(torch.softmax(logits, dim=-1), 1).item())
        tokens.append(next_id)
        generated.append(next_id)
        text = decode_tokens(generated)
        if any(marker in text for marker in ("<|USER|>", "<|ASSISTANT|>", "<|SYSTEM|>")):
            break
    text = decode_tokens(generated)
    for marker in ("<|USER|>", "<|ASSISTANT|>", "<|SYSTEM|>"):
        text = text.split(marker, 1)[0]
    return text.strip() or "The experimental model did not produce a response. Try another prompt."
