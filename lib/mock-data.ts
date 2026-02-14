// ============================================
// MOCK DATA — Pulse Analytics Dashboard
// ============================================

// --- Stat Cards ---
export const stats = [
  {
    label: "Vues",
    value: "128.4K",
    change: +12.5,
    icon: "eye",
  },
  {
    label: "Abonnés",
    value: "45.2K",
    change: +3.2,
    icon: "users",
  },
  {
    label: "Revenus",
    value: "$2,847",
    change: +8.1,
    icon: "dollar-sign",
  },
  {
    label: "Watch Time",
    value: "1,247h",
    change: +5.7,
    icon: "clock",
  },
];

// --- Views over 30 days (line chart) ---
export const viewsOverTime = Array.from({ length: 30 }, (_, i) => {
  const date = new Date(2026, 0, i + 1);
  return {
    date: date.toLocaleDateString("en-US", { month: "short", day: "numeric" }),
    views: Math.floor(3000 + Math.random() * 4000 + Math.sin(i / 3) * 1500),
  };
});

// --- Top 5 videos (bar chart) ---
export const topVideos = [
  { title: "Maîtriser Claude Code", views: 42300 },
  { title: "Next.js 15 Guide Complet", views: 38100 },
  { title: "Construire un SaaS en 24h", views: 29800 },
  { title: "Tailwind CSS Tips & Tricks", views: 21500 },
  { title: "React Server Components", views: 18200 },
];

// --- Recent videos (table) ---
export const recentVideos = [
  { id: 1, title: "Maîtriser Claude Code - 16 Leçons", views: 42300, likes: 3210, date: "2026-01-10", status: "published" },
  { id: 2, title: "Next.js 15 : Le Guide Complet", views: 38100, likes: 2870, date: "2026-01-05", status: "published" },
  { id: 3, title: "Construire un SaaS en 24h", views: 29800, likes: 2340, date: "2025-12-28", status: "published" },
  { id: 4, title: "Tailwind CSS : 20 Tips Avancés", views: 21500, likes: 1650, date: "2025-12-20", status: "published" },
  { id: 5, title: "React Server Components Expliqué", views: 18200, likes: 1420, date: "2025-12-15", status: "published" },
  { id: 6, title: "Cursor vs Claude Code", views: 15600, likes: 1180, date: "2025-12-10", status: "published" },
  { id: 7, title: "Déployer avec Vercel en 5 min", views: 12400, likes: 980, date: "2025-12-05", status: "published" },
  { id: 8, title: "Mon Setup Dev 2026", views: 9800, likes: 890, date: "2025-11-28", status: "published" },
  { id: 9, title: "TypeScript Avancé : Generics", views: 0, likes: 0, date: "2026-01-15", status: "draft" },
  { id: 10, title: "Supabase vs Firebase en 2026", views: 0, likes: 0, date: "2026-01-18", status: "draft" },
];

// --- Notifications ---
export const notifications = [
  { id: 1, type: "milestone", title: "100K vues atteintes !", description: "Votre vidéo \"Maîtriser Claude Code\" a dépassé 100 000 vues.", time: "2h ago", read: false },
  { id: 2, type: "mention", title: "Nouveau commentaire", description: "@dev_sarah a commenté : \"Meilleur tuto Claude Code que j'ai vu !\"", time: "3h ago", read: false },
  { id: 3, type: "system", title: "Paiement reçu", description: "Un paiement de $1,247.00 a été crédité sur votre compte.", time: "5h ago", read: false },
  { id: 4, type: "alert", title: "Pic de trafic détecté", description: "Votre chaîne connaît un trafic 3x supérieur à la normale.", time: "Yesterday", read: true },
  { id: 5, type: "milestone", title: "45K abonnés !", description: "Félicitations ! Vous avez atteint 45 000 abonnés.", time: "2 days ago", read: true },
  { id: 6, type: "mention", title: "Réponse à votre commentaire", description: "@techguru42 a répondu : \"Totalement d'accord avec ton approche.\"", time: "3 days ago", read: true },
  { id: 7, type: "system", title: "Rapport hebdomadaire", description: "Votre rapport de performance de la semaine est disponible.", time: "4 days ago", read: true },
  { id: 8, type: "alert", title: "Vidéo signalée", description: "Votre vidéo \"Setup Dev\" a reçu une réclamation de droits d'auteur.", time: "5 days ago", read: true },
];

// ============================================
// ANALYTICS PAGE DATA
// ============================================

// --- Views per day (detailed, 30 days) ---
export const viewsPerDay = Array.from({ length: 30 }, (_, i) => {
  const date = new Date(2026, 0, i + 1);
  return {
    date: date.toLocaleDateString("fr-FR", { day: "numeric", month: "short" }),
    vues: Math.floor(3000 + Math.random() * 4000 + Math.sin(i / 3) * 1500),
    visiteurs: Math.floor(1800 + Math.random() * 2500 + Math.sin(i / 3) * 800),
  };
});

// --- Traffic sources (pie chart) ---
export const trafficSources = [
  { name: "Recherche YouTube", value: 42, color: "#8B5CF6" },
  { name: "Suggestions", value: 28, color: "#A78BFA" },
  { name: "Externe", value: 15, color: "#C4B5FD" },
  { name: "Direct", value: 10, color: "#DDD6FE" },
  { name: "Playlists", value: 5, color: "#EDE9FE" },
];

// --- Top videos with detailed analytics ---
export const topVideosAnalytics = [
  { title: "Maîtriser Claude Code", vues: 42300, watchTime: 285, ctr: 8.2, avgDuration: "12:35" },
  { title: "Next.js 15 Guide Complet", vues: 38100, watchTime: 248, ctr: 7.8, avgDuration: "15:20" },
  { title: "Construire un SaaS en 24h", vues: 29800, watchTime: 195, ctr: 6.5, avgDuration: "22:10" },
  { title: "Tailwind CSS Tips & Tricks", vues: 21500, watchTime: 142, ctr: 5.9, avgDuration: "8:45" },
  { title: "React Server Components", vues: 18200, watchTime: 118, ctr: 5.4, avgDuration: "14:50" },
];

// ============================================
// AUDIENCE PAGE DATA
// ============================================

// --- Age distribution ---
export const ageDistribution = [
  { range: "13-17", pourcentage: 5 },
  { range: "18-24", pourcentage: 32 },
  { range: "25-34", pourcentage: 38 },
  { range: "35-44", pourcentage: 15 },
  { range: "45-54", pourcentage: 7 },
  { range: "55+", pourcentage: 3 },
];

// --- Gender distribution ---
export const genderDistribution = [
  { name: "Homme", value: 72, color: "#8B5CF6" },
  { name: "Femme", value: 24, color: "#A78BFA" },
  { name: "Autre", value: 4, color: "#C4B5FD" },
];

// --- Top countries ---
export const topCountries = [
  { country: "France", viewers: 18500, pourcentage: 41, flag: "🇫🇷" },
  { country: "Canada", viewers: 5400, pourcentage: 12, flag: "🇨🇦" },
  { country: "Belgique", viewers: 4050, pourcentage: 9, flag: "🇧🇪" },
  { country: "Suisse", viewers: 3600, pourcentage: 8, flag: "🇨🇭" },
  { country: "Maroc", viewers: 2700, pourcentage: 6, flag: "🇲🇦" },
  { country: "États-Unis", viewers: 2250, pourcentage: 5, flag: "🇺🇸" },
  { country: "Tunisie", viewers: 1800, pourcentage: 4, flag: "🇹🇳" },
  { country: "Algérie", viewers: 1350, pourcentage: 3, flag: "🇩🇿" },
];

// --- Watch hours by day of week ---
export const watchHoursByDay = [
  { jour: "Lun", heures: 145 },
  { jour: "Mar", heures: 162 },
  { jour: "Mer", heures: 178 },
  { jour: "Jeu", heures: 155 },
  { jour: "Ven", heures: 189 },
  { jour: "Sam", heures: 210 },
  { jour: "Dim", heures: 198 },
];

// --- Watch hours by time of day ---
export const watchHoursByTime = Array.from({ length: 24 }, (_, i) => ({
  heure: `${i}h`,
  viewers: Math.floor(
    500 +
      Math.sin((i - 6) / 3.8) * 400 +
      (i >= 19 && i <= 23 ? 600 : 0) +
      (i >= 12 && i <= 14 ? 300 : 0) +
      Math.random() * 200
  ),
}));

// ============================================
// REVENUE PAGE DATA
// ============================================

// --- Monthly revenue (12 months) ---
export const monthlyRevenue = [
  { mois: "Fév 25", revenus: 1520, adsense: 1200, sponsoring: 320, affiliations: 0 },
  { mois: "Mar 25", revenus: 1780, adsense: 1350, sponsoring: 280, affiliations: 150 },
  { mois: "Avr 25", revenus: 1650, adsense: 1280, sponsoring: 0, affiliations: 370 },
  { mois: "Mai 25", revenus: 2100, adsense: 1500, sponsoring: 400, affiliations: 200 },
  { mois: "Jun 25", revenus: 1920, adsense: 1420, sponsoring: 300, affiliations: 200 },
  { mois: "Jul 25", revenus: 2350, adsense: 1650, sponsoring: 500, affiliations: 200 },
  { mois: "Aoû 25", revenus: 2180, adsense: 1580, sponsoring: 350, affiliations: 250 },
  { mois: "Sep 25", revenus: 2540, adsense: 1720, sponsoring: 520, affiliations: 300 },
  { mois: "Oct 25", revenus: 2380, adsense: 1680, sponsoring: 400, affiliations: 300 },
  { mois: "Nov 25", revenus: 2720, adsense: 1850, sponsoring: 520, affiliations: 350 },
  { mois: "Déc 25", revenus: 3100, adsense: 2100, sponsoring: 600, affiliations: 400 },
  { mois: "Jan 26", revenus: 2847, adsense: 1920, sponsoring: 550, affiliations: 377 },
];

// --- RPM / CPM data ---
export const rpmCpmData = [
  { mois: "Fév 25", rpm: 3.20, cpm: 5.80 },
  { mois: "Mar 25", rpm: 3.45, cpm: 6.10 },
  { mois: "Avr 25", rpm: 3.30, cpm: 5.95 },
  { mois: "Mai 25", rpm: 3.80, cpm: 6.50 },
  { mois: "Jun 25", rpm: 3.60, cpm: 6.30 },
  { mois: "Jul 25", rpm: 4.10, cpm: 7.00 },
  { mois: "Aoû 25", rpm: 3.90, cpm: 6.80 },
  { mois: "Sep 25", rpm: 4.30, cpm: 7.40 },
  { mois: "Oct 25", rpm: 4.10, cpm: 7.20 },
  { mois: "Nov 25", rpm: 4.50, cpm: 7.80 },
  { mois: "Déc 25", rpm: 5.20, cpm: 8.50 },
  { mois: "Jan 26", rpm: 4.80, cpm: 8.10 },
];

// --- Revenue per video ---
export const revenuePerVideo = [
  { title: "Maîtriser Claude Code", revenus: 845, vues: 42300, rpm: 4.98 },
  { title: "Next.js 15 Guide Complet", revenus: 720, vues: 38100, rpm: 4.72 },
  { title: "Construire un SaaS en 24h", revenus: 485, vues: 29800, rpm: 4.06 },
  { title: "Tailwind CSS Tips & Tricks", revenus: 362, vues: 21500, rpm: 4.20 },
  { title: "React Server Components", revenus: 245, vues: 18200, rpm: 3.36 },
  { title: "Cursor vs Claude Code", revenus: 198, vues: 15600, rpm: 3.17 },
  { title: "Déployer avec Vercel en 5 min", revenus: 142, vues: 12400, rpm: 2.86 },
  { title: "Mon Setup Dev 2026", revenus: 108, vues: 9800, rpm: 2.76 },
];

// --- Revenue stats ---
export const revenueStats = {
  totalRevenu: "$27,090",
  revenuMensuelMoyen: "$2,257",
  meilleurMois: "$3,100",
  rpmMoyen: "$4.02",
};

// --- User profile ---
export const userProfile = {
  name: "Naier Saidane",
  email: "naier@pulse.app",
  bio: "Créateur de contenu tech & développeur. Je construis des produits avec l'IA.",
  avatar: "",
  timezone: "Europe/Paris",
  language: "fr",
  darkMode: true,
  emailNotifications: true,
  connections: [
    { name: "YouTube", connected: true, icon: "youtube" },
    { name: "Twitter", connected: false, icon: "twitter" },
    { name: "Stripe", connected: false, icon: "credit-card" },
  ],
};
