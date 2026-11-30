# Toolvance

Réseau d'outils web gratuits, bilingues (anglais / français), dont les traitements ont lieu **dans le navigateur**.
Implémentation du [PRD](prd.md), en appliquant les recommandations AdSense de [badusecase.md](badusecase.md) et [regle.md](regle.md) :
un seul domaine (`toolvance.tech`), des outils accompagnés d'un vrai contenu éditorial (guide, FAQ, fonctionnement, limites), des pages À propos, Contact, Confidentialité et Conditions, et un rendu serveur (prérendu) lisible par les robots.

| Couche | Technologie | Dossier |
|---|---|---|
| Frontend | Angular 22 (SSR + prérendu), monorepo Nx 24 | [frontend/](frontend/) |
| Backend unique | Django 6.1 + Django REST Framework | [backend/](backend/) |
| Données | PostgreSQL (SQLite possible en développement), Redis (cache, limitation de débit) | |
| Edge | Nginx, Docker, GitHub Actions | [docker-compose.yml](docker-compose.yml), [frontend/deploy/nginx.conf](frontend/deploy/nginx.conf), [.github/workflows/ci.yml](.github/workflows/ci.yml) |

## Les cinq outils pilotes

| Outil | EN | FR | Points clés |
|---|---|---|---|
| Compteur de mots | `/en/word-counter` | `/fr/compteur-de-mots` | `Intl.Segmenter` (Unicode, apostrophes, emoji), lecture 230 mots/min, parole 150 mots/min, mots-clés |
| Générateur de mots de passe | `/en/password-generator` | `/fr/generateur-mot-de-passe` | `crypto.getRandomValues` + échantillonnage par rejet, jamais `Math.random`, entropie, publicité désactivée sur la page |
| Formateur JSON | `/en/json-formatter` | `/fr/formateur-json` | Parseur natif, ligne et colonne de l'erreur, alerte sur les entiers > 2^53, tri des clés, `.json` |
| Générateur de QR code | `/en/qr-code-generator` | `/fr/generateur-qr-code` | URL, texte, Wi-Fi (échappement), vCard 3.0, couleurs avec alerte de contraste, PNG et SVG |
| Compresseur d'images | `/en/image-compressor` | `/fr/compresseur-image` | Canvas, JPG/PNG/WebP, 20 Mo max, redimensionnement, comparaison avant/après, suppression EXIF |

S'y ajoutent 5 guides par langue (un par outil), une page À propos, Contact (formulaire), FAQ, Confidentialité et Conditions : **34 pages prérendues** au total, avec sitemap XML, `robots.txt`, URL canonique, `hreflang` et JSON-LD.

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
python manage.py seed_toolvance   # site toolvance + 5 outils
python manage.py createsuperuser  # compte pour l'admin
python manage.py runserver 8000

# 2. Frontend (autre terminal)
cd frontend
npm ci
npm start                         # site public : http://localhost:4200/en (proxy /api -> :8000)
npm run start:admin               # tableau de bord : http://localhost:4300/admin/
```

## Commandes utiles

| Commande | Effet |
|---|---|
| `cd backend && python manage.py test tests` | 19 tests de l'API (public, admin, analytics, contact, publicité) |
| `cd frontend && npx nx run-many -t lint test build` | Lint, 32 tests unitaires, builds `main` et `admin` |
| `cd frontend && npm run serve:ssr` | Lance le serveur SSR compilé (port 4000) |
| `python manage.py aggregate_analytics` | Agrège les événements bruts en statistiques quotidiennes (cron horaire) |
| `python manage.py purge_contact_messages` | Supprime les messages de plus de 12 mois |
| `npx tsx scripts/generate-guide-index.ts` | Régénère l'index léger des guides après modification d'un guide |

## Production (Docker)

```bash
cp backend/.env.example backend/.env    # renseigner SECRET_KEY, mots de passe, hôtes
POSTGRES_PASSWORD=... docker compose up --build -d
docker compose exec backend python manage.py createsuperuser
```

Services : `db` (PostgreSQL), `redis`, `backend` (Gunicorn, migrations, `collectstatic` et seed au démarrage), `scheduler` (agrégation horaire et purge), `ssr` (Node), `edge` (Nginx sur le port 8080 : `/api`, `/django-admin`, `/admin`, et le site).
Le TLS est terminé devant `edge` (Cloudflare, load balancer ou certbot). Détails : [docs/deploiement.md](docs/deploiement.md).

## Architecture

- [docs/architecture.md](docs/architecture.md) : structure du monorepo, couches Nx, API, flux de données, confidentialité.
- [docs/adsense-checklist.md](docs/adsense-checklist.md) : ce qu'il reste à faire **avant** de soumettre le site à AdSense.
