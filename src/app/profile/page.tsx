"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ShieldCheck, LogOut, Heart, Camera, BookOpen, Plus, LogIn } from "lucide-react";
import { useApp } from "@/context/AppContext";
import { signOutRealUser } from "@/lib/firebase";
import { INDIAN_TEMPLES } from "@/data/temples";
import { TempleCard } from "@/components/TempleCard";

export default function ProfilePage() {
  const { user, userData, authLoading, t, addYatraNote } = useApp();
  const [templeName, setTempleName] = useState("");
  const [noteText, setNoteText] = useState("");
  const [savingNote, setSavingNote] = useState(false);

  if (authLoading) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-16 text-center text-amber-500 font-semibold">
        Loading your real Firebase profile...
      </div>
    );
  }

  if (!user) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-12">
        <div className="glass-card rounded-3xl p-8 text-center space-y-5">
          <div className="w-16 h-16 rounded-2xl saffron-btn mx-auto flex items-center justify-center">
            <ShieldCheck className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-2xl sm:text-3xl font-serif font-bold gold-gradient-text">{t.profileTitle}</h1>
          <p className="text-sm text-secondary-adaptive max-w-md mx-auto">{t.signInToSave}</p>
          <p className="text-xs text-muted-adaptive">{t.noDemoDataNotice}</p>
          <div className="flex flex-wrap justify-center gap-3 pt-2">
            <Link
              href="/login"
              className="saffron-btn px-6 py-3 rounded-2xl text-sm font-bold inline-flex items-center gap-2"
            >
              <LogIn className="w-4 h-4" />
              <span>{t.continueWithGoogle}</span>
            </Link>
            <Link
              href="/signup"
              className="glass-pill px-6 py-3 rounded-2xl text-sm font-bold text-primary-adaptive"
            >
              {t.createAccountBtn}
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const savedTemples = INDIAN_TEMPLES.filter((item) => userData?.savedTempleSlugs?.includes(item.slug));

  const handleAddNote = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!templeName.trim() || !noteText.trim()) return;
    setSavingNote(true);
    try {
      await addYatraNote({
        id: `note_${Date.now()}`,
        templeName: templeName.trim(),
        date: new Date().toISOString().slice(0, 10),
        note: noteText.trim(),
      });
      setTempleName("");
      setNoteText("");
    } finally {
      setSavingNote(false);
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 space-y-8">
      {/* Real Google / Firebase Profile Banner */}
      <section className="glass-card rounded-3xl p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
        <div className="flex items-center gap-4">
          {user.photoURL ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={user.photoURL}
              alt={user.displayName || "Pilgrim"}
              className="w-16 h-16 rounded-2xl object-cover border-2 border-amber-400"
            />
          ) : (
            <div className="w-16 h-16 rounded-2xl saffron-btn flex items-center justify-center text-2xl font-bold">
              {(user.displayName || user.email || "Y")[0].toUpperCase()}
            </div>
          )}
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h1 className="text-xl sm:text-2xl font-serif font-bold text-primary-adaptive">
                {user.displayName || "Verified Pilgrim"}
              </h1>
              <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-400 text-[11px] font-bold inline-flex items-center gap-1">
                <ShieldCheck className="w-3.5 h-3.5" /> Real Firebase Account
              </span>
            </div>
            <p className="text-sm text-secondary-adaptive">{user.email}</p>
            <p className="text-xs text-muted-adaptive mt-0.5">
              Stored securely in Cloud Firestore with your explicit consent.
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => signOutRealUser()}
          className="glass-pill px-4 py-2.5 rounded-2xl text-sm font-bold text-rose-400 hover:border-rose-400 inline-flex items-center gap-2 self-start sm:self-auto cursor-pointer"
        >
          <LogOut className="w-4 h-4" />
          <span>{t.navLogout}</span>
        </button>
      </section>

      {/* Real Saved Temples */}
      <section className="space-y-4">
        <h2 className="text-xl font-serif font-bold text-primary-adaptive inline-flex items-center gap-2">
          <Heart className="w-5 h-5 text-rose-500" /> {t.savedTemplesTab} ({savedTemples.length})
        </h2>
        {savedTemples.length === 0 ? (
          <div className="glass-card rounded-3xl p-6 text-sm text-secondary-adaptive flex flex-wrap items-center justify-between gap-3">
            <span>You have not saved any temples yet. Tap the heart icon on any temple to save it to Firebase.</span>
            <Link href="/explore" className="saffron-btn px-4 py-2 rounded-xl text-xs font-bold">
              {t.exploreAllTemples}
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {savedTemples.map((temple) => (
              <TempleCard key={temple.slug} temple={temple} />
            ))}
          </div>
        )}
      </section>

      {/* Real Photo Scan History + Real Yatra Notes */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <section className="glass-card rounded-3xl p-6 space-y-4">
          <h2 className="text-lg font-serif font-bold text-primary-adaptive inline-flex items-center gap-2">
            <Camera className="w-5 h-5 text-amber-500" /> {t.recentScansTab} ({userData?.recentScans?.length || 0})
          </h2>
          {!userData?.recentScans?.length ? (
            <p className="text-sm text-muted-adaptive">
              No TempleLens photo scans recorded yet. Visit Photo Scan to identify a temple and save it here automatically.
            </p>
          ) : (
            <ul className="space-y-2.5">
              {userData.recentScans.map((scan) => (
                <li key={scan.id} className="glass-pill rounded-2xl p-3.5 flex items-center justify-between gap-2">
                  <div>
                    <p className="text-sm font-bold text-primary-adaptive">{scan.templeName}</p>
                    <p className="text-xs text-muted-adaptive">{new Date(scan.scannedAt).toLocaleString()}</p>
                  </div>
                  {scan.templeSlug && (
                    <Link
                      href={`/temple/${scan.templeSlug}`}
                      className="text-xs font-bold text-amber-500 hover:underline"
                    >
                      Open Guide
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          )}
        </section>

        <section className="glass-card rounded-3xl p-6 space-y-4">
          <h2 className="text-lg font-serif font-bold text-primary-adaptive inline-flex items-center gap-2">
            <BookOpen className="w-5 h-5 text-emerald-500" /> {t.yatraPlansTab} ({userData?.yatraNotes?.length || 0})
          </h2>
          <form onSubmit={handleAddNote} className="space-y-2.5">
            <input
              type="text"
              value={templeName}
              onChange={(e) => setTempleName(e.target.value)}
              placeholder="Temple Name (e.g. Tirumala Yatra)"
              className="w-full input-glass rounded-xl px-3.5 py-2.5 text-sm outline-none"
            />
            <textarea
              rows={2}
              value={noteText}
              onChange={(e) => setNoteText(e.target.value)}
              placeholder="Your darshan date, family notes, or checklist..."
              className="w-full input-glass rounded-xl px-3.5 py-2.5 text-sm outline-none"
            />
            <button
              type="submit"
              disabled={savingNote}
              className="saffron-btn px-4 py-2 rounded-xl text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>{savingNote ? "Saving to Firebase..." : "Save Personal Yatra Note"}</span>
            </button>
          </form>

          {userData?.yatraNotes?.length ? (
            <ul className="space-y-2.5 pt-2">
              {userData.yatraNotes.map((n) => (
                <li key={n.id} className="glass-pill rounded-2xl p-3.5">
                  <div className="flex items-center justify-between">
                    <p className="text-sm font-bold text-primary-adaptive">{n.templeName}</p>
                    <span className="text-[11px] text-amber-500">{n.date}</span>
                  </div>
                  <p className="text-xs text-secondary-adaptive mt-1">{n.note}</p>
                </li>
              ))}
            </ul>
          ) : null}
        </section>
      </div>
    </div>
  );
}
