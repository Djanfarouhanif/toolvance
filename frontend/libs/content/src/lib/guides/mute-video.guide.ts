import { GuideContent, Lang } from '../types';

export const muteVideoGuide: Record<Lang, GuideContent> = {
  en: {
    slug: `how-to-remove-audio-from-a-video`,
    title: `How to Remove the Sound from a Video, on Any Device`,
    metaTitle: `How to Remove Audio from a Video on Any Device | Toolvance`,
    metaDescription: `Mute a video for good on iPhone, Android, Mac, Windows or in the browser, without re-encoding the image, plus what removing the sound does not remove.`,
    publishedAt: `2026-12-06`,
    summary: `The quickest ways to save a video without its sound on a phone or a computer, why the best methods do not touch the image, and what to check before sharing a muted video.`,
    intro: [
      `Wind noise over a holiday clip, a private conversation in the background of a screen recording, music you do not have the right to publish, a video that will play silently on a website: there are many reasons to remove the sound from a video before sharing it.`,
      `Lowering the volume in a player is not enough, since the sound is still in the file and anyone can turn it back up. This guide shows how to save a video without its sound track on every common device, and the few things to check before sharing it.`,
    ],
    sections: [
      {
        heading: `Removing the sound track versus muting the player`,
        paragraphs: [
          `A video file holds separate tracks: one for the image, one or more for the sound. Removing the sound means writing a new file that keeps the image track and leaves the sound tracks out. Done well, the image is copied as it is, without being decoded or compressed again, so its quality does not change and the operation takes seconds even for a long video.`,
          `Muting the player, or setting the volume to zero in an editor without exporting, only changes how the video plays on your device. The file you send still contains the sound.`,
        ],
      },
      {
        heading: `Method 1: in your browser, without uploading`,
        paragraphs: [
          `The Toolvance Remove Audio from Video tool works on any computer or phone with a recent browser. The video is processed on your device and never uploaded, which matters precisely when the sound contains something private. The image is copied without re-encoding, and MP4, MOV and WebM files keep their format.`,
        ],
        ordered: true,
        list: [
          `Open Remove Audio from Video and drop your video on it.`,
          `Check the video in the player.`,
          `Click Remove audio. The silent copy plays in a preview a moment later; click Download to save it next to your original.`,
        ],
      },
      {
        heading: `On iPhone and iPad: the Photos app`,
        paragraphs: [
          `Open the video in Photos, tap Edit, then tap the speaker icon at the top of the screen so it shows as muted, and tap Done. The video is saved without sound. You can restore it later from the Edit screen with Revert, as long as you have not shared the muted copy and deleted the original.`,
        ],
      },
      {
        heading: `On Android: Google Photos`,
        paragraphs: [
          `Open the video in Google Photos, tap Edit, and in the Video section tap the speaker icon to mute it. Tap Save copy to keep the original with its sound. Many manufacturers' gallery apps offer the same option in their video editor.`,
        ],
      },
      {
        heading: `On a Mac: QuickTime Player`,
        paragraphs: [
          `Open the video in QuickTime Player, choose Edit, then Remove Audio, and save the result with File, then Save or Export As. The image is not changed. In iMovie, you can also detach the audio from a clip and delete it, or set its volume to zero, then share the project as a file.`,
        ],
      },
      {
        heading: `On Windows: Clipchamp`,
        paragraphs: [
          `In Clipchamp, the editor included with Windows 11, add the video to the timeline, select the clip and either set its volume to zero in the Audio panel, or detach the audio and delete the separate audio clip. Then export the video. Clipchamp re-encodes the whole video during export, so the image may lose a little quality, unlike the methods that copy it as is.`,
        ],
      },
      {
        heading: `In the command line: FFmpeg`,
        paragraphs: [
          `With the free FFmpeg tool, ffmpeg -i input.mp4 -c copy -an output.mp4 writes the video without any sound track. The -c copy option copies the image without re-encoding and -an leaves the audio out, so the command is instant and lossless.`,
        ],
      },
      {
        heading: `Before you share: the checklist`,
        list: [
          `Play the result with the volume up to make sure the sound is really gone, and keep the original if you might need the sound later.`,
          `Removing the sound does not remove what is visible: faces, screens, documents and car plates in the image stay readable.`,
          `Other information can remain in the file: phone videos often carry the date and the place where they were filmed in their metadata. If that matters, check what your sharing app keeps or removes.`,
          `If the goal is to replace copyrighted music, removing it is a good first step, but the new soundtrack must also be one you have the right to use.`,
          `For a video that plays automatically on a website, removing the sound track also makes the file a little lighter. Browsers only start videos automatically when they are muted, so add the muted attribute as well.`,
        ],
      },
    ],
    relatedTool: 'mute-video',
  },
  fr: {
    slug: `comment-supprimer-le-son-d-une-video`,
    title: `Comment supprimer le son d'une vidéo, sur tous les appareils`,
    metaTitle: `Supprimer le son d'une vidéo, toutes méthodes | Toolvance`,
    metaDescription: `Rendez une vidéo muette pour de bon sur iPhone, Android, Mac, Windows ou dans le navigateur, sans réencoder l'image, et ce que retirer le son ne retire pas.`,
    publishedAt: `2026-12-06`,
    summary: `Les façons les plus rapides d'enregistrer une vidéo sans son sur téléphone ou ordinateur, pourquoi les meilleures méthodes ne touchent pas à l'image, et ce qu'il faut vérifier avant de partager une vidéo muette.`,
    intro: [
      `Le bruit du vent sur une vidéo de vacances, une conversation privée en fond d'un enregistrement d'écran, une musique que vous n'avez pas le droit de publier, une vidéo qui tournera sans son sur un site : il y a beaucoup de raisons de retirer le son d'une vidéo avant de la partager.`,
      `Baisser le volume dans un lecteur ne suffit pas : le son reste dans le fichier et n'importe qui peut le remonter. Ce guide montre comment enregistrer une vidéo sans sa piste son sur chaque appareil courant, et les quelques points à vérifier avant de la partager.`,
    ],
    sections: [
      {
        heading: `Retirer la piste son ou couper le son du lecteur`,
        paragraphs: [
          `Un fichier vidéo contient des pistes séparées : une pour l'image, une ou plusieurs pour le son. Retirer le son, c'est écrire un nouveau fichier qui garde la piste image et laisse de côté les pistes son. Bien fait, l'image est copiée telle quelle, sans être décodée ni recompressée : sa qualité ne change pas et l'opération prend quelques secondes, même pour une longue vidéo.`,
          `Couper le son du lecteur, ou mettre le volume à zéro dans un logiciel de montage sans exporter, ne change que la lecture sur votre appareil. Le fichier que vous envoyez contient toujours le son.`,
        ],
      },
      {
        heading: `Méthode 1 : dans le navigateur, sans envoi`,
        paragraphs: [
          `L'outil Supprimer le son d'une vidéo de Toolvance fonctionne sur tout ordinateur ou téléphone équipé d'un navigateur récent. La vidéo est traitée sur votre appareil et n'est jamais envoyée, ce qui compte justement quand le son contient quelque chose de privé. L'image est copiée sans réencodage, et les fichiers MP4, MOV et WebM gardent leur format.`,
        ],
        ordered: true,
        list: [
          `Ouvrez l'outil Supprimer le son d'une vidéo et déposez-y votre vidéo.`,
          `Vérifiez la vidéo dans le lecteur.`,
          `Cliquez sur Supprimer le son. La copie muette se lit en aperçu un instant plus tard ; cliquez sur Télécharger pour l'enregistrer à côté de votre original.`,
        ],
      },
      {
        heading: `Sur iPhone et iPad : l'app Photos`,
        paragraphs: [
          `Ouvrez la vidéo dans Photos, touchez Modifier, puis touchez l'icône du haut-parleur en haut de l'écran pour qu'elle apparaisse barrée, et touchez OK. La vidéo est enregistrée sans son. Vous pourrez la restaurer plus tard depuis l'écran Modifier avec Revenir à l'original, tant que vous n'avez pas partagé la copie muette puis supprimé l'original.`,
        ],
      },
      {
        heading: `Sur Android : Google Photos`,
        paragraphs: [
          `Ouvrez la vidéo dans Google Photos, touchez Modifier, puis dans la section Vidéo touchez l'icône du haut-parleur pour couper le son. Touchez Enregistrer une copie pour garder l'original avec son son. Les applications galerie de nombreux fabricants proposent la même option dans leur éditeur vidéo.`,
        ],
      },
      {
        heading: `Sur Mac : QuickTime Player`,
        paragraphs: [
          `Ouvrez la vidéo dans QuickTime Player, choisissez Édition, puis Supprimer l'audio, et enregistrez le résultat avec Fichier, puis Enregistrer ou Exporter sous. L'image n'est pas modifiée. Dans iMovie, vous pouvez aussi détacher l'audio d'un plan et le supprimer, ou mettre son volume à zéro, puis partager le projet sous forme de fichier.`,
        ],
      },
      {
        heading: `Sur Windows : Clipchamp`,
        paragraphs: [
          `Dans Clipchamp, l'éditeur fourni avec Windows 11, ajoutez la vidéo à la frise, sélectionnez le plan, puis mettez son volume à zéro dans le panneau Audio, ou détachez l'audio et supprimez le clip audio séparé. Exportez ensuite la vidéo. Clipchamp réencode toute la vidéo à l'export : l'image peut perdre un peu de qualité, contrairement aux méthodes qui la copient telle quelle.`,
        ],
      },
      {
        heading: `En ligne de commande : FFmpeg`,
        paragraphs: [
          `Avec l'outil gratuit FFmpeg, ffmpeg -i source.mp4 -c copy -an resultat.mp4 écrit la vidéo sans aucune piste son. L'option -c copy copie l'image sans réencodage et -an laisse l'audio de côté : la commande est instantanée et sans perte.`,
        ],
      },
      {
        heading: `Avant de partager : la liste de vérification`,
        list: [
          `Lisez le résultat avec le volume monté pour vérifier que le son a bien disparu, et gardez l'original si vous pourriez avoir besoin du son plus tard.`,
          `Retirer le son ne retire pas ce qui se voit : visages, écrans, documents et plaques d'immatriculation restent lisibles à l'image.`,
          `D'autres informations peuvent rester dans le fichier : les vidéos de téléphone portent souvent dans leurs métadonnées la date et le lieu du tournage. Si c'est important, vérifiez ce que garde ou retire l'application avec laquelle vous partagez.`,
          `Si le but est de remplacer une musique protégée, la retirer est un bon début, mais la nouvelle bande son doit elle aussi être une musique que vous avez le droit d'utiliser.`,
          `Pour une vidéo lue automatiquement sur un site, retirer la piste son allège aussi un peu le fichier. Les navigateurs ne lancent automatiquement une vidéo que si elle est muette : ajoutez aussi l'attribut muted.`,
        ],
      },
    ],
    relatedTool: 'mute-video',
  },
};
