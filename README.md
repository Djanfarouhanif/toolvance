# Toolvance

Réseau d'outils web gratuits, bilingues (anglais / français), dont les traitements ont lieu **dans le navigateur**.
Implémentation du [PRD](prd.md), en appliquant les recommandations AdSense de [badusecase.md](badusecase.md) et [regle.md](regle.md) :
un seul domaine (`toolvance.tech`), des outils accompagnés d'un vrai contenu éditorial (guide, FAQ, fonctionnement, limites), des pages À propos, Contact, Confidentialité et Conditions, et un rendu serveur (prérendu) lisible par les robots.

| Couche | Technologie | Dossier |
|---|---|---|
| Frontend | Angular 22 (SSR + prérendu), monorepo Nx 24 | [frontend/](frontend/) |
| Backend unique | Django 6.1 + Django REST Framework | [backend/](backend/) |
| Données | PostgreSQL (SQLite possible en développement), Redis (cache, limitation de débit) | |
| Edge | Nginx + Let's Encrypt, Docker, GitHub Actions | [docker-compose.yml](docker-compose.yml), [frontend/deploy/nginx.conf](frontend/deploy/nginx.conf), [deploy/](deploy/), [.github/workflows/ci.yml](.github/workflows/ci.yml) |

## Les outils

| Outil | EN | FR | Points clés |
|---|---|---|---|
| Compteur de mots | `/en/word-counter` | `/fr/compteur-de-mots` | `Intl.Segmenter` (Unicode, apostrophes, emoji), lecture 230 mots/min, parole 150 mots/min, mots-clés |
| Générateur de mots de passe | `/en/password-generator` | `/fr/generateur-mot-de-passe` | `crypto.getRandomValues` + échantillonnage par rejet, jamais `Math.random`, entropie, publicité désactivée sur la page |
| Formateur JSON | `/en/json-formatter` | `/fr/formateur-json` | Parseur natif, ligne et colonne de l'erreur, alerte sur les entiers > 2^53, tri des clés, `.json` |
| Générateur de QR code | `/en/qr-code-generator` | `/fr/generateur-qr-code` | URL, texte, Wi-Fi (échappement), vCard 3.0, couleurs avec alerte de contraste, PNG et SVG |
| Compresseur d'images | `/en/image-compressor` | `/fr/compresseur-image` | Canvas, JPG/PNG/WebP, 20 Mo max, redimensionnement, comparaison avant/après, suppression EXIF |
| Générateur de factures | `/en/invoice-generator` | `/fr/generateur-facture` | Facture, devis, reçu ; montants en unités mineures, TVA par taux, 19 devises, logo, PDF via jsPDF (chargé à la demande), coordonnées mémorisables en localStorage |
| Fusionner des PDF | `/en/merge-pdf` | `/fr/fusionner-pdf` | pdf-lib (`@cantoo/pdf-lib`, chargé à la demande), 30 fichiers / 100 Mo par fichier, réordonnancement, pages copiées sans recompression |
| Diviser un PDF | `/en/split-pdf` | `/fr/diviser-pdf` | Extraction de pages (ordre libre), un PDF par plage ou par page (.zip via fflate) |
| Faire pivoter un PDF | `/en/rotate-pdf` | `/fr/pivoter-pdf` | 90/180/270°, toutes les pages ou une sélection, rotation sans perte (attribut /Rotate) |
| Image en PDF | `/en/image-to-pdf` | `/fr/image-en-pdf` | JPG/PNG intégrés sans recompression, orientation EXIF corrigée, WebP converti en JPEG, A4 / Letter / taille de l'image |
| Couper une vidéo | `/en/video-cutter` | `/fr/couper-video` | Mediabunny + WebCodecs (chargés à la demande), MP4/MOV/WebM/MKV jusqu'à 1 Go, copie sans réencodage hors points de coupe, conteneur conservé, option sans son |
| Compresser une vidéo | `/en/video-compressor` | `/fr/compresser-video` | Réencodage MP4 (H.264 si possible, AAC/Opus), 3 niveaux, résolution 1080p/720p/480p, débit plafonné sous celui de la source, estimation du poids |
| Supprimer le son | `/en/remove-audio-from-video` | `/fr/supprimer-son-video` | Piste audio retirée, image copiée sans réencodage, conteneur conservé |
| Extraire l'audio | `/en/extract-audio-from-video` | `/fr/extraire-audio-video` | MP3 (LAME en WebAssembly via `@mediabunny/mp3-encoder`, 128/192/320 kbit/s), piste d'origine copiée sans perte (M4A, Opus, OGG, FLAC), WAV ; vidéo entière ou passage |
| Vidéo en GIF | `/en/video-to-gif` | `/fr/video-en-gif` | 20 s maximum, 320/480/640 px, 10 ou 15 img/s, palette de 256 couleurs par image (gifenc), délais exacts au centième |
| Validateur de skill Claude | `/en/claude-skill-validator` | `/fr/validateur-skill-claude` | .zip ou SKILL.md, règles officielles d'Anthropic (port de `apps/skills/validation.py`, à garder synchronisé), .zip corrigé reconstruit dans le navigateur |

S'y ajoutent 18 guides par langue, une page À propos, Contact (formulaire), FAQ, Confidentialité et Conditions : **82 pages prérendues** au total, avec sitemap XML, `robots.txt`, URL canonique, `hreflang` et JSON-LD.

La page **Outils recommandés** (`/en/recommended-tools`, `/fr/outils-recommandes`) liste les offres partenaires gérées dans le Django admin (app `offers` : liens de parrainage, code promo facultatif, dates de début et de fin, textes FR/EN). Elle est rendue à la demande, comme le blog. Les liens passent par `/api/v1/offers/<slug>/go/`, qui compte le clic (sans aucune donnée sur le visiteur) puis redirige vers le partenaire ; ils portent `rel="sponsored"` et la page affiche une mention de transparence.

## Démarrage en développement

Prérequis : Python 3.12+ et Node 24.

```bash
# 1. Backend (SQLite par défaut, sans Redis)
cd backend
python -m venv .venv
.venv/Scripts/activate            # Windows ; sous Linux/macOS : source .venv/bin/activate
pip install -r requirements.txt
export DJANGO_DEBUG=true          # PowerShell : $env:DJANGO_DEBUG="true"
python manage.py migrate
python manage.py seed_toolvance   # site toolvance + ses outils
python manage.py createsuperuser  # compte pour l'admin
python manage.py runserver 8000

# 2. Frontend (autre terminal)
cd frontend
npm ci
npm start                         # site public : http://localhost:4200/en (proxy /api -> :8000)
npm run start:admin               # tableau de bord : http://localhost:4300
```

## Commandes utiles

| Commande | Effet |
|---|---|
| `cd backend && python manage.py test tests` | 21 tests de l'API (public, admin, analytics, contact, publicité) |
| `cd frontend && npx nx run-many -t lint test build` | Lint, 32 tests unitaires, builds `main` et `admin` |
| `cd frontend && npm run serve:ssr` | Lance le serveur SSR compilé (port 4000) |
| `python manage.py aggregate_analytics` | Agrège les événements bruts en statistiques quotidiennes (cron horaire) |
| `python manage.py purge_contact_messages` | Supprime les messages de plus de 12 mois |
| `npx tsx scripts/generate-guide-index.ts` | Régénère l'index léger des guides après modification d'un guide |

## Production (Docker, VPS)

| Adresse | Service |
|---|---|
| `https://toolvance.tech` | Site public |
| `https://api.toolvance.tech` | API Django |
| `https://admin.toolvance.tech` | Tableau de bord + admin Django (`/django-admin/`) |

Premier déploiement, certificat HTTPS et mises à jour (`./deploy/deploy.sh`) : voir [docs/deploiement.md](docs/deploiement.md).

## Architecture

- [docs/architecture.md](docs/architecture.md) : structure du monorepo, couches Nx, API, flux de données, confidentialité.
- [docs/contenu.md](docs/contenu.md) : écrire un article de blog et publier un skill Claude depuis l'admin.
- [docs/adsense-checklist.md](docs/adsense-checklist.md) : ce qu'il reste à faire **avant** de soumettre le site à AdSense.
