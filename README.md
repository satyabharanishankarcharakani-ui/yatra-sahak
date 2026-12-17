# 🛕 Yatra Sahak (Yatra Sahayak) — India's Sacred Temple Travel Companion

**Yatra Sahak** is a glassmorphism, voice-first, multilingual web application designed for **every Indian pilgrim — educated or uneducated** — featuring:

- **Custom Sacred Gopuram Logo & Glassmorphism UI** with full **Dark Mode (Sacred Twilight)** and **Light Mode (Sacred Ivory Dawn)**.
- **All India Famous Temples & Auto-Rolling Home Slideshow** (Tirumala, Kashi Vishwanath, Meenakshi Amman Madurai, Kedarnath, Golden Temple Amritsar, Rameswaram, Jagannath Puri, Ayodhya Ram Mandir, Somnath, Srirangam, Padmanabhaswamy, Mahakaleshwar Ujjain, Srisailam, Kanchipuram, Badrinath, Vaishno Devi, Dwarkadhish, Kamakhya, Shirdi Sai Baba, Sabarimala, Brihadeeswarar, Siddhivinayak, Vrindavan, Dakshineswar, Hampi).
- **TempleLens Photo + Exact GPS Recognition**: Snap or upload a photo of any unfamiliar temple → get instant identification, temple info, AND the **Compulsory Shastra & Hindu Dharma Must-Visit Nearby Places** sequence so you never miss a sacred spot before returning home!
- **Real Satellite Map & Live GPS Directions**: High-resolution Esri World Imagery satellite view + street toggle, live GPS beacon, real OSRM road route polyline, big visual directional arrows (`⬆️ ⬅️ ➡️ 🏁`), spoken voice navigation, and one-tap Google Maps launch.
- **Multilingual Voice AI Sahayak (Google Gemini + ChatGPT + Claude)**: Speaks and listens across **10 Indian languages** (English, తెలుగు, हिन्दी, தமிழ், ಕನ್ನಡ, മലയാളം, मराठी, বাংলা, ગુજરાતી, ਪੰਜਾਬੀ), including an interactive **"Explain How to Use This App"** audio tutor for non-readers.
- **Full-App Translation**: Translates navigation, pages, temple descriptions, Shastra rules, and audio read-aloud across the entire app.
- **Real Firebase Auth (Google Sign-In with 2-Step Verification) + Cloud Firestore**: Explicit permission consent on sign-in and strictly real user data — **zero fake demo data**.
- **SEO Ready for Google Search ("Yatra Sahak" / "Yatra Sahayak")**: Dynamic `sitemap.xml`, `robots.txt`, JSON-LD structured data, OpenGraph, and PWA manifest.

## Quick Start

```bash
cp .env.example .env.local
npm install
npm run dev
```

See [FIREBASE_AND_AI_SETUP.md](./FIREBASE_AND_AI_SETUP.md) for configuring live Firebase Auth/Firestore, Gemini/OpenAI/Claude API keys, and Google Search Console indexing.
