import { GuideContent, Lang } from '../types';

export const wifiQrGuide: Record<Lang, GuideContent> = {
  en: {
    slug: `how-to-create-a-wifi-qr-code`,
    title: `How to Create a Wi-Fi QR Code So Guests Connect in One Scan`,
    metaTitle: `How to Create a Wi-Fi QR Code (Free, Step by Step) | Toolvance`,
    metaDescription: `Make a QR code that connects phones to your Wi-Fi without typing the password: what to enter, how iPhone and Android scan it, security tips and printing advice.`,
    publishedAt: `2026-12-17`,
    summary: `Create a QR code that connects a phone to your Wi-Fi in one scan: the information to enter, how iPhone and Android read it, what to check if it fails, and how to share it safely.`,
    intro: [
      `Spelling out a long Wi-Fi password to every guest, customer or new colleague is tedious and error-prone. A Wi-Fi QR code solves it: the visitor points their phone camera at the code, taps the notification and is connected, without typing anything.`,
      `This guide explains what a Wi-Fi QR code contains, how to create one in a minute, how phones read it, how to fix a code that does not connect, and the security points to know before you stick it on a wall.`,
    ],
    sections: [
      {
        heading: `What a Wi-Fi QR code contains`,
        paragraphs: [
          `A Wi-Fi QR code is not a link to a website. It stores the connection details as a short line of text in a standard format that phones recognize, for example WIFI:T:WPA;S:MyNetwork;P:my-password;; where T is the security type, S the network name (SSID) and P the password. An optional H:true marks a hidden network.`,
          `Because everything is inside the code itself, it works offline, does not depend on any service and never expires. It only stops working if you change the network name or the password.`,
        ],
      },
      {
        heading: `Create the code step by step`,
        list: [
          `Find your network name and password. They are usually printed on a sticker under the router, or shown in the router's settings or on a device that is already connected.`,
          `Open a QR code generator and choose the Wi-Fi type.`,
          `Enter the network name exactly as it appears, with the same capital letters, spaces and symbols.`,
          `Choose the security: WPA covers WPA, WPA2 and WPA3 networks, which is almost every home and office network today. Choose WEP only for very old equipment, and "none" for an open network without a password.`,
          `Type the password, carefully: it is case-sensitive.`,
          `Tick "hidden network" only if your network does not appear in the list of available networks.`,
          `Download the code, as PNG to show it on a screen or as SVG to print it, then test it with a phone before sharing it.`,
        ],
        ordered: true,
      },
      {
        heading: `How guests scan it on iPhone and Android`,
        paragraphs: [
          `On iPhone, open the Camera app and point it at the code: a "Join network" banner appears, tap it. This works natively since iOS 11.`,
          `On Android, open the Camera app, or Google Lens if the camera does not react, and tap the suggestion to connect. Most phones from Android 10 onwards read Wi-Fi QR codes directly; on some models the option is in the Wi-Fi settings, behind a QR code icon next to "Add network".`,
          `Good to know: both systems can also show the Wi-Fi QR code of a network you are already connected to. On Android, open the Wi-Fi settings, tap the connected network and choose Share. On iPhone, recent versions of iOS can show the code in the Passwords app. It is handy for sharing once, but for a code you print and display, a generator gives you a clean file you can resize.`,
        ],
      },
      {
        heading: `If the code does not connect`,
        list: [
          `The phone sees the network but the password is refused: check upper and lower case, and look for a space typed by mistake at the end of the password.`,
          `The network is not found: check the name letter by letter, including spaces, and that you are within range. If the network is hidden, tick the hidden network option.`,
          `Special characters in the name or password, such as ; , : " or \\ must be escaped in the code. A good generator does it automatically; if you build the text by hand, put a backslash before each of them.`,
          `The wrong security type was chosen: a code marked WPA will not open a network without a password, and the reverse is also true.`,
          `Some older phones fail on networks set to WPA3 only. If an older device cannot connect, the router's WPA2/WPA3 mixed mode usually solves it.`,
          `The camera does not react at all: try Google Lens or a QR scanner app, and check the code's size, contrast and quiet zone if it is printed.`,
        ],
      },
      {
        heading: `Security: what you share with a Wi-Fi QR code`,
        paragraphs: [
          `A Wi-Fi QR code contains your password in clear text. Anyone who scans it, or photographs it, can read the password with any QR reader app, and can pass it on. Displaying the code is the same as displaying the password.`,
        ],
        list: [
          `For visitors, customers or a rental, create a guest network on your router and share only that one. Guest networks are usually isolated from your computers, printers and other devices.`,
          `Do not display the code of your main network where strangers can see it, for example in a shop window or a photo posted online.`,
          `If you change the Wi-Fi password, the old code stops working: create and print a new one.`,
          `Prefer a generator that creates the code in your browser, so your password is not sent to a server, and a static code, which works without any third-party service.`,
        ],
      },
      {
        heading: `Display it in the right place and format`,
        paragraphs: [
          `For a table tent, a reception desk or a holiday rental welcome booklet, a printed code of about 3 to 4 cm (1.2 to 1.6 in) is enough when it is scanned from close up. Keep dark modules on a light background, leave a white margin around the code and add a short line such as "Scan to join the Wi-Fi", with the network name and password written below for laptops and devices without a camera.`,
          `Our guide to QR code printing best practices details sizes, contrast, quiet zone and formats if you print the code on a poster or in large quantities.`,
        ],
      },
      {
        heading: `Create your Wi-Fi QR code`,
        paragraphs: [
          `The Toolvance QR code generator has a dedicated Wi-Fi mode: network name, password, security type (WPA/WPA2/WPA3, WEP or open) and hidden network. It escapes special characters for you, warns you when colors lack contrast, and exports PNG or SVG files. The code is created in your browser: your password is never sent to our servers.`,
        ],
      },
    ],
    relatedTool: 'qr-code-generator',
  },
  fr: {
    slug: `creer-qr-code-wifi`,
    title: `Créer un QR code Wi-Fi pour se connecter en un scan`,
    metaTitle: `Créer un QR code Wi-Fi gratuitement (pas à pas) | Toolvance`,
    metaDescription: `Créez un QR code qui connecte les téléphones à votre Wi-Fi sans taper le mot de passe : quoi saisir, lecture sur iPhone et Android, sécurité et conseils d'affichage.`,
    publishedAt: `2026-12-17`,
    summary: `Créez un QR code qui connecte un téléphone à votre Wi-Fi en un scan : les informations à saisir, la lecture sur iPhone et Android, que faire s'il ne fonctionne pas et comment le partager en sécurité.`,
    intro: [
      `Épeler un long mot de passe Wi-Fi à chaque invité, client ou nouveau collègue est fastidieux et source d'erreurs. Le QR code Wi-Fi règle le problème : le visiteur pointe l'appareil photo de son téléphone vers le code, touche la notification et il est connecté, sans rien taper.`,
      `Ce guide explique ce que contient un QR code Wi-Fi, comment en créer un en une minute, comment les téléphones le lisent, comment réparer un code qui ne connecte pas, et les points de sécurité à connaître avant de l'afficher au mur.`,
    ],
    sections: [
      {
        heading: `Ce que contient un QR code Wi-Fi`,
        paragraphs: [
          `Un QR code Wi-Fi n'est pas un lien vers un site. Il enregistre les informations de connexion sous forme d'une courte ligne de texte, dans un format standard que les téléphones reconnaissent, par exemple WIFI:T:WPA;S:MonReseau;P:mon-mot-de-passe;; où T est le type de sécurité, S le nom du réseau (SSID) et P le mot de passe. Un H:true facultatif signale un réseau masqué.`,
          `Comme tout est contenu dans le code lui-même, il fonctionne hors connexion, ne dépend d'aucun service et n'expire jamais. Il ne cesse de fonctionner que si vous changez le nom du réseau ou le mot de passe.`,
        ],
      },
      {
        heading: `Créer le code étape par étape`,
        list: [
          `Repérez le nom de votre réseau et son mot de passe. Ils figurent en général sur une étiquette sous la box, dans les réglages de la box ou sur un appareil déjà connecté.`,
          `Ouvrez un générateur de QR code et choisissez le type Wi-Fi.`,
          `Saisissez le nom du réseau exactement comme il apparaît, avec les mêmes majuscules, espaces et symboles.`,
          `Choisissez la sécurité : WPA couvre les réseaux WPA, WPA2 et WPA3, c'est-à-dire presque toutes les box et les réseaux de bureau actuels. Ne choisissez WEP que pour du matériel très ancien, et « aucune » pour un réseau ouvert sans mot de passe.`,
          `Tapez le mot de passe avec soin : il respecte les majuscules et minuscules.`,
          `Cochez « réseau masqué » uniquement si votre réseau n'apparaît pas dans la liste des réseaux disponibles.`,
          `Téléchargez le code, en PNG pour l'afficher sur un écran ou en SVG pour l'imprimer, puis testez-le avec un téléphone avant de le partager.`,
        ],
        ordered: true,
      },
      {
        heading: `Comment vos invités le scannent sur iPhone et Android`,
        paragraphs: [
          `Sur iPhone, ouvrez l'app Appareil photo et pointez-la vers le code : une bannière « Rejoindre le réseau » apparaît, touchez-la. Cela fonctionne nativement depuis iOS 11.`,
          `Sur Android, ouvrez l'Appareil photo, ou Google Lens si l'appareil photo ne réagit pas, et touchez la suggestion de connexion. La plupart des téléphones depuis Android 10 lisent directement les QR codes Wi-Fi ; sur certains modèles, l'option se trouve dans les paramètres Wi-Fi, derrière une icône de QR code à côté de « Ajouter un réseau ».`,
          `Bon à savoir : les deux systèmes peuvent aussi afficher le QR code Wi-Fi d'un réseau auquel vous êtes déjà connecté. Sur Android, ouvrez les paramètres Wi-Fi, touchez le réseau connecté et choisissez Partager. Sur iPhone, les versions récentes d'iOS affichent le code dans l'app Mots de passe. C'est pratique pour un partage ponctuel, mais pour un code à imprimer et à afficher, un générateur vous donne un fichier propre que vous pouvez agrandir.`,
        ],
      },
      {
        heading: `Si le code ne connecte pas`,
        list: [
          `Le téléphone voit le réseau mais refuse le mot de passe : vérifiez les majuscules et minuscules, et cherchez une espace tapée par erreur à la fin du mot de passe.`,
          `Le réseau est introuvable : vérifiez le nom lettre par lettre, espaces compris, et que vous êtes à portée. Si le réseau est masqué, cochez l'option réseau masqué.`,
          `Les caractères spéciaux dans le nom ou le mot de passe, comme ; , : " ou \\ doivent être protégés dans le code. Un bon générateur le fait automatiquement ; si vous écrivez le texte à la main, placez une barre oblique inversée devant chacun d'eux.`,
          `Le mauvais type de sécurité a été choisi : un code marqué WPA n'ouvrira pas un réseau sans mot de passe, et inversement.`,
          `Certains téléphones anciens échouent sur les réseaux réglés en WPA3 uniquement. Si un vieil appareil ne se connecte pas, le mode mixte WPA2/WPA3 de la box règle généralement le problème.`,
          `L'appareil photo ne réagit pas du tout : essayez Google Lens ou une app de lecture de QR code, et vérifiez la taille, le contraste et la marge blanche du code s'il est imprimé.`,
        ],
      },
      {
        heading: `Sécurité : ce que vous partagez avec un QR code Wi-Fi`,
        paragraphs: [
          `Un QR code Wi-Fi contient votre mot de passe en clair. Toute personne qui le scanne, ou le prend en photo, peut lire le mot de passe avec n'importe quelle app de lecture de QR code, et le transmettre. Afficher le code revient à afficher le mot de passe.`,
        ],
        list: [
          `Pour les visiteurs, les clients ou une location, créez un réseau invité sur votre box et ne partagez que celui-là. Les réseaux invités sont généralement isolés de vos ordinateurs, imprimantes et autres appareils.`,
          `N'affichez pas le code de votre réseau principal là où des inconnus peuvent le voir, par exemple en vitrine ou sur une photo publiée en ligne.`,
          `Si vous changez le mot de passe Wi-Fi, l'ancien code ne fonctionne plus : créez-en et imprimez-en un nouveau.`,
          `Préférez un générateur qui crée le code dans votre navigateur, pour que votre mot de passe ne soit pas envoyé à un serveur, et un code statique, qui fonctionne sans service tiers.`,
        ],
      },
      {
        heading: `L'afficher au bon endroit et au bon format`,
        paragraphs: [
          `Pour un chevalet de table, un comptoir d'accueil ou le livret d'accueil d'une location saisonnière, un code imprimé d'environ 3 à 4 cm suffit quand il est scanné de près. Gardez des modules foncés sur fond clair, laissez une marge blanche autour du code et ajoutez une courte phrase comme « Scannez pour vous connecter au Wi-Fi », avec le nom du réseau et le mot de passe écrits en dessous pour les ordinateurs et les appareils sans caméra.`,
          `Notre guide des bonnes pratiques d'impression des QR codes détaille les tailles, le contraste, la zone de silence et les formats si vous imprimez le code sur une affiche ou en grande quantité.`,
        ],
      },
      {
        heading: `Créer votre QR code Wi-Fi`,
        paragraphs: [
          `Le générateur de QR code de Toolvance propose un mode Wi-Fi dédié : nom du réseau, mot de passe, type de sécurité (WPA/WPA2/WPA3, WEP ou ouvert) et réseau masqué. Il protège les caractères spéciaux pour vous, vous avertit quand les couleurs manquent de contraste et exporte en PNG ou en SVG. Le code est créé dans votre navigateur : votre mot de passe n'est jamais envoyé à nos serveurs.`,
        ],
      },
    ],
    relatedTool: 'qr-code-generator',
  },
};
