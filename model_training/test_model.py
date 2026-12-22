import unittest

import torch

from model import ChristyAI1Nano, ChristyNanoConfig, decode_tokens, encode_text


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


if __name__ == "__main__":
    unittest.main()
