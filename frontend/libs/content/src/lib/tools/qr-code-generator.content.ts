import { Lang, ToolContent } from '../types';

export const qrCodeGeneratorContent: Record<Lang, ToolContent> = {
  en: {
    title: "QR Code Generator",
    metaTitle: "Free QR Code Generator: URL, Wi-Fi, vCard | Toolvance",
    metaDescription:
      "Create static QR codes for links, text, Wi-Fi access or contact cards. Pick colors, size and error correction, then download PNG or SVG. No sign-up.",
    tagline:
      "Turn a link, a note, Wi-Fi credentials or a contact card into a QR code you can download as PNG or SVG, directly in your browser.",
    sections: [
      {
        heading: "What this QR code generator does",
        paragraphs: [
          "This tool encodes information into a QR code that any modern phone camera can read. It supports four kinds of content: a web address (URL), free plain text, the credentials of a Wi-Fi network, and a contact card in vCard format. You can adjust the colors, the image size, the margin around the code and the error correction level, and the preview updates as you type.",
          "It is meant for anyone who needs a reliable code without creating an account: a café owner putting the guest Wi-Fi on a table card, a freelancer adding a contact QR code to a business card, a teacher sharing a link on a printed handout, or a developer who needs a quick code for testing. The codes are static, which means the content is written into the image itself. There is no redirect service in between, so the code keeps working for as long as the content it points to exists.",
        ],
      },
      {
        heading: "How to create a QR code, step by step",
        ordered: true,
        list: [
          "Choose the content type: URL, Text, Wi-Fi or Contact.",
          "Fill in the fields. For a URL, paste the full address including https://. For Wi-Fi, enter the network name (SSID), the password and the security type, and tick the hidden network option if your network does not broadcast its name. For a contact, fill in any of the first name, last name, organization, job title, phone, email and website fields.",
          "Adjust the appearance if needed: foreground and background colors, size between 128 and 1024 pixels, and margin (quiet zone) between 0 and 10 modules.",
          "Pick an error correction level. M is a sensible default; choose Q or H if the code will be printed on a surface that may get scratched or partly covered.",
          "Check the live preview and read any contrast warning that appears.",
          "Scan the preview with your own phone to confirm it opens what you expect.",
          "Download the code as PNG (at the size you selected) or as SVG, or copy the raw encoded content if you need to reuse it elsewhere.",
        ],
      },
      {
        heading: "Practical examples",
        list: [
          "Guest Wi-Fi: print a Wi-Fi QR code near the entrance of a rental apartment, office meeting room or shop so visitors can join without typing a long password.",
          "Business cards and badges: a contact QR code lets someone save your name, phone number, email and company to their address book in one tap.",
          "Printed documents: link a flyer, poster, menu or product leaflet to a web page with more details, a booking form or a video.",
          "Event logistics: encode a short plain-text message such as a room number, a schedule or a check-in code that does not require an internet connection to read.",
          "Testing and development: generate codes for staging URLs or deep links to check how an app handles scanned content.",
        ],
      },
      {
        heading: "How it works under the hood",
        paragraphs: [
          "A QR code is a grid of dark and light squares called modules. The data is converted into a bit stream, split into blocks, and complemented with Reed-Solomon error correction codes that allow a scanner to rebuild missing or damaged parts. The four levels you can choose correspond to how much of the code can be restored: about 7% for L, 15% for M, 25% for Q and 30% for H. More correction means more modules, so the same content produces a denser code at level H than at level L.",
          "Each content type follows a format that phones recognize. Wi-Fi codes use the widely supported WIFI:T:...;S:...;P:...;H:...;; syntax, where T is the security type (WPA, WEP or none), S the network name, P the password and H whether the network is hidden. Special characters such as semicolons, colons, commas, quotes and backslashes are escaped so that a password containing them is not cut short. Contact cards are written as vCard 3.0, a format read by the built-in contacts apps of iOS and Android.",
          "The encoding is done by an open-source QR library running in your browser. The PNG export is drawn at the pixel size you chose, while the SVG export describes each module as a vector shape, so it can be enlarged to any size without blurring.",
        ],
      },
      {
        heading: "Privacy: your data stays on your device",
        paragraphs: [
          "The code is generated entirely in your browser. The URL, text, Wi-Fi password or contact details you type are not sent to a server to build the image, and no copy is stored on our side.",
          "Because the codes are static, there is also no tracking layer. Many online generators produce dynamic codes that point to their own short link, then redirect to your address; that lets them count scans, but it also means the code stops working if the service shuts down or your subscription ends. Here, the scanner reads your content directly. There is no redirect, no scan statistics, no expiry date and no account.",
        ],
      },
      {
        heading: "Limits and tips for reliable scanning",
        paragraphs: [
          "A QR code can only hold a limited amount of data: at most about 2,953 bytes in binary mode at level L, and less at higher correction levels. Long content is technically possible but produces a very dense code with tiny modules, which is harder to scan, especially when printed small. Keep URLs short and avoid pasting long paragraphs.",
          "Static codes cannot be edited after printing. If the destination might change, point the code to a page you control and update that page instead.",
        ],
        list: [
          "Keep strong contrast: a dark foreground on a light background works best. The tool warns you when contrast is too low or when colors are inverted (light on dark), because some scanners fail to read inverted codes.",
          "Leave a margin of at least 4 modules around the code unless it already sits on a large plain area.",
          "Use SVG for print work and PNG for screens, emails and websites.",
          "Always test the final file, ideally with more than one phone, before printing a large batch.",
        ],
      },
    ],
    faq: [
      {
        q: "Do the QR codes expire?",
        a: "No. The codes are static: your content is encoded directly in the image and nothing depends on our service. As long as the link or information inside is still valid, the code will scan.",
      },
      {
        q: "Can I change the destination of a QR code after printing it?",
        a: "Not with a static code. The content is part of the pattern, so changing it means generating a new code. If you expect the destination to change, encode the address of a page you control and update that page later.",
      },
      {
        q: "Should I download PNG or SVG?",
        a: "SVG is a vector format that stays sharp at any size, which makes it the better choice for printers, signage and design software. PNG is a pixel image at the size you selected and is convenient for websites, slides and messages.",
      },
      {
        q: "Which error correction level should I choose?",
        a: "M suits most uses. Choose Q or H if the code will be printed on packaging or outdoor signs that may get dirty or scratched, or if you plan to place something over part of it. Keep in mind that a higher level makes the code denser.",
      },
      {
        q: "Will a Wi-Fi QR code work on both iPhone and Android?",
        a: "Yes, recent versions of both systems recognize the standard Wi-Fi QR format from the camera app and offer to join the network. Older devices may need a separate QR scanning app.",
      },
      {
        q: "Why does my colored QR code not scan?",
        a: "Most failures come from low contrast or inverted colors. Scanners look for dark modules on a light background, so pale foregrounds, dark backgrounds or similar shades can confuse them. Follow the contrast warning and test with several phones.",
      },
      {
        q: "Is my Wi-Fi password sent anywhere?",
        a: "No. The code is built in your browser, so the password you type is not transmitted to a server. Remember, though, that anyone who scans the printed code can read the password, so only display it where you are happy to share network access.",
      },
      {
        q: "How much text can I put in a QR code?",
        a: "Up to roughly 2,953 bytes in binary mode at level L, and less at M, Q or H. In practice, much shorter content scans far more reliably, so keep it brief.",
      },
    ],
  },
  fr: {
    title: "Générateur de QR code",
    metaTitle: "Générateur de QR code gratuit : lien, Wi-Fi | Toolvance",
    metaDescription:
      "Créez des QR codes statiques pour un lien, un texte, un réseau Wi-Fi ou une carte de contact. Couleurs, taille, correction d'erreur, export PNG ou SVG.",
    tagline:
      "Transformez un lien, un texte, des identifiants Wi-Fi ou une carte de visite en QR code téléchargeable en PNG ou en SVG, directement dans votre navigateur.",
    sections: [
      {
        heading: "À quoi sert ce générateur de QR code",
        paragraphs: [
          "Cet outil encode des informations dans un QR code lisible par l'appareil photo de n'importe quel smartphone récent. Quatre types de contenu sont proposés : une adresse web (URL), du texte libre, les identifiants d'un réseau Wi-Fi et une carte de contact au format vCard. Vous pouvez régler les couleurs, la taille de l'image, la marge autour du code et le niveau de correction d'erreur ; l'aperçu se met à jour au fil de la saisie.",
          "Il s'adresse à tous ceux qui veulent un code fiable sans ouvrir de compte : le gérant d'un café qui affiche le Wi-Fi invité sur un chevalet, l'indépendant qui ajoute ses coordonnées au dos de sa carte de visite, l'enseignant qui partage un lien sur un polycopié, ou le développeur qui a besoin d'un code de test en quelques secondes. Les codes sont statiques : le contenu est inscrit dans l'image elle-même. Aucun service de redirection ne s'intercale, si bien que le code reste valable tant que ce vers quoi il pointe existe.",
        ],
      },
      {
        heading: "Créer un QR code, étape par étape",
        ordered: true,
        list: [
          "Choisissez le type de contenu : URL, Texte, Wi-Fi ou Contact.",
          "Remplissez les champs. Pour une URL, collez l'adresse complète avec https://. Pour le Wi-Fi, indiquez le nom du réseau (SSID), le mot de passe et le type de sécurité, puis cochez l'option réseau masqué si votre box ne diffuse pas son nom. Pour un contact, renseignez les champs utiles parmi prénom, nom, organisation, fonction, téléphone, e-mail et site web.",
          "Ajustez l'apparence si besoin : couleur du code et du fond, taille entre 128 et 1024 pixels, marge (zone de silence) entre 0 et 10 modules.",
          "Choisissez un niveau de correction d'erreur. M convient dans la plupart des cas ; préférez Q ou H si le code sera imprimé sur un support susceptible d'être rayé ou partiellement masqué.",
          "Vérifiez l'aperçu en direct et tenez compte de l'éventuel avertissement de contraste.",
          "Scannez l'aperçu avec votre téléphone pour vérifier qu'il ouvre bien ce que vous attendez.",
          "Téléchargez le code en PNG (à la taille choisie) ou en SVG, ou copiez le contenu brut encodé pour le réutiliser ailleurs.",
        ],
      },
      {
        heading: "Exemples d'utilisation",
        list: [
          "Wi-Fi invité : un QR code posé à l'entrée d'une location saisonnière, d'une salle de réunion ou d'une boutique évite aux visiteurs de recopier un mot de passe interminable.",
          "Cartes de visite et badges : un QR code de contact permet d'enregistrer en un geste votre nom, votre numéro, votre e-mail et votre entreprise dans le carnet d'adresses.",
          "Supports imprimés : reliez un flyer, une affiche, un menu ou une notice produit à une page web plus détaillée, à un formulaire de réservation ou à une vidéo.",
          "Organisation d'événements : encodez un court texte (numéro de salle, horaires, code d'accès) lisible même sans connexion Internet.",
          "Tests et développement : générez des codes pointant vers une URL de préproduction ou un lien profond pour vérifier comment une application réagit au scan.",
        ],
      },
      {
        heading: "Comment ça fonctionne",
        paragraphs: [
          "Un QR code est une grille de petits carrés sombres et clairs appelés modules. Les données sont converties en une suite de bits, découpées en blocs, puis complétées par des codes correcteurs de Reed-Solomon qui permettent au lecteur de reconstituer les parties abîmées ou manquantes. Les quatre niveaux proposés correspondent à la part du code qui peut être restaurée : environ 7 % pour L, 15 % pour M, 25 % pour Q et 30 % pour H. Plus la correction est élevée, plus il faut de modules : un même contenu donne donc un code plus dense en H qu'en L.",
          "Chaque type de contenu suit un format que les téléphones savent interpréter. Les codes Wi-Fi utilisent la syntaxe largement reconnue WIFI:T:...;S:...;P:...;H:...;; où T désigne le type de sécurité (WPA, WEP ou aucune), S le nom du réseau, P le mot de passe et H le caractère masqué du réseau. Les caractères spéciaux comme le point-virgule, les deux-points, la virgule, les guillemets et la barre oblique inverse sont échappés, pour qu'un mot de passe qui en contient ne soit pas tronqué. Les cartes de contact sont rédigées en vCard 3.0, un format lu par les applications Contacts d'iOS et d'Android.",
          "L'encodage est réalisé dans votre navigateur par une bibliothèque QR open source. L'export PNG est dessiné à la taille en pixels que vous avez choisie, tandis que l'export SVG décrit chaque module sous forme vectorielle : il peut être agrandi à volonté sans perte de netteté.",
        ],
      },
      {
        heading: "Confidentialité : vos données restent sur votre appareil",
        paragraphs: [
          "Le code est généré intégralement dans votre navigateur. L'URL, le texte, le mot de passe Wi-Fi ou les coordonnées que vous saisissez ne sont pas envoyés à un serveur pour fabriquer l'image, et nous n'en conservons aucune copie.",
          "Comme les codes sont statiques, il n'y a pas non plus de suivi. Beaucoup de générateurs en ligne créent des codes dynamiques qui renvoient d'abord vers leur propre lien court avant de rediriger vers votre adresse : cela leur permet de compter les scans, mais le code cesse de fonctionner si le service ferme ou si votre abonnement prend fin. Ici, le téléphone lit directement votre contenu. Pas de redirection, pas de statistiques de scan, pas de date d'expiration, pas de compte.",
        ],
      },
      {
        heading: "Limites et conseils pour un scan fiable",
        paragraphs: [
          "Un QR code ne peut contenir qu'une quantité limitée de données : environ 2 953 octets au maximum en mode binaire avec le niveau L, et moins avec une correction plus forte. Un contenu long reste possible, mais il produit un code très dense aux modules minuscules, plus difficile à lire, surtout imprimé en petit format. Privilégiez des URL courtes et évitez de coller de longs paragraphes.",
          "Un code statique ne se modifie pas après impression. Si la destination risque de changer, faites pointer le code vers une page que vous maîtrisez et mettez plutôt cette page à jour.",
        ],
        list: [
          "Gardez un contraste marqué : un code foncé sur fond clair donne les meilleurs résultats. L'outil vous prévient lorsque le contraste est trop faible ou que les couleurs sont inversées (clair sur foncé), car certains lecteurs n'y parviennent pas.",
          "Laissez une marge d'au moins 4 modules autour du code, sauf s'il est déjà entouré d'une large zone unie.",
          "Utilisez le SVG pour l'impression et le PNG pour les écrans, les e-mails et les sites web.",
          "Testez toujours le fichier final, idéalement avec plusieurs téléphones, avant de lancer une impression en nombre.",
        ],
      },
    ],
    faq: [
      {
        q: "Les QR codes ont-ils une date d'expiration ?",
        a: "Non. Les codes sont statiques : votre contenu est encodé directement dans l'image et rien ne dépend de notre service. Tant que le lien ou l'information qu'il contient reste valable, le code fonctionne.",
      },
      {
        q: "Puis-je changer la destination d'un QR code déjà imprimé ?",
        a: "Pas avec un code statique. Le contenu fait partie du motif : le modifier impose de générer un nouveau code. Si la destination doit évoluer, encodez l'adresse d'une page que vous contrôlez et modifiez cette page par la suite.",
      },
      {
        q: "Faut-il télécharger en PNG ou en SVG ?",
        a: "Le SVG est un format vectoriel qui reste net quelle que soit la taille : c'est le meilleur choix pour un imprimeur, une signalétique ou un logiciel de mise en page. Le PNG est une image en pixels à la taille choisie, pratique pour un site, une présentation ou un message.",
      },
      {
        q: "Quel niveau de correction d'erreur choisir ?",
        a: "M convient à la plupart des usages. Optez pour Q ou H si le code sera imprimé sur un emballage ou un panneau extérieur exposé à la saleté ou aux rayures, ou si vous comptez masquer une petite partie du code. Gardez à l'esprit qu'un niveau élevé rend le code plus dense.",
      },
      {
        q: "Un QR code Wi-Fi fonctionne-t-il sur iPhone et sur Android ?",
        a: "Oui, les versions récentes des deux systèmes reconnaissent le format Wi-Fi standard depuis l'appareil photo et proposent de rejoindre le réseau. Sur un appareil plus ancien, une application de lecture QR peut être nécessaire.",
      },
      {
        q: "Pourquoi mon QR code en couleur ne se scanne-t-il pas ?",
        a: "Le plus souvent, en raison d'un contraste insuffisant ou de couleurs inversées. Les lecteurs cherchent des modules foncés sur fond clair : un code pâle, un fond sombre ou deux teintes trop proches peuvent les dérouter. Suivez l'avertissement de contraste et testez avec plusieurs téléphones.",
      },
      {
        q: "Mon mot de passe Wi-Fi est-il transmis quelque part ?",
        a: "Non. Le code est fabriqué dans votre navigateur et le mot de passe saisi n'est pas envoyé à un serveur. En revanche, toute personne qui scanne le code imprimé peut lire ce mot de passe : affichez-le uniquement là où vous acceptez de partager l'accès au réseau.",
      },
      {
        q: "Quelle quantité de texte peut-on mettre dans un QR code ?",
        a: "Jusqu'à environ 2 953 octets en mode binaire avec le niveau L, moins en M, Q ou H. Dans la pratique, un contenu bien plus court se scanne beaucoup plus facilement : restez concis.",
      },
    ],
  },
};
