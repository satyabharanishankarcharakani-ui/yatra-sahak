"use client";

import React from "react";
import Link from "next/link";
import { Logo } from "@/components/Logo";
import { useApp } from "@/context/AppContext";
import { ShieldCheck, Sparkles, MapPin, Camera, Mic } from "lucide-react";

export function Footer() {
  const { t } = useApp();

  return (
    <footer className="mt-16 pb-24 lg:pb-10 px-4 sm:px-6">
      <div className="max-w-7xl mx-auto glass-card rounded-3xl p-6 sm:p-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="md:col-span-2 space-y-4">
            <Logo size="md" showSubtitle={true} />
            <p className="text-sm text-secondary-adaptive max-w-md leading-relaxed">
              {t.footerMotto}
            </p>
            <div className="flex flex-wrap gap-2">
              <span className="glass-pill px-3 py-1 rounded-full text-xs font-semibold text-amber-500 inline-flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5" /> {t.google2faBadge}
              </span>
              <span className="glass-pill px-3 py-1 rounded-full text-xs font-semibold text-emerald-500 inline-flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5" /> 10 Indian Languages + Voice AI
              </span>
            </div>
          </div>

          <div className="space-y-3">
            <h3 className="text-sm font-bold uppercase tracking-wider text-amber-500">Pilgrim Tools</h3>
            <ul className="space-y-2 text-sm text-secondary-adaptive">
              <li>
                <Link href="/explore" className="hover:text-amber-500 transition">
                  {t.exploreAllTemples}
                </Link>
              </li>
              <li>
                <Link href="/temple-lens" className="hover:text-amber-500 transition inline-flex items-center gap-1.5">
                  <Camera className="w-3.5 h-3.5" /> {t.navTempleLens}
                </Link>
              </li>
              <li>
                <Link href="/map" className="hover:text-amber-500 transition inline-flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5" /> {t.navMap}
                </Link>
              </li>
              <li>
                <Link href="/assistant" className="hover:text-amber-500 transition inline-flex items-center gap-1.5">
                  <Mic className="w-3.5 h-3.5" /> {t.navAssistant}
                </Link>
              </li>
            </ul>
          </div>

          <div className="space-y-3">
            <h3 className="text-sm font-bold uppercase tracking-wider text-amber-500">Account & Privacy</h3>
            <ul className="space-y-2 text-sm text-secondary-adaptive">
              <li>
                <Link href="/login" className="hover:text-amber-500 transition">
                  {t.loginTitle}
                </Link>
              </li>
              <li>
                <Link href="/signup" className="hover:text-amber-500 transition">
                  {t.signupTitle}
                </Link>
              </li>
              <li>
                <Link href="/profile" className="hover:text-amber-500 transition">
                  {t.profileTitle}
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-amber-500/15 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-muted-adaptive">
          <p>{t.noDemoDataNotice}</p>
          <p>© {new Date().getFullYear()} Yatra Sahak (Yatra Sahayak) · Made with devotion for Bharat&apos;s pilgrims</p>
        </div>
      </div>
    </footer>
  );
}
