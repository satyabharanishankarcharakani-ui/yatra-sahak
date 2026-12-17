"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Search,
  Mic,
  Camera,
  MapPin,
  Utensils,
  Clock,
  Sparkles,
  Navigation,
  Users,
  Volume2,
  ArrowRight,
  Compass,
  LocateFixed,
} from "lucide-react";
import { INDIAN_TEMPLES, IndianRegion, calculateDistanceKm } from "@/data/temples";
import { useApp } from "@/context/AppContext";
import { TempleSlideshow } from "@/components/TempleSlideshow";
import { TempleCard } from "@/components/TempleCard";
import { AudioButton } from "@/components/AudioButton";
import { SUPPORTED_LANGUAGES } from "@/i18n/translations";
import { startVoiceRecognition, speakText } from "@/lib/voice";

export default function HomePage() {
  const router = useRouter();
  const { lang, setLang, t, easyMode, userLocation, locationLoading, requestLocation } = useApp();
  const [query, setQuery] = useState("");
  const [selectedRegion, setSelectedRegion] = useState<"ALL" | IndianRegion>("ALL");
  const [listening, setListening] = useState(false);

  const handleVoiceSearch = () => {
    setListening(true);
    startVoiceRecognition(
      lang,
      (spoken) => {
        setQuery(spoken);
        router.push(`/explore?q=${encodeURIComponent(spoken)}`);
      },
      () => setListening(false),
      () => setListening(false)
    );
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    router.push(`/explore?q=${encodeURIComponent(query.trim())}`);
  };

  const filteredTemples = useMemo(() => {
    const base =
      selectedRegion === "ALL"
        ? INDIAN_TEMPLES
        : INDIAN_TEMPLES.filter((item) => item.region === selectedRegion);

    if (userLocation) {
      return [...base].sort(
        (a, b) =>
          calculateDistanceKm(userLocation.lat, userLocation.lng, a.lat, a.lng) -
          calculateDistanceKm(userLocation.lat, userLocation.lng, b.lat, b.lng)
      );
    }
    return base;
  }, [selectedRegion, userLocation]);

  const quickActions = [
    { href: "/map", label: t.quickNearby, icon: MapPin, color: "text-amber-400" },
    { href: "/explore?filter=free-darshan", label: t.quickFreeDarshan, icon: Users, color: "text-orange-400" },
    { href: "/explore?filter=annaprasadam", label: t.quickAnnaprasadam, icon: Utensils, color: "text-emerald-400" },
    { href: "/explore", label: t.quickDarshanTimings, icon: Clock, color: "text-yellow-400" },
    { href: "/temple-lens", label: t.quickShastraGuide, icon: Sparkles, color: "text-sky-400" },
    { href: "/map", label: t.quickRouteGuide, icon: Navigation, color: "text-rose-400" },
  ];

  const regionPills: Array<{ id: "ALL" | IndianRegion; label: string }> = [
    { id: "ALL", label: t.allRegions },
    { id: "South India", label: t.southIndia },
    { id: "North India", label: t.northIndia },
    { id: "East India", label: t.eastIndia },
    { id: "West India", label: t.westIndia },
    { id: "Central India", label: t.centralIndia },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 sm:py-8 space-y-12">
      {/* HERO GLASS PANEL */}
      <section className="glass-card rounded-3xl p-5 sm:p-8 lg:p-10 relative overflow-hidden">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-4 max-w-2xl">
            <div className="flex flex-wrap items-center gap-2">
              <span className="glass-pill px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-bold text-amber-500">
                🙏 {t.heroGreeting}
              </span>
              <AudioButton text={`${t.heroGreeting}. ${t.heroTitle}. ${t.heroSubtitle}`} />
            </div>

            <h1 className={`font-serif font-bold tracking-tight leading-tight ${easyMode ? "text-3xl sm:text-5xl" : "text-2xl sm:text-4xl lg:text-5xl"}`}>
              <span className="gold-gradient-text">{t.heroTitle}</span>
            </h1>

            <p className={`text-secondary-adaptive leading-relaxed ${easyMode ? "text-base sm:text-lg" : "text-sm sm:text-base"}`}>
              {t.heroSubtitle}
            </p>

            {/* Search Bar with Voice Mic & Saffron Arrow (inspired by mockup) */}
            <form onSubmit={handleSearchSubmit} className="flex items-center gap-2 pt-1">
              <div className="relative flex-1">
                <Search className="w-5 h-5 text-amber-500 absolute left-4 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder={t.searchPlaceholder}
                  className="w-full input-glass rounded-2xl pl-12 pr-12 py-3.5 text-sm sm:text-base outline-none focus:ring-2 focus:ring-amber-500/60 transition"
                />
                <button
                  type="button"
                  onClick={handleVoiceSearch}
                  aria-label={t.voiceSearch}
                  title={t.voiceSearch}
                  className={`absolute right-2.5 top-1/2 -translate-y-1/2 p-2 rounded-xl transition cursor-pointer ${
                    listening
                      ? "bg-rose-500 text-white animate-pulse"
                      : "text-amber-500 hover:bg-amber-500/15"
                  }`}
                >
                  <Mic className="w-5 h-5" />
                </button>
              </div>
              <button
                type="submit"
                aria-label="Search Temples"
                className="saffron-btn h-[52px] px-5 rounded-2xl font-bold flex items-center justify-center shrink-0 cursor-pointer"
              >
                <ArrowRight className="w-5 h-5" />
              </button>
            </form>

            {/* Primary Big Visual Action Buttons for Educated & Uneducated Pilgrims */}
            <div className="flex flex-wrap items-center gap-2.5 pt-1">
              <Link
                href="/temple-lens"
                className="saffron-btn px-4 py-3 rounded-2xl text-xs sm:text-sm font-bold inline-flex items-center gap-2"
              >
                <Camera className="w-4 h-4" />
                <span>{t.scanPhotoCta}</span>
              </Link>
              <button
                type="button"
                onClick={requestLocation}
                className="glass-pill px-4 py-3 rounded-2xl text-xs sm:text-sm font-bold text-primary-adaptive hover:border-amber-400/60 inline-flex items-center gap-2 transition cursor-pointer"
              >
                <LocateFixed className={`w-4 h-4 ${userLocation ? "text-emerald-400" : "text-amber-500"}`} />
                <span>
                  {locationLoading
                    ? "Locating..."
                    : userLocation
                    ? t.locationDetected
                    : t.detectMyLocation}
                </span>
              </button>
            </div>
          </div>

          {/* 6 Iconic Glass Quick-Action Tiles (directly inspired by the reference mockup!) */}
          <div className="grid grid-cols-3 gap-2.5 sm:gap-3 lg:w-[370px] shrink-0">
            {quickActions.map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.label}
                  href={item.href}
                  className="glass-strong rounded-2xl p-3.5 sm:p-4 flex flex-col items-center justify-center text-center gap-2 hover:border-amber-400/70 hover:-translate-y-0.5 transition min-h-[104px]"
                >
                  <span className="w-11 h-11 rounded-2xl bg-amber-500/15 border border-amber-400/30 flex items-center justify-center">
                    <Icon className={`w-5 h-5 ${item.color}`} />
                  </span>
                  <span className={`font-bold text-primary-adaptive leading-tight ${easyMode ? "text-sm" : "text-xs"}`}>
                    {item.label}
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* AUTO-ROLLING INDIA FAMOUS TEMPLES SLIDESHOW (Req 3) */}
      <TempleSlideshow />

      {/* CAMERA PHOTO + SHASTRA MUST-VISIT SPOTLIGHT BANNER (Req 3 & Req 9) */}
      <section className="glass-card rounded-3xl p-6 sm:p-8 border-amber-400/35 relative overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          <div className="lg:col-span-8 space-y-3">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/20 text-amber-400 text-xs font-bold">
              <Camera className="w-3.5 h-3.5" /> TempleLens + Shastra & Hindu Dharma Guide
            </span>
            <h2 className="text-2xl sm:text-3xl font-serif font-bold text-primary-adaptive">
              {t.lensTitle}
            </h2>
            <p className="text-sm sm:text-base text-secondary-adaptive leading-relaxed">
              {t.lensSubtitle}
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <Link
                href="/temple-lens"
                className="saffron-btn px-5 py-3 rounded-2xl text-sm font-bold inline-flex items-center gap-2"
              >
                <Camera className="w-4 h-4" />
                <span>{t.takePhotoBtn}</span>
              </Link>
              <Link
                href="/map"
                className="glass-pill px-5 py-3 rounded-2xl text-sm font-bold text-primary-adaptive hover:border-amber-400/60 inline-flex items-center gap-2 transition"
              >
                <Compass className="w-4 h-4 text-amber-500" />
                <span>{t.satelliteView}</span>
              </Link>
            </div>
          </div>

          <div className="lg:col-span-4 glass-strong rounded-2xl p-4 space-y-2.5">
            <p className="text-xs font-bold uppercase tracking-wider text-amber-500">
              Example Shastra Flow (Tirumala)
            </p>
            <ol className="space-y-2 text-xs text-secondary-adaptive">
              <li className="flex items-start gap-2">
                <span className="w-5 h-5 rounded-full bg-amber-500 text-slate-950 font-bold flex items-center justify-center shrink-0">1</span>
                <span><strong>Sri Bhu Varaha Swamy</strong> — Must visit FIRST per Varaha Purana</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="w-5 h-5 rounded-full bg-orange-500 text-white font-bold flex items-center justify-center shrink-0">2</span>
                <span><strong>Sri Venkateswara Swamy</strong> — Main Sanctum Darshan</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="w-5 h-5 rounded-full bg-emerald-500 text-slate-950 font-bold flex items-center justify-center shrink-0">3</span>
                <span><strong>Akasa Ganga &amp; Papavinasanam</strong> — Sacred Hill Theerthams</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="w-5 h-5 rounded-full bg-sky-500 text-slate-950 font-bold flex items-center justify-center shrink-0">4</span>
                <span><strong>Sri Padmavathi Ammavaru (Tiruchanoor)</strong> — Completes the Yatra!</span>
              </li>
            </ol>
          </div>
        </div>
      </section>

      {/* ALL FAMOUS TEMPLES OF INDIA DIRECTORY */}
      <section className="space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
          <div>
            <h2 className="text-2xl sm:text-3xl font-serif font-bold text-primary-adaptive">
              {t.exploreAllTemples}
            </h2>
            <p className="text-sm text-muted-adaptive">
              {INDIAN_TEMPLES.length} Sacred Shrines · Char Dham · Jyotirlingas · Shakti Peethas · Divya Desams
            </p>
          </div>
          <Link
            href="/explore"
            className="text-sm font-bold text-amber-500 hover:underline inline-flex items-center gap-1"
          >
            <span>{t.exploreAllTemples}</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Region Filter Pills (matching mockup's All / South India / North India pills) */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1">
          {regionPills.map((pill) => {
            const active = selectedRegion === pill.id;
            return (
              <button
                key={pill.id}
                type="button"
                onClick={() => setSelectedRegion(pill.id)}
                className={`px-4 py-2 rounded-full text-xs sm:text-sm font-bold whitespace-nowrap transition cursor-pointer ${
                  active
                    ? "saffron-btn text-white"
                    : "glass-pill text-secondary-adaptive hover:text-amber-500"
                }`}
              >
                {pill.label}
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredTemples.slice(0, 9).map((temple) => (
            <TempleCard key={temple.slug} temple={temple} />
          ))}
        </div>

        <div className="text-center pt-2">
          <Link
            href="/explore"
            className="inline-flex items-center gap-2 glass-strong px-6 py-3 rounded-2xl text-sm font-bold text-amber-500 hover:border-amber-400 transition"
          >
            <span>{t.exploreAllTemples} ({INDIAN_TEMPLES.length})</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      {/* MULTILINGUAL VOICE AI & UNEDUCATED-FRIENDLY SECTION (Req 5, 10, 11) */}
      <section className="glass-card rounded-3xl p-6 sm:p-8 space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1.5">
            <h2 className="text-2xl sm:text-3xl font-serif font-bold text-primary-adaptive">
              {t.assistantTitle}
            </h2>
            <p className="text-sm text-secondary-adaptive max-w-2xl">{t.assistantSubtitle}</p>
          </div>
          <div className="flex flex-wrap gap-2.5">
            <button
              type="button"
              onClick={() => speakText(t.howToUseSpeech, lang)}
              className="saffron-btn px-5 py-3 rounded-2xl text-sm font-bold inline-flex items-center gap-2 cursor-pointer"
            >
              <Volume2 className="w-4 h-4" />
              <span>{t.appVoiceTutorBtn}</span>
            </button>
            <Link
              href="/assistant"
              className="glass-pill px-5 py-3 rounded-2xl text-sm font-bold text-primary-adaptive hover:border-amber-400/60 inline-flex items-center gap-2"
            >
              <Mic className="w-4 h-4 text-amber-500" />
              <span>{t.tapToSpeak}</span>
            </Link>
          </div>
        </div>

        {/* 10 Indian Languages Interactive Selector Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5">
          {SUPPORTED_LANGUAGES.map((item) => {
            const active = lang === item.code;
            return (
              <button
                key={item.code}
                type="button"
                onClick={() => setLang(item.code)}
                className={`p-3 rounded-2xl text-left transition cursor-pointer ${
                  active
                    ? "saffron-btn text-white"
                    : "glass-pill hover:border-amber-400/60 text-primary-adaptive"
                }`}
              >
                <p className="text-base font-bold">{item.nativeName}</p>
                <p className={`text-xs ${active ? "text-amber-100" : "text-muted-adaptive"}`}>
                  {item.name}
                </p>
              </button>
            );
          })}
        </div>
      </section>
    </div>
  );
}
