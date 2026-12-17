"use client";

import React, { useRef, useState } from "react";
import Link from "next/link";
import {
  Camera,
  Upload,
  LocateFixed,
  Sparkles,
  Navigation,
  CheckCircle2,
  Mic,
  ArrowRight,
  MapPin,
} from "lucide-react";
import { useApp } from "@/context/AppContext";
import { AudioButton } from "@/components/AudioButton";
import { TranslatedText } from "@/components/TranslatedText";
import { startVoiceRecognition } from "@/lib/voice";

interface LensResult {
  identifiedName: string;
  city: string;
  state: string;
  deity: string;
  confidence: string;
  matchedSlug?: string;
  lat?: number;
  lng?: number;
  aboutTemple: string;
  shastraSummary: string;
  providerUsed: string;
  mustVisitNearby: Array<{
    order: number;
    name: string;
    nativeName?: string;
    timingBadge: string;
    shastraReason: string;
    distanceHint: string;
    lat?: number;
    lng?: number;
  }>;
}

export default function TempleLensPage() {
  const { lang, t, userLocation, locationLoading, requestLocation, user, recordScan } = useApp();
  const cameraInputRef = useRef<HTMLInputElement | null>(null);
  const uploadInputRef = useRef<HTMLInputElement | null>(null);

  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [imageBase64, setImageBase64] = useState<string>("");
  const [mimeType, setMimeType] = useState<string>("image/jpeg");
  const [fileName, setFileName] = useState<string>("");
  const [hint, setHint] = useState<string>("");
  const [analyzing, setAnalyzing] = useState(false);
  const [result, setResult] = useState<LensResult | null>(null);
  const [listening, setListening] = useState(false);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setFileName(file.name);
    setMimeType(file.type || "image/jpeg");
    const reader = new FileReader();
    reader.onload = () => {
      const dataUrl = String(reader.result || "");
      setPreviewUrl(dataUrl);
      setImageBase64(dataUrl);
      setResult(null);
    };
    reader.readAsDataURL(file);
    if (!userLocation) {
      requestLocation();
    }
  };

  const handleIdentify = async () => {
    setAnalyzing(true);
    try {
      const res = await fetch("/api/ai/temple-lens", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          imageBase64,
          mimeType,
          fileName,
          hint,
          lat: userLocation?.lat ?? null,
          lng: userLocation?.lng ?? null,
          lang,
        }),
      });
      const data: LensResult = await res.json();
      setResult(data);

      // Save real scan history to user's private Firebase Firestore if signed in
      if (user && data.identifiedName) {
        recordScan({
          id: `scan_${Date.now()}`,
          templeSlug: data.matchedSlug || "",
          templeName: data.identifiedName,
          scannedAt: new Date().toISOString(),
          lat: userLocation?.lat,
          lng: userLocation?.lng,
        }).catch(() => {});
      }
    } finally {
      setAnalyzing(false);
    }
  };

  const handleVoiceHint = () => {
    setListening(true);
    startVoiceRecognition(
      lang,
      (spoken) => setHint(spoken),
      () => setListening(false),
      () => setListening(false)
    );
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-6 space-y-8">
      {/* Hero Input Panel */}
      <section className="glass-card rounded-3xl p-6 sm:p-8 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
          <div className="space-y-2">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-amber-500">
              <Camera className="w-4 h-4" /> AI Photo Recognition + Exact GPS + Shastra Guide
            </span>
            <h1 className="text-2xl sm:text-4xl font-serif font-bold gold-gradient-text">{t.lensTitle}</h1>
            <p className="text-sm sm:text-base text-secondary-adaptive max-w-2xl leading-relaxed">
              {t.lensSubtitle}
            </p>
          </div>
          <AudioButton text={`${t.lensTitle}. ${t.lensSubtitle}`} />
        </div>

        {/* Big Friendly Camera & Upload Buttons */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <input
            ref={cameraInputRef}
            type="file"
            accept="image/*"
            capture="environment"
            onChange={handleFileChange}
            className="hidden"
          />
          <input
            ref={uploadInputRef}
            type="file"
            accept="image/*"
            onChange={handleFileChange}
            className="hidden"
          />

          <button
            type="button"
            onClick={() => cameraInputRef.current?.click()}
            className="saffron-btn py-5 px-6 rounded-3xl font-bold text-base flex flex-col items-center justify-center gap-2 cursor-pointer"
          >
            <Camera className="w-8 h-8" />
            <span>{t.takePhotoBtn}</span>
          </button>

          <button
            type="button"
            onClick={() => uploadInputRef.current?.click()}
            className="glass-strong py-5 px-6 rounded-3xl font-bold text-base text-primary-adaptive hover:border-amber-400 flex flex-col items-center justify-center gap-2 cursor-pointer transition"
          >
            <Upload className="w-8 h-8 text-amber-500" />
            <span>{t.uploadPhotoBtn}</span>
          </button>
        </div>

        {/* Exact GPS Capture + Optional Spoken Clue */}
        <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 items-center">
          <button
            type="button"
            onClick={requestLocation}
            className="sm:col-span-5 glass-pill py-3.5 px-4 rounded-2xl text-xs sm:text-sm font-bold text-primary-adaptive inline-flex items-center justify-center gap-2 cursor-pointer hover:border-emerald-400/60"
          >
            <LocateFixed className={`w-4 h-4 ${userLocation ? "text-emerald-400" : "text-amber-500"}`} />
            <span>
              {locationLoading
                ? "Capturing GPS..."
                : userLocation
                ? `GPS: ${userLocation.lat.toFixed(4)}, ${userLocation.lng.toFixed(4)}`
                : t.detectMyLocation}
            </span>
          </button>

          <div className="sm:col-span-7 relative">
            <input
              type="text"
              value={hint}
              onChange={(e) => setHint(e.target.value)}
              placeholder="Optional: Speak or type city/signboard clue (e.g. Tirumala, Kashi, Madurai)..."
              className="w-full input-glass rounded-2xl pl-4 pr-12 py-3.5 text-xs sm:text-sm outline-none"
            />
            <button
              type="button"
              onClick={handleVoiceHint}
              aria-label="Speak clue"
              className={`absolute right-2 top-1/2 -translate-y-1/2 p-2 rounded-xl cursor-pointer ${
                listening ? "bg-rose-500 text-white animate-pulse" : "text-amber-500 hover:bg-amber-500/15"
              }`}
            >
              <Mic className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Preview & Identify Button */}
        {previewUrl && (
          <div className="space-y-4">
            <div className="relative rounded-3xl overflow-hidden max-h-80 border border-amber-400/35">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={previewUrl} alt="Captured temple preview" className="w-full h-full object-cover max-h-80" />
            </div>
          </div>
        )}

        <button
          type="button"
          onClick={handleIdentify}
          disabled={analyzing || (!previewUrl && !userLocation && !hint.trim())}
          className="w-full saffron-btn py-4 rounded-2xl font-bold text-base inline-flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
        >
          <Sparkles className="w-5 h-5" />
          <span>{analyzing ? t.identifyingText : t.identifyTempleBtn}</span>
        </button>

        {!previewUrl && !userLocation && (
          <p className="text-xs text-center text-muted-adaptive">
            Take or upload a temple photo — or tap &ldquo;{t.detectMyLocation}&rdquo; — to identify your temple and see all Shastra must-visit places around it!
          </p>
        )}
      </section>

      {/* IDENTIFICATION RESULT + COMPULSORY SHASTRA PLACES AROUND IT (Req 9!) */}
      {result && (
        <section className="space-y-6">
          <div className="glass-card rounded-3xl p-6 sm:p-8 border-emerald-400/40 space-y-5">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div className="space-y-1">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-400 text-xs font-bold">
                  <CheckCircle2 className="w-4 h-4" /> {t.identifiedResult} · {result.confidence}
                </span>
                <h2 className="text-2xl sm:text-3xl font-serif font-bold text-primary-adaptive pt-1">
                  {result.identifiedName}
                </h2>
                <p className="text-sm text-amber-500 font-semibold inline-flex items-center gap-1.5">
                  <MapPin className="w-4 h-4" /> {result.city}, {result.state} · {result.deity}
                </p>
              </div>
              <AudioButton
                text={`Temple identified: ${result.identifiedName} in ${result.city}, ${result.state}. ${result.aboutTemple} According to Shastras: ${result.shastraSummary}`}
              />
            </div>

            <p className="text-sm sm:text-base text-secondary-adaptive leading-relaxed">
              <TranslatedText text={result.aboutTemple} />
            </p>

            <div className="flex flex-wrap gap-3">
              {result.matchedSlug && (
                <Link
                  href={`/temple/${result.matchedSlug}`}
                  className="saffron-btn px-5 py-3 rounded-2xl text-sm font-bold inline-flex items-center gap-2"
                >
                  <span>{t.viewDetails}</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              )}
              {result.lat && result.lng && (
                <Link
                  href={`/map?lat=${result.lat}&lng=${result.lng}&label=${encodeURIComponent(result.identifiedName)}${
                    result.matchedSlug ? `&temple=${result.matchedSlug}` : ""
                  }`}
                  className="glass-strong px-5 py-3 rounded-2xl text-sm font-bold text-amber-500 inline-flex items-center gap-2"
                >
                  <Navigation className="w-4 h-4" />
                  <span>{t.getDirections} ({t.satelliteView})</span>
                </Link>
              )}
            </div>

            <p className="text-[11px] text-muted-adaptive">Powered by: {result.providerUsed}</p>
          </div>

          {/* MUST-VISIT SHASTRA PLACES AROUND THIS IDENTIFIED TEMPLE */}
          <div className="glass-card rounded-3xl p-6 sm:p-8 border-amber-400/40 space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
              <div>
                <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-amber-500">
                  <Sparkles className="w-4 h-4" /> Don&apos;t Miss Before Heading Home!
                </span>
                <h3 className="text-xl sm:text-2xl font-serif font-bold text-primary-adaptive mt-1">
                  {t.shastraSectionTitle}
                </h3>
              </div>
              <AudioButton
                text={`${result.shastraSummary} ${result.mustVisitNearby
                  .map((p) => `Stop ${p.order}: ${p.name}. ${p.shastraReason}`)
                  .join(" ")}`}
              />
            </div>

            <div className="rounded-2xl bg-amber-500/12 border border-amber-400/35 p-4 text-sm text-primary-adaptive">
              <TranslatedText text={result.shastraSummary} />
            </div>

            <div className="space-y-3.5">
              {result.mustVisitNearby.map((place) => (
                <div
                  key={place.order}
                  className="glass-strong rounded-2xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                >
                  <div className="flex items-start gap-3">
                    <span className="w-8 h-8 rounded-xl saffron-btn font-bold text-sm flex items-center justify-center shrink-0">
                      {place.order}
                    </span>
                    <div className="space-y-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="px-2.5 py-0.5 rounded-full bg-amber-500 text-slate-950 text-[10px] font-extrabold">
                          {place.timingBadge}
                        </span>
                        <span className="text-xs text-muted-adaptive">{place.distanceHint}</span>
                      </div>
                      <h4 className="text-base font-bold text-primary-adaptive">{place.name}</h4>
                      {place.nativeName && <p className="text-xs text-amber-500">{place.nativeName}</p>}
                      <p className="text-sm text-secondary-adaptive">
                        <TranslatedText text={place.shastraReason} />
                      </p>
                    </div>
                  </div>

                  <div className="flex sm:flex-col items-center gap-2 shrink-0">
                    <AudioButton compact text={`Stop ${place.order}: ${place.name}. ${place.shastraReason}`} />
                    {place.lat && place.lng && (
                      <Link
                        href={`/map?lat=${place.lat}&lng=${place.lng}&label=${encodeURIComponent(place.name)}${
                          result.matchedSlug ? `&temple=${result.matchedSlug}` : ""
                        }`}
                        className="saffron-btn px-3.5 py-2 rounded-xl text-xs font-bold inline-flex items-center gap-1.5 whitespace-nowrap"
                      >
                        <Navigation className="w-3.5 h-3.5" /> {t.getDirections}
                      </Link>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
