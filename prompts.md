# Prompts à lancer en parallèle

## Terminal 1 — Page Dashboard (graphiques)

```
Construis la page /dashboard de l'app Pulse.

Cette page affiche les analytics d'un créateur YouTube :

1. **4 stat cards** en haut : Vues (128.4K, +12.5%), Abonnés (45.2K, +3.2%), Revenus ($2,847, +8.1%), Watch Time (1,247h, +5.7%). Chaque card a une icône, la valeur, et le pourcentage de variation en vert ou rouge.

2. **Line chart principal** : évolution des vues sur 30 jours avec Recharts. Ligne violette avec gradient sous la courbe. Tooltip au hover.

3. **Bar chart secondaire** : top 5 vidéos par nombre de vues, barres horizontales.

4. **Tableau** en bas : 10 dernières vidéos avec colonnes (Titre, Vues, Likes, Date, Statut). Statut = badge "Published" vert ou "Draft" gris.

Utilise les données de lib/mock-data.ts. Design dark, couleur accent violet #8B5CF6. Tout doit être responsive.
```

## Terminal 2 — Page Settings

```
Construis la page /settings de l'app Pulse.

La page contient 3 sections dans des cards séparées :

1. **Profil** : avatar (avec bouton upload), champ nom, champ email, champ bio (textarea). Bouton "Save Changes".

2. **Préférences** : toggle dark/light mode, select pour la langue (FR/EN/ES), select pour le fuseau horaire, toggle "Email notifications".

3. **Connexions** : liste de 3 comptes connectables (YouTube, Twitter, Stripe). Chaque ligne = icône + nom + statut (Connected en vert / bouton "Connect" en outline). YouTube est connecté, les autres non.

En bas de page : section "Danger Zone" avec bouton rouge "Delete Account".

Design dark, couleur accent violet #8B5CF6. Formulaire fonctionnel visuellement (pas besoin de backend). Tout responsive.
```

## Terminal 3 — Système de notifications

```
Construis la page /notifications de l'app Pulse.

La page affiche un centre de notifications avec :

1. **Header** : titre "Notifications" + badge compteur (3 non lues) + bouton "Mark all as read".

2. **Filtres** : tabs "All", "Mentions", "System", "Milestones".

3. **Liste de 8 notifications** mockées, chacune avec :
   - Icône selon le type (mention = @, milestone = trophy, system = bell, alert = warning)
   - Titre + description courte
   - Timestamp relatif ("2h ago", "Yesterday")
   - Point violet si non lue
   - Les 3 premières sont non lues

Types de notifs à inclure :
- "Votre vidéo a dépassé 100K vues" (milestone)
- "Nouveau commentaire de @user" (mention)
- "Paiement de $1,247 reçu" (system)
- "Pic de trafic détecté" (alert)

4. **État vide** : si filtre actif sans résultat, afficher une illustration avec texte "No notifications".

Design dark, couleur accent violet #8B5CF6. Animations subtiles au hover. Tout responsive.
```
