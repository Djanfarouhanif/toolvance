# Déploiement (VPS + Docker)

| Adresse | Service |
|---|---|
| `https://toolvance.tech` | Site public (Angular SSR) ; `www` redirige vers cette adresse |
| `https://api.toolvance.tech/api/v1/` | API Django (CORS limité au site et à l'admin) |
| `https://admin.toolvance.tech` | Tableau de bord, et l'admin Django sur `/django-admin/` |

Le serveur est **partagé** avec d'autres sites. Toolvance ne prend donc aucun port public :
- **HTTPS** : le Nginx du système, avec Certbot, gère HTTPS pour les 4 noms ([deploy/host-nginx/toolvance.conf](../deploy/host-nginx/toolvance.conf)). Il transmet tout au conteneur `edge`, sur `127.0.0.1:8180`.
- **Bases de données** : PostgreSQL et Redis tournent dans Docker, séparés de ceux déjà installés sur la machine.

## Prérequis

- **DNS** : enregistrements A pour `@`, `api` et `admin` vers l'IP du serveur, CNAME `www` vers `toolvance.tech`, et **aucun AAAA** vers un autre serveur (par exemple la page de parking Hostinger).
- **Serveur** : Docker avec le plugin `compose`, Nginx et Certbot (`python3-certbot-nginx`).

## Premier déploiement

```bash
ssh root@IP_DU_SERVEUR
git clone https://github.com/Djanfarouhanif/toolvance.git /opt/toolvance && cd /opt/toolvance

# 1. Secrets (générer avec : openssl rand -base64 48)
cp .env.example .env                     # POSTGRES_PASSWORD
cp backend/.env.example backend/.env     # DJANGO_SECRET_KEY, etc.

# 2. Conteneurs
docker compose up -d --build
docker compose exec backend python manage.py createsuperuser

# 3. Site Nginx du système + certificat (n'affecte pas les autres sites)
cp deploy/host-nginx/toolvance.conf /etc/nginx/sites-available/toolvance
ln -s /etc/nginx/sites-available/toolvance /etc/nginx/sites-enabled/toolvance
nginx -t && systemctl reload nginx
certbot --nginx -d toolvance.tech -d www.toolvance.tech -d api.toolvance.tech -d admin.toolvance.tech
```

## Mises à jour

```bash
cd /opt/toolvance && ./deploy/deploy.sh   # git pull, rebuild, redémarrage, vérification des 3 URL
```

## Bon à savoir

- **Restreindre l'admin par IP** : modifier `frontend/deploy/admin-access.conf` (`allow <votre IP>; deny all;`), puis lancer `docker compose restart edge`.
- **Renouvellement HTTPS** : c'est le minuteur `certbot.timer` du système, déjà actif pour les autres sites.
- **Pays des visiteurs** : il n'est connu que derrière un CDN qui transmet l'en-tête `CF-IPCountry` (Cloudflare). Sans CDN, la colonne « pays » reste vide.
- **`NUM_PROXIES`** : laisser `1`. Le conteneur `edge` transmet l'IP réelle reçue du Nginx du système. Passer à `2` uniquement si vous ajoutez Cloudflare devant.
- **Sauvegarde de la base** : `docker compose exec db pg_dump -U toolvance toolvance | gzip > backup-$(date +%F).sql.gz`.
- **Logs** : `docker compose logs -f edge backend ssr`.

## Après la mise en ligne

1. Google Search Console : vérifier `toolvance.tech` et soumettre `https://toolvance.tech/sitemap.xml`.
2. GA4 (facultatif) : dans l'admin Django, *Site configurations*, ajouter `"ga4_measurement_id": "G-XXXX"` dans `seo_settings`.
3. AdSense : suivre [adsense-checklist.md](adsense-checklist.md).

## Intégration continue

`.github/workflows/ci.yml` exécute à chaque push : vérification des migrations, `check --deploy` et tests backend sur PostgreSQL, puis lint, tests et build du frontend.
