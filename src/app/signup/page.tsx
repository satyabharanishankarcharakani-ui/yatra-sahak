"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ShieldCheck, Mail, Lock, User, ArrowRight, CheckCircle2 } from "lucide-react";
import { Logo } from "@/components/Logo";
import { useApp } from "@/context/AppContext";
import { signInWithRealGoogle, signUpWithRealEmail } from "@/lib/firebase";
import { AudioButton } from "@/components/AudioButton";

export default function SignupPage() {
  const router = useRouter();
  const { t } = useApp();
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [consent, setConsent] = useState(true);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);

  const handleGoogleSignUp = async () => {
    setError(null);
    if (!consent) {
      setError("Please grant permission so we can save your real Google account data safely in Firebase.");
      return;
    }
    setLoading(true);
    try {
      await signInWithRealGoogle(consent);
      router.push("/profile");
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Google Sign-Up failed.");
    } finally {
      setLoading(false);
    }
  };

  const handleEmailSignUp = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setNotice(null);
    if (!consent) {
      setError("Please grant permission to store your real pilgrim profile securely in Firebase.");
      return;
    }
    setLoading(true);
    try {
      await signUpWithRealEmail(fullName, email.trim(), password, consent);
      setNotice("Account created! A verification email has been sent to your inbox.");
      setTimeout(() => router.push("/profile"), 1600);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Sign-up failed.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-lg mx-auto px-4 py-8 sm:py-12">
      <div className="glass-card rounded-3xl p-6 sm:p-9 space-y-6">
        <div className="text-center space-y-3">
          <div className="flex justify-center">
            <Logo size="md" showSubtitle={true} />
          </div>
          <h1 className="text-2xl sm:text-3xl font-serif font-bold gold-gradient-text">{t.signupTitle}</h1>
          <p className="text-sm text-secondary-adaptive">{t.signupSubtitle}</p>
          <div className="flex justify-center">
            <AudioButton text={`${t.signupTitle}. ${t.signupSubtitle} ${t.permissionConsentDesc}`} />
          </div>
        </div>

        {/* Permission Consent Card */}
        <div className="glass-strong rounded-2xl p-4 space-y-2 border-amber-400/30">
          <p className="text-xs font-bold uppercase tracking-wider text-amber-500 inline-flex items-center gap-1.5">
            <ShieldCheck className="w-4 h-4" /> {t.permissionConsentTitle}
          </p>
          <p className="text-xs text-secondary-adaptive leading-relaxed">{t.permissionConsentDesc}</p>
          <label className="flex items-start gap-2.5 pt-1 cursor-pointer">
            <input
              type="checkbox"
              checked={consent}
              onChange={(e) => setConsent(e.target.checked)}
              className="mt-1 accent-amber-500 w-4 h-4 cursor-pointer"
            />
            <span className="text-xs font-semibold text-primary-adaptive">{t.permissionConsentCheck}</span>
          </label>
        </div>

        {/* Google 2-Step Verified Signup */}
        <button
          type="button"
          onClick={handleGoogleSignUp}
          disabled={loading}
          className="w-full py-3.5 px-5 rounded-2xl bg-white text-slate-900 font-bold text-sm sm:text-base shadow-xl hover:bg-amber-50 transition flex items-center justify-center gap-3 cursor-pointer disabled:opacity-60"
        >
          <svg className="w-5 h-5" viewBox="0 0 24 24" aria-hidden="true">
            <path fill="#4285F4" d="M23.745 12.27c0-.79-.07-1.54-.19-2.27h-11.3v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58v3h3.86c2.26-2.09 3.56-5.17 3.56-8.82z" />
            <path fill="#34A853" d="M12.255 24c3.24 0 5.95-1.08 7.93-2.91l-3.86-3c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96h-3.98v3.09C3.515 21.3 7.565 24 12.255 24z" />
            <path fill="#FBBC05" d="M5.525 14.29c-.25-.72-.38-1.49-.38-2.29s.14-1.57.38-2.29V6.62h-3.98a11.86 11.86 0 000 10.76l3.98-3.09z" />
            <path fill="#EA4335" d="M12.255 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C18.205 1.19 15.495 0 12.255 0c-4.69 0-8.74 2.7-10.71 6.62l3.98 3.09c.95-2.85 3.6-4.96 6.73-4.96z" />
          </svg>
          <span>{loading ? "Connecting Google..." : t.continueWithGoogle}</span>
        </button>

        <div className="flex items-center gap-3 text-xs text-muted-adaptive">
          <div className="h-px flex-1 bg-amber-500/20" />
          <span>OR SIGN UP WITH EMAIL</span>
          <div className="h-px flex-1 bg-amber-500/20" />
        </div>

        <form onSubmit={handleEmailSignUp} className="space-y-4">
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-secondary-adaptive">{t.fullNameLabel}</label>
            <div className="relative">
              <User className="w-4 h-4 text-amber-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                required
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="Your Full Name"
                className="w-full input-glass rounded-2xl pl-10 pr-4 py-3 text-sm outline-none focus:ring-2 focus:ring-amber-500/60"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-bold text-secondary-adaptive">{t.emailLabel}</label>
            <div className="relative">
              <Mail className="w-4 h-4 text-amber-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="pilgrim@gmail.com"
                className="w-full input-glass rounded-2xl pl-10 pr-4 py-3 text-sm outline-none focus:ring-2 focus:ring-amber-500/60"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-bold text-secondary-adaptive">{t.passwordLabel}</label>
            <div className="relative">
              <Lock className="w-4 h-4 text-amber-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="password"
                required
                minLength={6}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="At least 6 characters"
                className="w-full input-glass rounded-2xl pl-10 pr-4 py-3 text-sm outline-none focus:ring-2 focus:ring-amber-500/60"
              />
            </div>
          </div>

          {error && (
            <div className="rounded-2xl bg-rose-500/15 border border-rose-400/40 p-3 text-xs text-rose-300">
              {error}
            </div>
          )}

          {notice && (
            <div className="rounded-2xl bg-emerald-500/15 border border-emerald-400/40 p-3 text-xs text-emerald-300 inline-flex items-center gap-2 w-full">
              <CheckCircle2 className="w-4 h-4 shrink-0" />
              <span>{notice}</span>
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full saffron-btn py-3.5 rounded-2xl font-bold text-sm inline-flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60"
          >
            <span>{t.createAccountBtn}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </form>

        <p className="text-center text-xs text-secondary-adaptive">
          Already have an account?{" "}
          <Link href="/login" className="text-amber-500 font-bold hover:underline">
            {t.signInBtn}
          </Link>
        </p>
      </div>
    </div>
  );
}
