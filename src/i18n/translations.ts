export type LanguageCode = "en" | "te" | "hi" | "ta" | "kn" | "ml" | "mr" | "bn" | "gu" | "pa";

export interface LanguageMeta {
  code: LanguageCode;
  name: string;
  nativeName: string;
  speechLocale: string;
  greeting: string;
}

export const SUPPORTED_LANGUAGES: LanguageMeta[] = [
  { code: "en", name: "English", nativeName: "English", speechLocale: "en-IN", greeting: "Namaste! Welcome to Yatra Sahak" },
  { code: "te", name: "Telugu", nativeName: "తెలుగు", speechLocale: "te-IN", greeting: "నమస్కారం! యాత్ర సహాయక్‌కు స్వాగతం" },
  { code: "hi", name: "Hindi", nativeName: "हिन्दी", speechLocale: "hi-IN", greeting: "नमस्ते! यात्रा सहायक में आपका स्वागत है" },
  { code: "ta", name: "Tamil", nativeName: "தமிழ்", speechLocale: "ta-IN", greeting: "வணக்கம்! யாத்ரா சஹாயக்கிற்கு வரவேற்கிறோம்" },
  { code: "kn", name: "Kannada", nativeName: "ಕನ್ನಡ", speechLocale: "kn-IN", greeting: "ನಮಸ್ಕಾರ! ಯಾತ್ರಾ ಸಹಾಯಕ್‌ಗೆ ಸ್ವಾಗತ" },
  { code: "ml", name: "Malayalam", nativeName: "മലയാളം", speechLocale: "ml-IN", greeting: "നമസ്കാരം! യാത്രാ സഹായക്കിലേക്ക് സ്വാഗതം" },
  { code: "mr", name: "Marathi", nativeName: "मराठी", speechLocale: "mr-IN", greeting: "नमस्कार! यात्रा सहायकमध्ये स्वागत आहे" },
  { code: "bn", name: "Bengali", nativeName: "বাংলা", speechLocale: "bn-IN", greeting: "নমস্কার! যাত্রা সহায়কে স্বাগতম" },
  { code: "gu", name: "Gujarati", nativeName: "ગુજરાતી", speechLocale: "gu-IN", greeting: "નમસ્તે! યાત્રા સહાયકમાં સ્વાગત છે" },
  { code: "pa", name: "Punjabi", nativeName: "ਪੰਜਾਬੀ", speechLocale: "pa-IN", greeting: "ਸਤ ਸ੍ਰੀ ਅਕਾਲ! ਯਾਤਰਾ ਸਹਾਇਕ ਵਿੱਚ ਜੀ ਆਇਆਂ ਨੂੰ" },
];

export interface TranslationDictionary {
  brandName: string;
  brandTagline: string;
  navHome: string;
  navExplore: string;
  navTempleLens: string;
  navMap: string;
  navAssistant: string;
  navProfile: string;
  navLogin: string;
  navLogout: string;
  heroGreeting: string;
  heroTitle: string;
  heroSubtitle: string;
  searchPlaceholder: string;
  voiceSearch: string;
  scanPhotoCta: string;
  easyMode: string;
  easyModeDesc: string;
  listenAudio: string;
  stopAudio: string;
  quickNearby: string;
  quickFreeDarshan: string;
  quickAnnaprasadam: string;
  quickDarshanTimings: string;
  quickShastraGuide: string;
  quickRouteGuide: string;
  slideshowTitle: string;
  slideshowSubtitle: string;
  exploreAllTemples: string;
  allRegions: string;
  southIndia: string;
  northIndia: string;
  eastIndia: string;
  westIndia: string;
  centralIndia: string;
  darshanLabel: string;
  freeBusAvailable: string;
  annaprasadamFree: string;
  freeDarshanAvailable: string;
  getDirections: string;
  viewDetails: string;
  saveTemple: string;
  savedTemple: string;
  shastraSectionTitle: string;
  shastraSectionSubtitle: string;
  mustVisitFirst: string;
  mainDarshan: string;
  compulsoryNext: string;
  sacredTeertham: string;
  completeYatra: string;
  aboutTemple: string;
  dressCode: string;
  facilitiesTitle: string;
  officialPortal: string;
  distanceAway: string;
  detectMyLocation: string;
  locationDetected: string;
  satelliteView: string;
  streetView: string;
  startNavigation: string;
  openGoogleMaps: string;
  speakDirections: string;
  lensTitle: string;
  lensSubtitle: string;
  takePhotoBtn: string;
  uploadPhotoBtn: string;
  identifyTempleBtn: string;
  identifyingText: string;
  identifiedResult: string;
  assistantTitle: string;
  assistantSubtitle: string;
  appVoiceTutorBtn: string;
  tapToSpeak: string;
  listeningNow: string;
  typeOrSpeakPlaceholder: string;
  sendMessage: string;
  aiEngineLabel: string;
  loginTitle: string;
  loginSubtitle: string;
  signupTitle: string;
  signupSubtitle: string;
  continueWithGoogle: string;
  google2faBadge: string;
  permissionConsentTitle: string;
  permissionConsentDesc: string;
  permissionConsentCheck: string;
  emailLabel: string;
  passwordLabel: string;
  fullNameLabel: string;
  signInBtn: string;
  createAccountBtn: string;
  noDemoDataNotice: string;
  profileTitle: string;
  savedTemplesTab: string;
  recentScansTab: string;
  yatraPlansTab: string;
  signInToSave: string;
  darkMode: string;
  lightMode: string;
  footerMotto: string;
  howToUseSpeech: string;
}

const en: TranslationDictionary = {
  brandName: "Yatra Sahak",
  brandTagline: "Your Sacred Temple Travel Companion",
  navHome: "Home",
  navExplore: "Explore",
  navTempleLens: "Photo Scan",
  navMap: "Satellite Map",
  navAssistant: "Voice AI",
  navProfile: "Account",
  navLogin: "Sign In",
  navLogout: "Sign Out",
  heroGreeting: "Namaste! Welcome to Yatra Sahak",
  heroTitle: "Plan · Find · Explore · Experience India's Sacred Temples",
  heroSubtitle: "Real satellite routes, Shastra must-visit nearby places, temple photo recognition, and multilingual voice guidance for every pilgrim.",
  searchPlaceholder: "Search Tirumala, Kashi, Madurai, Kedarnath...",
  voiceSearch: "Speak to Search",
  scanPhotoCta: "Don't know this temple? Snap a Photo",
  easyMode: "Easy Voice Mode",
  easyModeDesc: "Large buttons & spoken audio for everyone",
  listenAudio: "Listen",
  stopAudio: "Stop",
  quickNearby: "Nearby Temples",
  quickFreeDarshan: "Free Darshan",
  quickAnnaprasadam: "Annaprasadam",
  quickDarshanTimings: "Darshan Timings",
  quickShastraGuide: "Shastra Places",
  quickRouteGuide: "Satellite Map",
  slideshowTitle: "India's Most Famous Sacred Temples",
  slideshowSubtitle: "Auto-rolling sacred journey across Bharat — tap any temple for timings, satellite route, and compulsory Shastra places nearby",
  exploreAllTemples: "Explore All Indian Temples",
  allRegions: "All India",
  southIndia: "South India",
  northIndia: "North India",
  eastIndia: "East India",
  westIndia: "West India",
  centralIndia: "Central India",
  darshanLabel: "Darshan",
  freeBusAvailable: "Free Bus",
  annaprasadamFree: "Free Meals",
  freeDarshanAvailable: "Free Darshan",
  getDirections: "Get Directions",
  viewDetails: "Full Temple Guide",
  saveTemple: "Save",
  savedTemple: "Saved",
  shastraSectionTitle: "Must-Visit Sacred Places Around This Temple (As Per Shastras & Hindu Dharma)",
  shastraSectionSubtitle: "Never return home missing a sacred shrine! Follow this traditional Shastra sequence around this kshetra.",
  mustVisitFirst: "MUST VISIT FIRST",
  mainDarshan: "MAIN DARSHAN",
  compulsoryNext: "COMPULSORY NEXT",
  sacredTeertham: "SACRED TEERTHAM",
  completeYatra: "COMPLETE YATRA",
  aboutTemple: "About This Sacred Temple",
  dressCode: "Dress Code & Etiquette",
  facilitiesTitle: "Pilgrim Facilities & Free Services",
  officialPortal: "Official Temple Portal",
  distanceAway: "km away",
  detectMyLocation: "Use My Live GPS",
  locationDetected: "Live GPS Active",
  satelliteView: "Satellite View",
  streetView: "Street View",
  startNavigation: "Show Live Route",
  openGoogleMaps: "Open Google Maps GPS",
  speakDirections: "Speak Directions",
  lensTitle: "TempleLens — Photo & GPS Temple Finder",
  lensSubtitle: "Don't recognize the temple you are visiting? Take or upload a photo. Using your picture + exact GPS location, we identify the temple and reveal every compulsory Shastra place around it!",
  takePhotoBtn: "Open Camera & Take Photo",
  uploadPhotoBtn: "Upload Temple Photo",
  identifyTempleBtn: "Identify Temple & Must-Visit Places",
  identifyingText: "Analyzing photo & GPS location...",
  identifiedResult: "Temple Identified",
  assistantTitle: "Multilingual Voice AI Sahayak",
  assistantSubtitle: "Speak in any Indian language! Powered by Google Gemini, ChatGPT & Claude — guides even non-readers step-by-step through the app and every temple.",
  appVoiceTutorBtn: "Explain How to Use This App (Voice Guide)",
  tapToSpeak: "Tap Mic & Speak",
  listeningNow: "Listening... Speak now",
  typeOrSpeakPlaceholder: "Ask about any temple, free darshan, annaprasadam, or how to use this app...",
  sendMessage: "Send",
  aiEngineLabel: "AI Engine",
  loginTitle: "Sign In to Yatra Sahak",
  loginSubtitle: "Use your real Google Account (protected by Google 2-Step Verification) to safely store your personal pilgrimage data in Firebase.",
  signupTitle: "Create Your Pilgrim Account",
  signupSubtitle: "Save real temple visits, photo scans, and yatra plans securely with Firebase & Google verification.",
  continueWithGoogle: "Continue with Google (2-Step Verified)",
  google2faBadge: "Protected by Google 2-Step Verification & Firebase Security",
  permissionConsentTitle: "Real Data Permission & Privacy Consent",
  permissionConsentDesc: "We never use fake demo data. With your permission, Yatra Sahak securely saves only your real Google profile (name, email, photo), saved temples, GPS preferences, and photo scan history in your private Firebase Firestore database.",
  permissionConsentCheck: "I give permission to connect my real Google account & store my yatra data securely in Firebase.",
  emailLabel: "Email Address",
  passwordLabel: "Password",
  fullNameLabel: "Full Name",
  signInBtn: "Sign In",
  createAccountBtn: "Create Verified Account",
  noDemoDataNotice: "Real-Data Only Policy: Your profile, saved temples, and scan history come strictly from your signed-in Google/Firebase account — zero demo data.",
  profileTitle: "My Real Yatra Profile",
  savedTemplesTab: "Saved Temples",
  recentScansTab: "Photo Scans",
  yatraPlansTab: "Yatra Notes",
  signInToSave: "Sign in with Google to save your real yatra history securely in Firebase",
  darkMode: "Dark Mode",
  lightMode: "Light Mode",
  footerMotto: "Always by your side — in every sacred journey towards the Divine.",
  howToUseSpeech:
    "Namaste! Welcome to Yatra Sahak. I will explain how to use this app easily. First, on the Home screen you can see famous temples of India rolling automatically. Second, tap the Camera button called Photo Scan to take a photo of any temple you do not recognize — we will tell you its name, timings, and all nearby compulsory Shastra temples to visit. Third, tap Satellite Map to see real satellite directions from your exact location with big arrows and spoken voice guidance. Fourth, tap the speaker icon anywhere to hear information read aloud in your language.",
};

const te: TranslationDictionary = {
  brandName: "యాత్ర సహాయక్ (Yatra Sahak)",
  brandTagline: "మీ పవిత్ర ఆలయ ప్రయాణ సహచరుడు",
  navHome: "హోమ్",
  navExplore: "ఆలయాలు",
  navTempleLens: "ఫోటో స్కాన్",
  navMap: "శాటిలైట్ మ్యాప్",
  navAssistant: "వాయిస్ AI",
  navProfile: "ఖాతా",
  navLogin: "లాగిన్",
  navLogout: "లాగ్ అవుట్",
  heroGreeting: "నమస్కారం! యాత్ర సహాయక్‌కు స్వాగతం",
  heroTitle: "భారతదేశ పవిత్ర ఆలయాలను సులభంగా దర్శించండి",
  heroSubtitle: "నిజమైన శాటిలైట్ మ్యాప్ దారులు, శాస్త్రాల ప్రకారం తప్పక దర్శించాల్సిన ప్రదేశాలు, ఫోటో ద్వారా ఆలయ గుర్తింపు మరియు తెలుగు వాయిస్ సహాయం.",
  searchPlaceholder: "తిరుమల, కాశీ, మదురై, శ్రీశైలం వెతకండి...",
  voiceSearch: "మాట్లాడి వెతకండి",
  scanPhotoCta: "ఆలయం పేరు తెలియదా? ఫోటో తీయండి",
  easyMode: "సులభ వాయిస్ మోడ్",
  easyModeDesc: "చదువురాని వారికి కూడా పెద్ద బటన్లు & వాయిస్",
  listenAudio: "వినండి",
  stopAudio: "ఆపండి",
  quickNearby: "సమీప ఆలయాలు",
  quickFreeDarshan: "ఉచిత దర్శనం",
  quickAnnaprasadam: "అన్నప్రసాదం",
  quickDarshanTimings: "దర్శన సమయాలు",
  quickShastraGuide: "శాస్త్ర ప్రదేశాలు",
  quickRouteGuide: "శాటిలైట్ దారి",
  slideshowTitle: "భారతదేశంలోని అత్యంత ప్రసిద్ధ ఆలయాలు",
  slideshowSubtitle: "భారతదేశ ప్రసిద్ధ క్షేత్రాల స్లైడ్‌షో — దర్శన సమయాలు, శాటిలైట్ దారి మరియు సమీప తప్పనిసరి ప్రదేశాల కోసం ఆలయంపై నొక్కండి",
  exploreAllTemples: "అన్ని భారత ఆలయాలు చూడండి",
  allRegions: "అఖిల భారతం",
  southIndia: "దక్షిణ భారతం",
  northIndia: "ఉత్తర భారతం",
  eastIndia: "తూర్పు భారతం",
  westIndia: "పశ్చిమ భారతం",
  centralIndia: "మధ్య భారతం",
  darshanLabel: "దర్శనం",
  freeBusAvailable: "ఉచిత బస్సు",
  annaprasadamFree: "ఉచిత అన్నదానం",
  freeDarshanAvailable: "ఉచిత దర్శనం",
  getDirections: "దారి చూపించు",
  viewDetails: "పూర్తి వివరాలు",
  saveTemple: "సేవ్",
  savedTemple: "సేవ్ అయింది",
  shastraSectionTitle: "శాస్త్రాల & హిందూ ధర్మం ప్రకారం తప్పక దర్శించాల్సిన సమీప ప్రదేశాలు",
  shastraSectionSubtitle: "ఒక్క ఆలయం చూసి వెళ్ళిపోకండి! శాస్త్రాల ప్రకారం ఈ క్షేత్రం చుట్టూ తప్పనిసరిగా దర్శించాల్సిన పవిత్ర ప్రదేశాలు ఇవే.",
  mustVisitFirst: "ముందుగా తప్పక దర్శించండి",
  mainDarshan: "ప్రధాన దర్శనం",
  compulsoryNext: "తర్వాత తప్పనిసరి",
  sacredTeertham: "పవిత్ర తీర్థం",
  completeYatra: "యాత్ర సంపూర్ణం",
  aboutTemple: "ఈ పవిత్ర ఆలయం గురించి",
  dressCode: "వస్త్రధారణ నియమాలు",
  facilitiesTitle: "భక్తుల సౌకర్యాలు & ఉచిత సేవలు",
  officialPortal: "అధికారిక ఆలయ వెబ్‌సైట్",
  distanceAway: "కి.మీ దూరం",
  detectMyLocation: "నా GPS లొకేషన్ తీసుకోండి",
  locationDetected: "లైవ్ GPS ఆన్‌లో ఉంది",
  satelliteView: "శాటిలైట్ వ్యూ",
  streetView: "రోడ్డు మ్యాప్",
  startNavigation: "లైవ్ దారి చూపించు",
  openGoogleMaps: "గూగుల్ మ్యాప్స్‌లో తెరవండి",
  speakDirections: "దారిని వాయిస్‌లో వినండి",
  lensTitle: "టెంపుల్‌లెన్స్ — ఫోటో & GPS ఆలయ గుర్తింపు",
  lensSubtitle: "మీరు వెళ్ళిన ఆలయం పేరు తెలియదా? ఫోటో తీయండి లేదా అప్‌లోడ్ చేయండి. మీ ఫోటో + ఖచ్చితమైన GPS ద్వారా ఆలయ సమాచారం మరియు చుట్టుపక్కల తప్పక చూడాల్సిన శాస్త్ర ప్రదేశాలు చెబుతాము!",
  takePhotoBtn: "కెమెరాతో ఫోటో తీయండి",
  uploadPhotoBtn: "ఫోటో అప్‌లోడ్ చేయండి",
  identifyTempleBtn: "ఆలయాన్ని & సమీప ప్రదేశాలను గుర్తించండి",
  identifyingText: "ఫోటో మరియు GPS పరిశీలిస్తున్నాము...",
  identifiedResult: "ఆలయం గుర్తించబడింది",
  assistantTitle: "బహుభాషా వాయిస్ AI సహాయక్",
  assistantSubtitle: "తెలుగులో లేదా ఏ భాషలోనైనా మాట్లాడండి! గూగుల్ జెమిని, చాట్‌జిపిటి & క్లాడ్ సహాయంతో చదువురాని వారికి కూడా ఈ యాప్ ఎలా వాడాలో వివరిస్తుంది.",
  appVoiceTutorBtn: "ఈ యాప్ ఎలా వాడాలో వాయిస్‌లో వినండి",
  tapToSpeak: "మైక్ నొక్కి మాట్లాడండి",
  listeningNow: "వింటున్నాము... ఇప్పుడు మాట్లాడండి",
  typeOrSpeakPlaceholder: "ఆలయాలు, ఉచిత దర్శనం, అన్నప్రసాదం లేదా యాప్ గురించి అడగండి...",
  sendMessage: "పంపండి",
  aiEngineLabel: "AI ఇంజిన్",
  loginTitle: "యాత్ర సహాయక్‌లో లాగిన్ అవ్వండి",
  loginSubtitle: "మీ నిజమైన గూగుల్ ఖాతా (Google 2-Step Verification) తో సురక్షితంగా లాగిన్ అయి మీ యాత్ర వివరాలను ఫైర్‌బేస్‌లో భద్రపరచుకోండి.",
  signupTitle: "కొత్త భక్తుని ఖాతా సృష్టించండి",
  signupSubtitle: "నిజమైన గూగుల్ & ఫైర్‌బేస్ భద్రతతో మీ యాత్ర వివరాలను సేవ్ చేసుకోండి.",
  continueWithGoogle: "గూగుల్‌తో కొనసాగండి (2-Step Verification)",
  google2faBadge: "గూగుల్ 2-స్టెప్ వెరిఫికేషన్ & ఫైర్‌బేస్ భద్రతతో",
  permissionConsentTitle: "నిజమైన డేటా అనుమతి (Permission)",
  permissionConsentDesc: "మేము నకిలీ డెమో డేటాను వాడము. మీ అనుమతితో మాత్రమే మీ నిజమైన గూగుల్ పేరు, ఇమెయిల్, సేవ్ చేసిన ఆలయాలు మరియు ఫోటో స్కాన్ వివరాలను ఫైర్‌బేస్‌లో సురక్షితంగా నిల్వ చేస్తాము.",
  permissionConsentCheck: "నా నిజమైన గూగుల్ ఖాతాను కనెక్ట్ చేసి, నా యాత్ర డేటాను ఫైర్‌బేస్‌లో భద్రపరచడానికి నేను అనుమతి ఇస్తున్నాను.",
  emailLabel: "ఇమెయిల్ చిరునామా",
  passwordLabel: "పాస్‌వర్డ్",
  fullNameLabel: "పూర్తి పేరు",
  signInBtn: "లాగిన్",
  createAccountBtn: "ఖాతా సృష్టించండి",
  noDemoDataNotice: "నిజమైన డేటా విధానం: ఇక్కడ ఎటువంటి డెమో డేటా లేదు. మీ గూగుల్ ఖాతాతో లాగిన్ అయిన తర్వాత మాత్రమే మీ వ్యక్తిగత వివరాలు కనిపిస్తాయి.",
  profileTitle: "నా నిజమైన యాత్ర ప్రొఫైల్",
  savedTemplesTab: "సేవ్ చేసిన ఆలయాలు",
  recentScansTab: "ఫోటో స్కాన్‌లు",
  yatraPlansTab: "యాత్ర గమనికలు",
  signInToSave: "మీ యాత్ర వివరాలను ఫైర్‌బేస్‌లో సేవ్ చేయడానికి గూగుల్‌తో లాగిన్ అవ్వండి",
  darkMode: "డార్క్ మోడ్",
  lightMode: "లైట్ మోడ్",
  footerMotto: "ప్రతి పవిత్ర యాత్రలో ఎల్లప్పుడూ మీ వెంటే.",
  howToUseSpeech:
    "నమస్కారం! యాత్ర సహాయక్ యాప్‌కు స్వాగతం. ఈ యాప్‌ను ఎలా సులభంగా వాడాలో నేను మీకు చెప్తాను. మొదటిది, హోమ్ స్క్రీన్‌లో భారతదేశంలోని ప్రసిద్ధ ఆలయాల ఫోటోలు కనిపిస్తాయి. రెండవది, మీకు తెలియని ఆలయం దగ్గర ఉన్నప్పుడు ఫోటో స్కాన్ బటన్ నొక్కి ఫోటో తీయండి — వెంటనే ఆ ఆలయం పేరు, సమాచారం మరియు శాస్త్రాల ప్రకారం చుట్టుపక్కల తప్పక దర్శించాల్సిన ప్రదేశాలు చెప్తాము. మూడవది, శాటిలైట్ మ్యాప్ నొక్కితే మీరు ఉన్న చోటు నుండి ఆలయానికి ఖచ్చితమైన దారి మరియు వాయిస్ సూచనలు లభిస్తాయి.",
};

const hi: TranslationDictionary = {
  brandName: "यात्रा सहायक (Yatra Sahak)",
  brandTagline: "आपका पवित्र मंदिर यात्रा साथी",
  navHome: "होम",
  navExplore: "मंदिर",
  navTempleLens: "फोटो स्कैन",
  navMap: "सैटेलाइट मैप",
  navAssistant: "वॉइस AI",
  navProfile: "खाता",
  navLogin: "लॉगिन",
  navLogout: "लॉग आउट",
  heroGreeting: "नमस्ते! यात्रा सहायक में आपका स्वागत है",
  heroTitle: "भारत के पवित्र मंदिरों की सुगम और दिव्य यात्रा",
  heroSubtitle: "असली सैटेलाइट मैप रास्ता, शास्त्रों के अनुसार पास के अनिवार्य तीर्थ स्थल, फोटो से मंदिर पहचान और हर भाषा में बोलने वाला AI गाइड।",
  searchPlaceholder: "तिरुमला, काशी, केदारनाथ, अयोध्या खोजें...",
  voiceSearch: "बोलकर खोजें",
  scanPhotoCta: "मंदिर का नाम नहीं पता? फोटो खींचें",
  easyMode: "सरल वॉइस मोड",
  easyModeDesc: "कम पढ़े-लिखे भक्तों के लिए बड़े बटन और ऑडियो",
  listenAudio: "सुनें",
  stopAudio: "रोकें",
  quickNearby: "पास के मंदिर",
  quickFreeDarshan: "निःशुल्क दर्शन",
  quickAnnaprasadam: "अन्नप्रसादम",
  quickDarshanTimings: "दर्शन समय",
  quickShastraGuide: "शास्त्र तीर्थ",
  quickRouteGuide: "सैटेलाइट रास्ता",
  slideshowTitle: "भारत के सबसे प्रसिद्ध पवित्र मंदिर",
  slideshowSubtitle: "प्रमुख तीर्थों का स्लाइडशो — दर्शन समय, सैटेलाइट रास्ता और शास्त्रों के अनुसार अनिवार्य स्थलों के लिए किसी भी मंदिर पर टैप करें",
  exploreAllTemples: "सभी भारतीय मंदिर देखें",
  allRegions: "संपूर्ण भारत",
  southIndia: "दक्षिण भारत",
  northIndia: "उत्तर भारत",
  eastIndia: "पूर्व भारत",
  westIndia: "पश्चिम भारत",
  centralIndia: "मध्य भारत",
  darshanLabel: "दर्शन",
  freeBusAvailable: "निःशुल्क बस",
  annaprasadamFree: "निःशुल्क भोजन",
  freeDarshanAvailable: "निःशुल्क दर्शन",
  getDirections: "रास्ता देखें",
  viewDetails: "पूरी जानकारी",
  saveTemple: "सेव करें",
  savedTemple: "सेव किया गया",
  shastraSectionTitle: "शास्त्रों व हिंदू धर्म के अनुसार इस मंदिर के आसपास अनिवार्य दर्शनीय स्थल",
  shastraSectionSubtitle: "केवल एक मंदिर देखकर घर न लौटें! शास्त्रों के अनुसार संपूर्ण पुण्य के लिए इन पवित्र स्थलों का दर्शन अवश्य करें।",
  mustVisitFirst: "सबसे पहले दर्शन करें",
  mainDarshan: "मुख्य दर्शन",
  compulsoryNext: "अगला अनिवार्य स्थल",
  sacredTeertham: "पवित्र तीर्थ",
  completeYatra: "यात्रा पूर्ण स्थल",
  aboutTemple: "इस पवित्र मंदिर के बारे में",
  dressCode: "वस्त्र एवं मर्यादा नियम",
  facilitiesTitle: "तीर्थयात्री सुविधाएँ एवं निःशुल्क सेवाएँ",
  officialPortal: "आधिकारिक मंदिर वेबसाइट",
  distanceAway: "किमी दूर",
  detectMyLocation: "मेरा लाइव GPS लें",
  locationDetected: "लाइव GPS चालू है",
  satelliteView: "सैटेलाइट व्यू",
  streetView: "सड़क मैप",
  startNavigation: "लाइव रास्ता दिखाएँ",
  openGoogleMaps: "गूगल मैप्स में खोलें",
  speakDirections: "रास्ता सुनें",
  lensTitle: "टेम्पललेंस — फोटो और GPS से मंदिर पहचानें",
  lensSubtitle: "क्या आप नहीं जानते यह कौन सा मंदिर है? बस फोटो खींचें या अपलोड करें। फोटो + आपके सटीक GPS से हम मंदिर की जानकारी और पास के सभी अनिवार्य शास्त्र स्थल बताएँगे!",
  takePhotoBtn: "कैमरा खोलें और फोटो लें",
  uploadPhotoBtn: "मंदिर की फोटो अपलोड करें",
  identifyTempleBtn: "मंदिर और पास के तीर्थ पहचानें",
  identifyingText: "फोटो और GPS की जाँच हो रही है...",
  identifiedResult: "मंदिर की पहचान हुई",
  assistantTitle: "बहुभाषी वॉइस AI सहायक",
  assistantSubtitle: "किसी भी भारतीय भाषा में बोलें! Google Gemini, ChatGPT और Claude से जुड़ा — बिना पढ़े-लिखे लोगों को भी ऐप चलाना सिखाता है।",
  appVoiceTutorBtn: "यह ऐप कैसे चलाएँ (वॉइस गाइड सुनें)",
  tapToSpeak: "माइक दबाकर बोलें",
  listeningNow: "सुन रहे हैं... अब बोलिए",
  typeOrSpeakPlaceholder: "किसी भी मंदिर, निःशुल्क दर्शन, भोजन या ऐप के उपयोग के बारे में पूछें...",
  sendMessage: "भेजें",
  aiEngineLabel: "AI इंजन",
  loginTitle: "यात्रा सहायक में लॉगिन करें",
  loginSubtitle: "अपने असली Google खाते (Google 2-Step Verification सुरक्षित) से लॉगिन करें और अपना डेटा Firebase में सुरक्षित रखें।",
  signupTitle: "अपना तीर्थयात्री खाता बनाएँ",
  signupSubtitle: "असली Google और Firebase सुरक्षा के साथ अपनी यात्रा सुरक्षित रखें।",
  continueWithGoogle: "Google से लॉगिन करें (2-Step Verified)",
  google2faBadge: "Google 2-Step Verification एवं Firebase सुरक्षा द्वारा संरक्षित",
  permissionConsentTitle: "असली डेटा अनुमति और गोपनीयता",
  permissionConsentDesc: "हम कोई नकली डेमो डेटा नहीं दिखाते। आपकी अनुमति से हम केवल आपका असली Google प्रोफ़ाइल, सेव किए गए मंदिर और स्कैन इतिहास Firebase में सुरक्षित रखते हैं।",
  permissionConsentCheck: "मैं अपने असली Google खाते को जोड़ने और Firebase में अपना यात्रा डेटा सुरक्षित रखने की अनुमति देता/देती हूँ।",
  emailLabel: "ईमेल पता",
  passwordLabel: "पासवर्ड",
  fullNameLabel: "पूरा नाम",
  signInBtn: "लॉगिन करें",
  createAccountBtn: "खाता बनाएँ",
  noDemoDataNotice: "केवल वास्तविक डेटा नीति: कोई डेमो डेटा नहीं। लॉगिन करने पर केवल आपका असली Firebase डेटा दिखेगा।",
  profileTitle: "मेरा वास्तविक यात्रा प्रोफ़ाइल",
  savedTemplesTab: "सेव किए मंदिर",
  recentScansTab: "फोटो स्कैन",
  yatraPlansTab: "यात्रा नोट्स",
  signInToSave: "अपनी यात्रा सुरक्षित रखने के लिए Google से लॉगिन करें",
  darkMode: "डार्क मोड",
  lightMode: "लाइट मोड",
  footerMotto: "हर पवित्र यात्रा में सदैव आपके साथ।",
  howToUseSpeech:
    "नमस्ते! यात्रा सहायक में आपका स्वागत है। आइए जानें इस ऐप का उपयोग कैसे करें। होम पेज पर आपको भारत के प्रसिद्ध मंदिरों का स्लाइडशो दिखेगा। यदि आप किसी नए मंदिर में हैं और नाम नहीं जानते, तो फोटो स्कैन बटन दबाकर फोटो खींचें — ऐप आपको मंदिर का नाम और शास्त्रों के अनुसार पास के सभी अनिवार्य दर्शनीय स्थल बताएगा। सैटेलाइट मैप बटन से आप अपने स्थान से सीधे मंदिर का असली रास्ता और बोलने वाला गाइड सुन सकते हैं।",
};

const ta: TranslationDictionary = {
  ...en,
  brandName: "யாத்ரா சஹாயக் (Yatra Sahak)",
  brandTagline: "உங்கள் புனித கோவில் பயண துணைவர்",
  navHome: "முகப்பு",
  navExplore: "கோவில்கள்",
  navTempleLens: "புகைப்பட ஸ்கேன்",
  navMap: "செயற்கைக்கோள் வரைபடம்",
  navAssistant: "குரல் AI",
  navProfile: "கணக்கு",
  navLogin: "உள்நுழை",
  navLogout: "வெளியேறு",
  heroGreeting: "வணக்கம்! யாத்ரா சஹாயக்கிற்கு வரவேற்கிறோம்",
  heroTitle: "இந்தியாவின் புனித ஆலயங்களை எளிதாக தரிசிக்கவும்",
  heroSubtitle: "உண்மையான செயற்கைக்கோள் வழித்தடங்கள், சாஸ்திரப்படி கட்டாயம் தரிசிக்க வேண்டிய இடங்கள், புகைப்பட கோவில் அடையாளம் மற்றும் தமிழ் குரல் வழிகாட்டி.",
  searchPlaceholder: "திருமலை, மதுரை, இராமேஸ்வரம், காசி தேடுங்கள்...",
  voiceSearch: "பேசித் தேடுங்கள்",
  scanPhotoCta: "கோவில் பெயர் தெரியவில்லையா? புகைப்படம் எடுக்கவும்",
  easyMode: "எளிய குரல் முறை",
  easyModeDesc: "படிக்கத் தெரியாதவர்களுக்கும் பெரிய பொத்தான்கள் & குரல்",
  listenAudio: "கேளுங்கள்",
  stopAudio: "நிறுத்து",
  quickNearby: "அருகிலுள்ள கோவில்கள்",
  quickFreeDarshan: "இலவச தரிசனம்",
  quickAnnaprasadam: "அன்னதானம்",
  quickDarshanTimings: "தரிசன நேரம்",
  quickShastraGuide: "சாஸ்திர தலங்கள்",
  quickRouteGuide: "வழித்தடம்",
  slideshowTitle: "இந்தியாவின் புகழ்பெற்ற புனித ஆலயங்கள்",
  exploreAllTemples: "அனைத்து இந்திய கோவில்களையும் காண்க",
  allRegions: "முழு இந்தியா",
  southIndia: "தென் இந்தியா",
  northIndia: "வட இந்தியா",
  eastIndia: "கிழக்கு இந்தியா",
  westIndia: "மேற்கு இந்தியா",
  centralIndia: "மத்திய இந்தியா",
  getDirections: "வழி காட்டு",
  viewDetails: "முழு விவரம்",
  shastraSectionTitle: "சாஸ்திரம் மற்றும் இந்து தர்மப்படி கட்டாயம் தரிசிக்க வேண்டிய அருகிலுள்ள இடங்கள்",
  mustVisitFirst: "முதலில் தரிசிக்கவும்",
  mainDarshan: "முதன்மை தரிசனம்",
  compulsoryNext: "அடுத்து கட்டாயம்",
  sacredTeertham: "புனித தீர்த்தம்",
  completeYatra: "யாத்திரை நிறைவு",
  lensTitle: "டெம்பிள்லென்ஸ் — புகைப்படம் & GPS கோவில் அடையாளம்",
  takePhotoBtn: "கேமராவில் படம் எடுக்கவும்",
  uploadPhotoBtn: "புகைப்படம் பதிவேற்றவும்",
  identifyTempleBtn: "கோவில் & அருகிலுள்ள தலங்களை கண்டறி",
  assistantTitle: "பன்மொழி குரல் AI உதவியாளர்",
  appVoiceTutorBtn: "இந்த செயலியை பயன்படுத்துவது எப்படி (குரல் வழிகாட்டி)",
  tapToSpeak: "மைக்கை அழுத்தி பேசுங்கள்",
  continueWithGoogle: "Google மூலம் உள்நுழையவும் (2-Step Verified)",
  darkMode: "இருள் முறை",
  lightMode: "ஒளி முறை",
  footerMotto: "ஒவ்வொரு புனித பயணத்திலும் என்றும் உங்களுடன்.",
  howToUseSpeech:
    "வணக்கம்! யாத்ரா சஹாயக் செயலிக்கு வரவேற்கிறோம். முகப்பு பக்கத்தில் இந்தியாவின் புகழ்பெற்ற கோவில்களை காணலாம். தெரியாத கோவிலின் புகைப்படம் எடுக்க புகைப்பட ஸ்கேன் பொத்தானை அழுத்தவும். சாஸ்திரப்படி அருகில் கட்டாயம் பார்க்க வேண்டிய இடங்களையும், செயற்கைக்கோள் வரைபட வழியையும் தமிழில் கேட்கலாம்.",
};

const kn: TranslationDictionary = {
  ...en,
  brandName: "ಯಾತ್ರಾ ಸಹಾಯಕ್ (Yatra Sahak)",
  brandTagline: "ನಿಮ್ಮ ಪವಿತ್ರ ದೇವಾಲಯ ಪ್ರಯಾಣ ಸಂಗಾತಿ",
  navHome: "ಮುಖಪುಟ",
  navExplore: "ದೇವಾಲಯಗಳು",
  navTempleLens: "ಫೋಟೋ ಸ್ಕ್ಯಾನ್",
  navMap: "ಸ್ಯಾಟಲೈಟ್ ಮ್ಯಾಪ್",
  navAssistant: "ವಾಯ್ಸ್ AI",
  navProfile: "ಖಾತೆ",
  navLogin: "ಲಾಗಿನ್",
  navLogout: "ಲಾಗ್ ಔಟ್",
  heroGreeting: "ನಮಸ್ಕಾರ! ಯಾತ್ರಾ ಸಹಾಯಕ್‌ಗೆ ಸ್ವಾಗತ",
  heroTitle: "ಭಾರತದ ಪವಿತ್ರ ದೇವಾಲಯಗಳ ಸುಗಮ ದರ್ಶನ",
  heroSubtitle: "ನಿಜವಾದ ಸ್ಯಾಟಲೈಟ್ ನಕ್ಷೆ, ಶಾಸ್ತ್ರಗಳ ಪ್ರಕಾರ ಕಡ್ಡಾಯವಾಗಿ ಭೇಟಿ ನೀಡಬೇಕಾದ ಸಮೀಪದ ಸ್ಥಳಗಳು, ಫೋಟೋ ಗುರುತಿಸುವಿಕೆ ಮತ್ತು ಕನ್ನಡ ಧ್ವನಿ ಮಾರ್ಗದರ್ಶನ.",
  searchPlaceholder: "ತಿರುಮಲ, ಹಂಪಿ, ಕಾಶಿ, ಕೇದಾರನಾಥ ಹುಡುಕಿ...",
  voiceSearch: "ಮಾತನಾಡಿ ಹುಡುಕಿ",
  scanPhotoCta: "ದೇವಾಲಯದ ಹೆಸರು ಗೊತ್ತಿಲ್ಲವೇ? ಫೋಟೋ ತೆಗೆಯಿರಿ",
  easyMode: "ಸುಲಭ ಧ್ವನಿ ಮೋಡ್",
  listenAudio: "ಆಲಿಸಿ",
  stopAudio: "ನಿಲ್ಲಿಸಿ",
  quickNearby: "ಹತ್ತಿರದ ದೇವಾಲಯ",
  quickFreeDarshan: "ಉಚಿತ ದರ್ಶನ",
  quickAnnaprasadam: "ಅನ್ನಪ್ರಸಾದ",
  quickDarshanTimings: "ದರ್ಶನ ಸಮಯ",
  quickShastraGuide: "ಶಾಸ್ತ್ರ ಸ್ಥಳಗಳು",
  quickRouteGuide: "ಮಾರ್ಗದರ್ಶಿ",
  slideshowTitle: "ಭಾರತದ ಅತ್ಯಂತ ಪ್ರಸಿದ್ಧ ದೇವಾಲಯಗಳು",
  getDirections: "ದಾರಿ ತೋರಿಸಿ",
  shastraSectionTitle: "ಶಾಸ್ತ್ರ ಮತ್ತು ಹಿಂದೂ ಧರ್ಮದ ಪ್ರಕಾರ ಸುತ್ತಮುತ್ತ ಕಡ್ಡಾಯವಾಗಿ ಭೇಟಿ ನೀಡಬೇಕಾದ ಸ್ಥಳಗಳು",
  continueWithGoogle: "Google ಮೂಲಕ ಲಾಗಿನ್ (2-Step Verified)",
  appVoiceTutorBtn: "ಈ ಆ್ಯಪ್ ಬಳಸುವುದು ಹೇಗೆ (ಧ್ವನಿ ಮಾರ್ಗದರ್ಶಿ)",
  howToUseSpeech:
    "ನಮಸ್ಕಾರ! ಯಾತ್ರಾ ಸಹಾಯಕ್‌ಗೆ ಸ್ವಾಗತ. ಹೋಮ್ ಸ್ಕ್ರೀನ್‌ನಲ್ಲಿ ಭಾರತದ ಪ್ರಸಿದ್ಧ ದೇವಾಲಯಗಳನ್ನು ನೋಡಬಹುದು. ಗೊತ್ತಿಲ್ಲದ ದೇವಾಲಯದ ಫೋಟೋ ತೆಗೆಯಲು ಫೋಟೋ ಸ್ಕ್ಯಾನ್ ಬಟನ್ ಒತ್ತಿರಿ. ಶಾಸ್ತ್ರಗಳ ಪ್ರಕಾರ ಸಮೀಪದ ಕಡ್ಡಾಯ ಸ್ಥಳಗಳು ಮತ್ತು ಸ್ಯಾಟಲೈಟ್ ದಾರಿ ಕನ್ನಡದಲ್ಲಿ ಸಿಗುತ್ತದೆ.",
};

const ml: TranslationDictionary = {
  ...en,
  brandName: "യാത്രാ സഹായക് (Yatra Sahak)",
  brandTagline: "നിങ്ങളുടെ പുണ്യ ക്ഷേത്ര യാത്രാ സഹായി",
  navHome: "ഹോം",
  navExplore: "ക്ഷേത്രങ്ങൾ",
  navTempleLens: "ഫോട്ടോ സ്കാൻ",
  navMap: "സാറ്റലൈറ്റ് മാപ്പ്",
  navAssistant: "വോയ്സ് AI",
  navProfile: "അക്കൗണ്ട്",
  navLogin: "ലോഗിൻ",
  navLogout: "ലോഗൗട്ട്",
  heroGreeting: "നമസ്കാരം! യാത്രാ സഹായക്കിലേക്ക് സ്വാഗതം",
  heroTitle: "ഇന്ത്യയിലെ പുണ്യ ക്ഷേത്രങ്ങളിലേക്കുള്ള സുഗമ യാത്ര",
  heroSubtitle: "യഥാർത്ഥ സാറ്റലൈറ്റ് മാപ്പ് വഴികൾ, ശാസ്ത്രപ്രകാരം നിർബന്ധമായും ദർശിക്കേണ്ട സമീപ സ്ഥലങ്ങൾ, ഫോട്ടോ തിരിച്ചറിയൽ, മലയാളം ശബ്ദ സഹായം.",
  searchPlaceholder: "ശബരിമല, പത്മനാഭസ്വാമി, തിരുമല, കാശി തിരയുക...",
  listenAudio: "കേൾക്കുക",
  stopAudio: "നിർത്തുക",
  quickNearby: "സമീപ ക്ഷേത്രങ്ങൾ",
  quickFreeDarshan: "സൗജന്യ ദർശനം",
  quickAnnaprasadam: "അന്നദാനം",
  quickDarshanTimings: "ദർശന സമയം",
  quickShastraGuide: "ശാസ്ത്ര സ്ഥലങ്ങൾ",
  quickRouteGuide: "സാറ്റലൈറ്റ് വഴി",
  slideshowTitle: "ഇന്ത്യയിലെ പ്രശസ്ത പുണ്യ ക്ഷേത്രങ്ങൾ",
  getDirections: "വഴി കാണിക്കുക",
  shastraSectionTitle: "ശാസ്ത്രങ്ങളും ഹിന്ദു ധർമ്മവും അനുസരിച്ച് സമീപത്ത് നിർബന്ധമായും സന്ദർശിക്കേണ്ട സ്ഥലങ്ങൾ",
  continueWithGoogle: "Google വഴി ലോഗിൻ ചെയ്യുക (2-Step Verified)",
  appVoiceTutorBtn: "ഈ ആപ്പ് എങ്ങനെ ഉപയോഗിക്കാം (ശബ്ദ സഹായി)",
};

const mr: TranslationDictionary = {
  ...en,
  brandName: "यात्रा सहायक (Yatra Sahak)",
  brandTagline: "तुमचा पवित्र मंदिर यात्रा सोबती",
  navHome: "होम",
  navExplore: "मंदिरे",
  navTempleLens: "फोटो स्कॅन",
  navMap: "सॅटेलाइट मॅप",
  navAssistant: "व्हॉइस AI",
  navProfile: "खाते",
  navLogin: "लॉगिन",
  navLogout: "लॉग आउट",
  heroGreeting: "नमस्कार! यात्रा सहायकमध्ये स्वागत आहे",
  heroTitle: "भारतातील पवित्र मंदिरांची सुगम यात्रा",
  heroSubtitle: "खरा सॅटेलाइट नकाशा, शास्त्रांनुसार जवळील अनिवार्य तीर्थस्थळे, फोटोद्वारे मंदिर ओळख आणि मराठी आवाज मार्गदर्शन.",
  searchPlaceholder: "शिर्डी, सिद्धिविनायक, तिरुमला, काशी शोधा...",
  listenAudio: "ऐका",
  stopAudio: "थांबा",
  quickNearby: "जवळची मंदिरे",
  quickFreeDarshan: "मोफत दर्शन",
  quickAnnaprasadam: "अन्नप्रसाद",
  quickDarshanTimings: "दर्शन वेळ",
  quickShastraGuide: "शास्त्र स्थळे",
  quickRouteGuide: "सॅटेलाइट मार्ग",
  slideshowTitle: "भारतातील सर्वात प्रसिद्ध पवित्र मंदिरे",
  getDirections: "मार्ग दाखवा",
  shastraSectionTitle: "शास्त्र व हिंदू धर्मानुसार या मंदिराभोवती अवश्य भेट देण्याची पवित्र स्थळे",
  continueWithGoogle: "Google द्वारे लॉगिन करा (2-Step Verified)",
  appVoiceTutorBtn: "हे अॅप कसे वापरावे (आवाज मार्गदर्शन)",
};

const bn: TranslationDictionary = {
  ...en,
  brandName: "যাত্রা সহায়ক (Yatra Sahak)",
  brandTagline: "আপনার পবিত্র মন্দির ভ্রমণ সঙ্গী",
  navHome: "হোম",
  navExplore: "মন্দির",
  navTempleLens: "ফটো স্ক্যান",
  navMap: "স্যাটেলাইট ম্যাপ",
  navAssistant: "ভয়েস AI",
  navProfile: "অ্যাকাউন্ট",
  navLogin: "লগইন",
  navLogout: "লগ আউট",
  heroGreeting: "নমস্কার! যাত্রা সহায়কে স্বাগতম",
  heroTitle: "ভারতের পবিত্র মন্দিরগুলির সহজ তীর্থযাত্রা",
  heroSubtitle: "আসল স্যাটেলাইট ম্যাপ, শাস্ত্র অনুযায়ী কাছাকাছি অবশ্য দর্শনীয় স্থান, ছবির মাধ্যমে মন্দির চেনা এবং বাংলা ভয়েস গাইড।",
  searchPlaceholder: "দক্ষিণেশ্বর, পুরী, কাশী, কামাখ্যা খুঁজুন...",
  listenAudio: "শুনুন",
  stopAudio: "থামুন",
  quickNearby: "কাছের মন্দির",
  quickFreeDarshan: "বিনামূল্যে দর্শন",
  quickAnnaprasadam: "অন্নপ্রসাদ",
  quickDarshanTimings: "দর্শনের সময়",
  quickShastraGuide: "শাস্ত্র স্থান",
  quickRouteGuide: "স্যাটেলাইট পথ",
  slideshowTitle: "ভারতের বিখ্যাত পবিত্র মন্দিরসমূহ",
  getDirections: "পথ দেখুন",
  shastraSectionTitle: "শাস্ত্র ও হিন্দু ধর্ম অনুযায়ী এই মন্দিরের আশেপাশে অবশ্যই দর্শনীয় পবিত্র স্থান",
  continueWithGoogle: "Google দিয়ে লগইন করুন (2-Step Verified)",
  appVoiceTutorBtn: "এই অ্যাপটি কীভাবে ব্যবহার করবেন (ভয়েস গাইড)",
};

const gu: TranslationDictionary = {
  ...en,
  brandName: "યાત્રા સહાયક (Yatra Sahak)",
  brandTagline: "તમારો પવિત્ર મંદિર યાત્રા સાથી",
  navHome: "હોમ",
  navExplore: "મંદિરો",
  navTempleLens: "ફોટો સ્કેન",
  navMap: "સેટેલાઇટ મેપ",
  navAssistant: "વોઇસ AI",
  navProfile: "ખાતું",
  navLogin: "લોગિન",
  navLogout: "લોગ આઉટ",
  heroGreeting: "નમસ્તે! યાત્રા સહાયકમાં સ્વાગત છે",
  heroTitle: "ભારતના પવિત્ર મંદિરોની સુગમ યાત્રા",
  heroSubtitle: "અસલી સેટેલાઇટ નકશો, શાસ્ત્રો મુજબ નજીકના અનિવાર્ય તીર્થસ્થાનો, ફોટો દ્વારા મંદિર ઓળખ અને ગુજરાતી અવાજ માર્ગદર્શન.",
  searchPlaceholder: "સોમનાથ, દ્વારકા, તિરુમાલા, કાશી શોધો...",
  listenAudio: "સાંભળો",
  stopAudio: "રોકો",
  quickNearby: "નજીકના મંદિરો",
  quickFreeDarshan: "મફત દર્શન",
  quickAnnaprasadam: "અન્નપ્રસાદ",
  quickDarshanTimings: "દર્શન સમય",
  quickShastraGuide: "શાસ્ત્ર સ્થળો",
  quickRouteGuide: "સેટેલાઇટ માર્ગ",
  slideshowTitle: "ભારતના સૌથી પ્રસિદ્ધ પવિત્ર મંદિરો",
  getDirections: "રસ્તો જુઓ",
  shastraSectionTitle: "શાસ્ત્રો અને હિંદુ ધર્મ મુજબ આ મંદિરની આસપાસ અવશ્ય દર્શન કરવાના પવિત્ર સ્થળો",
  continueWithGoogle: "Google વડે લોગિન કરો (2-Step Verified)",
  appVoiceTutorBtn: "આ એપ કેવી રીતે વાપરવી (વોઇસ ગાઇડ)",
};

const pa: TranslationDictionary = {
  ...en,
  brandName: "ਯਾਤਰਾ ਸਹਾਇਕ (Yatra Sahak)",
  brandTagline: "ਤੁਹਾਡਾ ਪਵਿੱਤਰ ਤੀਰਥ ਯਾਤਰਾ ਸਾਥੀ",
  navHome: "ਹੋਮ",
  navExplore: "ਤੀਰਥ ਸਥਾਨ",
  navTempleLens: "ਫੋਟੋ ਸਕੈਨ",
  navMap: "ਸੈਟੇਲਾਈਟ ਮੈਪ",
  navAssistant: "ਵੌਇਸ AI",
  navProfile: "ਖਾਤਾ",
  navLogin: "ਲੌਗਇਨ",
  navLogout: "ਲੌਗ ਆਉਟ",
  heroGreeting: "ਸਤ ਸ੍ਰੀ ਅਕਾਲ! ਯਾਤਰਾ ਸਹਾਇਕ ਵਿੱਚ ਜੀ ਆਇਆਂ ਨੂੰ",
  heroTitle: "ਭਾਰਤ ਦੇ ਪਵਿੱਤਰ ਅਸਥਾਨਾਂ ਦੀ ਸੁਖਾਲੀ ਯਾਤਰਾ",
  heroSubtitle: "ਅਸਲੀ ਸੈਟੇਲਾਈਟ ਮੈਪ, ਸ਼ਾਸਤਰਾਂ ਅਨੁਸਾਰ ਨੇੜਲੇ ਜ਼ਰੂਰੀ ਸਥਾਨ, ਫੋਟੋ ਪਛਾਣ ਅਤੇ ਪੰਜਾਬੀ ਆਵਾਜ਼ ਮਾਰਗਦਰਸ਼ਨ।",
  searchPlaceholder: "ਸ੍ਰੀ ਹਰਿਮੰਦਰ ਸਾਹਿਬ, ਵੈਸ਼ਨੋ ਦੇਵੀ, ਕਾਸ਼ੀ ਖੋਜੋ...",
  listenAudio: "ਸੁਣੋ",
  stopAudio: "ਰੋਕੋ",
  quickNearby: "ਨੇੜਲੇ ਸਥਾਨ",
  quickFreeDarshan: "ਮੁਫ਼ਤ ਦਰਸ਼ਨ",
  quickAnnaprasadam: "ਲੰਗਰ / ਪ੍ਰਸਾਦ",
  quickDarshanTimings: "ਦਰਸ਼ਨ ਸਮਾਂ",
  quickShastraGuide: "ਜ਼ਰੂਰੀ ਸਥਾਨ",
  quickRouteGuide: "ਸੈਟੇਲਾਈਟ ਰਸਤਾ",
  slideshowTitle: "ਭਾਰਤ ਦੇ ਪ੍ਰਸਿੱਧ ਪਵਿੱਤਰ ਅਸਥਾਨ",
  getDirections: "ਰਸਤਾ ਵੇਖੋ",
  continueWithGoogle: "Google ਨਾਲ ਲੌਗਇਨ ਕਰੋ (2-Step Verified)",
  appVoiceTutorBtn: "ਇਸ ਐਪ ਦੀ ਵਰਤੋਂ ਕਿਵੇਂ ਕਰੀਏ (ਆਵਾਜ਼ ਗਾਈਡ)",
};

export const TRANSLATIONS: Record<LanguageCode, TranslationDictionary> = {
  en,
  te,
  hi,
  ta,
  kn,
  ml,
  mr,
  bn,
  gu,
  pa,
};

export function getLanguageMeta(code: LanguageCode): LanguageMeta {
  return SUPPORTED_LANGUAGES.find((l) => l.code === code) || SUPPORTED_LANGUAGES[0];
}
