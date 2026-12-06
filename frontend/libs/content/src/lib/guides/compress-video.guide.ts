import { GuideContent, Lang } from '../types';

export const compressVideoGuide: Record<Lang, GuideContent> = {
  en: {
    slug: `how-to-reduce-video-file-size`,
    title: `How to Reduce the Size of a Video to Send It by Email or Messaging`,
    metaTitle: `How to Reduce Video File Size Without Ruining It | Toolvance`,
    metaDescription: `What makes a video heavy, how to calculate the size you need, and how to compress a video on phone, Mac, Windows or in the browser for email and chat.`,
    publishedAt: `2026-12-06`,
    summary: `What really decides the weight of a video, a simple calculation to hit a size limit, and the practical ways to compress a video on any device while keeping it watchable.`,
    intro: [
      `A one-minute video filmed on a recent phone easily weighs 100 to 400 MB. That is far too heavy for an email attachment, slow to send on a mobile connection and often refused by upload forms. Yet the same minute can look almost identical on a phone screen at 10 or 20 MB.`,
      `This guide explains what decides the weight of a video, how to work out the size you can expect, and how to compress a video on every common device.`,
    ],
    sections: [
      {
        heading: `What makes a video heavy`,
        paragraphs: [
          `The weight of a video is simply its bitrate multiplied by its duration. The bitrate is the amount of data used for each second, in kilobits or megabits per second. Phones record at a very high bitrate, often 15 to 50 Mbit/s in 1080p or 4K, to keep every detail in case the video is edited later.`,
          `Compressing a video means encoding it again at a lower bitrate. Four settings decide how low you can go without visible damage. The resolution: 720p has less than half the pixels of 1080p, which itself has a quarter of the pixels of 4K, so lowering it saves the most. The frame rate: 60 images per second need more data than 30. The codec: HEVC and AV1 reach the same quality as H.264 with roughly a third less data, but are not played everywhere. The content: a still interview compresses far better than a football match or a shaky walk, because little changes from one image to the next.`,
        ],
      },
      {
        heading: `Calculating the size you need`,
        paragraphs: [
          `Size in megabytes is about (video bitrate + audio bitrate in kbit/s) × duration in seconds ÷ 8,000. A 2-minute video at 2,500 kbit/s for the image and 128 kbit/s for the sound weighs about 2,628 × 120 ÷ 8,000, or 39 MB.`,
          `To fit a limit, turn the calculation around: total bitrate = size in MB × 8,000 ÷ duration in seconds. For a 3-minute video that must stay under 25 MB, that gives 25 × 8,000 ÷ 180, about 1,100 kbit/s in total: about 1,000 for the image and 96 for the sound, a little less to keep a safety margin for the container. At that bitrate, 720p is a sensible resolution; 1080p would look blocky.`,
        ],
        list: [
          `1080p at 30 images per second: 3,000 to 6,000 kbit/s for good quality, 2,000 for an acceptable result.`,
          `720p: 1,500 to 3,000 kbit/s for good quality, 1,000 for an acceptable result.`,
          `480p: 700 to 1,200 kbit/s.`,
          `Sound: 96 to 128 kbit/s in AAC is plenty for speech and most music.`,
        ],
      },
      {
        heading: `Method 1: in your browser, without uploading`,
        paragraphs: [
          `The Toolvance Video Compressor re-encodes the video in your browser, using the hardware video encoder of your device when it has one. Nothing is uploaded, which also saves the time of sending a large file to a website. It shows an estimate of the final size before you start, and never targets more than a share of the original bitrate, so the file always gets lighter.`,
        ],
        ordered: true,
        list: [
          `Open the Video Compressor and drop your video on it.`,
          `Choose the compression: Balanced suits most uses, Strong gives the smallest file, Light keeps more detail.`,
          `Choose 720p if the video will be watched on a phone, and tick Remove the sound if it is not needed. The estimated size updates with each choice.`,
          `Click Compress video. The size before and after is shown with a preview of the result; check it, then click Download to save the MP4 file.`,
        ],
      },
      {
        heading: `On iPhone: settings that prevent heavy videos`,
        paragraphs: [
          `Photos on iPhone cannot export a video at a lower quality, but the camera settings decide how heavy the next videos will be. In Settings, Camera, Record Video, 1080p at 30 fps produces files several times lighter than 4K at 60 fps. In Settings, Camera, Formats, High Efficiency records in HEVC, lighter than Most Compatible (H.264), but less widely playable on Windows computers. For an existing video, sharing it as an iCloud link avoids the size limit altogether.`,
        ],
      },
      {
        heading: `On a Mac: QuickTime Player`,
        paragraphs: [
          `Open the video in QuickTime Player, choose File, then Export As, then 1080p, 720p or 480p. Exporting a 4K video in 1080p or 720p divides its weight several times. iMovie offers more control: when sharing to a file, you can choose both the resolution and the quality.`,
        ],
      },
      {
        heading: `On Windows: Clipchamp`,
        paragraphs: [
          `On Windows 11, open the video in Clipchamp, the editor included with the system, add it to the timeline and click Export. Choosing 720p or 480p gives a much lighter file than 1080p. The Photos app on recent versions can also save a video at a chosen quality when you trim it.`,
        ],
      },
      {
        heading: `In the command line: FFmpeg`,
        paragraphs: [
          `With the free FFmpeg tool, ffmpeg -i input.mp4 -vf scale=-2:720 -c:v libx264 -crf 28 -preset medium -c:a aac -b:a 96k output.mp4 gives a 720p H.264 video that plays everywhere. The CRF value sets the quality: 23 is high quality, 28 a good compromise, 32 and above clearly visible losses. To hit an exact size, replace -crf 28 with a bitrate such as -b:v 1000k, calculated as shown above.`,
        ],
      },
      {
        heading: `Good habits`,
        list: [
          `Cut before you compress: removing the useless seconds is the only reduction that costs no quality at all.`,
          `Compress once, from the original. Compressing an already compressed video again adds a second layer of losses.`,
          `Keep text readable: for a screen recording or a presentation, keep the resolution and lower the bitrate a little rather than the reverse, because small text blurs quickly.`,
          `Check the limits of the destination: email services usually cap attachments at around 20 to 25 MB, and messaging apps compress videos sent as media again anyway. For long videos, a link to cloud storage is often simpler than an attachment.`,
          `Watch the result before sending, on the type of screen it is meant for, and keep the original.`,
        ],
      },
    ],
    relatedTool: 'video-compressor',
  },
  fr: {
    slug: `comment-reduire-le-poids-d-une-video`,
    title: `Comment réduire le poids d'une vidéo pour l'envoyer par e-mail ou messagerie`,
    metaTitle: `Réduire le poids d'une vidéo sans l'abîmer | Toolvance`,
    metaDescription: `Ce qui rend une vidéo lourde, comment calculer le poids visé, et comment compresser une vidéo sur téléphone, Mac, Windows ou dans le navigateur.`,
    publishedAt: `2026-12-06`,
    summary: `Ce qui décide vraiment du poids d'une vidéo, un calcul simple pour respecter une limite, et les façons concrètes de compresser une vidéo sur tous les appareils en la gardant agréable à regarder.`,
    intro: [
      `Une minute de vidéo filmée avec un téléphone récent pèse facilement 100 à 400 Mo. C'est bien trop lourd pour une pièce jointe, long à envoyer en 4G et souvent refusé par les formulaires en ligne. Pourtant, la même minute peut paraître presque identique sur un écran de téléphone à 10 ou 20 Mo.`,
      `Ce guide explique ce qui décide du poids d'une vidéo, comment estimer le poids auquel vous pouvez vous attendre, et comment compresser une vidéo sur chaque appareil courant.`,
    ],
    sections: [
      {
        heading: `Ce qui rend une vidéo lourde`,
        paragraphs: [
          `Le poids d'une vidéo, c'est simplement son débit multiplié par sa durée. Le débit est la quantité de données utilisée pour chaque seconde, en kilobits ou mégabits par seconde. Les téléphones filment avec un débit très élevé, souvent 15 à 50 Mbit/s en 1080p ou en 4K, pour garder tous les détails au cas où la vidéo serait montée ensuite.`,
          `Compresser une vidéo, c'est l'encoder de nouveau avec un débit plus faible. Quatre paramètres décident jusqu'où on peut descendre sans dégât visible. La résolution : le 720p compte moins de la moitié des pixels du 1080p, qui en compte lui-même quatre fois moins que la 4K ; c'est en la baissant qu'on gagne le plus. La fréquence d'images : 60 images par seconde demandent plus de données que 30. Le codec : HEVC et AV1 atteignent la même qualité que H.264 avec environ un tiers de données en moins, mais ne sont pas lus partout. Le contenu : une interview en plan fixe se compresse bien mieux qu'un match de football ou une marche filmée à la main, car peu de choses changent d'une image à l'autre.`,
        ],
      },
      {
        heading: `Calculer le poids visé`,
        paragraphs: [
          `Le poids en mégaoctets vaut environ (débit vidéo + débit audio en kbit/s) × durée en secondes ÷ 8 000. Une vidéo de 2 minutes à 2 500 kbit/s pour l'image et 128 kbit/s pour le son pèse environ 2 628 × 120 ÷ 8 000, soit 39 Mo.`,
          `Pour respecter une limite, inversez le calcul : débit total = poids en Mo × 8 000 ÷ durée en secondes. Pour une vidéo de 3 minutes qui doit rester sous 25 Mo, cela donne 25 × 8 000 ÷ 180, environ 1 100 kbit/s au total : à peu près 1 000 pour l'image et 96 pour le son, un peu moins pour garder une marge pour le conteneur. À ce débit, le 720p est une résolution raisonnable ; le 1080p ferait apparaître des blocs.`,
        ],
        list: [
          `1080p à 30 images par seconde : 3 000 à 6 000 kbit/s pour une bonne qualité, 2 000 pour un résultat acceptable.`,
          `720p : 1 500 à 3 000 kbit/s pour une bonne qualité, 1 000 pour un résultat acceptable.`,
          `480p : 700 à 1 200 kbit/s.`,
          `Son : 96 à 128 kbit/s en AAC suffisent largement pour la voix et la plupart des musiques.`,
        ],
      },
      {
        heading: `Méthode 1 : dans le navigateur, sans envoi`,
        paragraphs: [
          `L'outil Compresser une vidéo de Toolvance réencode la vidéo dans votre navigateur, avec l'encodeur vidéo matériel de votre appareil quand il en a un. Rien n'est envoyé, ce qui évite aussi le temps d'envoi d'un gros fichier vers un site. Il affiche une estimation du poids final avant de commencer, et ne vise jamais plus qu'une part du débit d'origine : le fichier s'allège toujours.`,
        ],
        ordered: true,
        list: [
          `Ouvrez l'outil Compresser une vidéo et déposez-y votre vidéo.`,
          `Choisissez la compression : Équilibrée convient à la plupart des usages, Forte donne le fichier le plus léger, Légère garde plus de détails.`,
          `Choisissez 720p si la vidéo sera regardée sur téléphone, et cochez Supprimer le son s'il n'est pas utile. Le poids estimé se met à jour à chaque choix.`,
          `Cliquez sur Compresser la vidéo. Le poids avant et après s'affiche avec un aperçu du résultat ; vérifiez-le, puis cliquez sur Télécharger pour enregistrer le fichier MP4.`,
        ],
      },
      {
        heading: `Sur iPhone : les réglages qui évitent les vidéos lourdes`,
        paragraphs: [
          `L'app Photos de l'iPhone ne sait pas exporter une vidéo en qualité réduite, mais les réglages de l'appareil photo décident du poids des prochaines vidéos. Dans Réglages, Appareil photo, Enregistrement vidéo, le 1080p à 30 i/s produit des fichiers plusieurs fois plus légers que la 4K à 60 i/s. Dans Réglages, Appareil photo, Formats, Haute efficacité enregistre en HEVC, plus léger que Le plus compatible (H.264), mais moins facilement lisible sur les ordinateurs Windows. Pour une vidéo existante, la partager sous forme de lien iCloud évite tout simplement la limite de taille.`,
        ],
      },
      {
        heading: `Sur Mac : QuickTime Player`,
        paragraphs: [
          `Ouvrez la vidéo dans QuickTime Player, choisissez Fichier, puis Exporter sous, puis 1080p, 720p ou 480p. Exporter une vidéo 4K en 1080p ou en 720p divise son poids plusieurs fois. iMovie offre plus de contrôle : lors du partage vers un fichier, vous choisissez à la fois la résolution et la qualité.`,
        ],
      },
      {
        heading: `Sur Windows : Clipchamp`,
        paragraphs: [
          `Sous Windows 11, ouvrez la vidéo dans Clipchamp, l'éditeur fourni avec le système, ajoutez-la à la frise et cliquez sur Exporter. Choisir 720p ou 480p donne un fichier bien plus léger que le 1080p. Dans ses versions récentes, l'application Photos peut aussi enregistrer une vidéo dans une qualité choisie au moment de la découper.`,
        ],
      },
      {
        heading: `En ligne de commande : FFmpeg`,
        paragraphs: [
          `Avec l'outil gratuit FFmpeg, ffmpeg -i source.mp4 -vf scale=-2:720 -c:v libx264 -crf 28 -preset medium -c:a aac -b:a 96k resultat.mp4 donne une vidéo 720p en H.264, lisible partout. La valeur CRF règle la qualité : 23 donne une haute qualité, 28 un bon compromis, 32 et au-delà des pertes nettement visibles. Pour viser un poids exact, remplacez -crf 28 par un débit comme -b:v 1000k, calculé comme ci-dessus.`,
        ],
      },
      {
        heading: `Les bons réflexes`,
        list: [
          `Coupez avant de compresser : retirer les secondes inutiles est la seule réduction qui ne coûte aucune qualité.`,
          `Compressez une seule fois, à partir de l'original. Recompresser une vidéo déjà compressée ajoute une seconde couche de pertes.`,
          `Gardez le texte lisible : pour un enregistrement d'écran ou une présentation, gardez la résolution et baissez un peu le débit plutôt que l'inverse, car les petits caractères deviennent vite flous.`,
          `Vérifiez les limites de la destination : les messageries électroniques plafonnent en général les pièces jointes autour de 20 à 25 Mo, et les applications de messagerie recompressent de toute façon les vidéos envoyées comme média. Pour une longue vidéo, un lien vers un stockage en ligne est souvent plus simple qu'une pièce jointe.`,
          `Regardez le résultat avant de l'envoyer, sur le type d'écran auquel il est destiné, et gardez l'original.`,
        ],
      },
    ],
    relatedTool: 'video-compressor',
  },
};
