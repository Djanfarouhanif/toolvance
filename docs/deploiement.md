# Déploiement

## 1. Préparer l'environnement

```bash
cp backend/.env.example backend/.env
```

À renseigner au minimum dans `backend/.env` : `DJANGO_SECRET_KEY` (longue chaîne aléatoire), `DJANGO_ALLOWED_HOSTS`, `DJANGO_CSRF_TRUSTED_ORIGINS` et `CORS_ALLOWED_ORIGINS`.
Variables lues par `docker-compose.yml` : `POSTGRES_PASSWORD`, `PUBLIC_ORIGIN` (`https://toolvance.tech` par défaut) et `ADSENSE_PUBLISHER_ID` (vide tant qu'AdSense n'a pas approuvé le site).

Pour un essai local en HTTP sur `http://localhost:8080`, ajouter `DJANGO_ALLOWED_HOSTS=localhost,backend` et `DJANGO_SECURE_SSL_REDIRECT=false`.

## 2. Lancer

```bash
POSTGRES_PASSWORD='...' docker compose up --build -d
docker compose exec backend python manage.py createsuperuser
```

Au démarrage, `backend` applique les migrations, collecte les fichiers statiques et exécute `seed_toolvance`. Cette commande est idempotente et ne réactive jamais un outil désactivé par l'admin.
`scheduler` agrège les statistiques et purge les anciens messages toutes les heures.

## 3. TLS et domaine

`edge` écoute en HTTP sur le port 8080. Placer devant lui un terminateur TLS (Cloudflare, load balancer ou Nginx/certbot de l'hôte) qui transmet `X-Forwarded-Proto: https`.
Avec Cloudflare, le pays des visiteurs arrive dans l'en-tête `CF-IPCountry`, déjà lu par défaut (`ANALYTICS_COUNTRY_HEADER`).
Le nombre de proxys devant Django (`NUM_PROXIES`) sert à identifier l'IP du client pour la limitation de débit : `1` derrière Nginx seul, `2` derrière Cloudflare puis Nginx.

## 4. Après la mise en ligne

1. Google Search Console : vérifier le domaine, soumettre `https://toolvance.tech/sitemap.xml`.
2. GA4 (facultatif) : dans l'admin Django, *Site configurations*, ajouter `"ga4_measurement_id": "G-XXXX"` dans `seo_settings` pour chaque langue.
3. AdSense : suivre [adsense-checklist.md](adsense-checklist.md).

## 5. Intégration continue

`.github/workflows/ci.yml` exécute :
- **backend** : vérification des migrations, `check --deploy`, tests sur PostgreSQL 17 ;
- **frontend** : lint (dont les frontières entre couches), tests unitaires, builds `main` et `admin`.
