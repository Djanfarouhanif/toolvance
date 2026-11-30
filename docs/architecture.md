# Architecture technique

## Vue d'ensemble

```text
Navigateur ──HTTPS──► Nginx (edge)
                       ├── /            ► Node SSR (Angular) : pages prérendues, 404 réels, sitemap, robots, ads.txt
                       ├── /admin/      ► SPA Angular d'administration (fichiers statiques)
                       ├── /api/        ► Django + DRF (Gunicorn) ──► PostgreSQL, Redis
                       └── /django-admin/, /static/ ► Django
```

Les outils ne font **aucun appel serveur** pour traiter les données : texte, mots de passe, JSON, images et contenu des QR codes restent dans le navigateur.
Le backend ne reçoit que la configuration du site, des compteurs d'usage anonymes et les messages du formulaire de contact.

## Frontend : monorepo Nx

```text
frontend/
├── apps/
│   ├── main/      site public (SSR + prérendu), routes générées depuis le registre des pages
│   └── admin/     tableau de bord (statistiques, activation des outils, messages)
├── libs/
│   ├── content/   textes éditoriaux EN/FR (outils, guides, pages), types
│   │              ├─ @toolvance/content           léger : types + index des guides
│   │              ├─ @toolvance/content/articles  lourd : textes des outils et guides (chargé à la demande)
│   │              └─ @toolvance/content/pages     lourd : À propos, confidentialité, conditions, FAQ
│   ├── core/      registre des pages et URL localisées, outils, langue, consentement, config distante
│   ├── i18n/      libellés d'interface EN/FR
│   ├── seo/       title, description, canonical, hreflang, Open Graph, JSON-LD
│   ├── analytics/ compteurs internes sans cookie + GA4 après consentement (Consent Mode v2)
│   ├── adsense/   chargement conditionnel du script, emplacements, suspension pendant les opérations sensibles
│   ├── shared-ui/ icônes, logo, bouton copier, rendu des sections, FAQ, utilitaires
│   ├── shared-layout/ en-tête, pied de page, bandeau de consentement
│   └── tools/*    un outil = une lib (logique pure testée + composant)
└── deploy/nginx.conf
```

Les dépendances entre couches sont vérifiées par ESLint (`@nx/enforce-module-boundaries`) :
`data → util → ui → tool → app`. Un outil n'importe jamais un autre outil. Chacun peut donc être compilé plus tard dans sa propre application, comme le prévoit le PRD (« applications indépendantes dans leur compilation »).

### Ajouter un outil

1. `npx nx g @nx/angular:library --directory=libs/tools/<id> --name=tool-<id> --importPath=@toolvance/tools/<id> --tags=type:tool`
2. Écrire la logique pure et ses tests, puis le composant (`lang` en entrée).
3. Ajouter l'identifiant dans `ToolId` (`libs/content/src/lib/types.ts`), `TOOLS` (`libs/core/src/lib/tools.ts`) et les segments d'URL EN/FR (`libs/core/src/lib/pages.ts`).
4. Écrire le contenu **original** EN et FR (`libs/content/src/lib/tools/`), puis le brancher dans `TOOL_CONTENT`.
5. Ajouter le `@case` dans `apps/main/src/app/pages/tool.page.ts`, puis déclarer l'outil côté Django (admin ou `seed_toolvance`).

Les routes, le prérendu, le sitemap, `hreflang` et le pied de page se mettent à jour automatiquement.

### Rendu et performance

- Toutes les pages publiques sont **prérendues** au build. Le contenu éditorial est donc dans le HTML servi aux robots, sans dépendre du JavaScript.
- Les composants d'outils sont chargés avec `@defer` côté navigateur, car ils utilisent Canvas et Web Crypto.
- Bundle initial : environ 92 Ko compressés. Les textes longs sont dans des chunks chargés à la demande.

## Backend : Django unique

| App | Rôle |
|---|---|
| `sites` | `Site`, `Tool` (traductions, configuration JSON), API publique, `seed_toolvance` |
| `domains` | `Domain` : un seul domaine principal par site, statut SSL, vérification, statut AdSense |
| `configurations` | `SiteConfiguration` par langue : thème, SEO (dont `ga4_measurement_id`), feature flags, surcharges publicitaires |
| `advertising` | `AdSettings` (éditeur, activation, consentement), `AdPlacement` (emplacements nommés) |
| `analytics` | `AnalyticsEvent` (brut, éphémère) et `DailyStat` (agrégats), validation stricte, limitation de débit |
| `contact` | `ContactMessage`, piège à robots (honeypot), limite de 5 messages par heure, purge à 12 mois |
| `administration` | API protégée (jeton, staff uniquement) : statistiques, sites, outils, messages |

### API v1

```text
GET    /api/v1/health/
GET    /api/v1/sites/                         sites actifs
GET    /api/v1/sites/{slug}/                  site + outils actifs
GET    /api/v1/sites/{slug}/configuration/?lang=fr
GET    /api/v1/sites/{slug}/tools/?lang=fr
GET    /api/v1/tools/{slug}/
POST   /api/v1/analytics/events/              {site, event_type, page, language, tool?}  -> 202
POST   /api/v1/contact/                       {site, name, email, topic, message, language}
POST   /api/v1/admin/auth/token/              staff uniquement
POST   /api/v1/admin/auth/logout/
GET    /api/v1/admin/analytics/?site=&days=
GET    /api/v1/admin/sites/   POST /api/v1/admin/sites/   PATCH /api/v1/admin/sites/{id}/
GET    /api/v1/admin/tools/   PATCH /api/v1/admin/tools/{id}/
GET    /api/v1/admin/contact-messages/?handled=false   PATCH .../{id}/
```

- Les réponses publiques sont mises en cache (Redis) avec un numéro de version incrémenté à chaque modification d'un site, d'un outil, d'une configuration ou d'une publicité. L'invalidation est immédiate, sans vider le cache des limitations de débit.
- La publicité n'est servie que si **toutes** les conditions sont réunies : réglages activés, identifiant éditeur, domaine principal au statut AdSense `approved`, pas de désactivation pour la langue, consentement du visiteur, aucune opération sensible en cours.

## Confidentialité (résumé technique)

- Événements analytics : chemin de page sans paramètres d'URL ni fragment, type d'événement, langue, pays fourni par le CDN. **Aucune IP, aucun user-agent, aucun contenu d'outil.** Les événements bruts sont agrégés puis supprimés après 2 jours.
- GA4 et AdSense ne sont chargés qu'après consentement. Le bouton « Tout refuser » a le même poids visuel que « Tout accepter ».
- Les messages de contact sont conservés au maximum 12 mois (`purge_contact_messages`).
