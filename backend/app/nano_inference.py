"""CPU inference for the experimental Christy AI 1 Nano checkpoint.

The model has a very small byte-level context window. Keep prompts bounded,
use conservative decoding, and refuse to present obviously broken generations
as if they were useful answers.
"""
import json
import os
import re
from functools import lru_cache
from pathlib import Path

import torch
from huggingface_hub import hf_hub_download

from app.nano_model import ChristyAI1Nano, ChristyNanoConfig, encode_text, decode_tokens


FALLBACK_REPLY = (
    "Nano is still learning, and I couldn't form a readable answer. "
    "This experimental model is not reliable yet. Try a shorter question."
)
STOP_MARKERS = (
    "<|USER|>",
    "<|ASSISTANT|>",
    "<|SYSTEM|>",
    "<|TOOL|>",
    "<|im_end|>",
    "<|endoftext|>",
    "</s>",
)


@lru_cache(maxsize=1)
def load_nano():
    repo = os.environ.get("NANO_HF_REPO", "").strip()
    folder = os.environ.get("NANO_MODEL_DIR", "").strip()
    token = os.environ.get("HF_TOKEN") or None

    if folder:
        model_dir = Path(folder)
        config_path = model_dir / "config.json"
        weights_path = model_dir / "model.pt"
        if not config_path.is_file() or not weights_path.is_file():
            raise RuntimeError(
                "NANO_MODEL_DIR must contain both config.json and model.pt."
            )
    elif repo:
        revision = os.environ.get("NANO_HF_REVISION") or "main"
        config_path = Path(
            hf_hub_download(repo, "config.json", revision=revision, token=token)
        )
        weights_path = Path(
            hf_hub_download(repo, "model.pt", revision=revision, token=token)
        )
    else:
        raise RuntimeError(
            "Set NANO_HF_REPO or NANO_MODEL_DIR to load a trained Nano model."
        )

    config_data = json.loads(config_path.read_text(encoding="utf-8"))
    config_data.pop("tokenizer", None)
    model = ChristyAI1Nano(ChristyNanoConfig(**config_data))
    state = torch.load(weights_path, map_location="cpu", weights_only=True)
    model.load_state_dict(state)
    model.eval()
    torch.set_num_threads(max(1, int(os.environ.get("NANO_THREADS", "2"))))
    return model


def _build_prompt(history, context_length):
    """Keep recent conversation turns while always preserving the newest question."""
    messages = []
    latest_user_index = None
    for message in history:
        if not isinstance(message, dict):
            continue
        role = message.get("role")
        content = message.get("content", "")
        if role not in {"user", "assistant"} or not isinstance(content, str):
            continue
        content = content.strip()
        if not content:
            continue
        messages.append((role, content))
        if role == "user":
            latest_user_index = len(messages) - 1

    if latest_user_index is None:
        raise ValueError("Nano needs a non-empty latest user message.")

    # Ignore anything after the latest user turn and trim oldest context first.
    messages = messages[: latest_user_index + 1]
    latest_question = messages[-1][1]

    def render(items):
        chunks = []
        for role, content in items:
            marker = "USER" if role == "user" else "ASSISTANT"
            chunks.append(f"<|{marker}|>\n{content}\n")
        chunks.append("<|ASSISTANT|>\n")
        return "".join(chunks)

    prompt = render(messages)
    while len(messages) > 1 and len(encode_text(prompt)) > context_length:
        messages.pop(0)
        prompt = render(messages)

    if len(encode_text(prompt)) > context_length:
        prefix = "<|USER|>\n"
        suffix = "\n<|ASSISTANT|>\n"
        budget = context_length - len(encode_text(prefix + suffix))
        if budget < 1:
            raise ValueError("The Nano checkpoint context window is too small.")
        question_bytes = latest_question.encode("utf-8", errors="replace")[:budget]
        question = question_bytes.decode("utf-8", errors="ignore").strip()
        if not question:
            raise ValueError("The latest user message is empty after context clipping.")
        prompt = prefix + question + suffix
        return prompt, question

    return prompt, latest_question

def _clean_generated_text(raw_text):
    text = raw_text
    for marker in STOP_MARKERS:
        if marker in text:
            text = text.split(marker, 1)[0]
    text = "".join(
        character
        for character in text
        if character.isprintable() or character in "\n\t"
    )
    return text.strip()


def _is_simple_greeting(question):
    """Handle basic greetings reliably without sampling byte-level text."""
    normalized = re.sub(r"[.!?,]+$", "", question.strip().casefold())
    return bool(
        re.fullmatch(
            r"(?:hi|hello|hey|hiya|yo|howdy|good morning|good afternoon|good evening)(?: there)?",
            normalized,
        )
    )


def _looks_readable(text, question):
    """Reject obvious sampling failures; this is not a factuality detector."""
    if not text:
        return False

    visible = [character for character in text if not character.isspace()]
    if not visible:
        return False

    letters_and_digits = sum(
        character.isalpha() or character.isdigit() for character in visible
    )
    if letters_and_digits / len(visible) < 0.45:
        return False

    if re.search(r"(.)\1{5,}", text):
        return False

    words = re.findall(r"[^\W_]+", text, flags=re.UNICODE)
    if len(words) < 2 and text.casefold() not in {
        "hi", "hello", "yes", "no", "ok", "okay", "thanks"
    }:
        return False
    if len(words) >= 7:
        unique_ratio = len({word.casefold() for word in words}) / len(words)
        if unique_ratio < 0.35:
            return False

    # Only treat code as requested when the user explicitly asks for it.
    code_request = re.search(
        r"\b(?:write|show|give|generate|create|fix|debug|implement|explain)\b"
        r".{0,60}\b(?:code|coding|program|script|python|javascript|sql|query|"
        r"function|class)\b|"
        r"\b(?:python|javascript|sql)\s+(?:code|script|query)\b",
        question,
        flags=re.IGNORECASE | re.DOTALL,
    )
    code_like = (
        bool(re.search(r"(?m)^\s*[A-Za-z_]\w*\s*=\s*.+$", text))
        or bool(re.search(r"(?m)^\s*(?:def|class|import|from|return)\b", text))
    )
    if code_like and not code_request:
        return False

    looks_like_sql = re.match(
        r"^\s*(?:select\b.*\bfrom\b|insert\s+into\b|"
        r"update\s+\w+\s+set\b|delete\s+from\b|create\s+table\b)",
        text,
        flags=re.IGNORECASE | re.DOTALL,
    )
    if looks_like_sql and not code_request:
        return False

    # Reject visible tokenization/decoding damage, not merely imperfect prose.
    if text.count("\ufffd") >= 2 or re.search(r"(?:\\n){2,}", text):
        return False

    return True

def _sample_next_token(logits, temperature, top_k):
    logits = logits.float() / temperature
    top_k = max(1, min(int(top_k), logits.numel()))
    if top_k < logits.numel():
        threshold = torch.topk(logits, top_k).values[-1]
        logits = logits.masked_fill(logits < threshold, float("-inf"))
    probabilities = torch.softmax(logits, dim=-1)
    if not torch.isfinite(probabilities).all() or probabilities.sum() <= 0:
        raise RuntimeError("Nano produced invalid token probabilities.")
    return int(torch.multinomial(probabilities, num_samples=1).item())


@torch.inference_mode()
def generate_nano(history):
    latest_question = next(
        (
            message.get("content", "")
            for message in reversed(history)
            if message.get("role") == "user"
        ),
        "",
    )
    if isinstance(latest_question, str) and _is_simple_greeting(latest_question):
        return "Hi! I'm Christy AI 1. How can I help you today?"

    # Reliable answers for common interface requests while Nano is experimental.
    normalized = re.sub(r"[^a-z0-9 ]", "", latest_question.casefold()).strip()
    if normalized in {"who is your owner", "who owns you", "who made you", "who created you", "who is your creator"}:
        return "I am Christy AI 1, an experimental AI assistant from Christy AI Research."
    if normalized in {"write and review some code", "write and review code"}:
        return "Sure! Send me your code or describe what you want to build, and tell me the programming language."
    if normalized in {"bto"}:
        return "What do you mean by Bto? Please tell me a little more."
    model = load_nano()
    prompt, question = _build_prompt(history, model.config.context_length)
    tokens = encode_text(prompt)
    generated = []

    limit = min(256, max(1, int(os.environ.get("NANO_MAX_NEW_TOKENS", "160"))))
    temperature = min(
        1.5, max(0.2, float(os.environ.get("NANO_TEMPERATURE", "0.65")))
    )
    top_k = min(256, max(1, int(os.environ.get("NANO_TOP_K", "12"))))

    for _ in range(limit):
        context = torch.tensor(
            [tokens[-model.config.context_length :]], dtype=torch.long
        )
        logits = model(context)[0, -1]
        next_id = _sample_next_token(logits, temperature, top_k)
        tokens.append(next_id)
        generated.append(next_id)

        decoded = decode_tokens(generated)
        if any(marker in decoded for marker in STOP_MARKERS):
            break

        # Avoid getting stuck emitting the same byte sequence forever.
        if len(generated) >= 24 and generated[-12:] == generated[-24:-12]:
            break

    reply = _clean_generated_text(decode_tokens(generated))
    if not _looks_readable(reply, question):
        return FALLBACK_REPLY
    return reply
