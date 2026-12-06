import { GuideContent, Lang } from '../types';

export const extractAudioGuide: Record<Lang, GuideContent> = {
  en: {
    slug: `how-to-extract-audio-from-a-video`,
    title: `How to Extract the Audio from a Video, and Which Format to Choose`,
    metaTitle: `Extract Audio from a Video: MP3, M4A or WAV | Toolvance`,
    metaDescription: `Save the sound of a video as MP3, M4A or WAV on Mac, Windows, iPhone or in the browser, and choose the right format and quality for your use.`,
    publishedAt: `2026-12-06`,
    summary: `The ways to save the sound of a video as an audio file on any device, the difference between copying the track and converting it, and how to choose between MP3, M4A and WAV.`,
    intro: [
      `A recorded lecture to listen to on the way to work, an interview to send to a transcription service, the music of a video you filmed, the voice of a meeting to keep without the image: often only the sound of a video matters, and an audio file is lighter, easier to play in the background and accepted by more tools.`,
      `This guide explains how the sound is stored in a video, which format to choose for each use, and how to extract it on every common device.`,
    ],
    sections: [
      {
        heading: `Copying the track or converting it`,
        paragraphs: [
          `Inside a video file, the sound is a separate track already compressed with an audio codec. Phone videos and most MP4 files use AAC; WebM videos use Opus or Vorbis. There are two ways to get it out.`,
          `Copying the track saves the sound as it is in a file of its own: AAC goes into an .m4a file, Opus into an .opus file. Nothing is decoded or compressed again, so there is no loss at all and it takes a moment. Converting the track decodes the sound and encodes it again in another format, such as MP3 or WAV. It takes a little longer, and a conversion to MP3 adds a second layer of compression.`,
          `Converting never improves the sound. An MP3 at 320 kbit/s made from a 128 kbit/s AAC track is heavier, not better. When the original format suits you, copying is always the best choice.`,
        ],
      },
      {
        heading: `Which format to choose`,
        list: [
          `M4A (AAC), copied from the video: the best quality for the size, played by all recent phones, computers and browsers. The first choice for listening and archiving.`,
          `MP3: the most universal format, read by old players, car radios, every audio editor and every transcription service. 128 kbit/s is plenty for speech, 192 kbit/s suits music.`,
          `WAV: uncompressed, about 10 MB per minute in stereo. Useful for audio editing and some professional transcription tools, pointless for listening.`,
          `Opus or OGG, copied from a WebM video: excellent quality at low bitrates, played by browsers and Android, less well supported by Apple devices and older software.`,
        ],
      },
      {
        heading: `Method 1: in your browser, without uploading`,
        paragraphs: [
          `The Toolvance Extract Audio from Video tool saves the sound on your device, from the whole video or only a passage. The video is never uploaded. It can copy the original track without loss, convert it to MP3 at 128, 192 or 320 kbit/s with the LAME encoder, or save it as WAV.`,
        ],
        ordered: true,
        list: [
          `Open Extract Audio from Video and drop your video on it.`,
          `To keep only a passage, set the start and the end; otherwise the whole duration is used.`,
          `Choose Original for a lossless copy, MP3 for maximum compatibility, or WAV for editing.`,
          `Click Extract audio, listen to the result, then click Download. The audio file takes the name of the video.`,
        ],
      },
      {
        heading: `On a Mac: QuickTime Player`,
        paragraphs: [
          `Open the video in QuickTime Player, choose File, then Export As, then Audio Only. The sound is saved as an .m4a file. To get an MP3, the Music app can convert it: in its settings, choose MP3 as the import format in Files, Import Settings, then select the song and use File, then Convert, then Create MP3 Version.`,
        ],
      },
      {
        heading: `On iPhone and iPad: Shortcuts`,
        paragraphs: [
          `The Shortcuts app has an Encode Media action with an Audio Only option. A shortcut that takes a video, runs Encode Media with Audio Only turned on, and saves the result to Files produces an .m4a file of the sound. Shortcuts can be started from the share sheet of the Photos app.`,
        ],
      },
      {
        heading: `On Windows: VLC`,
        paragraphs: [
          `Windows has no built-in tool to save the sound of a video. The free VLC media player can do it: choose Media, then Convert / Save, add the video, click Convert / Save, pick the Audio - MP3 profile and a destination file, then click Start. Download VLC from its official site, videolan.org.`,
        ],
      },
      {
        heading: `In the command line: FFmpeg`,
        paragraphs: [
          `With the free FFmpeg tool, ffmpeg -i input.mp4 -vn -c:a copy output.m4a copies an AAC track without loss; -vn leaves the image out. To convert to MP3, use ffmpeg -i input.mp4 -vn -c:a libmp3lame -q:a 2 output.mp3, where -q:a 2 gives a high-quality variable bitrate of about 190 kbit/s. Add -ss and -to before -i to keep only a passage.`,
        ],
      },
      {
        heading: `Good habits`,
        list: [
          `Try the original format first: if the device or service you target accepts M4A, you get the best quality in the smallest file.`,
          `Match the quality to the content: speech does not need more than 128 kbit/s, and a phone recording does not gain anything from 320 kbit/s.`,
          `Cut silences and unwanted parts at the same time, by setting the start and the end, rather than editing the audio file afterwards.`,
          `Name the file clearly before filing it away: an audio file has no image to remind you what it contains.`,
          `Mind the rights: only extract the sound of videos you made or are allowed to reuse, and ask the people recorded before sharing a private conversation.`,
        ],
      },
    ],
    relatedTool: 'extract-audio',
  },
  fr: {
    slug: `comment-extraire-l-audio-d-une-video`,
    title: `Comment extraire le son d'une vidéo, et quel format choisir`,
    metaTitle: `Extraire le son d'une vidéo : MP3, M4A ou WAV | Toolvance`,
    metaDescription: `Enregistrez le son d'une vidéo en MP3, M4A ou WAV sur Mac, Windows, iPhone ou dans le navigateur, et choisissez le bon format et la bonne qualité.`,
    publishedAt: `2026-12-06`,
    summary: `Les façons d'enregistrer le son d'une vidéo dans un fichier audio sur tous les appareils, la différence entre copier la piste et la convertir, et comment choisir entre MP3, M4A et WAV.`,
    intro: [
      `Un cours enregistré à écouter dans les transports, une interview à envoyer à un service de transcription, la musique d'une vidéo que vous avez filmée, la voix d'une réunion à garder sans l'image : souvent, seul le son d'une vidéo compte, et un fichier audio est plus léger, plus simple à écouter en arrière-plan et accepté par plus d'outils.`,
      `Ce guide explique comment le son est stocké dans une vidéo, quel format choisir selon l'usage, et comment l'extraire sur chaque appareil courant.`,
    ],
    sections: [
      {
        heading: `Copier la piste ou la convertir`,
        paragraphs: [
          `Dans un fichier vidéo, le son est une piste séparée, déjà compressée avec un codec audio. Les vidéos de téléphone et la plupart des fichiers MP4 utilisent l'AAC ; les vidéos WebM utilisent Opus ou Vorbis. Il y a deux façons de l'en sortir.`,
          `Copier la piste enregistre le son tel quel dans un fichier à part : l'AAC va dans un fichier .m4a, l'Opus dans un fichier .opus. Rien n'est décodé ni recompressé : il n'y a aucune perte et cela prend un instant. Convertir la piste décode le son puis l'encode de nouveau dans un autre format, comme le MP3 ou le WAV. C'est un peu plus long, et une conversion en MP3 ajoute une seconde couche de compression.`,
          `Convertir n'améliore jamais le son. Un MP3 à 320 kbit/s fait à partir d'une piste AAC à 128 kbit/s est plus lourd, pas meilleur. Quand le format d'origine vous convient, la copie est toujours le meilleur choix.`,
        ],
      },
      {
        heading: `Quel format choisir`,
        list: [
          `M4A (AAC), copié depuis la vidéo : la meilleure qualité pour le poids, lu par tous les téléphones, ordinateurs et navigateurs récents. Le premier choix pour écouter et archiver.`,
          `MP3 : le format le plus universel, lu par les vieux baladeurs, les autoradios, tous les logiciels audio et tous les services de transcription. 128 kbit/s suffisent largement pour la voix, 192 kbit/s conviennent à la musique.`,
          `WAV : non compressé, environ 10 Mo par minute en stéréo. Utile pour le montage audio et certains outils de transcription professionnels, inutile pour l'écoute.`,
          `Opus ou OGG, copié depuis une vidéo WebM : excellente qualité à faible débit, lu par les navigateurs et Android, moins bien pris en charge par les appareils Apple et les logiciels anciens.`,
        ],
      },
      {
        heading: `Méthode 1 : dans le navigateur, sans envoi`,
        paragraphs: [
          `L'outil Extraire l'audio d'une vidéo de Toolvance enregistre le son sur votre appareil, à partir de toute la vidéo ou d'un seul passage. La vidéo n'est jamais envoyée. Il peut copier la piste d'origine sans perte, la convertir en MP3 à 128, 192 ou 320 kbit/s avec l'encodeur LAME, ou l'enregistrer en WAV.`,
        ],
        ordered: true,
        list: [
          `Ouvrez l'outil Extraire l'audio d'une vidéo et déposez-y votre vidéo.`,
          `Pour ne garder qu'un passage, réglez le début et la fin ; sinon, toute la durée est utilisée.`,
          `Choisissez Original pour une copie sans perte, MP3 pour une compatibilité maximale, ou WAV pour le montage.`,
          `Cliquez sur Extraire l'audio, écoutez le résultat, puis cliquez sur Télécharger. Le fichier audio prend le nom de la vidéo.`,
        ],
      },
      {
        heading: `Sur Mac : QuickTime Player`,
        paragraphs: [
          `Ouvrez la vidéo dans QuickTime Player, choisissez Fichier, puis Exporter sous, puis Audio uniquement. Le son est enregistré dans un fichier .m4a. Pour obtenir un MP3, l'app Musique peut le convertir : dans ses réglages, choisissez MP3 comme format d'importation dans Fichiers, Réglages d'importation, puis sélectionnez le morceau et utilisez Fichier, Convertir, Créer une version MP3.`,
        ],
      },
      {
        heading: `Sur iPhone et iPad : Raccourcis`,
        paragraphs: [
          `L'app Raccourcis propose une action Encoder le contenu multimédia avec une option Audio uniquement. Un raccourci qui prend une vidéo, lance cette action avec Audio uniquement activé et enregistre le résultat dans Fichiers produit un fichier .m4a du son. Les raccourcis peuvent se lancer depuis la feuille de partage de l'app Photos.`,
        ],
      },
      {
        heading: `Sur Windows : VLC`,
        paragraphs: [
          `Windows ne propose pas d'outil intégré pour enregistrer le son d'une vidéo. Le lecteur gratuit VLC sait le faire : choisissez Média, puis Convertir / Enregistrer, ajoutez la vidéo, cliquez sur Convertir / Enregistrer, choisissez le profil Audio - MP3 et un fichier de destination, puis cliquez sur Démarrer. Téléchargez VLC depuis son site officiel, videolan.org.`,
        ],
      },
      {
        heading: `En ligne de commande : FFmpeg`,
        paragraphs: [
          `Avec l'outil gratuit FFmpeg, ffmpeg -i source.mp4 -vn -c:a copy son.m4a copie une piste AAC sans perte ; -vn laisse l'image de côté. Pour convertir en MP3, utilisez ffmpeg -i source.mp4 -vn -c:a libmp3lame -q:a 2 son.mp3, où -q:a 2 donne un débit variable de haute qualité, autour de 190 kbit/s. Ajoutez -ss et -to avant -i pour ne garder qu'un passage.`,
        ],
      },
      {
        heading: `Les bons réflexes`,
        list: [
          `Essayez d'abord le format d'origine : si l'appareil ou le service visé accepte le M4A, vous obtenez la meilleure qualité dans le fichier le plus léger.`,
          `Adaptez la qualité au contenu : la voix n'a pas besoin de plus de 128 kbit/s, et un enregistrement de téléphone ne gagne rien à passer en 320 kbit/s.`,
          `Retirez les silences et les passages inutiles au même moment, en réglant le début et la fin, plutôt que de retoucher le fichier audio ensuite.`,
          `Nommez clairement le fichier avant de le ranger : un fichier audio n'a pas d'image pour vous rappeler ce qu'il contient.`,
          `Attention aux droits : n'extrayez que le son de vidéos que vous avez faites ou que vous avez le droit de réutiliser, et demandez l'accord des personnes enregistrées avant de partager une conversation privée.`,
        ],
      },
    ],
    relatedTool: 'extract-audio',
  },
};
