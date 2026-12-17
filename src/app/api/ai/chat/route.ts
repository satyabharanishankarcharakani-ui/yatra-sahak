import { NextRequest, NextResponse } from "next/server";
import { INDIAN_TEMPLES } from "@/data/temples";
import { getLanguageMeta, LanguageCode, TRANSLATIONS } from "@/i18n/translations";

type ProviderChoice = "auto" | "gemini" | "openai" | "claude";

const SYSTEM_PROMPT = `You are Yatra Sahak (Yatra Sahayak) AI — India's warm, respectful, voice-friendly multilingual pilgrimage guide.
Your purpose:
1. Help BOTH educated and uneducated / non-reading pilgrims navigate Indian temples, free darshan, Annaprasadam (free meals), dress codes, darshan timings, satellite maps, and how to use every button of the Yatra Sahak app.
2. Always share authentic Shastra / Sthala Purana / Hindu Dharma guidance — especially reminding pilgrims of MUST-VISIT nearby shrines, teerthams, or darshan sequences (for example: Varaha Swamy before Venkateswara & Padmavathi Ammavaru at Tiruchanoor for Tirumala; Kal Bhairav & Mata Annapurna for Kashi; 22 Theerthams & Vishwalingam before Ramalingam at Rameswaram; Hanumangarhi before Ram Lalla in Ayodhya; Bhairon Baba for Vaishno Devi).
3. Keep answers clear, warm, spoken-friendly (short sentences so text-to-speech sounds natural), and ALWAYS reply in the exact language requested by the user.`;

async function callGemini(prompt: string, apiKey: string): Promise<string> {
  const res = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${encodeURIComponent(apiKey)}`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        contents: [{ role: "user", parts: [{ text: prompt }] }],
        generationConfig: { temperature: 0.5, maxOutputTokens: 700 },
      }),
    }
  );
  if (!res.ok) throw new Error(`Gemini error ${res.status}`);
  const data = await res.json();
  return data?.candidates?.[0]?.content?.parts?.[0]?.text?.trim() || "";
}

async function callOpenAI(system: string, userPrompt: string, apiKey: string): Promise<string> {
  const res = await fetch("https://api.openai.com/v1/chat/completions", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      model: "gpt-4o-mini",
      messages: [
        { role: "system", content: system },
        { role: "user", content: userPrompt },
      ],
      temperature: 0.5,
      max_tokens: 700,
    }),
  });
  if (!res.ok) throw new Error(`OpenAI error ${res.status}`);
  const data = await res.json();
  return data?.choices?.[0]?.message?.content?.trim() || "";
}

async function callClaude(system: string, userPrompt: string, apiKey: string): Promise<string> {
  const res = await fetch("https://api.anthropic.com/v1/messages", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-api-key": apiKey,
      "anthropic-version": "2023-06-01",
    },
    body: JSON.stringify({
      model: "claude-3-5-haiku-latest",
      max_tokens: 700,
      system,
      messages: [{ role: "user", content: userPrompt }],
    }),
  });
  if (!res.ok) throw new Error(`Claude error ${res.status}`);
  const data = await res.json();
  return data?.content?.[0]?.text?.trim() || "";
}

function buildSmartLocalResponse(message: string, lang: LanguageCode): string {
  const q = message.toLowerCase();
  const dict = TRANSLATIONS[lang] || TRANSLATIONS.en;

  if (
    q.includes("how to use") ||
    q.includes("guide me") ||
    q.includes("app") ||
    q.includes("ఎలా వాడాలి") ||
    q.includes("कैसे चला") ||
    q.includes("எப்படி")
  ) {
    return dict.howToUseSpeech;
  }

  const matched = INDIAN_TEMPLES.find(
    (t) =>
      q.includes(t.shortName.toLowerCase()) ||
      q.includes(t.city.toLowerCase()) ||
      q.includes(t.slug.split("-")[0]) ||
      q.includes(t.deity.toLowerCase().split(" ")[1] || "___")
  );

  if (matched) {
    const shastraList = matched.shastraCircuit
      .map((s) => `${s.order}. ${s.name} (${s.timingBadge}) — ${s.shastraReason}`)
      .join("\n");
    return `Namaste! Here is your sacred guide for ${matched.name} (${matched.city}, ${matched.state}):\n\n• Darshan Timings: ${matched.darshanTimings}\n• Free Darshan: ${matched.freeDarshanNote}\n• Annaprasadam: ${matched.annaprasadamNote}\n• Dress Code: ${matched.dressCode}\n\nMust-Visit Sacred Places According to Shastras:\n${shastraList}\n\nTip: Tap "Satellite Map" to see real satellite directions from your live GPS location!`;
  }

  return `Namaste! Welcome to Yatra Sahak. I can help you with:\n1. India's most famous temples (Tirumala, Kashi Vishwanath, Meenakshi Madurai, Kedarnath, Golden Temple, Rameswaram, Jagannath Puri, Ayodhya Ram Mandir, Somnath, Srisailam, Shirdi & more).\n2. Shastra & Hindu Dharma must-visit nearby places so your pilgrimage is 100% complete.\n3. Identifying unknown temples from a Photo + GPS via TempleLens.\n4. Real Satellite Map routes with spoken turn-by-turn directions.\n\nJust tap the microphone and ask me about any temple or say "How to use this app"!`;
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const message = String(body.message || "").trim();
    const lang = (body.lang in TRANSLATIONS ? body.lang : "en") as LanguageCode;
    const provider = (body.provider || "auto") as ProviderChoice;
    const templeSlug = typeof body.templeSlug === "string" ? body.templeSlug : undefined;

    if (!message) {
      return NextResponse.json({ error: "Message is required" }, { status: 400 });
    }

    const langMeta = getLanguageMeta(lang);
    const contextTemple = templeSlug ? INDIAN_TEMPLES.find((t) => t.slug === templeSlug) : undefined;
    const templeContextText = contextTemple
      ? `\nCurrently viewed temple context:\nName: ${contextTemple.name} (${contextTemple.city}, ${contextTemple.state})\nDarshan: ${contextTemple.darshanTimings}\nAnnaprasadam: ${contextTemple.annaprasadamNote}\nShastra Rule: ${contextTemple.shastraRuleSummary}\nMust-Visit Circuit: ${contextTemple.shastraCircuit.map((c) => `${c.order}. ${c.name} (${c.timingBadge})`).join("; ")}\n`
      : "";

    const userPrompt = `User's preferred language: ${langMeta.name} (${langMeta.nativeName}). Respond ONLY in ${langMeta.name} using simple, respectful, spoken-friendly language.${templeContextText}\nPilgrim's question: ${message}`;

    const geminiKey = process.env.GEMINI_API_KEY;
    const openaiKey = process.env.OPENAI_API_KEY;
    const claudeKey = process.env.ANTHROPIC_API_KEY;

    const order: Array<"gemini" | "openai" | "claude"> =
      provider === "gemini"
        ? ["gemini", "openai", "claude"]
        : provider === "openai"
        ? ["openai", "gemini", "claude"]
        : provider === "claude"
        ? ["claude", "gemini", "openai"]
        : ["gemini", "openai", "claude"];

    for (const engine of order) {
      try {
        if (engine === "gemini" && geminiKey) {
          const reply = await callGemini(`${SYSTEM_PROMPT}\n\n${userPrompt}`, geminiKey);
          if (reply) return NextResponse.json({ reply, providerUsed: "Google Gemini" });
        }
        if (engine === "openai" && openaiKey) {
          const reply = await callOpenAI(SYSTEM_PROMPT, userPrompt, openaiKey);
          if (reply) return NextResponse.json({ reply, providerUsed: "OpenAI ChatGPT" });
        }
        if (engine === "claude" && claudeKey) {
          const reply = await callClaude(SYSTEM_PROMPT, userPrompt, claudeKey);
          if (reply) return NextResponse.json({ reply, providerUsed: "Anthropic Claude" });
        }
      } catch {
        // Fallback to next configured AI engine
      }
    }

    // Seamless built-in multilingual pilgrimage engine if external API keys are not set yet
    let reply = buildSmartLocalResponse(message, lang);
    if (lang !== "en" && reply.startsWith("Namaste! Here is your sacred guide")) {
      try {
        const gtxUrl = `https://translate.googleapis.com/translate_a/single?client=gtx&sl=en&tl=${encodeURIComponent(lang)}&dt=t&q=${encodeURIComponent(reply)}`;
        const trRes = await fetch(gtxUrl);
        if (trRes.ok) {
          const trData = await trRes.json();
          const joined = Array.isArray(trData?.[0]) ? trData[0].map((seg: unknown[]) => seg?.[0] || "").join("") : "";
          if (joined) reply = joined;
        }
      } catch {
        // keep English if offline
      }
    }

    return NextResponse.json({
      reply,
      providerUsed: "Yatra Sahak Sacred Engine (Add Gemini/OpenAI/Claude key in .env.local for live LLM)",
    });
  } catch {
    return NextResponse.json({ error: "Failed to process AI request" }, { status: 500 });
  }
}
