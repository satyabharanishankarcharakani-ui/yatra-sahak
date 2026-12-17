"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Mic, Volume2, X, Sparkles, ArrowRight } from "lucide-react";
import { useApp } from "@/context/AppContext";
import { speakText, stopSpeaking } from "@/lib/voice";

export function FloatingVoiceOrb() {
  const { t, lang } = useApp();
  const [open, setOpen] = useState(false);
  const [playingTutor, setPlayingTutor] = useState(false);

  const handlePlayGuide = () => {
    if (playingTutor) {
      stopSpeaking();
      setPlayingTutor(false);
    } else {
      setPlayingTutor(true);
      speakText(t.howToUseSpeech, lang, () => setPlayingTutor(false));
    }
  };

  return (
    <div className="fixed bottom-20 lg:bottom-6 right-4 sm:right-6 z-50 flex flex-col items-end gap-3">
      {open && (
        <div className="glass-strong rounded-3xl p-4 w-72 sm:w-80 shadow-2xl border border-amber-400/35 space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="w-8 h-8 rounded-full saffron-btn flex items-center justify-center">
                <Sparkles className="w-4 h-4" />
              </span>
              <div>
                <p className="text-sm font-bold text-primary-adaptive">{t.assistantTitle}</p>
                <p className="text-[11px] text-amber-500 font-medium">Gemini · ChatGPT · Claude</p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="p-1.5 rounded-full glass-pill text-muted-adaptive hover:text-primary-adaptive cursor-pointer"
              aria-label="Close voice helper"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <button
            type="button"
            onClick={handlePlayGuide}
            className={`w-full flex items-center justify-center gap-2 px-4 py-3 rounded-2xl font-bold text-sm transition cursor-pointer ${
              playingTutor ? "bg-emerald-500 text-slate-950" : "saffron-btn"
            }`}
          >
            <Volume2 className="w-5 h-5" />
            <span>{playingTutor ? t.stopAudio : t.appVoiceTutorBtn}</span>
          </button>

          <Link
            href="/assistant"
            onClick={() => setOpen(false)}
            className="w-full flex items-center justify-between px-4 py-2.5 rounded-2xl glass-pill text-sm font-semibold text-primary-adaptive hover:border-amber-400/60 transition"
          >
            <span className="inline-flex items-center gap-2">
              <Mic className="w-4 h-4 text-amber-500" />
              {t.tapToSpeak}
            </span>
            <ArrowRight className="w-4 h-4 text-amber-500" />
          </Link>
        </div>
      )}

      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-label="Open Voice AI Assistant"
        className="w-14 h-14 rounded-full saffron-btn pulse-gold flex items-center justify-center cursor-pointer"
      >
        <Mic className="w-6 h-6 text-white" />
      </button>
    </div>
  );
}
