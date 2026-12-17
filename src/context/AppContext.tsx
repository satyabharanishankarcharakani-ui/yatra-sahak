"use client";

import React, { createContext, useContext, useEffect, useState, useCallback, useRef } from "react";
import { onAuthStateChanged, User } from "firebase/auth";
import {
  auth,
  isFirebaseConfigured,
  fetchRealUserData,
  toggleSavedTempleInFirestore,
  saveScanToFirestore,
  saveYatraNoteToFirestore,
  updateUserPreferencesInFirestore,
  RealUserData,
  RealScanRecord,
  RealYatraNote,
} from "@/lib/firebase";
import { LanguageCode, TRANSLATIONS, TranslationDictionary } from "@/i18n/translations";

export type ThemeMode = "dark" | "light";

interface UserLocation {
  lat: number;
  lng: number;
  accuracy?: number;
}

interface AppContextValue {
  theme: ThemeMode;
  toggleTheme: () => void;
  setTheme: (mode: ThemeMode) => void;
  lang: LanguageCode;
  setLang: (code: LanguageCode) => void;
  t: TranslationDictionary;
  easyMode: boolean;
  toggleEasyMode: () => void;
  userLocation: UserLocation | null;
  locationLoading: boolean;
  locationError: string | null;
  requestLocation: () => void;
  user: User | null;
  authLoading: boolean;
  isFirebaseReady: boolean;
  userData: RealUserData | null;
  refreshUserData: () => Promise<void>;
  toggleSaveTemple: (slug: string) => Promise<{ ok: boolean; requiresAuth?: boolean }>;
  recordScan: (scan: RealScanRecord) => Promise<void>;
  addYatraNote: (note: RealYatraNote) => Promise<void>;
  translateText: (englishText: string) => Promise<string>;
}

const AppContext = createContext<AppContextValue | null>(null);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [theme, setThemeState] = useState<ThemeMode>("dark");
  const [lang, setLangState] = useState<LanguageCode>("en");
  const [easyMode, setEasyMode] = useState<boolean>(false);
  const [userLocation, setUserLocation] = useState<UserLocation | null>(null);
  const [locationLoading, setLocationLoading] = useState<boolean>(false);
  const [locationError, setLocationError] = useState<string | null>(null);

  const [user, setUser] = useState<User | null>(null);
  const [authLoading, setAuthLoading] = useState<boolean>(isFirebaseConfigured);
  const [userData, setUserData] = useState<RealUserData | null>(null);

  const translationCache = useRef<Map<string, string>>(new Map());

  // Load saved UI preferences (theme, language, easyMode)
  useEffect(() => {
    try {
      const savedTheme = localStorage.getItem("ys_theme") as ThemeMode | null;
      if (savedTheme === "dark" || savedTheme === "light") {
        setThemeState(savedTheme);
      }
      const savedLang = localStorage.getItem("ys_lang") as LanguageCode | null;
      if (savedLang && savedLang in TRANSLATIONS) {
        setLangState(savedLang);
      }
      const savedEasy = localStorage.getItem("ys_easy_mode");
      if (savedEasy === "true") {
        setEasyMode(true);
      }
    } catch {
      // ignore storage restrictions
    }
  }, []);

  // Apply theme & language to document element
  useEffect(() => {
    const root = document.documentElement;
    root.classList.remove("dark", "light");
    root.classList.add(theme);
    root.setAttribute("data-theme", theme);
    root.lang = lang;
    try {
      localStorage.setItem("ys_theme", theme);
      localStorage.setItem("ys_lang", lang);
      localStorage.setItem("ys_easy_mode", String(easyMode));
    } catch {
      // ignore
    }
  }, [theme, lang, easyMode]);

  const refreshUserData = useCallback(async () => {
    if (!user) {
      setUserData(null);
      return;
    }
    const data = await fetchRealUserData(user.uid);
    setUserData(data);
  }, [user]);

  // Listen to real Firebase Auth state — ZERO fake/demo user data
  useEffect(() => {
    if (!auth) {
      setAuthLoading(false);
      return;
    }
    const unsub = onAuthStateChanged(auth, async (firebaseUser) => {
      setUser(firebaseUser);
      if (firebaseUser) {
        try {
          const data = await fetchRealUserData(firebaseUser.uid);
          setUserData(data);
          if (data?.preferredLanguage && data.preferredLanguage in TRANSLATIONS) {
            setLangState(data.preferredLanguage as LanguageCode);
          }
          if (data?.preferredTheme === "dark" || data?.preferredTheme === "light") {
            setThemeState(data.preferredTheme);
          }
        } catch {
          setUserData(null);
        }
      } else {
        setUserData(null);
      }
      setAuthLoading(false);
    });
    return () => unsub();
  }, []);

  const setTheme = useCallback(
    (mode: ThemeMode) => {
      setThemeState(mode);
      if (user) {
        updateUserPreferencesInFirestore(user.uid, { preferredTheme: mode }).catch(() => {});
      }
    },
    [user]
  );

  const toggleTheme = useCallback(() => {
    setTheme(theme === "dark" ? "light" : "dark");
  }, [theme, setTheme]);

  const setLang = useCallback(
    (code: LanguageCode) => {
      setLangState(code);
      if (user) {
        updateUserPreferencesInFirestore(user.uid, { preferredLanguage: code }).catch(() => {});
      }
    },
    [user]
  );

  const toggleEasyMode = useCallback(() => {
    setEasyMode((prev) => !prev);
  }, []);

  const requestLocation = useCallback(() => {
    if (typeof window === "undefined" || !("geolocation" in navigator)) {
      setLocationError("GPS geolocation is not available on this device.");
      return;
    }
    setLocationLoading(true);
    setLocationError(null);
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setUserLocation({
          lat: pos.coords.latitude,
          lng: pos.coords.longitude,
          accuracy: pos.coords.accuracy,
        });
        setLocationLoading(false);
      },
      (err) => {
        setLocationError(err.message || "Location permission was denied.");
        setLocationLoading(false);
      },
      { enableHighAccuracy: true, timeout: 12000, maximumAge: 60000 }
    );
  }, []);

  const toggleSaveTemple = useCallback(
    async (slug: string): Promise<{ ok: boolean; requiresAuth?: boolean }> => {
      if (!user) {
        return { ok: false, requiresAuth: true };
      }
      const currentlySaved = userData?.savedTempleSlugs?.includes(slug) ?? false;
      await toggleSavedTempleInFirestore(user.uid, slug, currentlySaved);
      setUserData((prev) => {
        if (!prev) return prev;
        const nextSlugs = currentlySaved
          ? prev.savedTempleSlugs.filter((s) => s !== slug)
          : [...prev.savedTempleSlugs, slug];
        return { ...prev, savedTempleSlugs: nextSlugs };
      });
      return { ok: true };
    },
    [user, userData]
  );

  const recordScan = useCallback(
    async (scan: RealScanRecord) => {
      if (!user) return;
      await saveScanToFirestore(user.uid, scan);
      setUserData((prev) => (prev ? { ...prev, recentScans: [scan, ...prev.recentScans] } : prev));
    },
    [user]
  );

  const addYatraNote = useCallback(
    async (note: RealYatraNote) => {
      if (!user) return;
      await saveYatraNoteToFirestore(user.uid, note);
      setUserData((prev) => (prev ? { ...prev, yatraNotes: [note, ...prev.yatraNotes] } : prev));
    },
    [user]
  );

  const translateText = useCallback(
    async (englishText: string): Promise<string> => {
      if (!englishText || lang === "en") return englishText;
      const key = `${lang}::${englishText}`;
      const cached = translationCache.current.get(key);
      if (cached) return cached;
      try {
        const res = await fetch("/api/translate", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ text: englishText, targetLang: lang }),
        });
        if (!res.ok) return englishText;
        const data = await res.json();
        const translated = typeof data.translated === "string" && data.translated.trim() ? data.translated : englishText;
        translationCache.current.set(key, translated);
        return translated;
      } catch {
        return englishText;
      }
    },
    [lang]
  );

  return (
    <AppContext.Provider
      value={{
        theme,
        toggleTheme,
        setTheme,
        lang,
        setLang,
        t: TRANSLATIONS[lang],
        easyMode,
        toggleEasyMode,
        userLocation,
        locationLoading,
        locationError,
        requestLocation,
        user,
        authLoading,
        isFirebaseReady: isFirebaseConfigured,
        userData,
        refreshUserData,
        toggleSaveTemple,
        recordScan,
        addYatraNote,
        translateText,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used inside AppProvider");
  return ctx;
}
