import { createContext, useContext, useState } from "react";

const translations = {
  en: {
    nav_home: "Home",
    nav_services: "Services",
    nav_for_workers: "For Workers",
    nav_for_cooperatives: "For Cooperatives",
    nav_about: "About",
    nav_support: "Support",
    nav_login: "Login",
    nav_signup: "Sign Up",
    hero_title_1: "Right Person.",
    hero_title_2: "Right Skill.",
    hero_title_3: "Right at Your Doorstep.",
    hero_subtitle: "Connecting households with verified cooperative workers for reliable, affordable and trusted services.",
    hero_cta_book: "Book a Service",
    hero_cta_worker: "Become a Worker",
    footer_tagline: "Together We Build Better Communities",
    footer_admin: "Cooperative Federation Login",
    popular_services: "Popular Services",
    view_all: "View All",
    services_title: "Browse Services",
    services_subtitle: "Verified cooperative workers for every household and community need — search or filter by category.",
    search_placeholder: "Search for a service (e.g. Electrician, Cleaning)",
    filters: "Filters",
    book_now: "Book Now",
    workers_suffix: "workers",
    no_results: "No services found. Try a different search or category.",
  },
  hi: {
    nav_home: "होम",
    nav_services: "सेवाएं",
    nav_for_workers: "कामगारों के लिए",
    nav_for_cooperatives: "सहकारी समितियों के लिए",
    nav_about: "हमारे बारे में",
    nav_support: "सहायता",
    nav_login: "लॉगिन",
    nav_signup: "साइन अप करें",
    hero_title_1: "सही व्यक्ति।",
    hero_title_2: "सही कौशल।",
    hero_title_3: "आपके दरवाज़े पर।",
    hero_subtitle: "विश्वसनीय, किफायती और भरोसेमंद सेवाओं के लिए घरों को सत्यापित सहकारी कामगारों से जोड़ना।",
    hero_cta_book: "सेवा बुक करें",
    hero_cta_worker: "कामगार बनें",
    footer_tagline: "साथ मिलकर हम बेहतर समुदाय बनाते हैं",
    footer_admin: "सहकारी फेडरेशन लॉगिन",
    popular_services: "लोकप्रिय सेवाएं",
    view_all: "सभी देखें",
    services_title: "सेवाएं ब्राउज़ करें",
    services_subtitle: "हर घर और सामुदायिक ज़रूरत के लिए सत्यापित सहकारी कामगार — खोजें या श्रेणी अनुसार फ़िल्टर करें।",
    search_placeholder: "सेवा खोजें (जैसे इलेक्ट्रीशियन, सफाई)",
    filters: "फ़िल्टर",
    book_now: "बुक करें",
    workers_suffix: "कामगार",
    no_results: "कोई सेवा नहीं मिली। कृपया अलग खोज या श्रेणी आज़माएं।",
  },
  or: {
    nav_home: "ମୂଳପୃଷ୍ଠା",
    nav_services: "ସେବାଗୁଡ଼ିକ",
    nav_for_workers: "କର୍ମୀଙ୍କ ପାଇଁ",
    nav_for_cooperatives: "ସମବାୟ ସମିତି ପାଇଁ",
    nav_about: "ଆମ ବିଷୟରେ",
    nav_support: "ସହାୟତା",
    nav_login: "ଲଗଇନ୍",
    nav_signup: "ସାଇନ୍ ଅପ୍",
    hero_title_1: "ସଠିକ୍ ବ୍ୟକ୍ତି।",
    hero_title_2: "ସଠିକ୍ ଦକ୍ଷତା।",
    hero_title_3: "ଆପଣଙ୍କ ଦୁଆର ପାଖରେ।",
    hero_subtitle: "ବିଶ୍ୱସନୀୟ, ସାଶ୍ରୟୀ ଏବଂ ଭରସାଯୋଗ୍ୟ ସେବା ପାଇଁ ପରିବାରଙ୍କୁ ଯାଞ୍ଚିତ ସମବାୟ କର୍ମୀଙ୍କ ସହ ଯୋଡ଼ିବା।",
    hero_cta_book: "ସେବା ବୁକ୍ କରନ୍ତୁ",
    hero_cta_worker: "କର୍ମୀ ହୁଅନ୍ତୁ",
    footer_tagline: "ମିଳିତ ଭାବେ ଆମେ ଉନ୍ନତ ସମ୍ପ୍ରଦାୟ ଗଢ଼ିବା",
    footer_admin: "ସମବାୟ ଫେଡେରେସନ୍ ଲଗଇନ୍",
    popular_services: "ଲୋକପ୍ରିୟ ସେବାଗୁଡ଼ିକ",
    view_all: "ସବୁ ଦେଖନ୍ତୁ",
    services_title: "ସେବାଗୁଡ଼ିକ ବ୍ରାଉଜ୍ କରନ୍ତୁ",
    services_subtitle: "ପ୍ରତ୍ୟେକ ଘର ଏବଂ ସାମ୍ପ୍ରଦାୟିକ ଆବଶ୍ୟକତା ପାଇଁ ଯାଞ୍ଚିତ ସମବାୟ କର୍ମୀ — ଖୋଜନ୍ତୁ କିମ୍ବା ବର୍ଗ ଅନୁସାରେ ଫିଲଟର୍ କରନ୍ତୁ।",
    search_placeholder: "ସେବା ଖୋଜନ୍ତୁ (ଉଦାହରଣ: ଇଲେକ୍ଟ୍ରିସିଆନ୍, ସଫେଇ)",
    filters: "ଫିଲଟର୍",
    book_now: "ବୁକ୍ କରନ୍ତୁ",
    workers_suffix: "କର୍ମୀ",
    no_results: "କୌଣସି ସେବା ମିଳିଲା ନାହିଁ। ଦୟାକରି ଭିନ୍ନ ଖୋଜ କିମ୍ବା ବର୍ଗ ଚେଷ୍ଟା କରନ୍ତୁ।",
  },
};

export const categoryLabels = {
  en: { All: "All", "Home Repair": "Home Repair", Cleaning: "Cleaning", Care: "Care", Transport: "Transport", Outdoor: "Outdoor" },
  hi: { All: "सभी", "Home Repair": "घर की मरम्मत", Cleaning: "सफाई", Care: "देखभाल", Transport: "परिवहन", Outdoor: "बाहरी" },
  or: { All: "ସବୁ", "Home Repair": "ଗୃହ ମରାମତି", Cleaning: "ସଫେଇ", Care: "ଯତ୍ନ", Transport: "ପରିବହନ", Outdoor: "ବାହାର" },
};

export const languages = [
  { code: "en", label: "English" },
  { code: "hi", label: "हिंदी" },
  { code: "or", label: "ଓଡ଼ିଆ" },
];

const LanguageContext = createContext(null);

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState("en");

  const t = (key) => translations[lang]?.[key] ?? translations.en[key] ?? key;

  return (
    <LanguageContext.Provider value={{ lang, setLang, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error("useLanguage must be used within LanguageProvider");
  const { lang } = ctx;
  const tCategory = (cat) => categoryLabels[lang]?.[cat] ?? cat;
  return { ...ctx, tCategory };
}
