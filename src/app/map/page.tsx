"use client";

import React, { Suspense, useCallback, useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { useSearchParams } from "next/navigation";
import {
  LocateFixed,
  Navigation,
  Satellite,
  Map as MapIcon,
  Volume2,
  ExternalLink,
  ArrowUp,
  ArrowLeft,
  ArrowRight,
  Flag,
  Sparkles,
} from "lucide-react";
import { INDIAN_TEMPLES, getTempleBySlug, calculateDistanceKm } from "@/data/temples";
import { useApp } from "@/context/AppContext";
import { speakText } from "@/lib/voice";

const SatelliteMapCanvas = dynamic(() => import("@/components/SatelliteMapCanvas"), {
  ssr: false,
  loading: () => (
    <div className="w-full h-[440px] rounded-2xl glass-strong flex items-center justify-center text-amber-500 font-bold">
      Loading Live Satellite Imagery...
    </div>
  ),
});

interface SimpleStep {
  instruction: string;
  distanceMeters: number;
  direction: "left" | "right" | "straight" | "arrive";
}

function MapPageContent() {
  const params = useSearchParams();
  const initialSlug = params.get("temple") || INDIAN_TEMPLES[0].slug;
  const initialLat = params.get("lat");
  const initialLng = params.get("lng");
  const initialLabel = params.get("label");

  const { lang, t, userLocation, locationLoading, locationError, requestLocation } = useApp();

  const [selectedSlug, setSelectedSlug] = useState(initialSlug);
  const selectedTemple = getTempleBySlug(selectedSlug) || INDIAN_TEMPLES[0];

  const [target, setTarget] = useState<{ lat: number; lng: number; label: string }>({
    lat: initialLat ? Number(initialLat) : selectedTemple.lat,
    lng: initialLng ? Number(initialLng) : selectedTemple.lng,
    label: initialLabel || selectedTemple.name,
  });

  const [mapMode, setMapMode] = useState<"satellite" | "street">("satellite");
  const [routeCoords, setRouteCoords] = useState<[number, number][]>([]);
  const [routeSteps, setRouteSteps] = useState<SimpleStep[]>([]);
  const [routeSummary, setRouteSummary] = useState<{ km: number; mins: number } | null>(null);
  const [routingLoading, setRoutingLoading] = useState(false);

  // Sync temple selection
  const handleTempleChange = (slug: string) => {
    setSelectedSlug(slug);
    const next = getTempleBySlug(slug) || INDIAN_TEMPLES[0];
    setTarget({ lat: next.lat, lng: next.lng, label: next.name });
    setRouteCoords([]);
    setRouteSteps([]);
    setRouteSummary(null);
  };

  const handleSelectDestination = useCallback((lat: number, lng: number, label: string) => {
    setTarget({ lat, lng, label });
    setRouteCoords([]);
    setRouteSteps([]);
    setRouteSummary(null);
  }, []);

  // Fetch real live road route via OSRM when user has GPS & taps Show Live Route
  const fetchLiveRoute = useCallback(async () => {
    if (!userLocation) {
      requestLocation();
      return;
    }
    setRoutingLoading(true);
    try {
      const url = `https://router.project-osrm.org/route/v1/driving/${userLocation.lng},${userLocation.lat};${target.lng},${target.lat}?overview=full&geometries=geojson&steps=true`;
      const res = await fetch(url);
      if (!res.ok) throw new Error("Routing unavailable");
      const data = await res.json();
      const route = data?.routes?.[0];
      if (route?.geometry?.coordinates) {
        const coords: [number, number][] = route.geometry.coordinates.map((pt: [number, number]) => [pt[1], pt[0]]);
        setRouteCoords(coords);
        setRouteSummary({
          km: Math.round((route.distance / 1000) * 10) / 10,
          mins: Math.max(1, Math.round(route.duration / 60)),
        });

        const rawSteps = route.legs?.[0]?.steps || [];
        const parsed: SimpleStep[] = rawSteps.slice(0, 8).map(
          (st: { maneuver?: { modifier?: string; type?: string }; name?: string; distance?: number }) => {
            const mod = (st.maneuver?.modifier || "").toLowerCase();
            const type = (st.maneuver?.type || "").toLowerCase();
            let direction: SimpleStep["direction"] = "straight";
            let action = "Go straight";
            if (type === "arrive") {
              direction = "arrive";
              action = `Arrived at ${target.label}`;
            } else if (mod.includes("left")) {
              direction = "left";
              action = "Turn LEFT";
            } else if (mod.includes("right")) {
              direction = "right";
              action = "Turn RIGHT";
            }
            const road = st.name ? ` onto ${st.name}` : "";
            return {
              instruction: `${action}${road}`,
              distanceMeters: Math.round(st.distance || 0),
              direction,
            };
          }
        );
        setRouteSteps(parsed);
      } else {
        // Fallback straight line if ocean/remote mountain
        setRouteCoords([
          [userLocation.lat, userLocation.lng],
          [target.lat, target.lng],
        ]);
        const straightKm = calculateDistanceKm(userLocation.lat, userLocation.lng, target.lat, target.lng);
        setRouteSummary({ km: straightKm, mins: Math.round((straightKm / 40) * 60) });
      }
    } catch {
      setRouteCoords([
        [userLocation.lat, userLocation.lng],
        [target.lat, target.lng],
      ]);
      const straightKm = calculateDistanceKm(userLocation.lat, userLocation.lng, target.lat, target.lng);
      setRouteSummary({ km: straightKm, mins: Math.round((straightKm / 40) * 60) });
    } finally {
      setRoutingLoading(false);
    }
  }, [userLocation, target, requestLocation]);

  useEffect(() => {
    if (userLocation && routeCoords.length === 0) {
      fetchLiveRoute();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [userLocation]);

  const googleMapsUrl = userLocation
    ? `https://www.google.com/maps/dir/?api=1&origin=${userLocation.lat},${userLocation.lng}&destination=${target.lat},${target.lng}&travelmode=driving`
    : `https://www.google.com/maps/search/?api=1&query=${target.lat},${target.lng}`;

  const speakSimpleDirections = () => {
    if (routeSteps.length > 0) {
      const spoken = `Directions to ${target.label}. Total distance ${routeSummary?.km} kilometers. ${routeSteps
        .slice(0, 5)
        .map((s, idx) => `Step ${idx + 1}: ${s.instruction}, for ${s.distanceMeters} meters.`)
        .join(" ")}`;
      speakText(spoken, lang);
    } else {
      speakText(
        `You are viewing ${target.label} on the real satellite map. Tap Use My Live GPS to draw the exact route from your location, or tap Open Google Maps for voice turn-by-turn navigation.`,
        lang
      );
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 space-y-6">
      {/* Map Controls Header */}
      <section className="glass-card rounded-3xl p-5 sm:p-7 space-y-5">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-amber-500">
              <Satellite className="w-4 h-4" /> Real High-Res Satellite Map &amp; Visual Voice GPS
            </span>
            <h1 className="text-2xl sm:text-3xl font-serif font-bold gold-gradient-text mt-1">
              {target.label}
            </h1>
            <p className="text-xs sm:text-sm text-secondary-adaptive mt-0.5">
              Easy visual icons + big directional arrows + spoken directions so every pilgrim can navigate effortlessly.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setMapMode("satellite")}
              className={`px-4 py-2.5 rounded-2xl text-xs sm:text-sm font-bold inline-flex items-center gap-1.5 cursor-pointer transition ${
                mapMode === "satellite" ? "saffron-btn text-white" : "glass-pill text-secondary-adaptive"
              }`}
            >
              <Satellite className="w-4 h-4" /> {t.satelliteView}
            </button>
            <button
              type="button"
              onClick={() => setMapMode("street")}
              className={`px-4 py-2.5 rounded-2xl text-xs sm:text-sm font-bold inline-flex items-center gap-1.5 cursor-pointer transition ${
                mapMode === "street" ? "saffron-btn text-white" : "glass-pill text-secondary-adaptive"
              }`}
            >
              <MapIcon className="w-4 h-4" /> {t.streetView}
            </button>
          </div>
        </div>

        {/* Temple Selector + Live GPS + Speak Directions */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
          <select
            aria-label="Choose Temple"
            value={selectedSlug}
            onChange={(e) => handleTempleChange(e.target.value)}
            className="md:col-span-4 input-glass rounded-2xl px-4 py-3 text-sm font-bold outline-none cursor-pointer"
          >
            {INDIAN_TEMPLES.map((item) => (
              <option key={item.slug} value={item.slug} className="bg-slate-900 text-white">
                🛕 {item.localizedNames[lang]?.split(",")[0] || item.shortName} ({item.state})
              </option>
            ))}
          </select>

          <button
            type="button"
            onClick={userLocation ? fetchLiveRoute : requestLocation}
            className="md:col-span-3 saffron-btn py-3 px-4 rounded-2xl text-sm font-bold inline-flex items-center justify-center gap-2 cursor-pointer"
          >
            <LocateFixed className="w-4 h-4" />
            <span>
              {locationLoading || routingLoading
                ? "Finding Route..."
                : userLocation
                ? t.startNavigation
                : t.detectMyLocation}
            </span>
          </button>

          <button
            type="button"
            onClick={speakSimpleDirections}
            className="md:col-span-2 glass-strong py-3 px-4 rounded-2xl text-sm font-bold text-amber-500 hover:border-amber-400 inline-flex items-center justify-center gap-2 cursor-pointer"
          >
            <Volume2 className="w-4 h-4" />
            <span>{t.speakDirections}</span>
          </button>

          <a
            href={googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="md:col-span-3 glass-pill py-3 px-4 rounded-2xl text-sm font-bold text-primary-adaptive hover:border-emerald-400 inline-flex items-center justify-center gap-2"
          >
            <ExternalLink className="w-4 h-4 text-emerald-400" />
            <span>{t.openGoogleMaps}</span>
          </a>
        </div>

        {locationError && (
          <p className="text-xs text-amber-400">
            GPS Notice: {locationError}. Allow browser location permission to draw a live route from your exact position.
          </p>
        )}
      </section>

      {/* Visual Legend for Educated & Uneducated Pilgrims */}
      <div className="flex flex-wrap items-center gap-2 text-xs font-bold">
        <span className="glass-pill px-3 py-1.5 rounded-full">📍 You (Live GPS)</span>
        <span className="glass-pill px-3 py-1.5 rounded-full">🛕 Main Temple</span>
        <span className="glass-pill px-3 py-1.5 rounded-full">✨ Shastra Must-Visit Stop</span>
        <span className="glass-pill px-3 py-1.5 rounded-full">🍛 Free Annaprasadam</span>
        <span className="glass-pill px-3 py-1.5 rounded-full">🚌 Free Bus / Shuttle</span>
        <span className="glass-pill px-3 py-1.5 rounded-full">🏥 Medical Aid</span>
      </div>

      {/* Interactive Satellite Map + Visual Direction Sidebar */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-8 glass-card rounded-3xl p-3">
          <SatelliteMapCanvas
            mode={mapMode}
            selectedTemple={selectedTemple}
            targetPoint={target}
            userLocation={userLocation}
            routeCoords={routeCoords}
            onSelectDestination={handleSelectDestination}
          />
        </div>

        <div className="lg:col-span-4 space-y-4">
          {/* Distance & Simple Visual Arrows (Uneducated-Friendly!) */}
          <div className="glass-card rounded-3xl p-5 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-serif font-bold text-primary-adaptive inline-flex items-center gap-2">
                <Navigation className="w-5 h-5 text-amber-500" /> Simple Visual Route
              </h2>
              {routeSummary && (
                <span className="px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-400 text-xs font-bold">
                  {routeSummary.km} km · ~{routeSummary.mins} min
                </span>
              )}
            </div>

            {routeSteps.length > 0 ? (
              <ol className="space-y-2.5 max-h-[260px] overflow-y-auto pr-1">
                {routeSteps.map((step, idx) => (
                  <li key={idx} className="glass-strong rounded-2xl p-3 flex items-center gap-3">
                    <span className="w-10 h-10 rounded-xl saffron-btn flex items-center justify-center shrink-0">
                      {step.direction === "left" ? (
                        <ArrowLeft className="w-5 h-5" />
                      ) : step.direction === "right" ? (
                        <ArrowRight className="w-5 h-5" />
                      ) : step.direction === "arrive" ? (
                        <Flag className="w-5 h-5" />
                      ) : (
                        <ArrowUp className="w-5 h-5" />
                      )}
                    </span>
                    <div>
                      <p className="text-sm font-bold text-primary-adaptive">{step.instruction}</p>
                      {step.distanceMeters > 0 && (
                        <p className="text-xs text-muted-adaptive">{step.distanceMeters} m</p>
                      )}
                    </div>
                  </li>
                ))}
              </ol>
            ) : (
              <p className="text-xs text-secondary-adaptive leading-relaxed">
                Tap <strong>{t.detectMyLocation}</strong> above to get your exact GPS position and see easy visual arrow steps &amp; spoken directions straight to <strong>{target.label}</strong>!
              </p>
            )}
          </div>

          {/* Quick Tap Shastra Nearby Destinations on Satellite Map */}
          <div className="glass-card rounded-3xl p-5 space-y-3">
            <h3 className="text-base font-serif font-bold text-primary-adaptive inline-flex items-center gap-1.5">
              <Sparkles className="w-4 h-4 text-amber-500" /> Tap Any Shastra Stop to Route
            </h3>
            <div className="space-y-2">
              {selectedTemple.shastraCircuit.map((stop) => (
                <button
                  key={stop.id}
                  type="button"
                  onClick={() => handleSelectDestination(stop.lat, stop.lng, stop.name)}
                  className={`w-full text-left p-3 rounded-2xl transition cursor-pointer flex items-center justify-between gap-2 ${
                    target.label === stop.name
                      ? "saffron-btn text-white"
                      : "glass-pill hover:border-amber-400/60 text-primary-adaptive"
                  }`}
                >
                  <div>
                    <p className="text-xs font-bold">
                      {stop.order}. {stop.name}
                    </p>
                    <p className={`text-[10px] ${target.label === stop.name ? "text-amber-100" : "text-amber-500"}`}>
                      {stop.timingBadge} · {stop.distanceKm === 0 ? "Main Temple" : `${stop.distanceKm} km`}
                    </p>
                  </div>
                  <Navigation className="w-4 h-4 shrink-0" />
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function MapPage() {
  return (
    <Suspense fallback={<div className="p-10 text-center text-amber-500">Loading Satellite Map...</div>}>
      <MapPageContent />
    </Suspense>
  );
}
