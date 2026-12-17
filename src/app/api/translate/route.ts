import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const { text, targetLang } = await req.json();
    if (!text || typeof text !== "string" || !targetLang || targetLang === "en") {
      return NextResponse.json({ translated: text || "" });
    }

    const url = `https://translate.googleapis.com/translate_a/single?client=gtx&sl=en&tl=${encodeURIComponent(
      targetLang
    )}&dt=t&q=${encodeURIComponent(text)}`;

    const res = await fetch(url, { next: { revalidate: 86400 } });
    if (!res.ok) {
      return NextResponse.json({ translated: text });
    }
    const data = await res.json();
    const translated = Array.isArray(data?.[0])
      ? data[0].map((segment: unknown[]) => (typeof segment?.[0] === "string" ? segment[0] : "")).join("")
      : text;

    return NextResponse.json({ translated: translated || text });
  } catch {
    return NextResponse.json({ translated: "" });
  }
}
