# Pulse — Tableau de Bord Analytique pour Créateurs

## Objectif du Projet

Pulse est un tableau de bord analytique pour créateurs de contenu. Il permet de visualiser les métriques clés (vues, abonnés, revenus, engagement) à travers une interface claire et actionnable.

## Stack Technique

- Next.js 15 (App Router)
- Tailwind CSS + shadcn/ui (déjà installé)
- Recharts pour les graphiques
- Lucide React pour les icônes

## Architecture Globale

- **Frontend** : Next.js 15 (App Router) avec rendu côté serveur et composants client interactifs
- **UI** : Tailwind CSS + shadcn/ui pour une interface cohérente et accessible
- **Données** : Données mockées dans `lib/mock-data.ts` (MVP), prévu pour intégration API future
- **Visualisation** : Recharts pour les graphiques, Lucide React pour l'iconographie
- **Navigation** : Sidebar fixe avec routing App Router

## Style Visuel

- Thème : Mode sombre (classe `dark` sur html)
- Couleur d'accent : Violet `#8B5CF6` (utiliser `violet-600`, `violet-400`, `violet-600/10` etc.)
- Cartes : Utiliser le composant Card de shadcn avec le style sombre par défaut
- Bordures : Utiliser `border-border` (blanc translucide en mode sombre)
- Rayon de bordure : Utiliser les valeurs par défaut de shadcn (rounded-lg)
- Typographie : Police Geist (déjà configurée)
- Espacement : `p-6` à l'intérieur des cartes, `gap-6` entre les sections
- Interface claire et minimaliste
- Pas de mode sombre pour le MVP
- Accent sur la lisibilité des données et la hiérarchie visuelle

## Structure du Projet

- `lib/mock-data.ts` — Toutes les données mockées. Importer depuis `@/lib/mock-data`
- `components/sidebar.tsx` — Navigation latérale (déjà construite)
- `components/ui/` — Composants shadcn (card, badge, table, tabs, avatar, button, input, textarea, select, switch, separator)
- `app/layout.tsx` — Layout racine avec Sidebar + zone de contenu principale (ml-64 p-8)

## Composants shadcn Disponibles

card, badge, table, tabs, avatar, button, input, textarea, select, switch, separator

## Règles de Développement

- Utiliser la directive `"use client"` pour les hooks React ou les composants interactifs
- Importer les données mockées depuis `@/lib/mock-data`
- Placer tous les nouveaux composants dans le répertoire `components/`
- Utiliser les composants shadcn — NE PAS créer de primitives UI personnalisées
- Toutes les pages doivent être responsives
- NE PAS modifier layout.tsx, sidebar.tsx ou globals.css

## Contraintes et Politiques

- NE JAMAIS exposer les clés API au client
- Toute donnée sensible doit rester côté serveur

## Dépendances

- Préférer les composants shadcn/ui existants plutôt que d'ajouter de nouvelles bibliothèques UI
- Vérifier `components/ui/` avant d'installer un nouveau composant

## Tests

À la fin de chaque développement qui implique l'interface graphique :
- Tester avec l'extension Chrome de Claude (Claude in Chrome) : l'interface doit être responsive, fonctionnelle et répondre au besoin développé

## Règles Git & GitHub

### Règles Critiques

NE JAMAIS travailler directement sur la branche `main`. TOUS les changements doivent passer par des branches dédiées.

### Avant d'écrire du code

Créer une branche dédiée :

```bash
git checkout -b feat/[nom-fonctionnalite]  # Pour les fonctionnalités
git checkout -b fix/[nom-bug]               # Pour les corrections de bugs
```

### Commits fréquents

Faire un commit :
- Après chaque étape majeure terminée
- Lors du passage entre différents fichiers/fonctionnalités
- Avant de lancer les tests de build
- Utiliser des messages de commit explicites avec un préfixe [Type]

### Format des messages de commit

```
[Type] Description courte

Explication détaillée si nécessaire

Co-Authored-By: Claude Sonnet 4.5 <noreply@anthropic.com>
```

Types : `[feat]`, `[fix]`, `[docs]`, `[style]`, `[refactor]`, `[test]`, `[chore]`

### Workflow de Pull Request

1. Pousser la branche vers le remote : `git push -u origin feat/[nom-fonctionnalite]`
2. Créer une PR avec `gh pr create` en incluant un titre et un corps descriptifs
3. Retourner l'URL de la PR à l'utilisateur

> Si une tâche est terminée sans commits Git appropriés = TÂCHE INCOMPLÈTE

## Documentation

- [PRD.md](./PRD.md) — Spécifications produit et exigences fonctionnelles

## Context7

Utilise toujours Context7 lorsque le développement nécessite de la génération de code, des étapes de configuration ou d'installation, ou de la documentation de bibliothèque/API. Cela signifie qu'il faut automatiquement utiliser les outils MCP Context7 pour résoudre l'identifiant de bibliothèque et obtenir la documentation sans que cela soit demandé explicitement.

## Langue

Toutes les spécifications doivent être rédigées en français, y compris les specs OpenSpec (sections Purpose et Scenarios). Seuls les titres de Requirements doivent rester en anglais avec les mots-clés SHALL/MUST pour la validation OpenSpec.
