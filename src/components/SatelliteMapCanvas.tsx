"use client";

import React, { useEffect, useRef } from "react";
import L from "leaflet";
import { Temple } from "@/data/temples";

export interface RoutePoint {
  lat: number;
  lng: number;
}

interface SatelliteMapCanvasProps {
  mode: "satellite" | "street";
  selectedTemple: Temple;
  targetPoint: { lat: number; lng: number; label: string };
  userLocation: { lat: number; lng: number } | null;
  routeCoords: [number, number][];
  onSelectDestination: (lat: number, lng: number, label: string) => void;
}

export default function SatelliteMapCanvas({
  mode,
  selectedTemple,
  targetPoint,
  userLocation,
  routeCoords,
  onSelectDestination,
}: SatelliteMapCanvasProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<L.Map | null>(null);
  const tileGroupRef = useRef<L.LayerGroup | null>(null);
  const markerGroupRef = useRef<L.LayerGroup | null>(null);
  const routeLayerRef = useRef<L.Polyline | null>(null);

  // Initialize Leaflet map once
  useEffect(() => {
    if (!containerRef.current || mapRef.current) return;

    const map = L.map(containerRef.current, {
      center: [targetPoint.lat, targetPoint.lng],
      zoom: 15,
      zoomControl: true,
    });

    tileGroupRef.current = L.layerGroup().addTo(map);
    markerGroupRef.current = L.layerGroup().addTo(map);
    mapRef.current = map;

    return () => {
      map.remove();
      mapRef.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Switch real Satellite vs Street tile layers
  useEffect(() => {
    const group = tileGroupRef.current;
    if (!group) return;
    group.clearLayers();

    if (mode === "satellite") {
      // Real High-Resolution Esri World Imagery Satellite View + Hybrid Place Labels
      L.tileLayer(
        "https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}",
        {
          attribution: "Tiles &copy; Esri World Imagery",
          maxZoom: 19,
        }
      ).addTo(group);
      L.tileLayer(
        "https://server.arcgisonline.com/ArcGIS/rest/services/Reference/World_Boundaries_and_Places/MapServer/tile/{z}/{y}/{x}",
        {
          maxZoom: 19,
          opacity: 0.9,
        }
      ).addTo(group);
    } else {
      L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
        attribution: "&copy; OpenStreetMap contributors",
        maxZoom: 19,
      }).addTo(group);
    }
  }, [mode]);

  // Render Markers (Main Temple, Shastra Must-Visit Stops, Facilities, and Live User GPS)
  useEffect(() => {
    const map = mapRef.current;
    const group = markerGroupRef.current;
    if (!map || !group) return;

    group.clearLayers();

    const makeIcon = (emoji: string, bg: string, ring: string) =>
      L.divIcon({
        className: "ys-custom-pin",
        html: `<div style="width:38px;height:38px;border-radius:9999px;background:${bg};border:3px solid ${ring};display:flex;align-items:center;justify-content:center;font-size:18px;box-shadow:0 6px 18px rgba(0,0,0,0.45);">${emoji}</div>`,
        iconSize: [38, 38],
        iconAnchor: [19, 19],
      });

    // Main Temple Marker
    const mainMarker = L.marker([selectedTemple.lat, selectedTemple.lng], {
      icon: makeIcon("🛕", "#ea580c", "#fef08a"),
    })
      .addTo(group)
      .bindPopup(
        `<div style="min-width:170px"><strong>${selectedTemple.name}</strong><br/><span style="font-size:12px">${selectedTemple.darshanTimings}</span></div>`
      );
    mainMarker.on("click", () => onSelectDestination(selectedTemple.lat, selectedTemple.lng, selectedTemple.name));

    // Shastra Must-Visit Stops around the Temple
    selectedTemple.shastraCircuit.forEach((stop) => {
      if (stop.distanceKm === 0) return;
      const m = L.marker([stop.lat, stop.lng], {
        icon: makeIcon("✨", "#1e1b4b", "#fbbf24"),
      })
        .addTo(group)
        .bindPopup(
          `<div style="min-width:180px"><strong>Step ${stop.order}: ${stop.name}</strong><br/><span style="font-size:11px;color:#b45309">${stop.timingBadge}</span><br/><span style="font-size:11px">${stop.timings}</span></div>`
        );
      m.on("click", () => onSelectDestination(stop.lat, stop.lng, stop.name));
    });

    // Pilgrim Facilities (Annaprasadam, Free Bus, Medical)
    selectedTemple.facilities.forEach((fac) => {
      const emoji =
        fac.type === "annaprasadam"
          ? "🍛"
          : fac.type === "bus"
          ? "🚌"
          : fac.type === "medical"
          ? "🏥"
          : fac.type === "stay"
          ? "🛌"
          : "💧";
      const fm = L.marker([fac.lat, fac.lng], {
        icon: makeIcon(emoji, "#065f46", "#6ee7b7"),
      })
        .addTo(group)
        .bindPopup(
          `<div style="min-width:170px"><strong>${fac.name}</strong><br/><span style="font-size:11px">${fac.details}</span></div>`
        );
      fm.on("click", () => onSelectDestination(fac.lat, fac.lng, fac.name));
    });

    // Live User GPS Marker
    if (userLocation) {
      L.marker([userLocation.lat, userLocation.lng], {
        icon: makeIcon("📍", "#0284c7", "#ffffff"),
      })
        .addTo(group)
        .bindPopup("<strong>You Are Here (Live GPS)</strong>");
    }

    // Center smoothly on destination or fit route
    if (routeCoords.length < 2) {
      map.setView([targetPoint.lat, targetPoint.lng], 15, { animate: true });
    }
  }, [selectedTemple, targetPoint, userLocation, routeCoords.length, onSelectDestination]);

  // Draw Live Route Polyline
  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;

    if (routeLayerRef.current) {
      routeLayerRef.current.remove();
      routeLayerRef.current = null;
    }

    if (routeCoords.length >= 2) {
      const poly = L.polyline(routeCoords, {
        color: "#fbbf24",
        weight: 6,
        opacity: 0.95,
        dashArray: undefined,
      }).addTo(map);
      routeLayerRef.current = poly;
      map.fitBounds(poly.getBounds(), { padding: [50, 50], maxZoom: 16 });
    }
  }, [routeCoords]);

  return <div ref={containerRef} className="w-full h-[420px] sm:h-[520px] rounded-2xl overflow-hidden" />;
}
