# Pulse — Dashboard Analytics pour Créateurs

## Objectif

Projet de démonstration pour le B-ROLL "3 instances en parallèle" de la vidéo "Maîtriser Claude Code".

## Stack

- Next.js 15 (App Router)
- Tailwind CSS
- shadcn/ui
- Recharts
- Lucide icons

## Design

- Theme : Dark par défaut
- Couleur accent : Violet `#8B5CF6`
- Font : Inter
- Border radius : arrondi (radius-lg)
- Cards avec border subtle `border-white/10`

## Structure de base (à préparer AVANT le tournage)

```
pulse/
├── app/
│   ├── layout.tsx          # Layout principal avec sidebar
│   ├── dashboard/page.tsx  # (vide - Terminal 1)
│   ├── settings/page.tsx   # (vide - Terminal 2)
│   └── notifications/page.tsx # (vide - Terminal 3)
├── components/
│   └── sidebar.tsx         # Sidebar navigation
├── lib/
│   └── mock-data.ts        # Données mockées
└── claude.md               # Instructions projet
```

## Pages à construire en parallèle

### Terminal 1 — /dashboard (Graphiques)

- 4 stat cards (Vues, Abonnés, Revenus, Watch Time)
- Line chart 30 jours (Recharts, ligne violette + gradient)
- Bar chart top 5 vidéos
- Tableau 10 dernières vidéos

### Terminal 2 — /settings

- Section Profil (avatar, nom, email, bio)
- Section Préférences (dark mode, langue, timezone, notifs)
- Section Connexions (YouTube connecté, Twitter/Stripe non)
- Danger Zone (delete account)

### Terminal 3 — /notifications

- Header avec badge compteur + "Mark all as read"
- Tabs filtre (All, Mentions, System, Milestones)
- 8 notifications mockées (3 non lues)
- État vide si filtre sans résultat

## Workflow de tournage

1. Préparer le projet de base (layout + sidebar + mock data)
2. Ouvrir 3 terminaux côte à côte
3. Lancer `claude` dans chacun
4. Coller les 3 prompts simultanément
5. Capturer en accéléré x6 avec Screen Studio
6. Navigateur en bas avec hot reload
