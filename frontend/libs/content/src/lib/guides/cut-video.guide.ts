import { GuideContent, Lang } from '../types';

export const cutVideoGuide: Record<Lang, GuideContent> = {
  en: {
    slug: `how-to-cut-a-video`,
    title: `How to Cut a Video Without Losing Quality, on Any Device`,
    metaTitle: `How to Cut a Video Without Losing Quality | Toolvance`,
    metaDescription: `Trim the start and end of a video or extract a passage on iPhone, Android, Mac, Windows or in the browser, without re-encoding when possible.`,
    publishedAt: `2026-12-06`,
    summary: `The quickest ways to keep only the useful part of a video on a phone or a computer, why some cuts are instant and lossless while others are not, and the checks to do before sharing the clip.`,
    intro: [
      `Most videos are longer than they need to be. A phone clip starts with a few seconds of fumbling, a screen recording carries five minutes of preparation before the one minute that matters, a meeting recording contains the single answer you want to share. Cutting a video means keeping one passage and dropping the rest, and it should not cost any quality.`,
      `This guide explains what happens when a video is cut, so you know which method keeps the original quality, then covers the tools available on every common device.`,
    ],
    sections: [
      {
        heading: `What happens when you cut a video`,
        paragraphs: [
          `A compressed video does not store every image in full. Every few seconds it stores a complete image, called a key frame; the images in between only describe what changed since the previous ones. That is why a minute of video weighs megabytes and not gigabytes.`,
          `A tool can therefore cut in two ways. It can copy the compressed data as it is, which is instant and lossless, but such a cut can only start cleanly on a key frame: if you ask for 0:35 and the nearest key frame is at 0:33, a simple copy starts two seconds early, or shows a few seconds of frozen or grey image at the start. Or it can re-encode the video, which allows a cut on any image but takes longer and loses a little quality, because compression is applied a second time.`,
          `The best tools combine both: they copy everything they can and re-encode only the few images between the cut point and the next key frame. The clip starts exactly where you asked, and almost all of it keeps the original quality.`,
        ],
      },
      {
        heading: `Method 1: in your browser, without uploading`,
        paragraphs: [
          `The Toolvance Video Cutter works on any computer or phone with a recent browser. The video is processed on your device and never uploaded, so there is no waiting for an upload and nothing leaves your hands. It copies the video without re-encoding wherever possible and re-encodes only around the cut points, so the clip is precise to a tenth of a second.`,
        ],
        ordered: true,
        list: [
          `Open the Video Cutter and drop your MP4, MOV, WebM or MKV file on it.`,
          `Play the video, pause where the clip should start and click Set to current position under Start. Do the same for End, or type the times, for example 0:35 and 1:20.`,
          `Click Play selection to check the passage, and tick Remove the sound if you want a silent clip.`,
          `Click Cut video, watch the clip in the preview, then click Download. It is saved in the same format as the original.`,
        ],
      },
      {
        heading: `On iPhone and iPad: the Photos app`,
        paragraphs: [
          `Open the video in Photos, tap Edit, then drag the yellow handles at both ends of the timeline below the image. Tap Done and choose Save Video as New Clip to keep the original, or Save Video to replace it. A replaced video can still be restored from the Edit screen with Revert.`,
        ],
      },
      {
        heading: `On Android: Google Photos`,
        paragraphs: [
          `Open the video in Google Photos, tap Edit, then drag the handles at both ends of the timeline. Tap Save copy to keep the original untouched. On many phones, the manufacturer's gallery app offers the same trimming in its edit menu.`,
        ],
      },
      {
        heading: `On a Mac: QuickTime Player`,
        paragraphs: [
          `Open the video in QuickTime Player, choose Edit, then Trim (Command-T), and drag the yellow handles. Click Trim, then save with File, then Save or Export As. QuickTime cuts on any image; on long videos, Export As lets you choose a lower resolution at the same time.`,
        ],
      },
      {
        heading: `On Windows: Photos or Clipchamp`,
        paragraphs: [
          `On Windows 11, open the video in the Photos app: recent versions offer a Trim command in the toolbar or in the edit menu, which saves the passage as a new file. For more control, Clipchamp, the video editor included with Windows 11, lets you split a clip on the timeline, delete the parts you do not want and export the result.`,
        ],
      },
      {
        heading: `In the command line: FFmpeg`,
        paragraphs: [
          `With the free FFmpeg tool, ffmpeg -ss 0:35 -to 1:20 -i input.mp4 -c copy clip.mp4 extracts the passage without re-encoding, instantly, but the start snaps to a key frame. For a precise start, re-encode instead: ffmpeg -ss 0:35 -to 1:20 -i input.mp4 -c:v libx264 -crf 18 -c:a aac clip.mp4. A CRF value of 18 is visually close to lossless; higher values give smaller files.`,
        ],
      },
      {
        heading: `Before you share: the checklist`,
        list: [
          `Watch the first and last seconds of the clip: a frozen image or a grey start means the cut was made on a copy that did not start on a key frame.`,
          `Check the sound: a few frames of shift between sound and image show up on faces speaking. If you see it, cut again with a tool that re-encodes around the cut points.`,
          `Keep the original until you are sure of the clip. Cutting again from the original is always better than cutting a clip of a clip.`,
          `Mind the weight: cutting does not compress. A 30-second passage of a 4K phone video can still weigh 100 MB or more; compress it if it must go by email or messaging.`,
          `Mind the rights: only share passages of videos you made or are allowed to reuse, and ask the people who appear in a private video before posting it.`,
        ],
      },
    ],
    relatedTool: 'video-cutter',
  },
  fr: {
    slug: `comment-couper-une-video`,
    title: `Comment couper une vidéo sans perte de qualité, sur tous les appareils`,
    metaTitle: `Couper une vidéo sans perte de qualité | Toolvance`,
    metaDescription: `Retirez le début et la fin d'une vidéo ou extrayez un passage sur iPhone, Android, Mac, Windows ou dans le navigateur, sans réencoder quand c'est possible.`,
    publishedAt: `2026-12-06`,
    summary: `Les façons les plus rapides de garder seulement le passage utile d'une vidéo sur téléphone ou ordinateur, pourquoi certaines coupes sont instantanées et sans perte et d'autres non, et les vérifications à faire avant de partager l'extrait.`,
    intro: [
      `La plupart des vidéos sont plus longues que nécessaire. Une vidéo de téléphone commence par quelques secondes de cafouillage, un enregistrement d'écran traîne cinq minutes de préparation avant la minute qui compte, l'enregistrement d'une réunion contient la seule réponse que vous voulez partager. Couper une vidéo, c'est garder un passage et supprimer le reste, et cela ne devrait rien coûter en qualité.`,
      `Ce guide explique ce qui se passe quand on coupe une vidéo, pour savoir quelle méthode conserve la qualité d'origine, puis présente les outils disponibles sur chaque appareil courant.`,
    ],
    sections: [
      {
        heading: `Ce qui se passe quand on coupe une vidéo`,
        paragraphs: [
          `Une vidéo compressée ne stocke pas chaque image en entier. Toutes les quelques secondes, elle enregistre une image complète, appelée image clé ; les images intermédiaires ne décrivent que ce qui a changé depuis les précédentes. C'est pour cela qu'une minute de vidéo pèse des mégaoctets et non des gigaoctets.`,
          `Un outil peut donc couper de deux façons. Il peut copier les données compressées telles quelles, ce qui est instantané et sans perte, mais une telle coupe ne peut commencer proprement que sur une image clé : si vous demandez 0:35 et que l'image clé la plus proche est à 0:33, une simple copie commence deux secondes trop tôt, ou affiche quelques secondes d'image figée ou grise au début. Ou bien il peut réencoder la vidéo, ce qui permet de couper sur n'importe quelle image, mais prend plus de temps et fait perdre un peu de qualité, car la compression est appliquée une seconde fois.`,
          `Les meilleurs outils combinent les deux : ils copient tout ce qu'ils peuvent et ne réencodent que les quelques images entre le point de coupe et l'image clé suivante. L'extrait commence exactement où vous l'avez demandé, et presque tout garde la qualité d'origine.`,
        ],
      },
      {
        heading: `Méthode 1 : dans le navigateur, sans envoi`,
        paragraphs: [
          `L'outil Couper une vidéo de Toolvance fonctionne sur tout ordinateur ou téléphone équipé d'un navigateur récent. La vidéo est traitée sur votre appareil et n'est jamais envoyée : pas d'attente d'envoi, et rien ne sort de chez vous. Il copie la vidéo sans réencodage partout où c'est possible et ne réencode qu'autour des points de coupe : l'extrait est précis au dixième de seconde.`,
        ],
        ordered: true,
        list: [
          `Ouvrez l'outil Couper une vidéo et déposez-y votre fichier MP4, MOV, WebM ou MKV.`,
          `Lancez la lecture, mettez en pause là où l'extrait doit commencer et cliquez sur Position actuelle sous Début. Faites de même pour la Fin, ou tapez les temps, par exemple 0:35 et 1:20.`,
          `Cliquez sur Lire la sélection pour vérifier le passage, et cochez Supprimer le son si vous voulez un extrait muet.`,
          `Cliquez sur Couper la vidéo, regardez l'extrait en aperçu, puis cliquez sur Télécharger. Il est enregistré dans le même format que l'original.`,
        ],
      },
      {
        heading: `Sur iPhone et iPad : l'app Photos`,
        paragraphs: [
          `Ouvrez la vidéo dans Photos, touchez Modifier, puis faites glisser les poignées jaunes aux deux extrémités de la frise sous l'image. Touchez OK et choisissez Enregistrer la vidéo comme nouveau clip pour garder l'original, ou Enregistrer la vidéo pour le remplacer. Une vidéo remplacée peut encore être restaurée depuis l'écran Modifier avec Revenir à l'original.`,
        ],
      },
      {
        heading: `Sur Android : Google Photos`,
        paragraphs: [
          `Ouvrez la vidéo dans Google Photos, touchez Modifier, puis faites glisser les poignées aux deux extrémités de la frise. Touchez Enregistrer une copie pour garder l'original intact. Sur beaucoup de téléphones, l'application galerie du fabricant propose le même découpage dans son menu de modification.`,
        ],
      },
      {
        heading: `Sur Mac : QuickTime Player`,
        paragraphs: [
          `Ouvrez la vidéo dans QuickTime Player, choisissez Édition, puis Découper (Commande-T), et faites glisser les poignées jaunes. Cliquez sur Découper, puis enregistrez avec Fichier, puis Enregistrer ou Exporter sous. QuickTime coupe sur n'importe quelle image ; pour une longue vidéo, Exporter sous permet de choisir en même temps une résolution plus basse.`,
        ],
      },
      {
        heading: `Sur Windows : Photos ou Clipchamp`,
        paragraphs: [
          `Sous Windows 11, ouvrez la vidéo dans l'application Photos : les versions récentes proposent une commande Découper dans la barre d'outils ou dans le menu de modification, qui enregistre le passage dans un nouveau fichier. Pour plus de contrôle, Clipchamp, l'éditeur vidéo fourni avec Windows 11, permet de scinder un clip sur la frise, de supprimer les parties inutiles et d'exporter le résultat.`,
        ],
      },
      {
        heading: `En ligne de commande : FFmpeg`,
        paragraphs: [
          `Avec l'outil gratuit FFmpeg, ffmpeg -ss 0:35 -to 1:20 -i source.mp4 -c copy extrait.mp4 extrait le passage sans réencodage, instantanément, mais le début se cale sur une image clé. Pour un début précis, réencodez plutôt : ffmpeg -ss 0:35 -to 1:20 -i source.mp4 -c:v libx264 -crf 18 -c:a aac extrait.mp4. Une valeur CRF de 18 est visuellement proche de l'original ; des valeurs plus élevées donnent des fichiers plus légers.`,
        ],
      },
      {
        heading: `Avant de partager : la liste de vérification`,
        list: [
          `Regardez les premières et les dernières secondes de l'extrait : une image figée ou un début gris signifie que la coupe a été faite par copie sans tomber sur une image clé.`,
          `Vérifiez le son : un décalage de quelques images entre le son et l'image se remarque sur les visages qui parlent. Si vous le voyez, recoupez avec un outil qui réencode autour des points de coupe.`,
          `Gardez l'original tant que vous n'êtes pas sûr de l'extrait. Recouper depuis l'original vaut toujours mieux que couper l'extrait d'un extrait.`,
          `Attention au poids : couper ne compresse pas. Trente secondes d'une vidéo de téléphone en 4K peuvent encore peser 100 Mo ou plus ; compressez l'extrait s'il doit partir par e-mail ou messagerie.`,
          `Attention aux droits : ne partagez que des passages de vidéos que vous avez faites ou que vous avez le droit de réutiliser, et demandez l'accord des personnes qui apparaissent dans une vidéo privée avant de la publier.`,
        ],
      },
    ],
    relatedTool: 'video-cutter',
  },
};
