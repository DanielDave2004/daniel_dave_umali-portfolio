"use client";

import { useCallback, useRef, useState, type FormEvent } from "react";
import { MessageCircle, Send } from "lucide-react";
import { PortfolioModal } from "@/components/portfolio-modal";
import "./portfolio-assistant.css";

type Message = { role: "user" | "assistant"; text: string; links?: string[] };
const suggestions = ["What projects has Daniel worked on?", "What are his technical skills?", "Is he seeking OJT?"];
const labels: Record<string, string> = { "/about": "About Me", "/skills": "Tech Stack", "/education": "Education", "/contact": "Contact", "/achievements": "Achievements" };

export function PortfolioAssistantButton() {
  const [open, setOpen] = useState(false);
  const [question, setQuestion] = useState("");
  const [messages, setMessages] = useState<Message[]>([]);
  const [pending, setPending] = useState(false);
  const busy = useRef(false);
  const close = useCallback(() => setOpen(false), []);
  const bottom = useRef<HTMLDivElement>(null);

  async function ask(value: string) {
    const text = value.trim();
    if (!text || text.length > 500 || busy.current) return;
    busy.current = true;
    setPending(true);
    setQuestion("");
    setMessages((previous) => [...previous.slice(-18), { role: "user", text }]);
    try {
      const response = await fetch("/api/assistant", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question: text }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Unable to answer.");
      setMessages((previous) => [...previous, { role: "assistant", text: data.answer, links: data.links }]);
    } catch (error) {
      setMessages((previous) => [...previous, { role: "assistant", text: error instanceof Error ? error.message : "Please try again." }]);
    } finally {
      busy.current = false;
      setPending(false);
      requestAnimationFrame(() => bottom.current?.scrollIntoView({ block: "nearest" }));
    }
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    void ask(question);
  }

  return (
    <>
      <button type="button" className="icon-button assistant-trigger" title="Portfolio Assistant" aria-label="Open Portfolio Assistant" onClick={() => setOpen(true)}>
        <MessageCircle size={19} />
      </button>
      <PortfolioModal open={open} onClose={close} title="Portfolio Assistant" className="assistant-modal">
        <div className="assistant-chat">
          <div className="assistant-messages" role="log" aria-live="polite" aria-label="Conversation">
            <div className="assistant-bubble">Hi! Ask me about Daniel's education, projects, skills, or professional background.</div>
            {!messages.length && <div className="assistant-suggestions">{suggestions.map((item) => <button key={item} type="button" onClick={() => void ask(item)}>{item}</button>)}</div>}
            {messages.map((message, index) => (
              <div key={index} className={`assistant-bubble assistant-bubble--${message.role}`}>
                {message.text}
                {!!message.links?.length && <div className="assistant-links">{message.links.map((href) => <a key={href} href={href} target="_blank" rel="noreferrer">{labels[href] || (href.endsWith(".pdf") ? "Resume" : href.split("/").pop()?.replaceAll("-", " "))} ↗</a>)}</div>}
              </div>
            ))}
            {pending && <div className="assistant-bubble">Looking through the portfolio…</div>}
            <div ref={bottom} />
          </div>
          <form className="assistant-form" onSubmit={submit}>
            <input aria-label="Ask about Daniel" placeholder="Ask about Daniel…" value={question} maxLength={500} onChange={(event) => setQuestion(event.target.value)} />
            <button type="submit" disabled={pending || !question.trim()} aria-label="Send question"><Send size={17} /></button>
          </form>
          <p className="assistant-note">Questions are sent to Google Gemini. Avoid sharing personal information. Answers use portfolio facts only; ask each question independently.</p>
        </div>
      </PortfolioModal>
    </>
  );
}
