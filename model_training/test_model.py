import sys
import unittest
from pathlib import Path

import torch

from model import ChristyAI1Nano, ChristyNanoConfig, decode_tokens, encode_text

BACKEND_DIR = Path(__file__).resolve().parents[1] / "backend"
sys.path.insert(0, str(BACKEND_DIR))
from app.nano_inference import (  # noqa: E402
    FALLBACK_REPLY,
    _build_prompt,
    _clean_generated_text,
    _looks_readable,
    _is_simple_greeting,
)


class ChristyNanoTests(unittest.TestCase):
    def test_byte_tokenizer_round_trip(self):
        original = "Christy AI — नमस्ते"
        self.assertEqual(decode_tokens(encode_text(original)), original)

    def test_model_output_shape(self):
        config = ChristyNanoConfig(
            context_length=16,
            d_model=32,
            n_heads=4,
            n_layers=1,
            dropout=0.0,
        )
        model = ChristyAI1Nano(config)
        sample = torch.randint(0, 256, (2, 16))
        logits = model(sample)
        self.assertEqual(tuple(logits.shape), (2, 16, 256))

    def test_rejects_context_overflow(self):
        config = ChristyNanoConfig(
            context_length=8,
            d_model=32,
            n_heads=4,
            n_layers=1,
        )
        model = ChristyAI1Nano(config)
        with self.assertRaises(ValueError):
            model(torch.randint(0, 256, (1, 9)))

    def test_prompt_keeps_latest_question_inside_context(self):
        history = [
            {"role": "user", "content": "Earlier question"},
            {"role": "assistant", "content": "Earlier answer"},
            {"role": "user", "content": "Explain a short example"},
        ]
        prompt, question = _build_prompt(history, 128)
        self.assertIn("<|USER|>\nExplain a short example\n<|ASSISTANT|>\n", prompt)
        self.assertEqual(question, "Explain a short example")
        self.assertLessEqual(len(encode_text(prompt)), 128)
        self.assertIn("Earlier question", prompt)
        self.assertIn("Earlier answer", prompt)

    def test_prompt_drops_oldest_turns_before_truncating_latest_question(self):
        history = [
            {"role": "user", "content": "old context " * 20},
            {"role": "assistant", "content": "old reply " * 20},
            {"role": "user", "content": "Keep this latest question intact"},
        ]
        prompt, question = _build_prompt(history, 128)
        self.assertNotIn("old context", prompt)
        self.assertEqual(question, "Keep this latest question intact")
        self.assertIn(question, prompt)
        self.assertLessEqual(len(encode_text(prompt)), 128)

    def test_prompt_clips_long_text_without_losing_role_markers(self):
        prompt, question = _build_prompt(
            [{"role": "user", "content": "A" * 500}], 128
        )
        self.assertTrue(prompt.startswith("<|USER|>\n"))
        self.assertTrue(prompt.endswith("\n<|ASSISTANT|>\n"))
        self.assertLessEqual(len(encode_text(prompt)), 128)
        self.assertGreater(len(question), 0)

    def test_removes_next_turn_markers(self):
        self.assertEqual(
            _clean_generated_text("A readable answer<|USER|>extra"),
            "A readable answer",
        )

    def test_simple_greetings_are_handled_directly(self):
        for greeting in ("hi", "Hello!", "HEY", "good morning", "hi there"):
            self.assertTrue(_is_simple_greeting(greeting))
        self.assertFalse(_is_simple_greeting("Hi, explain databases"))
        self.assertFalse(_is_simple_greeting("How do I write Python code?"))

    def test_rejects_sql_noise_for_unrelated_prompt(self):
        self.assertFalse(_looks_readable("SELECT id FROM users;", "Hi"))
        self.assertTrue(_looks_readable("SELECT id FROM users;", "Write an SQL query"))

    def test_rejects_unrequested_python_assignments(self):
        broken_reply = "database = 125\\ndatabase = (10 - 12 - 10 / 16\\ndatabase = 140"
        self.assertFalse(_looks_readable(broken_reply, "Hi"))
        self.assertTrue(_looks_readable("database = 140", "Write Python code"))

    def test_unreadable_output_uses_transparent_fallback(self):
        self.assertFalse(_looks_readable("%%%%%%%\x00", "Hello"))
        self.assertIn("experimental model", FALLBACK_REPLY)


if __name__ == "__main__":
    unittest.main()
