# Firebase, Google 2-Step Verification, AI Keys & Google Search SEO Setup Guide

Follow these quick steps to activate **live Google Sign-In (with 2-Step Verification)**, **Cloud Firestore real user storage**, **live Gemini / ChatGPT / Claude AI**, and **Google Search indexing** for **"Yatra Sahak"**.

---

## 1. Firebase Setup (Real Google Sign-In + 2-Step Verification + Firestore)

1. Go to [https://console.firebase.google.com](https://console.firebase.google.com) and click **Add Project** → name it `yatra-sahak`.
2. **Enable Authentication:**
   - Open **Build → Authentication → Get Started**.
   - Under **Sign-in method**, enable **Google** (this automatically enforces each user's real Google Account 2-Step Verification!) and **Email/Password**.
   - Under **Authentication → Settings → Authorized domains**, add your deployed domain (e.g., `yatra-sahak.vercel.app`).
3. **Enable Cloud Firestore:**
   - Open **Build → Firestore Database → Create database** (Production mode).
   - Paste the contents of [`firestore.rules`](./firestore.rules) into **Firestore → Rules** and click **Publish**.
4. **Copy Your Web App Keys:**
   - Open **Project Settings (gear icon) → Your apps → Add Web App (`</>`)**.
   - Copy the 6 values into `.env.local` (for local) and **Vercel → Project Settings → Environment Variables** (for production):
     - `NEXT_PUBLIC_FIREBASE_API_KEY`
     - `NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN`
     - `NEXT_PUBLIC_FIREBASE_PROJECT_ID`
     - `NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET`
     - `NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID`
     - `NEXT_PUBLIC_FIREBASE_APP_ID`

---

## 2. Connect Google Gemini, OpenAI (ChatGPT) & Anthropic (Claude)

Add **any one or all three** keys to `.env.local` and Vercel Environment Variables:

- `GEMINI_API_KEY` — Free tier available at [https://aistudio.google.com/apikey](https://aistudio.google.com/apikey) (powers **both** Voice AI Chat and **TempleLens Vision Photo Recognition**!)
- `OPENAI_API_KEY` — From [https://platform.openai.com/api-keys](https://platform.openai.com/api-keys)
- `ANTHROPIC_API_KEY` — From [https://console.anthropic.com](https://console.anthropic.com)

---

## 3. Appear in Google Search for "Yatra Sahak"

This repository already ships with full production SEO (`robots.txt`, dynamic `sitemap.xml`, JSON-LD `WebSite` + `WebApplication` schema, OpenGraph tags, and keywords targeting both **"Yatra Sahak"** and **"Yatra Sahayak"**).

To get indexed quickly on Google Search after deploying to Vercel:
1. Open [Google Search Console](https://search.google.com/search-console).
2. Add your live URL property (e.g., `https://yatra-sahak.vercel.app`).
3. Copy the Google verification code into `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` in Vercel Environment Variables and redeploy.
4. Click **Verify** in Google Search Console, then open **Sitemaps** and submit:
   `https://yatra-sahak.vercel.app/sitemap.xml`
5. Use **URL Inspection → Request Indexing** on your homepage URL!
