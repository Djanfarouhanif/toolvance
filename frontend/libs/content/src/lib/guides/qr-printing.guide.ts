import { GuideContent, Lang } from '../types';

export const qrPrintingGuide: Record<Lang, GuideContent> = {
  en: {
    slug: "qr-code-printing-best-practices",
    title: "Printing QR Codes That Scan: Size, Contrast and Format",
    metaTitle: "QR Code Printing Best Practices: Size & Format | Toolvance",
    metaDescription:
      "How big should a printed QR code be? Learn the distance-to-size rule of thumb, quiet zone, contrast, error correction, static codes and SVG vs PNG.",
    publishedAt: "2026-11-30",
    summary:
      "A practical checklist for QR codes on flyers, posters, packaging and business cards: size for the scanning distance, margins, colors, error correction and file format.",
    intro: [
      "A QR code that works perfectly on your screen can fail once it is printed. It may be too small for the distance people stand from it, squeezed against a photo, printed in a pale color, or exported as a blurry low-resolution image. Reprinting a batch of flyers or a shop sign because the code does not scan is an expensive way to learn this.",
      "This guide walks through the decisions that matter before you send a QR code to print: physical size, the empty margin around the code, colors, error correction, the difference between static and dynamic codes, and which file format to hand to your printer.",
    ],
    sections: [
      {
        heading: "Choose the size from the scanning distance",
        paragraphs: [
          "The right size depends mainly on how far away people will be when they point their phone at the code. A widely used rule of thumb is a ratio of about 10 to 1: the scanning distance should be no more than roughly ten times the width of the code. Put the other way round, divide the expected distance by ten to get a minimum width. A code read from 50 cm should be around 5 cm wide; a code on a poster read from 2 metres should be around 20 cm wide; a sign seen from across a car park needs to be much larger still.",
          "Treat this as a starting point, not a guarantee. Phone cameras, lighting and the density of the code all change the result. For very close reading, such as a business card or a product label held in the hand, many designers avoid going below about 2 cm (roughly 0.8 inch) per side, and give more room when the code contains a long URL.",
          "Density matters as much as size. The more data you encode, the more modules (the small squares) the code contains, and the smaller each module becomes at a given print size. A short URL produces large modules that phones lock onto quickly; a long tracking link with many parameters produces a fine pattern that needs a bigger print or a closer phone. Shortening the content is often the easiest way to make a small code reliable.",
        ],
      },
      {
        heading: "Respect the quiet zone and the contrast",
        paragraphs: [
          "The quiet zone is the empty margin around the code. Scanners use it to find where the code starts and ends. The QR specification calls for a margin of four modules on each side. When a code is placed tightly against text, a border or a busy photograph, the scanner may confuse the surrounding pattern with the code itself. If you set the margin to zero in a generator, make sure the layout provides that blank space instead.",
          "Contrast is the second common cause of failure. Scanners are designed to read dark modules on a light background. Black on white is the safest choice, but brand colors work too as long as the foreground is clearly darker than the background: a dark navy, deep green or burgundy on white or cream usually scans fine. Avoid light colors on a light background, gradients across the code, and inverted codes (light modules on a dark background), which some phones and older scanning apps still fail to read.",
          "Pay attention to the surface as well. Glossy lamination can reflect light and hide part of the code under a bright spot; matte finishes are easier to scan. On curved surfaces such as bottles or cups, keep the code small relative to the curvature so it does not bend out of the camera's view.",
        ],
      },
      {
        heading: "Pick the right error correction level",
        paragraphs: [
          "QR codes include redundant data so that a scanner can rebuild parts that are damaged or hidden. There are four levels: L restores about 7% of the code, M about 15%, Q about 25% and H about 30%. The trade-off is density: for the same content, a higher level adds modules and makes each one smaller.",
          "For a clean indoor print such as a flyer or a menu, M is a good balance. Level H is worth the extra density when the code will face wear or partial obstruction: outdoor signs exposed to rain and dirt, packaging that gets handled and scratched, stickers on equipment, or a design where a small graphic element will be placed over part of the code. If you raise the level, compensate by printing slightly larger or shortening the content.",
        ],
      },
      {
        heading: "Static or dynamic: know what you are printing",
        paragraphs: [
          "A static QR code contains your content directly: the URL, the text, the Wi-Fi credentials or the contact details are written into the pattern. It needs no service to keep working and never expires, but it cannot be edited once printed. If you print a static code with a typo in the URL, the only fix is a new code.",
          "A dynamic QR code contains a short link that belongs to a QR service, which then redirects to your real destination. That lets you change the destination later and count scans, but the printed code depends on the service staying online and, often, on a paid subscription. If the account lapses, every printed code can stop working at once.",
          "The Toolvance QR Code Generator creates static codes only: no redirect, no tracking and no expiry. If you need flexibility, a simple approach is to encode the address of a page you control, for example yoursite.com/menu, and update that page whenever the content changes. The code stays the same and keeps working as long as your page exists.",
        ],
      },
      {
        heading: "Export the right file format: SVG for print, PNG for screens",
        paragraphs: [
          "A PNG is made of pixels. If you enlarge a small PNG for a poster, the edges of the modules become blurry or jagged, which can make scanning harder. A PNG is perfect for websites, emails, slides and social posts, where it is displayed at a known size.",
          "An SVG describes each module as a vector shape. It stays perfectly sharp whether it is printed on a business card or a banner, and design tools and print shops handle it easily. For any printed material, send the SVG. If your printer or software only accepts bitmap files, export the PNG at the largest size available and do not scale it beyond that.",
        ],
      },
      {
        heading: "Test before you print the whole batch",
        paragraphs: [
          "Testing on your own phone is not enough. Different camera apps and models behave differently, especially with colored or dense codes. Before approving a print run, go through a short checklist:",
        ],
        list: [
          "Scan the final exported file, not just the preview, with at least two or three different phones, ideally including an older one and both iOS and Android.",
          "Print a proof at the real size and scan it from the real distance, under lighting similar to the final location.",
          "Check that the code opens exactly the right destination, and that the page loads well on mobile.",
          "For Wi-Fi codes, confirm that the phone actually joins the network; for contact codes, check that every field lands in the right place in the address book.",
          "Add a short call to action next to the code, such as Scan to see the menu, and, for URLs, consider printing the address in text as a fallback.",
        ],
      },
    ],
    relatedTool: "qr-code-generator",
  },
  fr: {
    slug: "bonnes-pratiques-impression-qr-code",
    title: "Imprimer un QR code lisible : taille, contraste et format",
    metaTitle: "Imprimer un QR code : taille et bonnes pratiques | Toolvance",
    metaDescription:
      "Quelle taille pour un QR code imprimé ? Règle distance/taille, zone de silence, contraste, correction d'erreur, codes statiques et choix entre SVG et PNG.",
    publishedAt: "2026-11-30",
    summary:
      "Une liste de vérifications concrète pour les QR codes sur flyers, affiches, emballages et cartes de visite : taille selon la distance, marges, couleurs, correction d'erreur et format de fichier.",
    intro: [
      "Un QR code qui fonctionne parfaitement à l'écran peut échouer une fois imprimé. Trop petit pour la distance à laquelle on le regarde, collé contre une photo, imprimé dans une couleur trop pâle ou exporté en basse résolution : les causes sont nombreuses. Et découvrir le problème après avoir fait imprimer des centaines de flyers ou un panneau de vitrine coûte cher.",
      "Ce guide passe en revue les choix qui comptent avant d'envoyer un QR code à l'impression : la taille physique, la marge vide autour du code, les couleurs, la correction d'erreur, la différence entre codes statiques et dynamiques, et le format de fichier à remettre à votre imprimeur.",
    ],
    sections: [
      {
        heading: "Déterminer la taille selon la distance de lecture",
        paragraphs: [
          "La bonne taille dépend surtout de la distance à laquelle les gens se tiendront pour scanner. Une règle empirique très répandue retient un rapport d'environ 10 pour 1 : la distance de lecture ne devrait pas dépasser une dizaine de fois la largeur du code. Autrement dit, divisez la distance prévue par dix pour obtenir une largeur minimale. Un code lu à 50 cm devrait mesurer environ 5 cm de côté ; sur une affiche lue à 2 mètres, comptez environ 20 cm ; un panneau visible depuis l'autre bout d'un parking demandera bien davantage.",
          "Voyez-y un point de départ, pas une garantie. L'appareil photo du téléphone, l'éclairage et la densité du code influent sur le résultat. Pour une lecture de très près, comme une carte de visite ou une étiquette tenue en main, beaucoup de graphistes évitent de descendre sous 2 cm de côté environ, et prévoient plus grand lorsque le code contient une URL longue.",
          "La densité compte autant que la taille. Plus vous encodez de données, plus le code comporte de modules (les petits carrés) et plus chacun d'eux est petit à taille d'impression égale. Une URL courte donne de gros modules que le téléphone repère tout de suite ; un long lien de suivi chargé de paramètres produit un motif très fin qui exige une impression plus grande ou un téléphone plus proche. Raccourcir le contenu est souvent le moyen le plus simple de fiabiliser un petit code.",
        ],
      },
      {
        heading: "Soigner la zone de silence et le contraste",
        paragraphs: [
          "La zone de silence est la marge vide qui entoure le code. Elle permet au lecteur de repérer où le code commence et où il s'arrête. La norme QR prévoit une marge de quatre modules de chaque côté. Si le code est collé à un texte, à un cadre ou à une photo chargée, le lecteur risque de confondre le décor avec le code lui-même. Si vous réglez la marge à zéro dans un générateur, assurez-vous que la mise en page ménage cet espace vide.",
          "Le contraste est la deuxième grande cause d'échec. Les lecteurs sont conçus pour détecter des modules foncés sur un fond clair. Le noir sur blanc reste le choix le plus sûr, mais les couleurs d'une marque conviennent aussi tant que le code est nettement plus foncé que le fond : un bleu marine, un vert profond ou un bordeaux sur blanc ou crème passent généralement très bien. Évitez les couleurs claires sur fond clair, les dégradés qui traversent le code et les codes inversés (modules clairs sur fond foncé), que certains téléphones et anciennes applications de lecture ne savent toujours pas lire.",
          "Pensez aussi au support. Un pelliculage brillant peut renvoyer la lumière et masquer une partie du code sous un reflet ; une finition mate se scanne plus facilement. Sur une surface courbe, comme une bouteille ou un gobelet, gardez le code petit par rapport à la courbure pour qu'il ne sorte pas du champ de l'appareil.",
        ],
      },
      {
        heading: "Choisir le bon niveau de correction d'erreur",
        paragraphs: [
          "Un QR code contient des données redondantes qui permettent de reconstituer les parties abîmées ou masquées. Il existe quatre niveaux : L restaure environ 7 % du code, M environ 15 %, Q environ 25 % et H environ 30 %. La contrepartie est la densité : pour un même contenu, un niveau plus élevé ajoute des modules et les rend plus petits.",
          "Pour une impression propre en intérieur, comme un flyer ou un menu, le niveau M offre un bon équilibre. Le niveau H justifie sa densité supplémentaire lorsque le code subira de l'usure ou sera partiellement caché : panneau extérieur exposé à la pluie et à la poussière, emballage manipulé et rayé, autocollant sur du matériel, ou mise en page où un petit élément graphique viendra recouvrir une partie du code. Si vous augmentez le niveau, compensez en imprimant un peu plus grand ou en raccourcissant le contenu.",
        ],
      },
      {
        heading: "Statique ou dynamique : savoir ce que l'on imprime",
        paragraphs: [
          "Un QR code statique contient directement votre contenu : l'URL, le texte, les identifiants Wi-Fi ou les coordonnées sont inscrits dans le motif. Il n'a besoin d'aucun service pour fonctionner et n'expire jamais, mais il ne peut plus être modifié une fois imprimé. Une coquille dans l'URL ne se corrige qu'en générant un nouveau code.",
          "Un QR code dynamique contient un lien court appartenant à un service QR, qui redirige ensuite vers votre véritable destination. On peut ainsi changer la destination plus tard et compter les scans, mais le code imprimé dépend du maintien en ligne de ce service et, bien souvent, d'un abonnement payant. Si le compte n'est pas renouvelé, tous les codes imprimés peuvent cesser de fonctionner du jour au lendemain.",
          "Le générateur de QR code de Toolvance crée uniquement des codes statiques : ni redirection, ni suivi, ni expiration. Pour garder de la souplesse, une solution simple consiste à encoder l'adresse d'une page que vous maîtrisez, par exemple votresite.fr/menu, puis à mettre cette page à jour quand le contenu change. Le code reste identique et fonctionne tant que la page existe.",
        ],
      },
      {
        heading: "Exporter le bon format : SVG pour l'impression, PNG pour l'écran",
        paragraphs: [
          "Un PNG est composé de pixels. Si vous agrandissez un petit PNG pour une affiche, les bords des modules deviennent flous ou crénelés, ce qui peut gêner la lecture. Le PNG est en revanche idéal pour un site web, un e-mail, une présentation ou une publication sur les réseaux sociaux, où il s'affiche à une taille connue.",
          "Un SVG décrit chaque module sous forme vectorielle. Il reste parfaitement net, qu'il soit imprimé sur une carte de visite ou sur une banderole, et les logiciels de mise en page comme les imprimeurs le prennent en charge sans difficulté. Pour tout support imprimé, envoyez le SVG. Si votre imprimeur ou votre logiciel n'accepte que des images matricielles, exportez le PNG à la plus grande taille disponible et ne l'agrandissez pas au-delà.",
        ],
      },
      {
        heading: "Tester avant de lancer l'impression",
        paragraphs: [
          "Un essai sur votre seul téléphone ne suffit pas. Les applications d'appareil photo et les modèles réagissent différemment, en particulier face à un code coloré ou dense. Avant de valider un tirage, prenez quelques minutes pour cette vérification :",
        ],
        list: [
          "Scannez le fichier final exporté, et pas seulement l'aperçu, avec au moins deux ou trois téléphones différents, si possible un modèle ancien, sous iOS comme sous Android.",
          "Imprimez une épreuve à la taille réelle et scannez-la depuis la distance réelle, sous un éclairage proche de celui de l'emplacement final.",
          "Vérifiez que le code ouvre exactement la bonne destination et que la page s'affiche correctement sur mobile.",
          "Pour un code Wi-Fi, assurez-vous que le téléphone se connecte bien au réseau ; pour un code de contact, contrôlez que chaque champ arrive au bon endroit dans le carnet d'adresses.",
          "Ajoutez une courte incitation à côté du code, par exemple Scannez pour voir le menu, et, pour une URL, pensez à imprimer l'adresse en clair en solution de secours.",
        ],
      },
    ],
    relatedTool: "qr-code-generator",
  },
};
