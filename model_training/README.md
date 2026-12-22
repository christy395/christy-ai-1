# Christy AI 1 — experimental training pipeline

This folder contains a small byte-level causal Transformer and a CPU-friendly
training pipeline. It is a learning/research prototype, **not** a ChatGPT-scale
model and not a production-ready assistant.

## Dataset

The training script streams records from
[teknium/OpenHermes-2.5](https://huggingface.co/datasets/teknium/OpenHermes-2.5).
The dataset card reports about 1,001,551 rows and a 1.94 GB source file. Each
record contains a conversations list with from/value fields. The script reads
only a bounded sample and does not commit or mirror the source dataset into
this repository.

OpenHermes is an aggregated compilation of synthetic and other source datasets.
Review the upstream dataset card and the licenses/terms of its component sources
before redistributing derived weights or using them commercially. The dataset
card does not provide a single clear license statement covering every component.

## Train locally

Use Python 3.11 or newer. Install a CPU build of PyTorch and these dependencies:

    python -m pip install torch
    python -m pip install -r model_training/requirements.txt

Then run:

    python model_training/train.py --max-examples 3000 --max-bytes 500000 --max-steps 600

The model uses UTF-8 bytes as tokens (vocabulary size 256). That keeps the
prototype simple, but byte-level tokenization is inefficient for language and
code compared with a production subword tokenizer.

## GitHub Actions

The workflow named **Train Christy AI 1 Nano** runs on the repository's public
GitHub-hosted CPU runner. It can be started from Actions → Train Christy AI 1
Nano → Run workflow. It also runs when the training script or model changes
on main.

The workflow now allows up to 100,000 additional CPU steps per run. The last
verified training run completed at step 80,600. A checkpoint cache can continue
from that saved state when GitHub restores the cache; cache eviction is
controlled by GitHub and is not guaranteed. You can change the step and sample
limits from the workflow's Run workflow form.

Each run uploads a model/checkpoint artifact. To also upload the resulting
model to your Hugging Face model repository, configure:

- Repository variable HF_MODEL_REPO, for example your-account/christy-ai-1.
- Repository secret HF_TOKEN with a Hugging Face write token.

Never paste a token into source code or commit it to this repository. The
training workflow skips Hugging Face upload when either setting is absent.

## What this can and cannot do

The included model is under one million parameters. It can learn byte patterns
from a small sample, but it will not become comparable to ChatGPT by training
for more steps on this CPU. Better assistant quality requires a much larger
pretrained model, substantially more compute, carefully curated datasets,
evaluation, and safety tuning. This pipeline is a reproducible first experiment.
