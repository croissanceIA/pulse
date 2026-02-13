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
