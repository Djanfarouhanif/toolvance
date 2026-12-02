# Avant de soumettre toolvance.tech à AdSense

Aucune de ces étapes ne garantit l'approbation (voir [badusecase.md](../badusecase.md)). Elles retirent en revanche les motifs de refus connus.

## Bloquant : à faire avant la demande

- [x] **Identité de l'éditeur** : Hanif Djanfarou (Togo), dans `frontend/libs/core/src/lib/env.ts`. Vérifier que `contact@toolvance.tech` reçoit bien les e-mails.
- [ ] **Relecture humaine des textes** (exigence du PRD) : les contenus EN/FR des 5 outils, 5 guides et pages institutionnelles ont été rédigés avec assistance. Les relire, vérifier les faits et les adapter à votre voix. Les pages Confidentialité et Conditions doivent être validées par une personne compétente en droit.
- [x] **CMP certifiée Google** : intégrée. Dans AdSense, *Confidentialité et messages* → *Réglementations européennes* : créer et publier le message pour `toolvance.tech` (EN + FR). Puis, dans l'admin Django (*AdSense settings*), passer `consent_mode` à **Google Privacy & messaging** : le bandeau Toolvance disparaît et le script AdSense affiche le message de Google (EEE, Royaume-Uni, Suisse). Le lien « Paramètres des cookies » rouvre alors ce message. GA4 n'est chargé qu'en mode bandeau Toolvance.
- [x] **Image de partage** : créer un `og-image.png` de 1200×630 dans `frontend/apps/main/public/`, puis réactiver `og:image` dans `SeoService`.
- [ ] Site en ligne en HTTPS, pages accessibles sans connexion, `robots.txt` sans blocage (déjà le cas).

## Le jour de la demande

1. Ajouter le site dans AdSense et récupérer l'identifiant `ca-pub-…`.
2. Définir `ADSENSE_PUBLISHER_ID=ca-pub-…` pour le service `ssr`, puis redéployer. `/ads.txt` est alors servi automatiquement.
3. Dans l'admin Django :
   - *AdSense settings* : saisir l'identifiant éditeur et laisser `enabled` **décoché** pendant l'examen ;
   - *Domains* : passer `toolvance.tech` en `adsense_status = in_review`.

## Après approbation

1. *Domains* : `adsense_status = approved`.
2. *AdSense settings* : cocher `enabled` et vérifier que `consent_mode` vaut **Google Privacy & messaging**.
3. *Ad placements* : créer les blocs d'annonces dans AdSense, puis déclarer :
   - `below-tool-content` : sur les pages d'outils, après le contenu éditorial et avant la FAQ, loin des boutons ;
   - `guide-inline` : au milieu des guides.
4. Vérifier qu'aucune annonce n'apparaît sur le générateur de mots de passe : la page est marquée sensible et les annonces y sont suspendues par conception.

## Règles à conserver

- Ne jamais placer une annonce à côté des boutons Générer, Copier, Télécharger ou Convertir.
- Ne jamais inciter à cliquer, ne jamais acheter de trafic.
- Chaque nouvel outil arrive avec un contenu réellement spécifique (fonctionnement, limites, FAQ) dans les deux langues. Pas de pages générées en masse.
