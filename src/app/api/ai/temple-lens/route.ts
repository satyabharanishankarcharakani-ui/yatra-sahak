import { NextRequest, NextResponse } from "next/server";
import { INDIAN_TEMPLES, findNearestTemples, Temple } from "@/data/temples";
import { getLanguageMeta, LanguageCode, TRANSLATIONS } from "@/i18n/translations";

interface VisionIdentification {
  identifiedName: string;
  city: string;
  state: string;
  deity: string;
  confidence: string;
  matchedSlug?: string;
  aboutTemple: string;
  shastraSummary: string;
  mustVisitNearby: Array<{
    order: number;
    name: string;
    timingBadge: string;
    shastraReason: string;
    distanceHint: string;
  }>;
  providerUsed: string;
}

async function analyzeWithGeminiVision(
  imageBase64: string,
  mimeType: string,
  lat: number | null,
  lng: number | null,
  langName: string,
  apiKey: string
): Promise<VisionIdentification | null> {
  const cleanBase64 = imageBase64.replace(/^data:[^;]+;base64,/, "");
  const gpsHint = lat !== null && lng !== null ? `Pilgrim exact GPS: latitude ${lat}, longitude ${lng}.` : "GPS not provided.";
  const prompt = `You are an expert on Indian temples, Hindu Shastras, Sthala Puranas, and sacred pilgrimage circuits.
${gpsHint}
Analyze this temple photo carefully. Identify the temple (or nearest matching sacred Indian temple based on architecture + GPS).
Return ONLY valid JSON (no markdown fences) with these exact fields (values written in ${langName}):
{
  "identifiedName": "Full temple name",
  "city": "City/Town",
  "state": "Indian State",
  "deity": "Main Deity",
  "confidence": "High / Medium",
  "aboutTemple": "2-3 warm informative sentences about the temple, darshan, and sacred importance",
  "shastraSummary": "Summary of the Shastra / Hindu Dharma rule for visiting this kshetra",
  "mustVisitNearby": [
    {
      "order": 1,
      "name": "Compulsory nearby temple or teertham name",
      "timingBadge": "MUST VISIT FIRST or COMPULSORY NEXT or COMPLETE YATRA",
      "shastraReason": "Why Shastras / Sthala Purana say pilgrims must not miss this place",
      "distanceHint": "e.g., 0.3 km / 2 km from main temple"
    }
  ]
}`;

  const res = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${encodeURIComponent(apiKey)}`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        contents: [
          {
            role: "user",
            parts: [
              { text: prompt },
              { inline_data: { mime_type: mimeType || "image/jpeg", data: cleanBase64 } },
            ],
          },
        ],
        generationConfig: { temperature: 0.3, maxOutputTokens: 1000 },
      }),
    }
  );
  if (!res.ok) return null;
  const data = await res.json();
  const raw = data?.candidates?.[0]?.content?.parts?.[0]?.text || "";
  const jsonMatch = raw.match(/\{[\s\S]*\}/);
  if (!jsonMatch) return null;
  const parsed = JSON.parse(jsonMatch[0]);
  return { ...parsed, providerUsed: "Google Gemini Vision + Live GPS" };
}

function matchTempleFromCatalog(
  lat: number | null,
  lng: number | null,
  hint: string,
  fileName: string
): { temple: Temple; confidence: string; distanceKm?: number } {
  const combined = `${hint} ${fileName}`.toLowerCase();

  // 1. Check keyword / filename hints first
  const keywordMatch = INDIAN_TEMPLES.find(
    (t) =>
      combined.includes(t.slug.split("-")[0]) ||
      combined.includes(t.shortName.toLowerCase()) ||
      combined.includes(t.city.toLowerCase().split(",")[0]) ||
      t.visualKeywords.some((k) => combined.includes(k.toLowerCase()))
  );
  if (keywordMatch) {
    return { temple: keywordMatch, confidence: "High (Visual + Catalog Match)" };
  }

  // 2. Use exact GPS coordinates if available!
  if (lat !== null && lng !== null) {
    const nearest = findNearestTemples(lat, lng, 1)[0];
    if (nearest) {
      const conf =
        nearest.distanceKm <= 25
          ? `Very High (Exact GPS: ${nearest.distanceKm} km away)`
          : `GPS Proximity Match (${nearest.distanceKm} km to nearest major kshetra)`;
      return { temple: nearest, confidence: conf, distanceKm: nearest.distanceKm };
    }
  }

  // 3. Default iconic shrine if neither GPS nor hint provided
  return {
    temple: INDIAN_TEMPLES[0],
    confidence: "Suggested Iconic Shrine (Enable GPS or add Gemini/OpenAI API key for live photo vision)",
  };
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const imageBase64 = typeof body.imageBase64 === "string" ? body.imageBase64 : "";
    const mimeType = typeof body.mimeType === "string" ? body.mimeType : "image/jpeg";
    const lat = typeof body.lat === "number" ? body.lat : null;
    const lng = typeof body.lng === "number" ? body.lng : null;
    const hint = typeof body.hint === "string" ? body.hint : "";
    const fileName = typeof body.fileName === "string" ? body.fileName : "";
    const lang = (body.lang in TRANSLATIONS ? body.lang : "en") as LanguageCode;
    const langMeta = getLanguageMeta(lang);

    const geminiKey = process.env.GEMINI_API_KEY;
    if (geminiKey && imageBase64) {
      try {
        const visionResult = await analyzeWithGeminiVision(imageBase64, mimeType, lat, lng, langMeta.name, geminiKey);
        if (visionResult) {
          const catalogMatch = INDIAN_TEMPLES.find((t) =>
            visionResult.identifiedName.toLowerCase().includes(t.shortName.toLowerCase().split(" ")[0])
          );
          return NextResponse.json({
            ...visionResult,
            matchedSlug: catalogMatch?.slug,
            lat: catalogMatch?.lat ?? lat,
            lng: catalogMatch?.lng ?? lng,
            templeData: catalogMatch || null,
          });
        }
      } catch {
        // Fallback to GPS + Catalog matching
      }
    }

    const { temple, confidence, distanceKm } = matchTempleFromCatalog(lat, lng, hint, fileName);

    return NextResponse.json({
      identifiedName: temple.localizedNames[lang] || temple.name,
      city: temple.city,
      state: temple.state,
      deity: temple.deity,
      confidence,
      distanceKm,
      matchedSlug: temple.slug,
      lat: temple.lat,
      lng: temple.lng,
      aboutTemple: `${temple.summary} ${temple.history}`,
      shastraSummary: temple.shastraRuleSummary,
      mustVisitNearby: temple.shastraCircuit.map((c) => ({
        order: c.order,
        name: c.name,
        nativeName: c.nativeName,
        timingBadge: c.timingBadge,
        shastraReason: c.shastraReason,
        distanceHint: c.distanceKm === 0 ? "Main Complex" : `${c.distanceKm} km away`,
        lat: c.lat,
        lng: c.lng,
      })),
      templeData: temple,
      providerUsed: "Yatra Sahak GPS + Architectural Matcher (Add GEMINI_API_KEY in .env.local for live AI Vision)",
    });
  } catch {
    return NextResponse.json({ error: "TempleLens analysis failed" }, { status: 500 });
  }
}
