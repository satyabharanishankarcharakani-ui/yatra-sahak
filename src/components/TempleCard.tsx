"use client";

import React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { MapPin, Heart, Star, Navigation, Sparkles, Utensils, Clock } from "lucide-react";
import { Temple, calculateDistanceKm } from "@/data/temples";
import { useApp } from "@/context/AppContext";
import { AudioButton } from "@/components/AudioButton";
import { TranslatedText } from "@/components/TranslatedText";

interface TempleCardProps {
  temple: Temple;
}

export function TempleCard({ temple }: TempleCardProps) {
  const router = useRouter();
  const { lang, t, userLocation, userData, toggleSaveTemple, easyMode } = useApp();
  const isSaved = userData?.savedTempleSlugs?.includes(temple.slug) ?? false;
  const distKm = userLocation
    ? calculateDistanceKm(userLocation.lat, userLocation.lng, temple.lat, temple.lng)
    : null;
  const localizedTitle = temple.localizedNames[lang] || temple.name;

  const handleSave = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    const res = await toggleSaveTemple(temple.slug);
    if (res.requiresAuth) {
      router.push(`/login?next=/temple/${temple.slug}`);
    }
  };

  return (
    <article className="glass-card rounded-3xl overflow-hidden flex flex-col justify-between transition duration-300 hover:-translate-y-1 hover:border-amber-400/50 group">
      <div>
        <Link href={`/temple/${temple.slug}`} className="block relative h-48 sm:h-52 overflow-hidden">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={temple.image}
            alt={temple.name}
            className="w-full h-full object-cover transition duration-500 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/20 to-transparent" />

          <div className="absolute top-3 left-3 flex items-center gap-1.5">
            <span className="px-2.5 py-1 rounded-full bg-slate-950/75 backdrop-blur-md text-[11px] font-bold text-amber-300 border border-amber-400/30">
              {temple.state}
            </span>
          </div>

          <button
            type="button"
            onClick={handleSave}
            aria-label={isSaved ? t.savedTemple : t.saveTemple}
            className={`absolute top-3 right-3 p-2 rounded-full backdrop-blur-md border transition cursor-pointer ${
              isSaved
                ? "bg-rose-500 text-white border-rose-300"
                : "bg-slate-950/65 text-white border-white/20 hover:bg-rose-500/80"
            }`}
          >
            <Heart className={`w-4 h-4 ${isSaved ? "fill-current" : ""}`} />
          </button>

          <div className="absolute bottom-3 left-3 right-3 flex items-end justify-between gap-2">
            <div>
              <p className="text-[11px] text-amber-300 font-medium line-clamp-1">{temple.nativeName}</p>
              <h3 className={`font-serif font-bold text-white leading-snug ${easyMode ? "text-xl" : "text-lg"}`}>
                {localizedTitle}
              </h3>
            </div>
            <span className="shrink-0 inline-flex items-center gap-1 px-2 py-0.5 rounded-lg bg-amber-500/25 border border-amber-400/40 text-amber-200 text-xs font-bold">
              <Star className="w-3 h-3 fill-amber-400 text-amber-400" /> {temple.rating}
            </span>
          </div>
        </Link>

        <div className="p-4 sm:p-5 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-muted-adaptive">
            <span className="inline-flex items-center gap-1 font-medium text-secondary-adaptive">
              <MapPin className="w-3.5 h-3.5 text-amber-500" />
              {temple.city}
              {distKm !== null ? ` · ${distKm} ${t.distanceAway}` : ""}
            </span>
            <AudioButton
              compact
              text={`${temple.name}, ${temple.city}, ${temple.state}. ${temple.summary} Darshan: ${temple.darshanTimings}.`}
            />
          </div>

          <p className={`text-secondary-adaptive line-clamp-2 ${easyMode ? "text-base" : "text-sm"}`}>
            <TranslatedText text={temple.summary} />
          </p>

          <div className="flex flex-wrap gap-1.5 text-[11px] font-semibold">
            <span className="glass-pill px-2.5 py-1 rounded-full text-amber-500 inline-flex items-center gap-1">
              <Clock className="w-3 h-3" /> {temple.darshanTimings.split("(")[0].trim()}
            </span>
            {temple.annaprasadam && (
              <span className="glass-pill px-2.5 py-1 rounded-full text-emerald-500 inline-flex items-center gap-1">
                <Utensils className="w-3 h-3" /> {t.annaprasadamFree}
              </span>
            )}
            <span className="glass-pill px-2.5 py-1 rounded-full text-sky-400 inline-flex items-center gap-1">
              <Sparkles className="w-3 h-3" /> {temple.shastraCircuit.length} Shastra Places
            </span>
          </div>
        </div>
      </div>

      <div className="px-4 sm:px-5 pb-4 sm:pb-5 flex items-center gap-2">
        <Link
          href={`/temple/${temple.slug}`}
          className="flex-1 text-center saffron-btn py-2.5 px-3 rounded-2xl text-xs sm:text-sm font-bold"
        >
          {t.viewDetails}
        </Link>
        <Link
          href={`/map?temple=${temple.slug}`}
          className="glass-pill py-2.5 px-3.5 rounded-2xl text-xs sm:text-sm font-bold text-primary-adaptive hover:border-amber-400/60 inline-flex items-center gap-1.5 transition"
        >
          <Navigation className="w-3.5 h-3.5 text-amber-500" />
          <span>{t.getDirections}</span>
        </Link>
      </div>
    </article>
  );
}
