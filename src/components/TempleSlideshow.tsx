"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  ChevronLeft,
  ChevronRight,
  MapPin,
  Clock,
  Utensils,
  Bus,
  Pause,
  Play,
  Navigation,
  Sparkles,
} from "lucide-react";
import { INDIAN_TEMPLES, calculateDistanceKm } from "@/data/temples";
import { useApp } from "@/context/AppContext";
import { AudioButton } from "@/components/AudioButton";
import { TranslatedText } from "@/components/TranslatedText";

const SLIDESHOW_TEMPLES = INDIAN_TEMPLES.filter((t) => t.featuredInSlideshow);

export function TempleSlideshow() {
  const { lang, t, userLocation } = useApp();
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % SLIDESHOW_TEMPLES.length);
    }, 4800);
    return () => clearInterval(timer);
  }, [paused]);

  const current = SLIDESHOW_TEMPLES[index];
  const displayName = current.localizedNames[lang] || current.name;
  const distKm = userLocation
    ? calculateDistanceKm(userLocation.lat, userLocation.lng, current.lat, current.lng)
    : null;

  return (
    <section aria-label={t.slideshowTitle} className="space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
        <div>
          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-amber-500">
            <Sparkles className="w-3.5 h-3.5" /> {t.slideshowTitle}
          </span>
          <p className="text-xs sm:text-sm text-muted-adaptive mt-0.5">{t.slideshowSubtitle}</p>
        </div>

        <div className="flex items-center gap-2 self-start sm:self-auto lg:mr-14">
          <button
            type="button"
            onClick={() => setPaused((p) => !p)}
            aria-label={paused ? "Resume slideshow" : "Pause slideshow"}
            className="glass-pill p-2 rounded-xl text-amber-500 hover:border-amber-400/60 transition cursor-pointer"
          >
            {paused ? <Play className="w-4 h-4" /> : <Pause className="w-4 h-4" />}
          </button>
          <button
            type="button"
            onClick={() => setIndex((prev) => (prev - 1 + SLIDESHOW_TEMPLES.length) % SLIDESHOW_TEMPLES.length)}
            aria-label="Previous temple"
            className="glass-pill p-2 rounded-xl text-primary-adaptive hover:text-amber-500 transition cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => setIndex((prev) => (prev + 1) % SLIDESHOW_TEMPLES.length)}
            aria-label="Next temple"
            className="glass-pill p-2 rounded-xl text-primary-adaptive hover:text-amber-500 transition cursor-pointer"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Main Glassmorphic Rolling Hero Slide */}
      <div
        className="relative rounded-3xl overflow-hidden glass-card min-h-[380px] sm:min-h-[450px] flex flex-col justify-end group"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
      >
        {/* Background Image with smooth crossfade feel */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          key={current.slug}
          src={current.image}
          alt={current.name}
          className="absolute inset-0 w-full h-full object-cover transition-all duration-700 scale-[1.01] group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/60 to-slate-950/20" />

        {/* Top badges */}
        <div className="absolute top-4 left-4 right-4 flex flex-wrap items-center justify-between gap-2 z-10">
          <div className="flex flex-wrap items-center gap-2">
            <span className="px-3 py-1 rounded-full bg-slate-950/70 backdrop-blur-md border border-amber-400/40 text-amber-300 text-xs font-bold">
              {current.region} · {current.state}
            </span>
            {distKm !== null && (
              <span className="px-3 py-1 rounded-full bg-emerald-500/20 backdrop-blur-md border border-emerald-400/40 text-emerald-200 text-xs font-bold inline-flex items-center gap-1">
                <MapPin className="w-3 h-3" /> {distKm} {t.distanceAway}
              </span>
            )}
          </div>
          <AudioButton
            compact
            text={`${current.name} in ${current.city}, ${current.state}. ${current.summary} Darshan timings: ${current.darshanTimings}. Shastra guide: ${current.shastraRuleSummary}`}
            className="bg-slate-950/70 text-amber-300 border-amber-400/40"
          />
        </div>

        {/* Bottom Glass Content Panel */}
        <div className="relative z-10 p-5 sm:p-8 space-y-4">
          <div className="space-y-1.5 max-w-3xl">
            <p className="text-xs sm:text-sm text-amber-300/95 font-medium">{current.nativeName}</p>
            <h2 className="text-2xl sm:text-4xl font-serif font-bold text-white drop-shadow">
              {displayName}
            </h2>
            <p className="text-sm sm:text-base text-slate-200 line-clamp-2">
              <TranslatedText text={current.summary} />
            </p>
          </div>

          {/* Mini 3-pill feature bar (just like the reference mockup's Tirumala card!) */}
          <div className="grid grid-cols-3 gap-2 max-w-xl">
            <div className="rounded-2xl bg-white/10 backdrop-blur-md border border-white/15 px-3 py-2 text-center">
              <Clock className="w-4 h-4 text-amber-400 mx-auto mb-0.5" />
              <p className="text-[11px] font-bold text-white truncate">{t.darshanLabel}</p>
              <p className="text-[10px] text-slate-300 truncate">{current.darshanTimings.split("(")[0]}</p>
            </div>
            <div className="rounded-2xl bg-white/10 backdrop-blur-md border border-white/15 px-3 py-2 text-center">
              <Utensils className="w-4 h-4 text-amber-400 mx-auto mb-0.5" />
              <p className="text-[11px] font-bold text-white truncate">{t.annaprasadamFree}</p>
              <p className="text-[10px] text-emerald-300 truncate">
                {current.annaprasadam ? "Available" : "Prasad"}
              </p>
            </div>
            <div className="rounded-2xl bg-white/10 backdrop-blur-md border border-white/15 px-3 py-2 text-center">
              <Bus className="w-4 h-4 text-amber-400 mx-auto mb-0.5" />
              <p className="text-[11px] font-bold text-white truncate">
                {current.freeBus ? t.freeBusAvailable : t.freeDarshanAvailable}
              </p>
              <p className="text-[10px] text-amber-200 truncate">
                {current.shastraCircuit.length} Shastra Stops
              </p>
            </div>
          </div>

          {/* Action CTAs */}
          <div className="flex flex-wrap items-center gap-3 pt-1">
            <Link
              href={`/temple/${current.slug}`}
              className="saffron-btn px-5 py-2.5 rounded-2xl text-sm font-bold inline-flex items-center gap-2"
            >
              <span>{t.viewDetails}</span>
              <ChevronRight className="w-4 h-4" />
            </Link>
            <Link
              href={`/map?temple=${current.slug}`}
              className="px-5 py-2.5 rounded-2xl bg-white/15 hover:bg-white/25 backdrop-blur-md border border-white/25 text-white text-sm font-bold inline-flex items-center gap-2 transition"
            >
              <Navigation className="w-4 h-4 text-amber-300" />
              <span>{t.getDirections}</span>
            </Link>
          </div>
        </div>
      </div>

      {/* Rolling Thumbnail Strip */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1">
        {SLIDESHOW_TEMPLES.map((item, idx) => {
          const active = idx === index;
          return (
            <button
              key={item.slug}
              type="button"
              onClick={() => setIndex(idx)}
              className={`shrink-0 flex items-center gap-2.5 p-1.5 pr-3 rounded-2xl transition cursor-pointer ${
                active
                  ? "glass-strong border-amber-400 ring-2 ring-amber-500/40"
                  : "glass-pill opacity-75 hover:opacity-100"
              }`}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={item.image}
                alt={item.shortName}
                className="w-11 h-9 rounded-xl object-cover shrink-0"
              />
              <div className="text-left">
                <p className="text-xs font-bold text-primary-adaptive whitespace-nowrap">
                  {item.localizedNames[lang]?.split(",")[0] || item.shortName}
                </p>
                <p className="text-[10px] text-muted-adaptive whitespace-nowrap">{item.state}</p>
              </div>
            </button>
          );
        })}
      </div>
    </section>
  );
}
