"""Small byte-level causal Transformer used for CPU training experiments."""
from __future__ import annotations

import torch
from torch import nn


class ChristyNanoConfig:
    def __init__(
        self,
        vocab_size: int = 256,
        context_length: int = 128,
        d_model: int = 128,
        n_heads: int = 4,
        n_layers: int = 4,
        dropout: float = 0.1,
    ) -> None:
        self.vocab_size = vocab_size
        self.context_length = context_length
        self.d_model = d_model
        self.n_heads = n_heads
        self.n_layers = n_layers
        self.dropout = dropout

    def to_dict(self) -> dict:
        return {
            "vocab_size": self.vocab_size,
            "context_length": self.context_length,
            "d_model": self.d_model,
            "n_heads": self.n_heads,
            "n_layers": self.n_layers,
            "dropout": self.dropout,
            "tokenizer": "UTF-8 byte-level (one token per byte)",
        }


class ChristyAI1Nano(nn.Module):
    """A small GPT-style language model; this is an experiment, not a ChatGPT-scale LLM."""

    def __init__(self, config: ChristyNanoConfig | None = None) -> None:
        super().__init__()
        self.config = config or ChristyNanoConfig()

        if self.config.d_model % self.config.n_heads != 0:
            raise ValueError("d_model must be divisible by n_heads")

        self.token_embedding = nn.Embedding(
            self.config.vocab_size, self.config.d_model
        )
        self.position_embedding = nn.Embedding(
            self.config.context_length, self.config.d_model
        )

        encoder_layer = nn.TransformerEncoderLayer(
            d_model=self.config.d_model,
            nhead=self.config.n_heads,
            dim_feedforward=self.config.d_model * 4,
            dropout=self.config.dropout,
            activation="gelu",
            batch_first=True,
            norm_first=True,
        )
        self.blocks = nn.TransformerEncoder(
            encoder_layer,
            num_layers=self.config.n_layers,
            enable_nested_tensor=False,
        )
        self.final_norm = nn.LayerNorm(self.config.d_model)
        self.lm_head = nn.Linear(self.config.d_model, self.config.vocab_size)

    def forward(self, token_ids: torch.Tensor) -> torch.Tensor:
        if token_ids.ndim != 2:
            raise ValueError("token_ids must have shape [batch, sequence]")
        batch_size, sequence_length = token_ids.shape
        if sequence_length > self.config.context_length:
            raise ValueError(
                f"Sequence length {sequence_length} exceeds context length "
                f"{self.config.context_length}"
            )

        positions = torch.arange(sequence_length, device=token_ids.device)
        hidden = (
            self.token_embedding(token_ids)
            + self.position_embedding(positions).unsqueeze(0).expand(batch_size, -1, -1)
        )

        # True entries prevent each position from seeing future tokens.
        causal_mask = torch.triu(
            torch.ones(
                sequence_length,
                sequence_length,
                device=token_ids.device,
                dtype=torch.bool,
            ),
            diagonal=1,
        )
        hidden = self.blocks(hidden, mask=causal_mask)
        return self.lm_head(self.final_norm(hidden))


def encode_text(text: str) -> list[int]:
    """Encode text as UTF-8 bytes. Vocabulary IDs are always in [0, 255]."""
    return list(text.encode("utf-8", errors="replace"))


def decode_tokens(token_ids: list[int]) -> str:
    """Decode byte token IDs into text."""
    return bytes(token_ids).decode("utf-8", errors="replace")
