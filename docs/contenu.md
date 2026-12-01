# Blog et bibliothèque de skills Claude

Les deux se gèrent depuis l'admin Django : https://admin.toolvance.tech/django-admin/
Les pages publiques sont rendues par le serveur à chaque visite (le HTML complet est lisible par Google), sans redéploiement.

| Contenu | Admin | Pages publiques |
|---|---|---|
| Articles | *Blog › Posts* | `/en/blog`, `/en/blog/<slug>` · `/fr/blog`, `/fr/blog/<slug>` |
| Skills | *Claude skills library › Skills* | `/en/claude-skills`, `/en/claude-skills/<nom>` · `/fr/skills-claude/…` |

Les nouveaux contenus apparaissent dans `sitemap.xml` (cache de 15 minutes) avec leurs balises `hreflang`.

## Écrire un article

1. *Blog › Posts › Ajouter*.
2. Remplissez la traduction **EN** et/ou **FR** : titre, slug (généré à partir du titre), extrait (1 à 2 phrases), corps en **Markdown**.
   - Utilisez `##` pour les sections. Le titre est le seul `<h1>` de la page ; un `#` dans le texte devient `##`.
   - Tableaux, listes, code (```` ``` ````), liens et images sont acceptés.
   - Le HTML est **nettoyé à l'enregistrement** (liste blanche nh3) : pas de `<script>`, `<iframe>`, `onclick=` ni `javascript:`.
3. Optionnel : image de couverture (JPG, PNG ou WebP, 3 Mo max, idéalement 1200×630), texte alternatif, meta title (≤ 60 car.) et meta description (140-160 car.). À défaut, le titre et l'extrait sont utilisés.
4. **Statut** : *Draft* (invisible) ou *Published*. Une date de publication future programme l'article.
5. Enregistrez : l'aperçu rendu s'affiche sous chaque traduction.

Un article peut n'exister que dans une langue. Le bouton de langue renvoie alors vers la liste des articles de l'autre langue.

## Publier un skill

1. *Claude skills library › Skills › Ajouter*.
2. Choisissez le **.zip** du skill (10 Mo max). Il est vérifié à l'enregistrement selon les règles officielles d'Anthropic (sources dans `backend/apps/skills/validation.py`).
   - **Bloquant** : pas de `SKILL.md` à la racine ou dans un dossier unique, frontmatter YAML invalide, `name` hors règles (≤ 64 car., minuscules, chiffres et tirets, sans « anthropic » ni « claude »), `description` vide, > 1 024 car. ou avec des balises XML, clés de frontmatter inconnues, chemins `..` ou absolus, liens symboliques, fichiers chiffrés, zip bomb, > 30 Mo décompressés, identifiants (clés API, mots de passe) dans les fichiers.
   - **Avertissements** (affichés dans l'admin, non bloquants) : dossier nommé autrement que le skill, `skill.md` en minuscules, description > 200 car. (limite des applications Claude), clés propres à Claude Code, `SKILL.md` de plus de 500 lignes, scripts présents, accès réseau détecté.
3. Choisissez la catégorie, puis rédigez la page **EN** (et **FR** si possible) : titre, résumé, corps Markdown (à quoi sert le skill, exemples de demandes, résultat, limites).
4. Passez le statut à *Published*.

Le nom, la description, la licence, la liste des fichiers et l'empreinte SHA-256 sont lus dans l'archive et ne se modifient pas à la main : pour mettre à jour un skill, remplacez le .zip.

Les archives sont stockées **hors du dossier public**. Elles ne sont accessibles que par `https://api.toolvance.tech/api/v1/skills/<nom>/download/`, qui compte les téléchargements, limite à 30 par heure et par IP, et force le téléchargement en pièce jointe.

## Contenu de lancement

`python manage.py seed_content` crée l'article « What are Claude skills? » (EN/FR) et deux skills (`writing-meta-descriptions`, `reviewing-json-apis`), s'ils n'existent pas encore. La commande ne modifie jamais un contenu existant. Option `--draft` pour les créer en brouillon.

Sur le serveur :

```bash
cd /opt/toolvance && docker compose exec backend python manage.py seed_content
```
