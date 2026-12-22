import httpx

from app.config import settings


async def search_web(query: str) -> list[dict[str, str]]:
    """Search the web through Tavily. Returns safe, display-ready source fields."""
    if not settings.tavily_api_key:
        return []

    payload = {
        "api_key": settings.tavily_api_key,
        "query": query[:500],
        "search_depth": "basic",
        "max_results": 5,
        "include_answer": False,
    }

    try:
        async with httpx.AsyncClient(timeout=20) as client:
            response = await client.post(
                "https://api.tavily.com/search",
                json=payload,
            )
            response.raise_for_status()
            data = response.json()
    except (httpx.HTTPError, ValueError):
        # Search is optional; a search outage should not prevent ordinary chat.
        return []

    sources: list[dict[str, str]] = []
    for item in data.get("results", []):
        url = item.get("url")
        title = item.get("title") or url
        content = item.get("content") or ""
        if isinstance(url, str) and url.startswith(("https://", "http://")):
            sources.append({
                "title": str(title)[:250],
                "url": url,
                "snippet": str(content)[:700],
            })
    return sources
