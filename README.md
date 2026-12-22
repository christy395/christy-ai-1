# Christy AI Research

**Christy AI 1** is the first assistant experience from Christy AI Research. This repository contains the web chat application, backend integration layer, and an experimental CPU training pipeline.

> **Important:** The live Cloudflare Worker includes free account registration/sign-in backed by D1, plus browser-native voice input and read-aloud controls. The chat application and provider adapters are not themselves a newly trained foundation model. The first independent model experiment, Christy AI 1 Nano, is a small byte-level Transformer. It is not comparable to ChatGPT and should be treated as a research prototype.

## Project status

Christy AI 1 is an independent research preview. The web interface, account flow, and browser voice controls are available. The small Nano model and its inference service are experimental; the public chat is not considered live until a completed training artifact is deployed and a real response test passes. No commercial-scale performance or partnership is claimed.

## What is included

- React + Vite chat interface.
- FastAPI backend with OpenAI-compatible, Anthropic, and Ollama provider adapters.
- Optional web search through Tavily, with source links returned to the interface.
- Server-side API-key handling. Provider keys are never sent to the browser.
- Docker setup for running the frontend and backend together.
- Health endpoint at \`/api/health\`.
- Experimental PyTorch CPU training code in \`model_training/\`.
- GitHub Actions workflow to stream a bounded sample of OpenHermes 2.5 and train Christy AI 1 Nano on a public CPU runner.

## Infrastructure collaboration

A concise, partner-neutral overview of the project, current status, requested support, and proposed pilot milestones is available in [docs/collaboration-overview.md](docs/collaboration-overview.md). It is a discussion draft, not an announcement of an existing partnership or endorsement.

## Project layout

\`\`\`text
backend/
  app/
    config.py
    main.py
    providers.py
    search.py
  Dockerfile
  requirements.txt
frontend/
  src/
    App.jsx
    main.jsx
    styles.css
  index.html
  package.json
model_training/
  model.py
  train.py
  test_model.py
  requirements.txt
  README.md
.github/
  workflows/
    train-christy-ai.yml
docker-compose.yml
.env.example
\`\`\`

## Run locally

You need Python 3.11+ and Node.js 20+.

1. Copy \`.env.example\` to \`.env\`.
2. Add a provider key to \`.env\` (or configure Ollama; details below).
3. Start the backend:

   \`\`\`bash
   cd backend
   python -m venv .venv
   # Linux/macOS:
   source .venv/bin/activate
   # Windows PowerShell:
   # .venv\\Scripts\\Activate.ps1
   pip install -r requirements.txt
   uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
   \`\`\`

4. In another terminal, start the frontend:

   \`\`\`bash
   cd frontend
   npm install
   npm run dev
   \`\`\`

5. Open the Vite URL shown in the terminal (normally http://localhost:5173).

The backend API is at http://localhost:8000 and its interactive API docs are at http://localhost:8000/docs.

## Configure a model provider

Set these values in the backend environment. Do not put secrets in frontend variables such as \`VITE_...\`.

### OpenAI (default)

\`\`\`env
AI_PROVIDER=openai
AI_MODEL=gpt-4.1-mini
OPENAI_API_KEY=your_server_side_key
OPENAI_BASE_URL=https://api.openai.com/v1
\`\`\`

### Anthropic

\`\`\`env
AI_PROVIDER=anthropic
ANTHROPIC_API_KEY=your_server_side_key
ANTHROPIC_MODEL=your-enabled-anthropic-model
\`\`\`

### Ollama

\`\`\`env
AI_PROVIDER=ollama
OLLAMA_BASE_URL=http://localhost:11434
OLLAMA_MODEL=llama3.2
\`\`\`

### Other OpenAI-compatible services

Set \`AI_PROVIDER=openai\`, put the service's API key in \`OPENAI_API_KEY\`, set \`OPENAI_BASE_URL\` to its API root, and set \`AI_MODEL\` to a model supported by that service.

## Train Christy AI 1 Nano on GitHub Actions

Open the [GitHub Actions page](https://github.com/christy395/christy-ai-1/actions), choose **Train Christy AI 1 Nano**, and press **Run workflow**. The workflow uses a standard CPU runner; it does not require a GPU. The extended workflow default streams up to 1,001,551 OpenHermes records (about 1.94 GB on the dataset card) and performs up to 100,000 additional CPU steps, within GitHub's six-hour per-job limit. The trainer keeps the byte corpus compact in RAM and samples random next-token batches from the streamed corpus. This is an extended training run, not a complete epoch over every byte: one full pass over the whole corpus would require far more CPU time. Model files and checkpoints are saved as downloadable workflow artifacts, and the checkpoint cache may allow later runs to resume.

The training source is [teknium/OpenHermes-2.5](https://huggingface.co/datasets/teknium/OpenHermes-2.5). Its dataset card describes about 1,001,551 records in a 1.94 GB source file. The trainer streams only a bounded sample rather than downloading or committing the full dataset to this repository.

To also upload trained files to your Hugging Face model repository, configure both of these under GitHub repository Settings → Secrets and variables → Actions:

- Add a repository **secret** named \`HF_TOKEN\` containing a Hugging Face write token.
- Add a repository **variable** named \`HF_MODEL_REPO\` with your model repository ID, such as \`your-account/christy-ai-1\`.

Do not put tokens in code, notebooks, commits, or chat messages. Without both settings, training still runs and the model is saved as a GitHub Actions artifact; Hugging Face upload is skipped.

**Important dataset note:** OpenHermes is a compilation of multiple source datasets and synthetic conversations. Review its dataset card and the licenses/terms of the component sources before redistributing model weights or using them commercially. The dataset card does not clearly establish one license that covers every component.

### Training limitations

Christy AI 1 Nano is a tiny byte-level model with fewer than one million parameters. It is useful for learning and testing the end-to-end training process, but it will not become ChatGPT-like simply by running more CPU steps or adding a large dataset. A capable assistant generally requires a much larger pretrained model, substantial compute, carefully filtered data, evaluation, and safety tuning. The web chat backend now supports the Nano checkpoint through the `nano` provider. It requires trained weights and config to be supplied separately.

For architecture, training options, and local usage, see [model_training/README.md](model_training/README.md).

## Accounts and voice

The deployed Cloudflare Worker uses a dedicated D1 database for account records and hashed session tokens. Passwords are stored as salted PBKDF2-SHA-256 hashes, not plaintext. Registration requires a unique email address and a password of at least 10 characters. Email verification is not enabled yet, so the email address is not confirmed. The account system is not a substitute for production security review.

Voice input uses the browser's SpeechRecognition API when available, and read-aloud uses SpeechSynthesis. Support and available voices depend on the visitor's browser and device; the app does not call a paid voice API.

The live Worker source and database schema are in `cloudflare/`. Its chat route proxies only to the configured independent Christy AI backend (`AI_BACKEND_URL`). The Worker has an `AI_BACKEND_URL` setting, but the backend must first be deployed and the setting must point to the deployment's HTTPS tunnel URL. Until the Nano inference service passes its health and reply tests, live model replies remain unavailable. The deployed chat path is designed to use Christy AI's own Nano checkpoint, not a third-party assistant provider.

## Enable web search

To enable optional search, set:

\`\`\`env
TAVILY_API_KEY=your_tavily_key
\`\`\`

The user can then switch on **Web search** in the chat interface. Search is optional; chat still works without it.

## Deploy

### Use the trained Christy AI 1 Nano model

The backend defaults to `AI_PROVIDER=nano`. It needs `model.pt` and `config.json` from the **same completed training run**. The weights are not included in Git. Upload the training output files to a Hugging Face model repository, then set these backend environment variables:

```env
AI_PROVIDER=nano
NANO_HF_REPO=your-account/your-model-repo
```

For a private model repository, set `HF_TOKEN` as a backend secret with read access. Alternatively, set `NANO_MODEL_DIR` to a directory containing both files on the backend server. The first chat request downloads and loads the model, so it may take longer. Nano is an experimental CPU model and may produce poor or incoherent answers. Web search is unavailable with Nano. Never put tokens in frontend environment variables.

### Deploy the web app

The live site is served by the Cloudflare Worker. Its chat route proxies to the Python Nano inference API only when the Worker variable `AI_BACKEND_URL` is configured. For the self-managed VPS deployment path, see [deploy/vps/README.md](deploy/vps/README.md) and run the [Deploy Christy AI 1 to VPS workflow](https://github.com/christy395/christy-ai-1/actions/workflows/deploy-vps.yml).

A simple deployment for other environments is:

- Deploy \`backend/\` as a Python web service. Use the start command \`uvicorn app.main:app --host 0.0.0.0 --port $PORT\` and set the root directory to \`backend\`.
- Deploy \`frontend/\` as a static/Vite site. Set \`VITE_API_URL\` to the public backend origin, without a trailing slash.
- Set the backend \`CORS_ORIGINS\` to the exact frontend origin (for example, \`https://your-site.example\`).
- Add provider and search API keys to the backend service's secret/environment settings only.

For Docker, copy \`.env.example\` to \`.env\`, set the secrets, and run \`docker compose up --build\`.

## API

### \`GET /api/health\`

Returns service status and which provider is configured. It never returns secret values.

### \`POST /api/chat\`

Example request:

\`\`\`json
{
  "messages": [
    { "role": "user", "content": "Explain how solar panels work." }
  ],
  "use_web_search": false
}
\`\`\`

Example response:

\`\`\`json
{
  "reply": "Solar panels convert light into electrical energy...",
  "sources": [],
  "assistant": "Christy AI 1"
}
\`\`\`

## Before a public launch

This is a functional starter, not a production-hardened multi-user service. Before opening it to the public, add authentication, per-user rate limits and quotas, abuse monitoring, request logging with privacy safeguards, a privacy policy, and billing controls if applicable. Keep all API keys on the backend and rotate any key that is accidentally exposed.

## Roadmap

- [x] First web chat interface
- [x] Backend model-provider adapter
- [x] Optional web search and source links
- [x] Experimental Nano Transformer architecture
- [x] Streamed OpenHermes CPU training pipeline
- [x] GitHub Actions training workflow and checkpoint artifacts
- [ ] Verify first completed training run and evaluate generations
- [ ] Build a proper subword tokenizer and larger-model fine-tuning path
- [x] Connect Nano inference to the chat backend (experimental; weights required)
- [x] Free user registration and sign-in using Cloudflare D1
- [x] Browser voice input and read-aloud controls
- [ ] Connect the deployed Nano inference service to the Cloudflare Worker
- [ ] User conversation history
- [ ] Streaming responses
- [ ] Production security, privacy, and usage controls
