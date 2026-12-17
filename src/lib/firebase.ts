"use client";

import { initializeApp, getApps, getApp, FirebaseApp } from "firebase/app";
import {
  getAuth,
  GoogleAuthProvider,
  signInWithPopup,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  updateProfile,
  sendEmailVerification,
  signOut,
  Auth,
  User,
} from "firebase/auth";
import {
  getFirestore,
  doc,
  getDoc,
  setDoc,
  updateDoc,
  arrayUnion,
  arrayRemove,
  serverTimestamp,
  Firestore,
} from "firebase/firestore";

const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY || "",
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN || "",
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID || "",
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET || "",
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID || "",
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID || "",
};

export const isFirebaseConfigured = Boolean(
  firebaseConfig.apiKey && firebaseConfig.authDomain && firebaseConfig.projectId
);

let app: FirebaseApp | null = null;
let auth: Auth | null = null;
let db: Firestore | null = null;

if (isFirebaseConfigured) {
  app = getApps().length ? getApp() : initializeApp(firebaseConfig);
  auth = getAuth(app);
  db = getFirestore(app);
}

export { auth, db };

export interface RealScanRecord {
  id: string;
  templeSlug: string;
  templeName: string;
  scannedAt: string;
  lat?: number;
  lng?: number;
}

export interface RealYatraNote {
  id: string;
  templeName: string;
  date: string;
  note: string;
}

export interface RealUserData {
  uid: string;
  displayName: string;
  email: string;
  photoURL: string;
  emailVerified: boolean;
  provider: string;
  consentGranted: boolean;
  consentGrantedAt: string;
  preferredLanguage?: string;
  preferredTheme?: "dark" | "light";
  savedTempleSlugs: string[];
  recentScans: RealScanRecord[];
  yatraNotes: RealYatraNote[];
}

export async function signInWithRealGoogle(consentGranted: boolean): Promise<User> {
  if (!auth) {
    throw new Error(
      "Firebase is not configured yet. Add your NEXT_PUBLIC_FIREBASE_* keys to .env.local (see FIREBASE_AND_AI_SETUP.md)."
    );
  }
  if (!consentGranted) {
    throw new Error("Please grant real-data storage permission before signing in.");
  }

  const provider = new GoogleAuthProvider();
  provider.addScope("profile");
  provider.addScope("email");
  // Always prompt Google account selection so Google enforces the user's real 2-Step Verification
  provider.setCustomParameters({
    prompt: "select_account",
  });

  const result = await signInWithPopup(auth, provider);
  await upsertRealUserProfile(result.user, "google.com", consentGranted);
  return result.user;
}

export async function signUpWithRealEmail(
  fullName: string,
  email: string,
  password: string,
  consentGranted: boolean
): Promise<User> {
  if (!auth) {
    throw new Error(
      "Firebase is not configured yet. Add your NEXT_PUBLIC_FIREBASE_* keys to .env.local (see FIREBASE_AND_AI_SETUP.md)."
    );
  }
  if (!consentGranted) {
    throw new Error("Please grant real-data storage permission before creating an account.");
  }

  const cred = await createUserWithEmailAndPassword(auth, email, password);
  if (fullName.trim()) {
    await updateProfile(cred.user, { displayName: fullName.trim() });
  }
  await sendEmailVerification(cred.user);
  await upsertRealUserProfile(cred.user, "password", consentGranted, fullName.trim());
  return cred.user;
}

export async function signInWithRealEmail(email: string, password: string): Promise<User> {
  if (!auth) {
    throw new Error(
      "Firebase is not configured yet. Add your NEXT_PUBLIC_FIREBASE_* keys to .env.local (see FIREBASE_AND_AI_SETUP.md)."
    );
  }
  const cred = await signInWithEmailAndPassword(auth, email, password);
  return cred.user;
}

export async function signOutRealUser(): Promise<void> {
  if (auth) {
    await signOut(auth);
  }
}

export async function upsertRealUserProfile(
  user: User,
  provider: string,
  consentGranted: boolean,
  fallbackName?: string
): Promise<void> {
  if (!db) return;
  const userRef = doc(db, "users", user.uid);
  const existing = await getDoc(userRef);

  if (!existing.exists()) {
    await setDoc(userRef, {
      uid: user.uid,
      displayName: user.displayName || fallbackName || "Pilgrim",
      email: user.email || "",
      photoURL: user.photoURL || "",
      emailVerified: user.emailVerified,
      provider,
      consentGranted,
      consentGrantedAt: new Date().toISOString(),
      savedTempleSlugs: [],
      recentScans: [],
      yatraNotes: [],
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
  } else {
    await updateDoc(userRef, {
      displayName: user.displayName || existing.data().displayName || "Pilgrim",
      email: user.email || existing.data().email || "",
      photoURL: user.photoURL || existing.data().photoURL || "",
      emailVerified: user.emailVerified,
      consentGranted: consentGranted || existing.data().consentGranted,
      updatedAt: serverTimestamp(),
    });
  }
}

export async function fetchRealUserData(uid: string): Promise<RealUserData | null> {
  if (!db) return null;
  const snap = await getDoc(doc(db, "users", uid));
  if (!snap.exists()) return null;
  const d = snap.data();
  return {
    uid,
    displayName: d.displayName || "Pilgrim",
    email: d.email || "",
    photoURL: d.photoURL || "",
    emailVerified: Boolean(d.emailVerified),
    provider: d.provider || "google.com",
    consentGranted: Boolean(d.consentGranted),
    consentGrantedAt: d.consentGrantedAt || "",
    preferredLanguage: d.preferredLanguage,
    preferredTheme: d.preferredTheme,
    savedTempleSlugs: Array.isArray(d.savedTempleSlugs) ? d.savedTempleSlugs : [],
    recentScans: Array.isArray(d.recentScans) ? d.recentScans : [],
    yatraNotes: Array.isArray(d.yatraNotes) ? d.yatraNotes : [],
  };
}

export async function toggleSavedTempleInFirestore(uid: string, slug: string, currentlySaved: boolean): Promise<void> {
  if (!db) return;
  await updateDoc(doc(db, "users", uid), {
    savedTempleSlugs: currentlySaved ? arrayRemove(slug) : arrayUnion(slug),
    updatedAt: serverTimestamp(),
  });
}

export async function saveScanToFirestore(uid: string, scan: RealScanRecord): Promise<void> {
  if (!db) return;
  await updateDoc(doc(db, "users", uid), {
    recentScans: arrayUnion(scan),
    updatedAt: serverTimestamp(),
  });
}

export async function saveYatraNoteToFirestore(uid: string, note: RealYatraNote): Promise<void> {
  if (!db) return;
  await updateDoc(doc(db, "users", uid), {
    yatraNotes: arrayUnion(note),
    updatedAt: serverTimestamp(),
  });
}

export async function updateUserPreferencesInFirestore(
  uid: string,
  prefs: { preferredLanguage?: string; preferredTheme?: "dark" | "light" }
): Promise<void> {
  if (!db) return;
  await updateDoc(doc(db, "users", uid), {
    ...prefs,
    updatedAt: serverTimestamp(),
  });
}
