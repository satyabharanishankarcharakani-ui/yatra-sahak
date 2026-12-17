"use client";

import React, { useEffect, useState } from "react";
import { useApp } from "@/context/AppContext";

interface TranslatedTextProps {
  text: string;
  className?: string;
}

export function TranslatedText({ text, className }: TranslatedTextProps) {
  const { lang, translateText } = useApp();
  const [output, setOutput] = useState(text);

  useEffect(() => {
    let active = true;
    if (lang === "en") {
      setOutput(text);
      return;
    }
    translateText(text).then((res) => {
      if (active) setOutput(res);
    });
    return () => {
      active = false;
    };
  }, [text, lang, translateText]);

  return <span className={className}>{output}</span>;
}
