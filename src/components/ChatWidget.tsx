"use client";

import { useEffect, useRef, useState } from "react";
import { CHAT_ENDPOINT, OPEN_CHAT_EVENT } from "@/lib/chat-constants";

interface ChatMessage {
  role: "user" | "assistant";
  content: string;
  suggestedOptions?: string[];
}

export default function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [sessionId, setSessionId] = useState<string | null>(null);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      role: "assistant",
      content:
        "Hi! I am the SuitcaseFitGuide.com AI Advisor. Share your bag's exterior dimensions (including wheels & handles) and airline—I'll tell you if it passes or which dimension is over the limit.",
      suggestedOptions: [
        "Does a 22x14x9 carry-on fit Delta & United?",
        "Best 18x14x8 personal item backpack for Spirit",
        "Are wheels and handles included in airline limits?",
      ],
    },
  ]);

  const visitorIdRef = useRef<string>("sfg-visitor");
  const listRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    try {
      const stored = localStorage.getItem("sfg_visitor_id");
      if (stored) {
        visitorIdRef.current = stored;
      } else {
        const id = "sfg-" + Math.random().toString(36).slice(2, 10);
        localStorage.setItem("sfg_visitor_id", id);
        visitorIdRef.current = id;
      }
    } catch {
      // ignore storage errors
    }

    const onOpen = (e: Event) => {
      const custom = e as CustomEvent<{ prompt?: string }>;
      setOpen(true);
      if (custom.detail?.prompt) {
        setInput(custom.detail.prompt);
      }
    };

    window.addEventListener(OPEN_CHAT_EVENT, onOpen);
    return () => window.removeEventListener(OPEN_CHAT_EVENT, onOpen);
  }, []);

  useEffect(() => {
    if (listRef.current) {
      listRef.current.scrollTop = listRef.current.scrollHeight;
    }
  }, [messages, open]);

  async function sendMessage(text?: string) {
    const msg = (text ?? input).trim();
    if (!msg || loading) return;

    setInput("");
    setMessages((prev) => [...prev, { role: "user", content: msg }]);
    setLoading(true);

    try {
      const res = await fetch(CHAT_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "chat",
          visitor_id: visitorIdRef.current,
          session_id: sessionId,
          page_url: typeof window !== "undefined" ? window.location.href : "",
          message: msg,
        }),
      });
      const data = await res.json();
      if (data.session_id && !sessionId) setSessionId(data.session_id);

      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content:
            data.reply ||
            "I can help you check whether your suitcase fits US airline carry-on or personal item limits. Try entering your dimensions in our Fit Checker!",
          suggestedOptions: Array.isArray(data.suggested_options) ? data.suggested_options : [],
        },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content:
            "Connection hiccup — please try again in a moment or use the Suitcase Fit Checker on this page.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="fixed bottom-4 right-4 z-50">
      {open ? (
        <div className="flex h-[480px] w-[340px] flex-col overflow-hidden rounded-2xl border border-[#e2dfd7] bg-white shadow-2xl sm:w-[380px]">
          <div className="flex items-center justify-between bg-[#0f2744] px-4 py-3 text-white">
            <div>
              <p className="text-sm font-bold">SuitcaseFitGuide AI Advisor</p>
              <p className="text-[11px] text-[#cbd5e1]">US Airline Carry-On &amp; Sizer Helper (EN)</p>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close chat"
              className="rounded-lg px-2 py-1 text-xs font-semibold text-white/80 hover:bg-white/10 hover:text-white"
            >
              ✕
            </button>
          </div>

          <div ref={listRef} className="flex-1 space-y-3 overflow-y-auto bg-[#faf9f6] p-3.5 text-sm">
            {messages.map((m, i) => (
              <div key={i} className={`flex flex-col ${m.role === "user" ? "items-end" : "items-start"}`}>
                <div
                  className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 leading-relaxed ${
                    m.role === "user"
                      ? "bg-[#0f2744] text-white"
                      : "border border-[#e2dfd7] bg-white text-[#14181f]"
                  }`}
                >
                  {m.content}
                </div>
                {m.role === "assistant" && m.suggestedOptions && m.suggestedOptions.length > 0 ? (
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {m.suggestedOptions.map((opt) => (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => sendMessage(opt)}
                        className="rounded-full border border-[#e2dfd7] bg-white px-2.5 py-1 text-[11px] font-medium text-[#0f2744] transition hover:border-[#0f2744]"
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                ) : null}
              </div>
            ))}
            {loading ? (
              <div className="inline-block rounded-2xl border border-[#e2dfd7] bg-white px-3.5 py-2 text-xs text-[#4f5866]">
                Checking airline limits...
              </div>
            ) : null}
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              sendMessage();
            }}
            className="flex items-center gap-2 border-t border-[#e2dfd7] bg-white p-2.5"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="e.g. 22.5 x 14 x 9.5 on United..."
              className="flex-1 rounded-xl border border-[#e2dfd7] bg-[#faf9f6] px-3 py-2 text-sm text-[#14181f] outline-none focus:border-[#0f2744]"
            />
            <button
              type="submit"
              disabled={loading || !input.trim()}
              className="rounded-xl bg-[#c85a2b] px-3.5 py-2 text-sm font-semibold text-white transition hover:bg-[#b04b20] disabled:opacity-50"
            >
              Send
            </button>
          </form>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="flex items-center gap-2 rounded-full bg-[#0f2744] px-4 py-3 text-sm font-semibold text-white shadow-lg transition hover:bg-[#091a30]"
        >
          <span>🧳</span>
          <span>Ask Fit Advisor</span>
        </button>
      )}
    </div>
  );
}
