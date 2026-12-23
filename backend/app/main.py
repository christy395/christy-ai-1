import os
from pathlib import Path
from typing import Literal

from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field

from app.config import settings
from app.providers import generate_reply
from app.search import search_web

app = FastAPI(
    title=settings.app_name,
    description="Backend API for the Christy AI Research chat application.",
    version="0.1.0",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.allowed_origins,
    allow_credentials=False,
    allow_methods=["GET", "POST"],
    allow_headers=["Content-Type"],
)


def _nano_checkpoint_configured() -> bool:
    """Return true only when Nano has a usable local checkpoint or a HF repo configured."""
    model_dir = os.environ.get("NANO_MODEL_DIR", "").strip()
    if model_dir:
        directory = Path(model_dir)
        return (directory / "config.json").is_file() and (directory / "model.pt").is_file()
    return bool(os.environ.get("NANO_HF_REPO", "").strip())


class ChatMessage(BaseModel):
    role: Literal["user", "assistant"]
    content: str = Field(min_length=1, max_length=20000)


class ChatRequest(BaseModel):
    messages: list[ChatMessage] = Field(min_length=1, max_length=40)
    use_web_search: bool = False


class ChatResponse(BaseModel):
    reply: str
    sources: list[dict[str, str]]
    assistant: str = "Christy AI 1"


@app.get("/")
async def root() -> dict[str, str]:
    return {"name": "Christy AI Research API", "docs": "/docs", "health": "/api/health"}


@app.get("/api/health")
async def health() -> dict[str, object]:
    provider = settings.ai_provider.strip().lower()
    configured = {
        "nano": _nano_checkpoint_configured(),
        "openai": bool(settings.openai_api_key),
        "anthropic": bool(settings.anthropic_api_key and settings.anthropic_model),
        "ollama": True,
    }.get(provider, False)
    return {
        "status": "ok",
        "assistant": "Christy AI 1",
        "provider": provider,
        "model": (
            "Christy AI 1 Nano" if provider == "nano"
            else settings.ollama_model if provider == "ollama"
            else settings.anthropic_model if provider == "anthropic"
            else settings.ai_model
        ),
        "provider_configured": configured,
        "model_status": "ready" if configured else ("checkpoint_missing" if provider == "nano" else "provider_not_configured"),
        "web_search_configured": bool(settings.tavily_api_key),
    }


@app.post("/api/chat", response_model=ChatResponse)
async def chat(request: ChatRequest) -> ChatResponse:
    if request.messages[-1].role != "user":
        raise HTTPException(status_code=422, detail="The last message must be from the user.")

    history = [message.model_dump() for message in request.messages]
    sources: list[dict[str, str]] = []

    if request.use_web_search and settings.tavily_api_key and settings.ai_provider.strip().lower() != "nano":
        latest_question = request.messages[-1].content
        sources = await search_web(latest_question)

    reply = await generate_reply(history, sources)
    return ChatResponse(reply=reply, sources=sources)

# Trigger a deployment to report the current backend tunnel URL.

# Trigger end-to-end verification of the public Worker connection.

# Trigger the backend tunnel diagnostic deployment.

# Trigger deployment with latest tunnel URL selection.
