"use client";

import React from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import {
  ArrowLeft,
  Heart,
  MapPin,
  Clock,
  Utensils,
  Bus,
  Navigation,
  Sparkles,
  ExternalLink,
  ShieldCheck,
  Mic,
  Star,
} from "lucide-react";
import { getTempleBySlug, calculateDistanceKm } from "@/data/temples";
import { useApp } from "@/context/AppContext";
import { AudioButton } from "@/components/AudioButton";
import { TranslatedText } from "@/components/TranslatedText";

export default function TempleDetailPage() {
  const params = useParams<{ slug: string }>();
  const router = useRouter();
  const { lang, t, userLocation, userData, toggleSaveTemple, easyMode } = useApp();

  const temple = getTempleBySlug(params.slug);

  if (!temple) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-16 text-center space-y-4">
        <div className="glass-card rounded-3xl p-8 space-y-4">
          <h1 className="text-2xl font-serif font-bold text-primary-adaptive">Temple Not Found</h1>
          <Link href="/explore" className="saffron-btn inline-block px-6 py-3 rounded-2xl text-sm font-bold">
            {t.exploreAllTemples}
          </Link>
        </div>
      </div>
    );
  }

  const isSaved = userData?.savedTempleSlugs?.includes(temple.slug) ?? false;
  const distKm = userLocation
    ? calculateDistanceKm(userLocation.lat, userLocation.lng, temple.lat, temple.lng)
    : null;
  const displayName = temple.localizedNames[lang] || temple.name;

  const badgeLabel = (badge: string) => {
    if (badge === "MUST VISIT FIRST") return t.mustVisitFirst;
    if (badge === "MAIN DARSHAN") return t.mainDarshan;
    if (badge === "COMPULSORY NEXT") return t.compulsoryNext;
    if (badge === "SACRED TEERTHAM") return t.sacredTeertham;
    return t.completeYatra;
  };

  const badgeColor = (badge: string) => {
    if (badge === "MUST VISIT FIRST") return "bg-rose-500 text-white";
    if (badge === "MAIN DARSHAN") return "bg-amber-500 text-slate-950";
    if (badge === "SACRED TEERTHAM") return "bg-sky-500 text-slate-950";
    if (badge === "COMPLETE YATRA") return "bg-emerald-500 text-slate-950";
    return "bg-orange-500 text-white";
  };

  const handleSave = async () => {
    const res = await toggleSaveTemple(temple.slug);
    if (res.requiresAuth) {
      router.push(`/login?next=/temple/${temple.slug}`);
    }
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-6 space-y-8">
      {/* Top Bar */}
      <div className="flex items-center justify-between gap-3">
        <Link
          href="/explore"
          className="glass-pill px-4 py-2 rounded-2xl text-sm font-bold text-primary-adaptive inline-flex items-center gap-2 hover:border-amber-400/60"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>{t.navExplore}</span>
        </Link>
        <div className="flex items-center gap-2">
          <AudioButton
            text={`${temple.name}, ${temple.city}, ${temple.state}. ${temple.summary} Darshan timings: ${temple.darshanTimings}. Shastra Guide: ${temple.shastraRuleSummary}`}
          />
          <button
            type="button"
            onClick={handleSave}
            className={`px-4 py-2 rounded-full text-xs sm:text-sm font-bold inline-flex items-center gap-1.5 cursor-pointer transition ${
              isSaved ? "bg-rose-500 text-white" : "glass-pill text-primary-adaptive hover:border-rose-400"
            }`}
          >
            <Heart className={`w-4 h-4 ${isSaved ? "fill-current" : ""}`} />
            <span>{isSaved ? t.savedTemple : t.saveTemple}</span>
          </button>
        </div>
      </div>

      {/* Hero Glass Card (inspired by reference image's Tirumala Detail screen!) */}
      <section className="glass-card rounded-3xl overflow-hidden">
        <div className="relative h-64 sm:h-96">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={temple.image} alt={temple.name} className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent" />
          <div className="absolute bottom-5 left-5 right-5 space-y-1.5">
            <div className="flex flex-wrap items-center gap-2">
              <span className="px-3 py-1 rounded-full bg-amber-500/25 border border-amber-400/50 text-amber-200 text-xs font-bold inline-flex items-center gap-1">
                <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" /> {temple.rating} ({temple.reviewsLabel})
              </span>
              <span className="px-3 py-1 rounded-full bg-slate-950/75 text-white text-xs font-bold inline-flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5 text-amber-400" /> {temple.city}, {temple.state}
                {distKm !== null ? ` · ${distKm} ${t.distanceAway}` : ""}
              </span>
            </div>
            <p className="text-sm text-amber-300 font-medium">{temple.nativeName}</p>
            <h1 className="text-2xl sm:text-4xl font-serif font-bold text-white">{displayName}</h1>
          </div>
        </div>

        <div className="p-5 sm:p-8 space-y-6">
          {/* 3-Box Key Info Bar matching Mockup */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="glass-strong rounded-2xl p-4 text-center space-y-1">
              <Clock className="w-6 h-6 text-amber-500 mx-auto" />
              <p className="text-xs font-bold uppercase text-muted-adaptive">{t.darshanLabel}</p>
              <p className="text-sm font-bold text-primary-adaptive">{temple.darshanTimings}</p>
            </div>
            <div className="glass-strong rounded-2xl p-4 text-center space-y-1">
              <Bus className="w-6 h-6 text-amber-500 mx-auto" />
              <p className="text-xs font-bold uppercase text-muted-adaptive">
                {temple.freeBus ? t.freeBusAvailable : t.freeDarshanAvailable}
              </p>
              <p className="text-xs sm:text-sm font-semibold text-secondary-adaptive">
                <TranslatedText text={temple.freeBus ? temple.freeBusNote : temple.freeDarshanNote} />
              </p>
            </div>
            <div className="glass-strong rounded-2xl p-4 text-center space-y-1">
              <Utensils className="w-6 h-6 text-emerald-500 mx-auto" />
              <p className="text-xs font-bold uppercase text-muted-adaptive">{t.annaprasadamFree}</p>
              <p className="text-xs sm:text-sm font-semibold text-secondary-adaptive">
                <TranslatedText text={temple.annaprasadamNote} />
              </p>
            </div>
          </div>

          {/* About + History */}
          <div className="space-y-2.5">
            <h2 className="text-xl font-serif font-bold text-primary-adaptive">{t.aboutTemple}</h2>
            <p className={`text-secondary-adaptive leading-relaxed ${easyMode ? "text-lg" : "text-sm sm:text-base"}`}>
              <TranslatedText text={temple.summary} />
            </p>
            <p className="text-sm text-muted-adaptive leading-relaxed">
              <TranslatedText text={temple.history} />
            </p>
          </div>

          {/* Primary Saffron Get Directions CTA + Ask Voice AI */}
          <div className="flex flex-wrap gap-3">
            <Link
              href={`/map?temple=${temple.slug}`}
              className="flex-1 min-w-[220px] saffron-btn py-3.5 px-6 rounded-2xl text-center font-bold text-sm sm:text-base inline-flex items-center justify-center gap-2"
            >
              <Navigation className="w-5 h-5" />
              <span>{t.getDirections} ({t.satelliteView})</span>
            </Link>
            <Link
              href={`/assistant?temple=${temple.slug}`}
              className="glass-strong py-3.5 px-5 rounded-2xl font-bold text-sm text-amber-500 hover:border-amber-400 inline-flex items-center justify-center gap-2"
            >
              <Mic className="w-4 h-4" />
              <span>{t.navAssistant}</span>
            </Link>
            <a
              href={temple.officialWebsite}
              target="_blank"
              rel="noopener noreferrer"
              className="glass-pill py-3.5 px-5 rounded-2xl font-bold text-sm text-primary-adaptive hover:border-amber-400 inline-flex items-center justify-center gap-2"
            >
              <ExternalLink className="w-4 h-4 text-amber-500" />
              <span>{t.officialPortal}</span>
            </a>
          </div>
        </div>
      </section>

      {/* SHASTRA & HINDU DHARMA MUST-VISIT NEARBY PLACES (Req 9!) */}
      <section className="glass-card rounded-3xl p-5 sm:p-8 border-amber-400/40 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
          <div className="space-y-1.5">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-amber-500">
              <Sparkles className="w-4 h-4" /> Shastra &amp; Sthala Purana Compulsory Guide
            </span>
            <h2 className="text-xl sm:text-3xl font-serif font-bold text-primary-adaptive">
              {t.shastraSectionTitle}
            </h2>
            <p className="text-sm text-secondary-adaptive">{t.shastraSectionSubtitle}</p>
          </div>
          <AudioButton
            text={`Shastra Must-Visit Guide for ${temple.name}. ${temple.shastraRuleSummary} ${temple.shastraCircuit
              .map((s) => `Step ${s.order}: ${s.name}. ${s.shastraReason}`)
              .join(" ")}`}
          />
        </div>

        {/* Highlighted Shastra Rule Box */}
        <div className="rounded-2xl bg-amber-500/12 border border-amber-400/35 p-4 text-sm text-primary-adaptive leading-relaxed">
          <TranslatedText text={temple.shastraRuleSummary} />
        </div>

        {/* Ordered Sacred Circuit Cards */}
        <div className="space-y-4">
          {temple.shastraCircuit.map((stop) => (
            <div
              key={stop.id}
              className="glass-strong rounded-2xl p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:border-amber-400/60 transition"
            >
              <div className="flex items-start gap-3.5">
                <span className="w-9 h-9 rounded-2xl saffron-btn font-bold text-base flex items-center justify-center shrink-0">
                  {stop.order}
                </span>
                <div className="space-y-1.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-extrabold tracking-wide ${badgeColor(stop.timingBadge)}`}>
                      {badgeLabel(stop.timingBadge)}
                    </span>
                    <span className="text-xs font-semibold text-muted-adaptive">
                      {stop.distanceKm === 0 ? "Main Complex" : `${stop.distanceKm} ${t.distanceAway}`} · {stop.timings}
                    </span>
                  </div>
                  <h3 className="text-base sm:text-lg font-bold text-primary-adaptive">{stop.name}</h3>
                  <p className="text-xs text-amber-500 font-medium">{stop.nativeName}</p>
                  <p className="text-sm text-secondary-adaptive leading-relaxed">
                    <TranslatedText text={stop.shastraReason} />
                  </p>
                </div>
              </div>

              <div className="flex sm:flex-col items-center gap-2 shrink-0">
                <AudioButton compact text={`Step ${stop.order}: ${stop.name}. ${stop.shastraReason}`} />
                <Link
                  href={`/map?lat=${stop.lat}&lng=${stop.lng}&label=${encodeURIComponent(stop.name)}&temple=${temple.slug}`}
                  className="saffron-btn px-3.5 py-2 rounded-xl text-xs font-bold inline-flex items-center gap-1.5 whitespace-nowrap"
                >
                  <Navigation className="w-3.5 h-3.5" />
                  <span>{t.getDirections}</span>
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Dress Code & Pilgrim Facilities */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div className="glass-card rounded-3xl p-6 space-y-3">
          <h3 className="text-lg font-serif font-bold text-primary-adaptive inline-flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-amber-500" /> {t.dressCode}
          </h3>
          <p className="text-sm text-secondary-adaptive leading-relaxed">
            <TranslatedText text={temple.dressCode} />
          </p>
          <p className="text-xs text-muted-adaptive">
            <strong>Best Time to Visit:</strong> <TranslatedText text={temple.bestTimeToVisit} />
          </p>
        </div>

        <div className="glass-card rounded-3xl p-6 space-y-3">
          <h3 className="text-lg font-serif font-bold text-primary-adaptive">{t.facilitiesTitle}</h3>
          <ul className="space-y-2.5">
            {temple.facilities.map((fac) => (
              <li key={fac.id} className="glass-pill rounded-2xl p-3 flex items-start justify-between gap-3">
                <div>
                  <p className="text-sm font-bold text-primary-adaptive">{fac.name}</p>
                  <p className="text-xs text-secondary-adaptive mt-0.5">
                    <TranslatedText text={fac.details} />
                  </p>
                </div>
                {fac.free && (
                  <span className="px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-400 text-[10px] font-bold shrink-0">
                    FREE
                  </span>
                )}
              </li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  );
}
