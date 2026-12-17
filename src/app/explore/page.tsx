"use client";

import React, { Suspense, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Search, Mic, LocateFixed, Utensils, Users, Bus } from "lucide-react";
import { INDIAN_TEMPLES, IndianRegion, calculateDistanceKm } from "@/data/temples";
import { useApp } from "@/context/AppContext";
import { TempleCard } from "@/components/TempleCard";
import { AudioButton } from "@/components/AudioButton";
import { startVoiceRecognition } from "@/lib/voice";

function ExploreContent() {
  const params = useSearchParams();
  const initialQuery = params.get("q") || "";
  const initialFilter = params.get("filter") || "";

  const { lang, t, userLocation, requestLocation, locationLoading } = useApp();
  const [query, setQuery] = useState(initialQuery);
  const [region, setRegion] = useState<"ALL" | IndianRegion>("ALL");
  const [onlyAnnaprasadam, setOnlyAnnaprasadam] = useState(initialFilter === "annaprasadam");
  const [onlyFreeDarshan, setOnlyFreeDarshan] = useState(initialFilter === "free-darshan");
  const [onlyFreeBus, setOnlyFreeBus] = useState(false);
  const [listening, setListening] = useState(false);

  const handleVoice = () => {
    setListening(true);
    startVoiceRecognition(
      lang,
      (spoken) => setQuery(spoken),
      () => setListening(false),
      () => setListening(false)
    );
  };

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = INDIAN_TEMPLES.filter((temple) => {
      if (region !== "ALL" && temple.region !== region) return false;
      if (onlyAnnaprasadam && !temple.annaprasadam) return false;
      if (onlyFreeDarshan && !temple.freeDarshan) return false;
      if (onlyFreeBus && !temple.freeBus) return false;
      if (!q) return true;
      return (
        temple.name.toLowerCase().includes(q) ||
        temple.shortName.toLowerCase().includes(q) ||
        temple.city.toLowerCase().includes(q) ||
        temple.state.toLowerCase().includes(q) ||
        temple.deity.toLowerCase().includes(q) ||
        temple.tradition.toLowerCase().includes(q) ||
        Object.values(temple.localizedNames).some((n) => n.toLowerCase().includes(q))
      );
    });

    if (userLocation) {
      return [...list].sort(
        (a, b) =>
          calculateDistanceKm(userLocation.lat, userLocation.lng, a.lat, a.lng) -
          calculateDistanceKm(userLocation.lat, userLocation.lng, b.lat, b.lng)
      );
    }
    return list;
  }, [query, region, onlyAnnaprasadam, onlyFreeDarshan, onlyFreeBus, userLocation]);

  const regionPills: Array<{ id: "ALL" | IndianRegion; label: string }> = [
    { id: "ALL", label: t.allRegions },
    { id: "South India", label: t.southIndia },
    { id: "North India", label: t.northIndia },
    { id: "East India", label: t.eastIndia },
    { id: "West India", label: t.westIndia },
    { id: "Central India", label: t.centralIndia },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 sm:py-8 space-y-6">
      <div className="glass-card rounded-3xl p-5 sm:p-7 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="text-2xl sm:text-4xl font-serif font-bold gold-gradient-text">
              {t.exploreAllTemples}
            </h1>
            <p className="text-sm text-secondary-adaptive mt-1">
              {results.length} / {INDIAN_TEMPLES.length} Sacred Indian Temples
            </p>
          </div>
          <div className="flex items-center gap-2">
            <AudioButton
              text={`Explore all ${INDIAN_TEMPLES.length} famous temples across South, North, East, West, and Central India. Tap the microphone to search by speaking your temple name.`}
            />
            <button
              type="button"
              onClick={requestLocation}
              className="glass-pill px-3.5 py-2 rounded-full text-xs sm:text-sm font-bold text-primary-adaptive inline-flex items-center gap-1.5 cursor-pointer"
            >
              <LocateFixed className={`w-4 h-4 ${userLocation ? "text-emerald-400" : "text-amber-500"}`} />
              <span>{locationLoading ? "Locating..." : userLocation ? t.locationDetected : t.detectMyLocation}</span>
            </button>
          </div>
        </div>

        {/* Search input with Voice */}
        <div className="relative">
          <Search className="w-5 h-5 text-amber-500 absolute left-4 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t.searchPlaceholder}
            className="w-full input-glass rounded-2xl pl-12 pr-14 py-3.5 text-sm sm:text-base outline-none focus:ring-2 focus:ring-amber-500/60"
          />
          <button
            type="button"
            onClick={handleVoice}
            aria-label={t.voiceSearch}
            className={`absolute right-2.5 top-1/2 -translate-y-1/2 p-2.5 rounded-xl cursor-pointer transition ${
              listening ? "bg-rose-500 text-white animate-pulse" : "text-amber-500 hover:bg-amber-500/15"
            }`}
          >
            <Mic className="w-5 h-5" />
          </button>
        </div>

        {/* Region Tabs + Quick Service Filters */}
        <div className="flex flex-wrap items-center gap-2">
          {regionPills.map((p) => (
            <button
              key={p.id}
              type="button"
              onClick={() => setRegion(p.id)}
              className={`px-4 py-2 rounded-full text-xs sm:text-sm font-bold cursor-pointer transition ${
                region === p.id ? "saffron-btn text-white" : "glass-pill text-secondary-adaptive hover:text-amber-500"
              }`}
            >
              {p.label}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-2 pt-1">
          <button
            type="button"
            onClick={() => setOnlyFreeDarshan((v) => !v)}
            className={`px-3.5 py-1.5 rounded-full text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer transition ${
              onlyFreeDarshan ? "bg-amber-500 text-slate-950" : "glass-pill text-secondary-adaptive"
            }`}
          >
            <Users className="w-3.5 h-3.5" /> {t.freeDarshanAvailable}
          </button>
          <button
            type="button"
            onClick={() => setOnlyAnnaprasadam((v) => !v)}
            className={`px-3.5 py-1.5 rounded-full text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer transition ${
              onlyAnnaprasadam ? "bg-emerald-500 text-slate-950" : "glass-pill text-secondary-adaptive"
            }`}
          >
            <Utensils className="w-3.5 h-3.5" /> {t.annaprasadamFree}
          </button>
          <button
            type="button"
            onClick={() => setOnlyFreeBus((v) => !v)}
            className={`px-3.5 py-1.5 rounded-full text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer transition ${
              onlyFreeBus ? "bg-sky-500 text-slate-950" : "glass-pill text-secondary-adaptive"
            }`}
          >
            <Bus className="w-3.5 h-3.5" /> {t.freeBusAvailable}
          </button>
        </div>
      </div>

      {results.length === 0 ? (
        <div className="glass-card rounded-3xl p-10 text-center space-y-3">
          <p className="text-lg font-bold text-primary-adaptive">No matching temple found.</p>
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setRegion("ALL");
              setOnlyAnnaprasadam(false);
              setOnlyFreeDarshan(false);
              setOnlyFreeBus(false);
            }}
            className="saffron-btn px-5 py-2.5 rounded-2xl text-sm font-bold cursor-pointer"
          >
            Show All Temples
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {results.map((temple) => (
            <TempleCard key={temple.slug} temple={temple} />
          ))}
        </div>
      )}
    </div>
  );
}

export default function ExplorePage() {
  return (
    <Suspense fallback={<div className="max-w-7xl mx-auto p-10 text-center text-amber-500">Loading temples...</div>}>
      <ExploreContent />
    </Suspense>
  );
}
