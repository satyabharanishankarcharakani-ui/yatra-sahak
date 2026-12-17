"use client";

import React, { Suspense, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Mic, Send, Volume2, Sparkles, Cpu, Square, HelpCircle } from "lucide-react";
import { useApp } from "@/context/AppContext";
import { INDIAN_TEMPLES } from "@/data/temples";
import { speakText, stopSpeaking, startVoiceRecognition } from "@/lib/voice";

interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  text: string;
  provider?: string;
}

type ProviderOption = "auto" | "gemini" | "openai" | "claude";

function AssistantContent() {
  const params = useSearchParams();
  const initialTemple = params.get("temple") || "";

  const { lang, t } = useApp();
  const [provider, setProvider] = useState<ProviderOption>("auto");
  const [templeSlug, setTempleSlug] = useState(initialTemple);
  const [input, setInput] = useState("");
  const [autoSpeak, setAutoSpeak] = useState(true);
  const [listening, setListening] = useState(false);
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "welcome",
      role: "assistant",
      text: `${t.heroGreeting}! ${t.assistantSubtitle}`,
      provider: "Yatra Sahak Voice AI",
    },
  ]);

  const sendMessage = async (textToSend: string) => {
    const clean = textToSend.trim();
    if (!clean || loading) return;

    const userMsg: ChatMessage = { id: `u_${Date.now()}`, role: "user", text: clean };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch("/api/ai/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: clean,
          lang,
          provider,
          templeSlug: templeSlug || undefined,
        }),
      });
      const data = await res.json();
      const reply = data.reply || "Sorry, I could not understand that. Please try speaking again.";
      const aiMsg: ChatMessage = {
        id: `a_${Date.now()}`,
        role: "assistant",
        text: reply,
        provider: data.providerUsed || "Yatra Sahak AI",
      };
      setMessages((prev) => [...prev, aiMsg]);
      if (autoSpeak) {
        speakText(reply, lang);
      }
    } catch {
      setMessages((prev) => [
        ...prev,
        { id: `e_${Date.now()}`, role: "assistant", text: "Connection interrupted. Please try again." },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleVoiceMic = () => {
    stopSpeaking();
    setListening(true);
    startVoiceRecognition(
      lang,
      (spoken) => {
        setListening(false);
        sendMessage(spoken);
      },
      () => setListening(false),
      () => setListening(false)
    );
  };

  const handleAppTutor = () => {
    const tutorText = t.howToUseSpeech;
    setMessages((prev) => [
      ...prev,
      { id: `tutor_${Date.now()}`, role: "assistant", text: tutorText, provider: "App Audio Tutor" },
    ]);
    speakText(tutorText, lang);
  };

  const quickPrompts = [
    "How to use this app easily?",
    "Tirumala Shastra must-visit places?",
    "Where is free Annaprasadam in Kashi?",
    "Rameswaram 22 Theertham darshan rules?",
    "Ayodhya Hanumangarhi and Ram Mandir order?",
  ];

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-6 space-y-6">
      {/* Header Glass Panel */}
      <div className="glass-card rounded-3xl p-5 sm:p-7 space-y-5">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-amber-500">
              <Sparkles className="w-4 h-4" /> Google Gemini · ChatGPT · Claude
            </span>
            <h1 className="text-2xl sm:text-3xl font-serif font-bold gold-gradient-text">{t.assistantTitle}</h1>
            <p className="text-sm text-secondary-adaptive">{t.assistantSubtitle}</p>
          </div>

          <button
            type="button"
            onClick={handleAppTutor}
            className="saffron-btn px-5 py-3 rounded-2xl text-sm font-bold inline-flex items-center gap-2 shrink-0 cursor-pointer"
          >
            <HelpCircle className="w-5 h-5" />
            <span>{t.appVoiceTutorBtn}</span>
          </button>
        </div>

        {/* AI Engine & Temple Context Controls */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div className="glass-pill rounded-2xl px-3.5 py-2.5 flex items-center justify-between gap-2">
            <span className="text-xs font-bold text-muted-adaptive inline-flex items-center gap-1.5">
              <Cpu className="w-4 h-4 text-amber-500" /> {t.aiEngineLabel}
            </span>
            <select
              value={provider}
              onChange={(e) => setProvider(e.target.value as ProviderOption)}
              className="bg-transparent text-xs font-bold text-primary-adaptive outline-none cursor-pointer"
            >
              <option value="auto" className="bg-slate-900 text-white">Auto (All 3 AI)</option>
              <option value="gemini" className="bg-slate-900 text-white">Google Gemini</option>
              <option value="openai" className="bg-slate-900 text-white">OpenAI ChatGPT</option>
              <option value="claude" className="bg-slate-900 text-white">Anthropic Claude</option>
            </select>
          </div>

          <div className="glass-pill rounded-2xl px-3.5 py-2.5 flex items-center justify-between gap-2">
            <span className="text-xs font-bold text-muted-adaptive">Temple</span>
            <select
              value={templeSlug}
              onChange={(e) => setTempleSlug(e.target.value)}
              className="bg-transparent text-xs font-bold text-primary-adaptive outline-none cursor-pointer max-w-[175px]"
            >
              <option value="" className="bg-slate-900 text-white">All Indian Temples</option>
              {INDIAN_TEMPLES.map((item) => (
                <option key={item.slug} value={item.slug} className="bg-slate-900 text-white">
                  {item.shortName}
                </option>
              ))}
            </select>
          </div>

          <div className="glass-pill rounded-2xl px-3.5 py-2.5 flex items-center justify-between gap-2">
            <span className="text-xs font-bold text-muted-adaptive">Auto Voice Reply</span>
            <button
              type="button"
              onClick={() => {
                if (autoSpeak) stopSpeaking();
                setAutoSpeak((v) => !v);
              }}
              className={`px-3 py-1 rounded-full text-xs font-bold cursor-pointer ${
                autoSpeak ? "bg-emerald-500 text-slate-950" : "bg-slate-700 text-slate-200"
              }`}
            >
              {autoSpeak ? "ON 🔊" : "OFF"}
            </button>
          </div>
        </div>
      </div>

      {/* Big Voice-First Mic Button for Uneducated / Non-Reading Users */}
      <div className="glass-strong rounded-3xl p-5 flex flex-col sm:flex-row items-center justify-between gap-4 border-amber-400/35">
        <div className="flex items-center gap-4">
          <button
            type="button"
            onClick={handleVoiceMic}
            className={`w-16 h-16 rounded-full flex items-center justify-center shrink-0 cursor-pointer transition ${
              listening ? "bg-rose-500 text-white animate-pulse" : "saffron-btn pulse-gold"
            }`}
          >
            <Mic className="w-7 h-7 text-white" />
          </button>
          <div>
            <p className="text-base sm:text-lg font-bold text-primary-adaptive">
              {listening ? t.listeningNow : t.tapToSpeak}
            </p>
            <p className="text-xs text-secondary-adaptive">
              No typing needed! Tap the orange microphone and speak naturally in your mother tongue.
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={() => stopSpeaking()}
          className="glass-pill px-4 py-2 rounded-xl text-xs font-bold text-amber-500 inline-flex items-center gap-1.5 cursor-pointer"
        >
          <Square className="w-3.5 h-3.5 fill-current" /> {t.stopAudio}
        </button>
      </div>

      {/* Chat Stream */}
      <div className="glass-card rounded-3xl p-5 sm:p-6 space-y-4 min-h-[340px]">
        <div className="space-y-4 max-h-[460px] overflow-y-auto pr-1">
          {messages.map((m) => (
            <div
              key={m.id}
              className={`flex flex-col ${m.role === "user" ? "items-end" : "items-start"}`}
            >
              <div
                className={`max-w-[88%] rounded-2xl p-4 text-sm whitespace-pre-line leading-relaxed ${
                  m.role === "user"
                    ? "saffron-btn text-white"
                    : "glass-strong text-primary-adaptive border-amber-400/25"
                }`}
              >
                {m.text}
                {m.role === "assistant" && (
                  <div className="mt-3 pt-2 border-t border-amber-500/15 flex items-center justify-between gap-3">
                    <span className="text-[10px] font-semibold text-amber-500">{m.provider}</span>
                    <button
                      type="button"
                      onClick={() => speakText(m.text, lang)}
                      className="inline-flex items-center gap-1 text-xs font-bold text-amber-500 hover:underline cursor-pointer"
                    >
                      <Volume2 className="w-3.5 h-3.5" /> {t.listenAudio}
                    </button>
                  </div>
                )}
              </div>
            </div>
          ))}
          {loading && (
            <div className="glass-pill rounded-2xl px-4 py-3 text-xs text-amber-500 font-semibold inline-block">
              Thinking with sacred temple intelligence...
            </div>
          )}
        </div>

        {/* Quick Questions */}
        <div className="flex flex-wrap gap-2 pt-2">
          {quickPrompts.map((q) => (
            <button
              key={q}
              type="button"
              onClick={() => sendMessage(q)}
              className="glass-pill px-3 py-1.5 rounded-full text-xs font-semibold text-secondary-adaptive hover:text-amber-500 hover:border-amber-400/60 transition cursor-pointer"
            >
              {q}
            </button>
          ))}
        </div>

        {/* Input Form */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            sendMessage(input);
          }}
          className="flex items-center gap-2 pt-2"
        >
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder={t.typeOrSpeakPlaceholder}
            className="flex-1 input-glass rounded-2xl px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-amber-500/60"
          />
          <button
            type="submit"
            disabled={loading}
            className="saffron-btn px-5 py-3 rounded-2xl font-bold text-sm inline-flex items-center gap-1.5 cursor-pointer"
          >
            <Send className="w-4 h-4" />
            <span className="hidden sm:inline">{t.sendMessage}</span>
          </button>
        </form>
      </div>
    </div>
  );
}

export default function AssistantPage() {
  return (
    <Suspense fallback={<div className="p-10 text-center text-amber-500">Loading Voice AI...</div>}>
      <AssistantContent />
    </Suspense>
  );
}
