# Christy AI Research

**Christy AI 1** is the first assistant experience from Christy AI Research. This repository contains the web chat application and backend integration layer.

> **Important:** This is an application starter, not a newly trained foundation model. The default configuration connects the interface to an external model API. You can change providers through server-side environment variables. Christy AI 1 will only become an independently trained model after you build and train its model weights.

## What is included

- React + Vite chat interface.
- FastAPI backend with OpenAI-compatible, Anthropic, and Ollama provider adapters.
- Optional web search through Tavily, with source links returned to the interface.
- Server-side API-key handling. Provider keys are never sent to the browser.
- Docker setup for running the frontend and backend together.
- Health endpoint at `/api/health`.

## Project layout

```text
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
docker-compose.yml
.env.example
```

## Run locally

You need Python 3.11+ and Node.js 20+.

1. Copy `.env.example` to `.env`.
2. Add a provider key to `.env` (or configure Ollama; details below).
3. Start the backend:

   ```bash
   cd backend
   python -m venv .venv
   # Linux/macOS:
   source .venv/bin/activate
   # Windows PowerShell:
   # .venv\Scripts\Activate.ps1
   pip install -r requirements.txt
   uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
   ```

4. In another terminal, start the frontend:

   ```bash
   cd frontend
   npm install
   npm run dev
   ```

5. Open the Vite URL shown in the terminal (normally http://localhost:5173).

The backend API is at http://localhost:8000 and its interactive API docs are at http://localhost:8000/docs.

## Configure a model provider

Set these values in the backend environment. Do not put secrets in frontend variables such as `VITE_...`.

### OpenAI (default)

```env
AI_PROVIDER=openai
AI_MODEL=gpt-4.1-mini
OPENAI_API_KEY=your_server_side_key
OPENAI_BASE_URL=https://api.openai.com/v1
```

### Anthropic

```env
AI_PROVIDER=anthropic
ANTHROPIC_API_KEY=your_server_side_key
ANTHROPIC_MODEL=your-enabled-anthropic-model
```

### Ollama

```env
AI_PROVIDER=ollama
OLLAMA_BASE_URL=http://localhost:11434
OLLAMA_MODEL=llama3.2
```

### Other OpenAI-compatible services

Set `AI_PROVIDER=openai`, put the service's API key in `OPENAI_API_KEY`, set `OPENAI_BASE_URL` to its API root, and set `AI_MODEL` to a model supported by that service.

## Enable web search

To enable optional search, set:

```env
TAVILY_API_KEY=your_tavily_key
```

The user can then switch on **Web search** in the chat interface. Search is optional; chat still works without it.

## Deploy

A simple deployment is:

- Deploy `backend/` as a Python web service. Use the start command `uvicorn app.main:app --host 0.0.0.0 --port $PORT` and set the root directory to `backend`.
- Deploy `frontend/` as a static/Vite site. Set `VITE_API_URL` to the public backend origin, without a trailing slash.
- Set the backend `CORS_ORIGINS` to the exact frontend origin (for example, `https://your-site.example`).
- Add provider and search API keys to the backend service's secret/environment settings only.

For Docker, copy `.env.example` to `.env`, set the secrets, and run `docker compose up --build`.

## API

### `GET /api/health`

Returns service status and which provider is configured. It never returns secret values.

### `POST /api/chat`

Example request:

```json
{
  "messages": [
    { "role": "user", "content": "Explain how solar panels work." }
  ],
  "use_web_search": false
}
```

Example response:

```json
{
  "reply": "Solar panels convert light into electrical energy...",
  "sources": [],
  "assistant": "Christy AI 1"
}
```

## Before a public launch

This is a functional starter, not a production-hardened multi-user service. Before opening it to the public, add authentication, per-user rate limits and quotas, abuse monitoring, request logging with privacy safeguards, a privacy policy, and billing controls if applicable. Keep all API keys on the backend and rotate any key that is accidentally exposed.

## Roadmap

- [x] First web chat interface
- [x] Backend model-provider adapter
- [x] Optional web search and source links
- [ ] User accounts and conversation history
- [ ] Streaming responses
- [ ] Evaluation dataset and model-quality tests
- [ ] Training pipeline and independently trained Christy AI model weights
- [ ] Production security, privacy, and usage controls
