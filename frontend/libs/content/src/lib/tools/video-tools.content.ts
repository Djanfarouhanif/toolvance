import { Lang, ToolContent } from '../types';

// Shared facts, kept identical on the three video tool pages.
const PRIVACY_EN = `The video is processed by your browser itself, with WebCodecs (the video engine built into modern browsers) and Mediabunny, an open-source media library loaded with the page. The file is read from your device and the result is saved straight back to it: nothing is uploaded, stored or seen by Toolvance. That matters for family videos, screen recordings of private conversations or work meetings. It also means there is no upload to wait for, even for a large file.`;
const PRIVACY_FR = `La vidéo est traitée par votre navigateur lui-même, avec WebCodecs (le moteur vidéo intégré aux navigateurs récents) et Mediabunny, une bibliothèque multimédia open source chargée avec la page. Le fichier est lu depuis votre appareil et le résultat y est enregistré directement : rien n'est envoyé, stocké ni consulté par Toolvance. C'est important pour des vidéos de famille, des enregistrements d'écran de conversations privées ou de réunions de travail. Cela évite aussi d'attendre un envoi, même pour un gros fichier.`;
const FORMATS_EN = `MP4, MOV, WebM and MKV files are accepted, up to 1 GB. What can be decoded depends on your browser: H.264 and VP9 work everywhere, while HEVC (H.265, used by many iPhones) and AV1 depend on the browser and the device. If a video is refused, try it in Chrome or Edge.`;
const FORMATS_FR = `Les fichiers MP4, MOV, WebM et MKV sont acceptés, jusqu'à 1 Go. Ce qui peut être décodé dépend de votre navigateur : H.264 et VP9 fonctionnent partout, tandis que HEVC (H.265, utilisé par de nombreux iPhone) et AV1 dépendent du navigateur et de l'appareil. Si une vidéo est refusée, essayez avec Chrome ou Edge.`;
const BROWSER_EN = `The tool needs a recent browser: Chrome, Edge, Opera, Firefox or Safari from the last two years. Processing uses the power of your device, so a long video takes longer on a phone than on a computer. Keep the tab open until the result is ready.`;
const BROWSER_FR = `L'outil demande un navigateur récent : Chrome, Edge, Opera, Firefox ou Safari des deux dernières années. Le traitement utilise la puissance de votre appareil : une longue vidéo prend plus de temps sur un téléphone que sur un ordinateur. Gardez l'onglet ouvert jusqu'à ce que le résultat soit prêt.`;

export const videoCutterContent: Record<Lang, ToolContent> = {
  en: {
    title: `Video Cutter`,
    metaTitle: `Cut Video Online, Free and Private | Toolvance`,
    metaDescription: `Trim a video to the part you need by choosing a start and an end time. Free, no watermark, no upload: the video is cut in your browser.`,
    tagline: `Choose where the clip starts and ends, preview it, download it. The video never leaves your device.`,
    sections: [
      {
        heading: `What this tool does`,
        paragraphs: [
          `Video Cutter keeps one passage of a video and drops the rest. You choose a start and an end time, either by typing them or by pausing the player at the right moment, and the tool creates a new file with only that part.`,
          `Whenever possible the video is not re-encoded: the compressed images are copied as they are, which is fast and keeps the original quality. Only the few frames at the exact cut points may need to be re-encoded, so the clip starts and ends precisely where you asked. MP4 and MOV files give an MP4; WebM files stay WebM.`,
          `Typical uses are keeping the useful minute of a long screen recording, extracting a highlight to post on social networks, removing the beginning and end of a phone video, or cutting a passage to quote in a presentation.`,
        ],
      },
      {
        heading: `How to cut a video`,
        ordered: true,
        list: [
          `Drop your video on the area above, or click to choose it. It opens in a player under the drop area.`,
          `Play the video and pause where the clip should start, then click Set to current position under Start. Do the same for End. You can also type the times, as seconds (75) or minutes and seconds (1:15.5).`,
          `Click Play selection to check the passage. The bar under the fields shows where it sits in the whole video.`,
          `Tick Remove the sound if you want a silent clip.`,
          `Click Cut video. The progress bar shows how far it is, then the clip plays in a preview. If it is right, click Download to save it as name-cut.mp4.`,
        ],
      },
      {
        heading: `Privacy: the video stays on your device`,
        paragraphs: [PRIVACY_EN],
      },
      {
        heading: `Limits and good to know`,
        list: [
          FORMATS_EN,
          `A clip must last at least a tenth of a second. Times are precise to a tenth of a second.`,
          `Subtitles and secondary audio tracks (a second language, a commentary) are not kept: the clip contains the main video and audio tracks.`,
          `Cutting does not change the quality, so a clip weighs roughly its share of the original file. To make it lighter, run it through the video compressor afterwards.`,
          BROWSER_EN,
        ],
      },
    ],
    faq: [
      { q: `Is it free? Is there a watermark?`, a: `It is free, without an account and without a daily limit, and no watermark or logo is added to your video.` },
      { q: `Is my video uploaded?`, a: `No. The video is read and cut by your browser. Toolvance never receives it, which also means you do not wait for an upload.` },
      { q: `Will the quality drop?`, a: `No. The video is copied without re-encoding whenever possible, so the clip has the same quality as the original. Only the frames at the exact cut points may be re-encoded, at high quality.` },
      { q: `Can I cut several passages at once?`, a: `One passage per run. To keep several, cut them one after the other: the video stays loaded, so you only change the times and click Cut video again.` },
      { q: `Why is my iPhone video refused?`, a: `Recent iPhones record in HEVC (H.265). Some browsers, especially on Windows without the HEVC extension, cannot decode it. Try in Safari on a Mac or in Chrome or Edge, or set the iPhone camera to Most Compatible (H.264) for future videos.` },
      { q: `Can I use it on a phone?`, a: `Yes. The tool works in mobile browsers. Very long videos use a lot of memory and battery, so on a phone it is better to cut files of a few minutes.` },
    ],
  },
  fr: {
    title: `Couper une vidéo`,
    metaTitle: `Couper une vidéo en ligne, gratuit et privé | Toolvance`,
    metaDescription: `Gardez seulement le passage utile d'une vidéo en choisissant un début et une fin. Gratuit, sans filigrane, sans envoi : la vidéo est coupée dans votre navigateur.`,
    tagline: `Choisissez le début et la fin de l'extrait, vérifiez-le, téléchargez-le. La vidéo ne quitte pas votre appareil.`,
    sections: [
      {
        heading: `À quoi sert cet outil`,
        paragraphs: [
          `Cet outil garde un passage d'une vidéo et supprime le reste. Vous choisissez un début et une fin, en tapant les temps ou en mettant le lecteur en pause au bon moment, et l'outil crée un nouveau fichier qui ne contient que ce passage.`,
          `Dans la mesure du possible, la vidéo n'est pas réencodée : les images compressées sont copiées telles quelles, ce qui est rapide et conserve la qualité d'origine. Seules quelques images aux points de coupe exacts peuvent devoir être réencodées, pour que l'extrait commence et finisse précisément où vous l'avez demandé. Les fichiers MP4 et MOV donnent un MP4 ; les fichiers WebM restent en WebM.`,
          `Usages courants : garder la minute utile d'un long enregistrement d'écran, extraire un temps fort à publier sur les réseaux sociaux, retirer le début et la fin d'une vidéo de téléphone, ou isoler un passage à citer dans une présentation.`,
        ],
      },
      {
        heading: `Couper une vidéo, étape par étape`,
        ordered: true,
        list: [
          `Déposez votre vidéo dans la zone ci-dessus, ou cliquez pour la choisir. Elle s'ouvre dans un lecteur.`,
          `Lancez la lecture et mettez en pause là où l'extrait doit commencer, puis cliquez sur Position actuelle sous Début. Faites de même pour la Fin. Vous pouvez aussi taper les temps, en secondes (75) ou en minutes et secondes (1:15.5).`,
          `Cliquez sur Lire la sélection pour vérifier le passage. La barre sous les champs montre sa place dans la vidéo entière.`,
          `Cochez Supprimer le son si vous voulez un extrait muet.`,
          `Cliquez sur Couper la vidéo. La barre de progression indique l'avancement, puis l'extrait se lit en aperçu. S'il vous convient, cliquez sur Télécharger pour l'enregistrer sous le nom nom-extrait.mp4.`,
        ],
      },
      {
        heading: `Confidentialité : la vidéo reste sur votre appareil`,
        paragraphs: [PRIVACY_FR],
      },
      {
        heading: `Limites et bon à savoir`,
        list: [
          FORMATS_FR,
          `Un extrait dure au moins un dixième de seconde. Les temps sont précis au dixième de seconde.`,
          `Les sous-titres et les pistes audio secondaires (une autre langue, un commentaire) ne sont pas conservés : l'extrait contient la piste vidéo et la piste audio principales.`,
          `La découpe ne change pas la qualité : un extrait pèse à peu près sa part du fichier d'origine. Pour l'alléger, passez-le ensuite dans le compresseur vidéo.`,
          BROWSER_FR,
        ],
      },
    ],
    faq: [
      { q: `Est-ce gratuit ? Y a-t-il un filigrane ?`, a: `C'est gratuit, sans compte et sans limite quotidienne, et aucun filigrane ni logo n'est ajouté à votre vidéo.` },
      { q: `Ma vidéo est-elle envoyée sur Internet ?`, a: `Non. La vidéo est lue et coupée par votre navigateur. Toolvance ne la reçoit jamais, ce qui vous évite aussi d'attendre un envoi.` },
      { q: `La qualité va-t-elle baisser ?`, a: `Non. La vidéo est copiée sans réencodage chaque fois que c'est possible : l'extrait a la même qualité que l'original. Seules les images aux points de coupe exacts peuvent être réencodées, en haute qualité.` },
      { q: `Puis-je couper plusieurs passages à la fois ?`, a: `Un passage par opération. Pour en garder plusieurs, coupez-les l'un après l'autre : la vidéo reste chargée, il suffit de changer les temps et de cliquer à nouveau sur Couper la vidéo.` },
      { q: `Pourquoi ma vidéo d'iPhone est-elle refusée ?`, a: `Les iPhone récents filment en HEVC (H.265). Certains navigateurs, notamment sous Windows sans l'extension HEVC, ne savent pas le décoder. Essayez avec Safari sur Mac, ou avec Chrome ou Edge, ou réglez l'appareil photo de l'iPhone sur Le plus compatible (H.264) pour vos prochaines vidéos.` },
      { q: `Puis-je l'utiliser sur mon téléphone ?`, a: `Oui, l'outil fonctionne dans les navigateurs mobiles. Les très longues vidéos consomment beaucoup de mémoire et de batterie : sur téléphone, mieux vaut couper des fichiers de quelques minutes.` },
    ],
  },
};

export const videoCompressorContent: Record<Lang, ToolContent> = {
  en: {
    title: `Video Compressor`,
    metaTitle: `Compress Video Online, Free and Private | Toolvance`,
    metaDescription: `Reduce the size of a video to send it by email or messaging app. Choose the compression and resolution. Free, no watermark, nothing uploaded.`,
    tagline: `Make a video lighter to send or share. It is compressed in your browser, with an estimate before you start.`,
    sections: [
      {
        heading: `What this tool does`,
        paragraphs: [
          `Video Compressor re-encodes a video at a lower bitrate, the amount of data used for each second of video, and can also reduce its resolution. The result is a much lighter MP4 file that looks close to the original on a phone or laptop screen.`,
          `Phones record at a very high bitrate to keep every detail, so a one-minute clip often weighs 100 MB or more. That is too heavy for an email attachment, slow to send on a mobile connection and often over the limit of upload forms. Compressing it brings it down to a few megabytes or tens of megabytes.`,
        ],
      },
      {
        heading: `How to compress a video`,
        ordered: true,
        list: [
          `Drop your video on the area above, or click to choose it. Its duration, resolution and size are shown under the player.`,
          `Choose the compression. Balanced suits most uses; Strong gives the smallest file; Light keeps more detail.`,
          `If the video will be watched on a phone, choose 720p: it divides the size again with little visible difference. 480p is enough for a quick preview.`,
          `Tick Remove the sound if it is not needed. The estimated size updates with each choice.`,
          `Click Compress video. When it is finished, the size before and after is shown and the result plays in a preview. Check the quality, then click Download to save name-compressed.mp4.`,
        ],
      },
      {
        heading: `Choosing the right settings`,
        list: [
          `For WhatsApp, Signal or Telegram: Strong or Balanced in 720p. These apps compress videos again anyway.`,
          `For an email attachment (often limited to 20 or 25 MB): Strong in 720p, or 480p for videos longer than a few minutes.`,
          `For a presentation or a website: Balanced or Light, keeping the original resolution if it is 1080p.`,
          `For a screen recording with text: keep the resolution and choose Balanced or Light, because small text becomes blurry at low resolution.`,
        ],
      },
      {
        heading: `Privacy: the video stays on your device`,
        paragraphs: [PRIVACY_EN],
      },
      {
        heading: `Limits and good to know`,
        list: [
          FORMATS_EN,
          `Compression always means re-encoding, so some detail is lost. The loss is hard to see at Balanced or Light, more visible at Strong on scenes with a lot of movement.`,
          `The result is an MP4 in H.264 when your browser can encode it (all common browsers do), which plays on almost every device. The sound is encoded in AAC, or Opus when AAC is not available.`,
          `A video that is already well compressed cannot shrink much. If the result is not smaller, the tool tells you, and you can keep the original.`,
          `The estimate is an approximation: real sizes depend on the content. A still interview compresses much better than a football match.`,
          BROWSER_EN,
        ],
      },
    ],
    faq: [
      { q: `Is it free? Is there a watermark?`, a: `It is free, without an account and without a daily limit, and no watermark is added.` },
      { q: `Is my video uploaded?`, a: `No. The video is compressed by your browser, using your device's hardware video encoder when it has one. Toolvance never receives the file.` },
      { q: `How much smaller will my video be?`, a: `It depends on the original. A phone video usually shrinks by 60 to 90 %, more if you lower the resolution. The estimate shown before you start gives the expected size.` },
      { q: `Why does it take a while?`, a: `Every frame of the video is decoded and encoded again, which is real work for your device. On a recent computer it is usually faster than real time; on an older phone it can be slower than the video itself.` },
      { q: `Can I compress a video for WhatsApp?`, a: `Yes. Choose Strong or Balanced and 720p: the file will be light enough to send quickly, and WhatsApp will change it less.` },
      { q: `Does it work with 4K videos?`, a: `Yes, if your browser can decode them. Choosing 1080p or 720p for a 4K video gives the largest reduction and speeds up the processing.` },
    ],
  },
  fr: {
    title: `Compresser une vidéo`,
    metaTitle: `Compresser une vidéo en ligne, gratuit et privé | Toolvance`,
    metaDescription: `Réduisez le poids d'une vidéo pour l'envoyer par e-mail ou messagerie. Choisissez la compression et la résolution. Gratuit, sans filigrane, rien n'est envoyé.`,
    tagline: `Allégez une vidéo pour l'envoyer ou la partager. Elle est compressée dans votre navigateur, avec une estimation avant de commencer.`,
    sections: [
      {
        heading: `À quoi sert cet outil`,
        paragraphs: [
          `Cet outil réencode une vidéo avec un débit plus faible, c'est-à-dire moins de données pour chaque seconde de vidéo, et peut aussi réduire sa résolution. Le résultat est un fichier MP4 beaucoup plus léger, qui reste proche de l'original sur un écran de téléphone ou d'ordinateur portable.`,
          `Les téléphones filment avec un débit très élevé pour garder tous les détails : une minute de vidéo pèse souvent 100 Mo ou plus. C'est trop lourd pour une pièce jointe, long à envoyer en 4G et souvent au-delà de la limite des formulaires en ligne. La compression la ramène à quelques mégaoctets ou dizaines de mégaoctets.`,
        ],
      },
      {
        heading: `Compresser une vidéo, étape par étape`,
        ordered: true,
        list: [
          `Déposez votre vidéo dans la zone ci-dessus, ou cliquez pour la choisir. Sa durée, sa résolution et son poids s'affichent sous le lecteur.`,
          `Choisissez la compression. Équilibrée convient à la plupart des usages ; Forte donne le fichier le plus léger ; Légère garde plus de détails.`,
          `Si la vidéo sera regardée sur un téléphone, choisissez 720p : le poids est encore divisé, avec peu de différence visible. 480p suffit pour un aperçu rapide.`,
          `Cochez Supprimer le son s'il n'est pas utile. Le poids estimé se met à jour à chaque choix.`,
          `Cliquez sur Compresser la vidéo. À la fin, le poids avant et après s'affiche et le résultat se lit en aperçu. Vérifiez la qualité, puis cliquez sur Télécharger pour enregistrer nom-compresse.mp4.`,
        ],
      },
      {
        heading: `Bien choisir les réglages`,
        list: [
          `Pour WhatsApp, Signal ou Telegram : Forte ou Équilibrée en 720p. Ces applications recompressent de toute façon les vidéos.`,
          `Pour une pièce jointe d'e-mail (souvent limitée à 20 ou 25 Mo) : Forte en 720p, ou 480p pour les vidéos de plus de quelques minutes.`,
          `Pour une présentation ou un site web : Équilibrée ou Légère, en gardant la résolution d'origine si elle est en 1080p.`,
          `Pour un enregistrement d'écran avec du texte : gardez la résolution et choisissez Équilibrée ou Légère, car les petits caractères deviennent flous en basse résolution.`,
        ],
      },
      {
        heading: `Confidentialité : la vidéo reste sur votre appareil`,
        paragraphs: [PRIVACY_FR],
      },
      {
        heading: `Limites et bon à savoir`,
        list: [
          FORMATS_FR,
          `Compresser signifie toujours réencoder : une partie des détails est perdue. La perte se voit peu en Équilibrée ou Légère, davantage en Forte sur les scènes très animées.`,
          `Le résultat est un MP4 en H.264 quand votre navigateur sait l'encoder (c'est le cas des navigateurs courants), lisible sur presque tous les appareils. Le son est encodé en AAC, ou en Opus si AAC n'est pas disponible.`,
          `Une vidéo déjà bien compressée ne peut pas beaucoup diminuer. Si le résultat n'est pas plus léger, l'outil vous le signale et vous pouvez garder l'original.`,
          `L'estimation est approximative : le poids réel dépend du contenu. Une interview filmée en plan fixe se compresse bien mieux qu'un match de football.`,
          BROWSER_FR,
        ],
      },
    ],
    faq: [
      { q: `Est-ce gratuit ? Y a-t-il un filigrane ?`, a: `C'est gratuit, sans compte et sans limite quotidienne, et aucun filigrane n'est ajouté.` },
      { q: `Ma vidéo est-elle envoyée sur Internet ?`, a: `Non. La vidéo est compressée par votre navigateur, avec l'encodeur vidéo matériel de votre appareil quand il en a un. Toolvance ne reçoit jamais le fichier.` },
      { q: `De combien ma vidéo va-t-elle diminuer ?`, a: `Cela dépend de l'original. Une vidéo de téléphone diminue en général de 60 à 90 %, davantage si vous baissez la résolution. L'estimation affichée avant de commencer donne le poids attendu.` },
      { q: `Pourquoi est-ce un peu long ?`, a: `Chaque image de la vidéo est décodée puis encodée à nouveau, ce qui demande un vrai travail à votre appareil. Sur un ordinateur récent, c'est en général plus rapide que la durée de la vidéo ; sur un téléphone ancien, cela peut être plus lent.` },
      { q: `Puis-je compresser une vidéo pour WhatsApp ?`, a: `Oui. Choisissez Forte ou Équilibrée et 720p : le fichier sera assez léger pour partir vite, et WhatsApp le modifiera moins.` },
      { q: `Est-ce que ça marche avec des vidéos 4K ?`, a: `Oui, si votre navigateur sait les décoder. Choisir 1080p ou 720p pour une vidéo 4K donne la plus forte réduction et accélère le traitement.` },
    ],
  },
};

export const videoToGifContent: Record<Lang, ToolContent> = {
  en: {
    title: `Video to GIF`,
    metaTitle: `Video to GIF Converter Online, Free | Toolvance`,
    metaDescription: `Turn a passage of a video into an animated GIF. Choose start, end, width and frame rate. Free, no watermark, made in your browser.`,
    tagline: `Pick a few seconds of a video and get a looping animated GIF. Nothing is uploaded.`,
    sections: [
      {
        heading: `What this tool does`,
        paragraphs: [
          `Video to GIF captures images from a passage of a video at regular intervals and assembles them into an animated GIF that loops forever. GIFs play automatically and without sound almost everywhere: in emails, chat apps, documentation, bug reports, Markdown files on GitHub and presentation slides.`,
          `Each frame gets its own palette of 256 colours, the maximum the GIF format allows, chosen from the colours of that frame. That keeps skin tones and gradients more faithful than a single palette for the whole animation.`,
        ],
      },
      {
        heading: `How to make a GIF from a video`,
        ordered: true,
        list: [
          `Drop your video on the area above, or click to choose it. The first five seconds are selected by default.`,
          `Set the start and the end, by typing the times or with Set to current position while the video is paused. A GIF lasts 20 seconds at most; 2 to 6 seconds is usually best.`,
          `Choose the width: 480 px suits most uses, 320 px gives a much lighter file, 640 px a sharper one.`,
          `Choose 10 images per second for a lighter file, or 15 for smoother movement.`,
          `Click Create GIF. The animation is shown as a preview; if it suits you, click Download to save it as name.gif.`,
        ],
      },
      {
        heading: `Keeping a GIF light`,
        paragraphs: [
          `GIF is an old format that compresses video poorly: a few seconds can weigh several megabytes. Size grows with the duration, the width and the frame rate, roughly in proportion to each. A clip of 3 seconds at 480 px and 10 images per second usually weighs between 1 and 4 MB.`,
          `To make it lighter, shorten the passage first, then lower the width to 320 px, then use 10 images per second. Scenes with little movement and flat colours, such as a screen recording, give much smaller GIFs than camera footage.`,
        ],
      },
      {
        heading: `Privacy: the video stays on your device`,
        paragraphs: [PRIVACY_EN],
      },
      {
        heading: `Limits and good to know`,
        list: [
          FORMATS_EN,
          `A GIF has no sound and at most 256 colours per image, so fine gradients can show bands. It is meant for short animations, not for long clips.`,
          `The GIF is never wider than the video itself, and its height follows the proportions of the video, including portrait phone videos.`,
          `Delays in a GIF are stored in hundredths of a second, so 15 images per second alternate between 60 and 70 ms per image; the total duration stays correct.`,
          BROWSER_EN,
        ],
      },
    ],
    faq: [
      { q: `Is it free? Is there a watermark?`, a: `It is free, without an account, and the GIF has no watermark.` },
      { q: `Is my video uploaded?`, a: `No. The frames are extracted and the GIF is encoded by your browser. Toolvance never receives the video.` },
      { q: `Why is my GIF so heavy?`, a: `The GIF format stores each image almost separately and compresses poorly. Shorten the passage, choose 320 px and 10 images per second to divide the size several times.` },
      { q: `Why is the GIF limited to 20 seconds?`, a: `Beyond that, the file quickly reaches tens of megabytes, which most sites and apps refuse, and encoding becomes very long on a phone. For longer passages, cut the video and share it as an MP4.` },
      { q: `Does the GIF loop?`, a: `Yes. It plays in a loop, without end, in every browser and most apps.` },
      { q: `Can I make a GIF from a YouTube video?`, a: `The tool works with video files on your device. Only use videos you have the right to reuse.` },
    ],
  },
  fr: {
    title: `Vidéo en GIF`,
    metaTitle: `Convertir une vidéo en GIF en ligne, gratuit | Toolvance`,
    metaDescription: `Transformez un passage de vidéo en GIF animé. Choisissez le début, la fin, la largeur et la fluidité. Gratuit, sans filigrane, créé dans votre navigateur.`,
    tagline: `Choisissez quelques secondes d'une vidéo et obtenez un GIF animé en boucle. Rien n'est envoyé.`,
    sections: [
      {
        heading: `À quoi sert cet outil`,
        paragraphs: [
          `Cet outil capture des images d'un passage de vidéo à intervalles réguliers et les assemble en un GIF animé qui tourne en boucle. Les GIF se lancent tout seuls et sans son presque partout : dans les e-mails, les messageries, la documentation, les rapports de bug, les fichiers Markdown sur GitHub et les diapositives.`,
          `Chaque image reçoit sa propre palette de 256 couleurs, le maximum autorisé par le format GIF, choisie parmi les couleurs de cette image. Les tons de peau et les dégradés restent ainsi plus fidèles qu'avec une seule palette pour toute l'animation.`,
        ],
      },
      {
        heading: `Créer un GIF à partir d'une vidéo, étape par étape`,
        ordered: true,
        list: [
          `Déposez votre vidéo dans la zone ci-dessus, ou cliquez pour la choisir. Les cinq premières secondes sont sélectionnées par défaut.`,
          `Réglez le début et la fin, en tapant les temps ou avec Position actuelle pendant que la vidéo est en pause. Un GIF dure 20 secondes au maximum ; 2 à 6 secondes, c'est en général l'idéal.`,
          `Choisissez la largeur : 480 px convient à la plupart des usages, 320 px donne un fichier bien plus léger, 640 px un rendu plus net.`,
          `Choisissez 10 images par seconde pour un fichier plus léger, ou 15 pour un mouvement plus fluide.`,
          `Cliquez sur Créer le GIF. L'animation s'affiche en aperçu ; si elle vous convient, cliquez sur Télécharger pour l'enregistrer sous le nom nom.gif.`,
        ],
      },
      {
        heading: `Garder un GIF léger`,
        paragraphs: [
          `Le GIF est un format ancien qui compresse mal la vidéo : quelques secondes peuvent peser plusieurs mégaoctets. Le poids augmente avec la durée, la largeur et le nombre d'images par seconde, à peu près proportionnellement à chacun. Un extrait de 3 secondes en 480 px à 10 images par seconde pèse en général entre 1 et 4 Mo.`,
          `Pour l'alléger, raccourcissez d'abord le passage, puis baissez la largeur à 320 px, puis passez à 10 images par seconde. Les scènes avec peu de mouvement et des couleurs unies, comme un enregistrement d'écran, donnent des GIF bien plus légers que des images filmées.`,
        ],
      },
      {
        heading: `Confidentialité : la vidéo reste sur votre appareil`,
        paragraphs: [PRIVACY_FR],
      },
      {
        heading: `Limites et bon à savoir`,
        list: [
          FORMATS_FR,
          `Un GIF n'a pas de son et compte au maximum 256 couleurs par image : les dégradés fins peuvent montrer des bandes. Il est fait pour de courtes animations, pas pour de longs extraits.`,
          `Le GIF n'est jamais plus large que la vidéo elle-même, et sa hauteur suit les proportions de la vidéo, y compris pour les vidéos de téléphone en portrait.`,
          `Les délais d'un GIF sont stockés en centièmes de seconde : à 15 images par seconde, chaque image dure alternativement 60 et 70 ms, et la durée totale reste juste.`,
          BROWSER_FR,
        ],
      },
    ],
    faq: [
      { q: `Est-ce gratuit ? Y a-t-il un filigrane ?`, a: `C'est gratuit, sans compte, et le GIF n'a aucun filigrane.` },
      { q: `Ma vidéo est-elle envoyée sur Internet ?`, a: `Non. Les images sont extraites et le GIF est encodé par votre navigateur. Toolvance ne reçoit jamais la vidéo.` },
      { q: `Pourquoi mon GIF est-il si lourd ?`, a: `Le format GIF stocke chaque image presque séparément et compresse mal. Raccourcissez le passage, choisissez 320 px et 10 images par seconde pour diviser le poids plusieurs fois.` },
      { q: `Pourquoi le GIF est-il limité à 20 secondes ?`, a: `Au-delà, le fichier atteint vite des dizaines de mégaoctets, refusés par la plupart des sites et des applications, et l'encodage devient très long sur un téléphone. Pour un passage plus long, coupez la vidéo et partagez-la en MP4.` },
      { q: `Le GIF tourne-t-il en boucle ?`, a: `Oui. Il se lit en boucle, sans fin, dans tous les navigateurs et la plupart des applications.` },
      { q: `Puis-je faire un GIF à partir d'une vidéo YouTube ?`, a: `L'outil fonctionne avec des fichiers vidéo présents sur votre appareil. N'utilisez que des vidéos que vous avez le droit de réutiliser.` },
    ],
  },
};

export const muteVideoContent: Record<Lang, ToolContent> = {
  en: {
    title: `Remove Audio from Video`,
    metaTitle: `Remove Audio from Video Online, Free | Toolvance`,
    metaDescription: `Mute a video in seconds: the sound is removed and the image is copied without re-encoding, so quality is unchanged. Free, private, nothing uploaded.`,
    tagline: `Drop a video and get the same video without its sound. The image is not touched, and nothing is uploaded.`,
    sections: [
      {
        heading: `What this tool does`,
        paragraphs: [
          `This tool removes the sound track from a video. The image is copied as it is, without being decoded or re-encoded, so the result has exactly the same quality as the original and is ready in a moment, even for a long video. MP4 and MOV files give an MP4; WebM files stay WebM.`,
          `Common reasons are background noise or private conversations captured while filming, music you do not have the right to publish, a clip meant to play silently on a website or in a presentation, or a video you want to put new music or a voice-over on in an editor.`,
        ],
      },
      {
        heading: `How to remove the sound from a video`,
        ordered: true,
        list: [
          `Drop your video on the area above, or click to choose it.`,
          `Check the video in the player. Its duration, resolution and size are shown underneath.`,
          `Click Remove audio. The silent video plays in a preview; click Download to save it as name-muted.mp4 (or .webm).`,
        ],
      },
      {
        heading: `Privacy: the video stays on your device`,
        paragraphs: [PRIVACY_EN],
      },
      {
        heading: `Limits and good to know`,
        list: [
          FORMATS_EN,
          `All audio tracks are removed, including secondary languages and commentaries. Subtitles are not kept either.`,
          `The file gets lighter by the weight of the sound, usually a few percent: the image makes up most of a video. To reduce the size further, use the video compressor.`,
          `To keep the sound but drop part of the video, use the video cutter instead; it also has a Remove the sound option for a silent clip.`,
          BROWSER_EN,
        ],
      },
    ],
    faq: [
      { q: `Is it free? Is there a watermark?`, a: `It is free, without an account, and no watermark is added.` },
      { q: `Will the image quality change?`, a: `No. The image is copied without re-encoding, bit for bit, so the video looks exactly the same as the original.` },
      { q: `Is my video uploaded?`, a: `No. The sound is removed by your browser, on your device. Toolvance never receives the video.` },
      { q: `Can I remove only part of the sound, or lower its volume?`, a: `No, this tool removes all of the sound. To silence only a passage or adjust the volume, use a video editor such as Clipchamp on Windows, iMovie on a Mac or the editor of your phone.` },
      { q: `Can I keep the sound as a separate file?`, a: `Yes: use Extract Audio from Video first to save the sound as an MP3, then remove it here.` },
    ],
  },
  fr: {
    title: `Supprimer le son d'une vidéo`,
    metaTitle: `Supprimer le son d'une vidéo en ligne, gratuit | Toolvance`,
    metaDescription: `Rendez une vidéo muette en quelques secondes : le son est retiré et l'image copiée sans réencodage, la qualité ne change pas. Gratuit, privé, sans envoi.`,
    tagline: `Déposez une vidéo et récupérez la même vidéo sans son. L'image n'est pas modifiée, et rien n'est envoyé.`,
    sections: [
      {
        heading: `À quoi sert cet outil`,
        paragraphs: [
          `Cet outil retire la piste son d'une vidéo. L'image est copiée telle quelle, sans être décodée ni réencodée : le résultat a exactement la même qualité que l'original et il est prêt en un instant, même pour une longue vidéo. Les fichiers MP4 et MOV donnent un MP4 ; les fichiers WebM restent en WebM.`,
          `Raisons courantes : un bruit de fond ou une conversation privée enregistrés pendant le tournage, une musique que vous n'avez pas le droit de publier, un extrait destiné à tourner sans son sur un site ou dans une présentation, ou une vidéo sur laquelle vous voulez poser une nouvelle musique ou une voix off dans un logiciel de montage.`,
        ],
      },
      {
        heading: `Supprimer le son d'une vidéo, étape par étape`,
        ordered: true,
        list: [
          `Déposez votre vidéo dans la zone ci-dessus, ou cliquez pour la choisir.`,
          `Vérifiez la vidéo dans le lecteur. Sa durée, sa résolution et son poids s'affichent en dessous.`,
          `Cliquez sur Supprimer le son. La vidéo muette se lit en aperçu ; cliquez sur Télécharger pour l'enregistrer sous le nom nom-sans-son.mp4 (ou .webm).`,
        ],
      },
      {
        heading: `Confidentialité : la vidéo reste sur votre appareil`,
        paragraphs: [PRIVACY_FR],
      },
      {
        heading: `Limites et bon à savoir`,
        list: [
          FORMATS_FR,
          `Toutes les pistes audio sont retirées, y compris les autres langues et les commentaires. Les sous-titres ne sont pas conservés non plus.`,
          `Le fichier s'allège du poids du son, en général quelques pour cent : c'est l'image qui fait l'essentiel du poids d'une vidéo. Pour réduire davantage, utilisez le compresseur vidéo.`,
          `Pour garder le son mais retirer une partie de la vidéo, utilisez plutôt l'outil Couper une vidéo ; il propose aussi une option Supprimer le son pour un extrait muet.`,
          BROWSER_FR,
        ],
      },
    ],
    faq: [
      { q: `Est-ce gratuit ? Y a-t-il un filigrane ?`, a: `C'est gratuit, sans compte, et aucun filigrane n'est ajouté.` },
      { q: `La qualité de l'image va-t-elle changer ?`, a: `Non. L'image est copiée sans réencodage, à l'identique : la vidéo est exactement la même que l'original.` },
      { q: `Ma vidéo est-elle envoyée sur Internet ?`, a: `Non. Le son est retiré par votre navigateur, sur votre appareil. Toolvance ne reçoit jamais la vidéo.` },
      { q: `Puis-je retirer seulement une partie du son, ou baisser le volume ?`, a: `Non, cet outil retire tout le son. Pour couper le son d'un seul passage ou régler le volume, utilisez un logiciel de montage comme Clipchamp sous Windows, iMovie sur Mac ou l'éditeur de votre téléphone.` },
      { q: `Puis-je garder le son dans un fichier à part ?`, a: `Oui : utilisez d'abord l'outil Extraire l'audio d'une vidéo pour enregistrer le son en MP3, puis retirez-le ici.` },
    ],
  },
};

export const extractAudioContent: Record<Lang, ToolContent> = {
  en: {
    title: `Extract Audio from Video`,
    metaTitle: `Extract Audio from Video to MP3, Free | Toolvance`,
    metaDescription: `Save the sound of a video as MP3, WAV or the original audio track, whole or just a passage. Free, no sign-up, and the video never leaves your browser.`,
    tagline: `Turn the sound of a video into an audio file: MP3, WAV or the original track, without uploading anything.`,
    sections: [
      {
        heading: `What this tool does`,
        paragraphs: [
          `This tool saves the sound of a video as an audio file. You can keep the whole sound track or only a passage, and choose between three formats.`,
          `It is useful to listen to a recorded talk, lesson or meeting on the go, to send an interview to a transcription service, to keep the music of a video you made, or to work on the sound alone in an audio editor.`,
        ],
      },
      {
        heading: `Which format to choose`,
        list: [
          `MP3: plays on every phone, computer, car radio and editing software. The sound is re-encoded at the quality you choose: 128 kbit/s is plenty for speech, 192 kbit/s suits music, 320 kbit/s is the highest MP3 quality.`,
          `Original: the sound track is copied as it is, without any loss and almost instantly. Phone videos usually contain AAC sound, saved as an .m4a file that plays on all recent devices; WebM videos give an .opus or .ogg file.`,
          `WAV: uncompressed sound, accepted by every audio editor and transcription tool, but heavy, about 10 MB per minute in stereo.`,
        ],
      },
      {
        heading: `How to extract the audio`,
        ordered: true,
        list: [
          `Drop your video on the area above, or click to choose it. The whole duration is selected.`,
          `To keep only a passage, set the start and the end by typing the times or with Set to current position while the video is paused.`,
          `Choose MP3, Original or WAV. For MP3, choose the quality; the estimated size is shown.`,
          `Click Extract audio. Listen to the result in the player, then click Download to save the audio file with the name of the video.`,
        ],
      },
      {
        heading: `Privacy: the video stays on your device`,
        paragraphs: [
          PRIVACY_EN,
          `MP3 encoding uses LAME, the reference open-source MP3 encoder, compiled to run in your browser. It is downloaded only when you choose MP3.`,
        ],
      },
      {
        heading: `Limits and good to know`,
        list: [
          FORMATS_EN,
          `Only the main sound track is extracted. Videos with several languages or a commentary track give the first one.`,
          `Re-encoding cannot add quality: converting a low-quality sound to 320 kbit/s gives a heavier file, not a better one. Choose Original to keep the sound exactly as it is.`,
          `Some codecs, such as the AC-3 sound of certain films, cannot be copied into a common audio file; the tool then suggests MP3 or WAV.`,
          `Only extract audio from videos you made or are allowed to reuse.`,
          BROWSER_EN,
        ],
      },
    ],
    faq: [
      { q: `Is it free?`, a: `Yes, without an account and without a daily limit.` },
      { q: `Is my video uploaded?`, a: `No. The sound is extracted and encoded by your browser. Toolvance never receives the video or the audio.` },
      { q: `Which MP3 quality should I choose?`, a: `192 kbit/s for music and general use. 128 kbit/s is enough for speech, lessons and podcasts, and gives smaller files. 320 kbit/s only makes sense if the original sound is of very high quality.` },
      { q: `What is the difference between MP3 and Original?`, a: `Original copies the sound as it is, without loss and almost instantly, but its format depends on the video (often .m4a). MP3 is re-encoded, takes a little longer and loses a little quality, but plays absolutely everywhere.` },
      { q: `Can I extract the audio of only one passage?`, a: `Yes. Set the start and the end before extracting; only that passage is saved.` },
      { q: `Can I extract audio from a YouTube video?`, a: `The tool works with video files on your device. Downloading videos from YouTube is not allowed by its terms of service, except where YouTube offers it.` },
    ],
  },
  fr: {
    title: `Extraire l'audio d'une vidéo`,
    metaTitle: `Extraire l'audio d'une vidéo en MP3, gratuit | Toolvance`,
    metaDescription: `Enregistrez le son d'une vidéo en MP3, en WAV ou dans son format d'origine, en entier ou un passage. Gratuit, sans inscription, sans envoi de la vidéo.`,
    tagline: `Transformez le son d'une vidéo en fichier audio : MP3, WAV ou piste d'origine, sans rien envoyer.`,
    sections: [
      {
        heading: `À quoi sert cet outil`,
        paragraphs: [
          `Cet outil enregistre le son d'une vidéo dans un fichier audio. Vous pouvez garder toute la bande son ou un seul passage, et choisir entre trois formats.`,
          `C'est utile pour écouter une conférence, un cours ou une réunion enregistrés en déplacement, pour envoyer une interview à un service de transcription, pour garder la musique d'une vidéo que vous avez faite, ou pour travailler le son seul dans un logiciel audio.`,
        ],
      },
      {
        heading: `Quel format choisir`,
        list: [
          `MP3 : se lit sur tous les téléphones, ordinateurs, autoradios et logiciels de montage. Le son est réencodé dans la qualité choisie : 128 kbit/s suffisent largement pour la voix, 192 kbit/s conviennent à la musique, 320 kbit/s est la meilleure qualité MP3.`,
          `Original : la piste son est copiée telle quelle, sans aucune perte et presque instantanément. Les vidéos de téléphone contiennent en général un son AAC, enregistré dans un fichier .m4a lisible sur tous les appareils récents ; les vidéos WebM donnent un fichier .opus ou .ogg.`,
          `WAV : son non compressé, accepté par tous les logiciels audio et outils de transcription, mais lourd, environ 10 Mo par minute en stéréo.`,
        ],
      },
      {
        heading: `Extraire l'audio, étape par étape`,
        ordered: true,
        list: [
          `Déposez votre vidéo dans la zone ci-dessus, ou cliquez pour la choisir. Toute la durée est sélectionnée.`,
          `Pour ne garder qu'un passage, réglez le début et la fin en tapant les temps ou avec Position actuelle pendant que la vidéo est en pause.`,
          `Choisissez MP3, Original ou WAV. Pour le MP3, choisissez la qualité ; le poids estimé s'affiche.`,
          `Cliquez sur Extraire l'audio. Écoutez le résultat dans le lecteur, puis cliquez sur Télécharger pour enregistrer le fichier audio avec le nom de la vidéo.`,
        ],
      },
      {
        heading: `Confidentialité : la vidéo reste sur votre appareil`,
        paragraphs: [
          PRIVACY_FR,
          `L'encodage MP3 utilise LAME, l'encodeur MP3 open source de référence, compilé pour fonctionner dans votre navigateur. Il n'est téléchargé que si vous choisissez le MP3.`,
        ],
      },
      {
        heading: `Limites et bon à savoir`,
        list: [
          FORMATS_FR,
          `Seule la piste son principale est extraite. Les vidéos avec plusieurs langues ou une piste de commentaire donnent la première.`,
          `Réencoder n'ajoute pas de qualité : convertir un son de faible qualité en 320 kbit/s donne un fichier plus lourd, pas meilleur. Choisissez Original pour garder le son exactement tel quel.`,
          `Certains codecs, comme le son AC-3 de certains films, ne peuvent pas être copiés dans un fichier audio courant ; l'outil propose alors le MP3 ou le WAV.`,
          `N'extrayez l'audio que de vidéos que vous avez faites ou que vous avez le droit de réutiliser.`,
          BROWSER_FR,
        ],
      },
    ],
    faq: [
      { q: `Est-ce gratuit ?`, a: `Oui, sans compte et sans limite quotidienne.` },
      { q: `Ma vidéo est-elle envoyée sur Internet ?`, a: `Non. Le son est extrait et encodé par votre navigateur. Toolvance ne reçoit jamais ni la vidéo ni l'audio.` },
      { q: `Quelle qualité MP3 choisir ?`, a: `192 kbit/s pour la musique et un usage général. 128 kbit/s suffisent pour la voix, les cours et les podcasts, avec des fichiers plus légers. 320 kbit/s n'a d'intérêt que si le son d'origine est de très haute qualité.` },
      { q: `Quelle différence entre MP3 et Original ?`, a: `Original copie le son tel quel, sans perte et presque instantanément, mais son format dépend de la vidéo (souvent .m4a). Le MP3 est réencodé, prend un peu plus de temps et perd un peu de qualité, mais se lit absolument partout.` },
      { q: `Puis-je extraire l'audio d'un seul passage ?`, a: `Oui. Réglez le début et la fin avant l'extraction : seul ce passage est enregistré.` },
      { q: `Puis-je extraire l'audio d'une vidéo YouTube ?`, a: `L'outil fonctionne avec des fichiers vidéo présents sur votre appareil. Télécharger des vidéos YouTube n'est pas autorisé par ses conditions d'utilisation, sauf quand YouTube le propose.` },
    ],
  },
};
