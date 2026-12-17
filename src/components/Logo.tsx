"use client";

import React from "react";

interface LogoProps {
  size?: "sm" | "md" | "lg";
  showSubtitle?: boolean;
}

export function Logo({ size = "md", showSubtitle = true }: LogoProps) {
  const iconDim = size === "sm" ? 36 : size === "lg" ? 56 : 44;

  return (
    <div className="inline-flex items-center gap-2.5 select-none">
      <svg
        width={iconDim}
        height={iconDim}
        viewBox="0 0 128 128"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="shrink-0 drop-shadow-[0_4px_14px_rgba(245,158,11,0.4)]"
        aria-label="Yatra Sahak Logo"
      >
        <defs>
          <linearGradient id="ysLogoBg" x1="10" y1="6" x2="118" y2="122" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#1E1B4B" />
            <stop offset="55%" stopColor="#111827" />
            <stop offset="100%" stopColor="#3B1A08" />
          </linearGradient>
          <linearGradient id="ysLogoGold" x1="20" y1="16" x2="108" y2="114" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FEF3C7" />
            <stop offset="40%" stopColor="#FBBF24" />
            <stop offset="82%" stopColor="#F97316" />
            <stop offset="100%" stopColor="#EA580C" />
          </linearGradient>
        </defs>
        <rect x="4" y="4" width="120" height="120" rx="28" fill="url(#ysLogoBg)" stroke="url(#ysLogoGold)" strokeWidth="3" />
        <circle cx="64" cy="48" r="26" stroke="url(#ysLogoGold)" strokeOpacity="0.35" strokeWidth="1.8" strokeDasharray="3 4" />
        <path d="M64 15L68.5 25H59.5L64 15Z" fill="url(#ysLogoGold)" />
        <circle cx="64" cy="13.5" r="2.8" fill="#FEF3C7" />
        <path d="M50 30H78L81 39H47L50 30Z" fill="url(#ysLogoGold)" />
        <path d="M43 43H85L89 53H39L43 43Z" fill="url(#ysLogoGold)" />
        <path d="M35 57H93L98 70H30L35 57Z" fill="url(#ysLogoGold)" />
        <path d="M26 74H102V96C102 98.2 100.2 100 98 100H30C27.8 100 26 98.2 26 96V74Z" fill="url(#ysLogoGold)" />
        <path d="M52 100V83C52 76.4 57.4 71 64 71C70.6 71 76 76.4 76 83V100H52Z" fill="#11162A" />
        <path d="M64 77C64 77 69 83.2 69 87C69 89.8 66.8 92 64 92C61.2 92 59 89.8 59 87C59 83.2 64 77 64 77Z" fill="#FDE047" />
        <path d="M20 112C39 107 52 105 64 105C76 105 89 107 108 112" stroke="url(#ysLogoGold)" strokeWidth="4.2" strokeLinecap="round" />
      </svg>
      <div className="flex flex-col leading-tight">
        <span
          className={`font-serif font-bold tracking-tight ${
            size === "lg" ? "text-2xl sm:text-3xl" : size === "sm" ? "text-base" : "text-lg sm:text-xl"
          }`}
        >
          <span className="text-primary-adaptive">Yatra </span>
          <span className="gold-gradient-text">Sahak</span>
        </span>
        {showSubtitle && (
          <span className="text-[10px] sm:text-[11px] uppercase tracking-[0.18em] text-amber-500 font-semibold">
            ॐ Sacred Temple Guide
          </span>
        )}
      </div>
    </div>
  );
}
