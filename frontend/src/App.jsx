import { useEffect, useRef, useState } from "react";

const API_URL = (import.meta.env.VITE_API_URL || "http://localhost:8000").replace(/\/$/, "");

const starterPrompts = [
  "Explain a difficult topic in simple words",
  "Help me plan a project from scratch",
  "Write and review some code",
];

export default function App() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [useWebSearch, setUseWebSearch] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [health, setHealth] = useState(null);
  const bottomRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    fetch(`${API_URL}/api/health`)
      .then((response) => {
        if (!response.ok) throw new Error("API unavailable");
        return response.json();
      })
      .then(setHealth)
      .catch(() => setHealth({ status: "offline" }));
  }, []);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  async function sendMessage(text = input) {
    const content = text.trim();
    if (!content || loading) return;

    const nextMessages = [...messages, { role: "user", content }];
    setMessages(nextMessages);
    setInput("");
    setError("");
    setLoading(true);

    try {
      const response = await fetch(`${API_URL}/api/chat`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: nextMessages,
          use_web_search: useWebSearch,
        }),
      });

      const data = await response.json().catch(() => ({}));
      if (!response.ok) {
        throw new Error(data.detail || `Request failed (${response.status})`);
      }

      setMessages([
        ...nextMessages,
        {
          role: "assistant",
          content: data.reply,
          sources: data.sources || [],
        },
      ]);
    } catch (err) {
      setMessages(nextMessages);
      setError(err.message || "Something went wrong. Please try again.");
    } finally {
      setLoading(false);
      inputRef.current?.focus();
    }
  }

  function handleSubmit(event) {
    event.preventDefault();
    sendMessage();
  }

  function clearChat() {
    setMessages([]);
    setError("");
    setInput("");
    inputRef.current?.focus();
  }

  return (
    <main className="app-shell">
      <aside className="sidebar">
        <a className="brand" href="/" aria-label="Christy AI Research home">
          <span className="brand-mark">C</span>
          <span><strong>Christy AI</strong><small>RESEARCH</small></span>
        </a>
        <button className="new-chat" onClick={clearChat}>＋ <span>New chat</span></button>
        <div className="sidebar-bottom">
          <div className="sidebar-note">
            <span className="status-dot" />
            <span>{health?.status === "ok" ? (health.provider_configured ? "Model configured" : "Model not configured") : health?.status === "offline" ? "API offline" : "Checking API…"}</span>
          </div>
          <p>Christy AI 1 · Preview</p>
        </div>
      </aside>

      <section className="chat-panel">
        <header className="topbar">
          <div className="model-name">
            <span className="model-orb">✦</span>
            <div><strong>Christy AI 1</strong><small>{health?.provider === "nano" ? "Nano experimental" : "AI assistant"}</small></div>
          </div>
          <div className="top-actions">
            <span className={health?.status === "ok" ? "connection connected" : "connection"}>{health?.status === "ok" ? "Connected" : "Offline"}</span>
            <button className="clear-button" onClick={clearChat} title="Clear conversation">Clear chat</button>
          </div>
        </header>

        <div className="conversation">
          {messages.length === 0 ? (
            <div className="welcome">
              <div className="welcome-symbol">✦</div>
              <p className="eyebrow">CHRISTY AI RESEARCH</p>
              <h1>What can I help<br /><span>you with today?</span></h1>
              <p className="welcome-copy">Ask a question, explore an idea, or start building something.</p>
              <div className="prompt-grid">
                {starterPrompts.map((prompt) => (
                  <button key={prompt} className="prompt-card" onClick={() => sendMessage(prompt)}>
                    <span>{prompt}</span><b>↗</b>
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <div className="message-list">
              {messages.map((message, index) => (
                <article className={`message ${message.role}`} key={index}>
                  <div className="avatar">{message.role === "assistant" ? "✦" : "Y"}</div>
                  <div className="message-body">
                    <div className="message-author">{message.role === "assistant" ? "Christy AI 1" : "You"}</div>
                    <div className="message-text">{message.content}</div>
                    {message.sources?.length > 0 && (
                      <div className="sources">
                        <p>Sources</p>
                        {message.sources.map((source, sourceIndex) => (
                          <a key={source.url + sourceIndex} href={source.url} target="_blank" rel="noreferrer">
                            <span>{sourceIndex + 1}.</span> {source.title} ↗
                          </a>
                        ))}
                      </div>
                    )}
                  </div>
                </article>
              ))}
              {loading && (
                <article className="message assistant">
                  <div className="avatar">✦</div>
                  <div className="message-body"><div className="message-author">Christy AI 1</div><div className="typing"><i /><i /><i /></div></div>
                </article>
              )}
              <div ref={bottomRef} />
            </div>
          )}
        </div>

        <div className="composer-wrap">
          {error && <div className="error-message" role="alert">{error}</div>}
          <form className="composer" onSubmit={handleSubmit}>
            <textarea
              ref={inputRef}
              value={input}
              onChange={(event) => setInput(event.target.value)}
              onKeyDown={(event) => {
                if (event.key === "Enter" && !event.shiftKey) {
                  event.preventDefault();
                  handleSubmit(event);
                }
              }}
              placeholder="Message Christy AI 1…"
              rows={1}
              maxLength={20000}
              aria-label="Message Christy AI 1"
            />
            <div className="composer-footer">
              <label className="search-toggle">
                <input type="checkbox" checked={useWebSearch && health?.provider !== "nano"} disabled={health?.provider === "nano" || !health?.web_search_configured} onChange={(event) => setUseWebSearch(event.target.checked)} />
                <span className="toggle-track" />
                <span>Web search</span>
                {health?.provider === "nano" ? <small>unavailable for Nano</small> : !health?.web_search_configured && <small>not configured</small>}
              </label>
              <button className="send-button" type="submit" disabled={!input.trim() || loading} aria-label="Send message">↑</button>
            </div>
          </form>
          <p className="disclaimer">AI can make mistakes. Check important information.</p>
        </div>
      </section>
    </main>
  );
}
