"use client";

import { getLanguageMeta, LanguageCode } from "@/i18n/translations";

export function speakText(text: string, lang: LanguageCode, onEnd?: () => void): void {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) {
    onEnd?.();
    return;
  }

  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(text);
  const meta = getLanguageMeta(lang);
  utterance.lang = meta.speechLocale;
  utterance.rate = 0.94;
  utterance.pitch = 1.0;

  const voices = window.speechSynthesis.getVoices();
  const exactMatch =
    voices.find((v) => v.lang.toLowerCase() === meta.speechLocale.toLowerCase()) ||
    voices.find((v) => v.lang.toLowerCase().startsWith(lang.toLowerCase()));
  if (exactMatch) {
    utterance.voice = exactMatch;
  }

  utterance.onend = () => onEnd?.();
  utterance.onerror = () => onEnd?.();

  window.speechSynthesis.speak(utterance);
}

export function stopSpeaking(): void {
  if (typeof window !== "undefined" && "speechSynthesis" in window) {
    window.speechSynthesis.cancel();
  }
}

interface SpeechRecognitionEventLike {
  results: {
    [index: number]: {
      [index: number]: {
        transcript: string;
      };
    };
  };
}

interface SpeechRecognitionLike {
  lang: string;
  interimResults: boolean;
  maxAlternatives: number;
  start: () => void;
  stop: () => void;
  onresult: ((e: SpeechRecognitionEventLike) => void) | null;
  onerror: ((e: { error: string }) => void) | null;
  onend: (() => void) | null;
}

export function startVoiceRecognition(
  lang: LanguageCode,
  onTranscript: (text: string) => void,
  onError?: (reason: string) => void,
  onEnd?: () => void
): (() => void) | null {
  if (typeof window === "undefined") return null;

  const win = window as unknown as {
    SpeechRecognition?: new () => SpeechRecognitionLike;
    webkitSpeechRecognition?: new () => SpeechRecognitionLike;
  };
  const SpeechRec = win.SpeechRecognition || win.webkitSpeechRecognition;

  if (!SpeechRec) {
    onError?.("Voice recognition is not supported in this browser. Please use Chrome or Edge.");
    onEnd?.();
    return null;
  }

  const recognition = new SpeechRec();
  recognition.lang = getLanguageMeta(lang).speechLocale;
  recognition.interimResults = false;
  recognition.maxAlternatives = 1;

  recognition.onresult = (event) => {
    const spoken = event.results?.[0]?.[0]?.transcript?.trim();
    if (spoken) onTranscript(spoken);
  };

  recognition.onerror = (event) => {
    onError?.(event.error || "Voice capture error");
  };

  recognition.onend = () => {
    onEnd?.();
  };

  try {
    recognition.start();
  } catch {
    onError?.("Microphone permission denied or busy.");
    onEnd?.();
    return null;
  }

  return () => {
    try {
      recognition.stop();
    } catch {
      // ignore stop errors
    }
  };
}
