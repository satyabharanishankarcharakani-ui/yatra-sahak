"use client";

import React, { useState } from "react";
import { Volume2, Square } from "lucide-react";
import { useApp } from "@/context/AppContext";
import { speakText, stopSpeaking } from "@/lib/voice";

interface AudioButtonProps {
  text: string;
  compact?: boolean;
  className?: string;
}

export function AudioButton({ text, compact = false, className = "" }: AudioButtonProps) {
  const { lang, t, translateText } = useApp();
  const [speaking, setSpeaking] = useState(false);

  const handleToggle = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();

    if (speaking) {
      stopSpeaking();
      setSpeaking(false);
      return;
    }

    setSpeaking(true);
    const localizedText = lang === "en" ? text : await translateText(text);
    speakText(localizedText, lang, () => setSpeaking(false));
  };

  return (
    <button
      type="button"
      onClick={handleToggle}
      aria-label={speaking ? t.stopAudio : t.listenAudio}
      title={speaking ? t.stopAudio : t.listenAudio}
      className={`inline-flex items-center gap-1.5 rounded-full font-semibold transition cursor-pointer ${
        compact ? "px-2.5 py-1.5 text-xs" : "px-3.5 py-2 text-xs sm:text-sm"
      } ${
        speaking
          ? "bg-amber-500 text-slate-950 shadow-lg shadow-amber-500/30"
          : "glass-pill text-amber-500 hover:border-amber-400/60"
      } ${className}`}
    >
      {speaking ? <Square className="w-3.5 h-3.5 fill-current" /> : <Volume2 className="w-4 h-4" />}
      <span>{speaking ? t.stopAudio : t.listenAudio}</span>
    </button>
  );
}
