import { GuideContent, Lang } from '../types';

export const videoToGifGuide: Record<Lang, GuideContent> = {
  en: {
    slug: `how-to-make-a-gif-from-a-video`,
    title: `How to Make a GIF from a Video That Stays Light and Sharp`,
    metaTitle: `How to Make a GIF from a Video, Light and Sharp | Toolvance`,
    metaDescription: `Turn a video clip into an animated GIF: the right duration, width and frame rate, how to keep the file light, and when an MP4 is the better choice.`,
    publishedAt: `2026-12-06`,
    summary: `The settings that decide the quality and weight of an animated GIF, the ways to make one from a video on any device, and when a short looping video is a better choice than a GIF.`,
    intro: [
      `Animated GIFs are everywhere a video cannot go: in emails, in documentation and README files, in bug reports, in chat messages and slides, where they play on their own, without sound and in a loop. Making one from a video takes a few seconds, but a careless GIF easily weighs 20 MB and looks grainy.`,
      `This guide explains how the GIF format works, the settings that keep a GIF light and sharp, the ways to make one on any device, and when another format does the job better.`,
    ],
    sections: [
      {
        heading: `How a GIF differs from a video`,
        paragraphs: [
          `GIF is an image format from 1987 that can hold several images played one after the other. Each image is limited to 256 colours, picked from the millions of a video frame, and each one is compressed almost on its own, without the motion prediction that makes modern video so efficient. A GIF has no sound, and the delay of each image is stored in hundredths of a second.`,
          `The consequence is simple: a GIF is many times heavier than an MP4 of the same passage, and its weight grows directly with its duration, its width and its number of images per second. Choosing these three settings well matters far more than anything else.`,
        ],
      },
      {
        heading: `The settings that matter`,
        list: [
          `Duration: 2 to 6 seconds is enough to show a gesture, a reaction or a click in an interface. Each extra second adds as much weight as the previous one.`,
          `Width: 480 pixels suits chat apps, emails and documentation; 320 pixels is enough for a reaction or a thumbnail; go up to 640 or more only for screen recordings whose text must stay readable. Halving the width divides the weight by about four.`,
          `Frame rate: 10 images per second is fluid enough for most clips and keeps the file light; 15 suits fast movement. Beyond 20, the gain is rarely worth the weight.`,
          `Colours: a palette chosen for each image keeps skin tones and gradients more faithful than a single palette for the whole animation. Flat colours, such as interfaces and drawings, compress far better than camera footage.`,
          `Framing: cut the passage precisely before converting, and prefer clips where the camera does not move. A moving background changes every pixel of every image, which is the worst case for GIF.`,
        ],
      },
      {
        heading: `Method 1: in your browser, without uploading`,
        paragraphs: [
          `The Toolvance Video to GIF tool turns a passage of a video into a looping GIF on your device. The video is never uploaded. Each image gets its own palette of 256 colours, and the delays are calculated so that the total duration stays exact, even at 15 images per second.`,
        ],
        ordered: true,
        list: [
          `Open Video to GIF and drop your video on it. The first five seconds are selected.`,
          `Set the start and the end, by typing the times or pausing the player and clicking Set to current position. A GIF lasts 20 seconds at most.`,
          `Choose the width (320, 480 or 640 pixels) and 10 or 15 images per second. The tool shows the size in pixels and the number of images before you start.`,
          `Click Create GIF. The animation is shown as a preview; click Download to save it.`,
        ],
      },
      {
        heading: `On iPhone and Mac: Shortcuts`,
        paragraphs: [
          `The Shortcuts app, included on iPhone, iPad and Mac, has a Make GIF action. A shortcut that takes a video, runs Make GIF and saves the result to Photos or Files turns any clip into a GIF in a few taps, and the Shortcuts gallery offers ready-made versions. Trim the video in Photos first, so the GIF only covers the passage you want.`,
        ],
      },
      {
        heading: `In the command line: FFmpeg`,
        paragraphs: [
          `FFmpeg makes good GIFs when it first computes a palette from the clip itself, in a single command: ffmpeg -ss 2 -t 4 -i input.mp4 -vf "fps=10,scale=480:-1:flags=lanczos,split[a][b];[a]palettegen[p];[b][p]paletteuse" output.gif. Here -ss sets the start, -t the duration, fps the images per second and scale the width; the height follows the proportions. Without the palette step, FFmpeg uses a generic palette and the colours look washed out.`,
        ],
      },
      {
        heading: `When a GIF is not the right format`,
        paragraphs: [
          `On most websites and social networks, a short MP4 or WebM video set to play automatically, muted and in a loop looks better at a tenth of the weight; many sites that show GIFs actually convert them to video behind the scenes. Animated WebP and AVIF images are also much lighter than GIF and are supported by current browsers, but not by every email client or chat app.`,
          `GIF remains the safe choice where support matters more than weight: emails, documentation, README files, tickets and older tools.`,
        ],
      },
      {
        heading: `Before you share: the checklist`,
        list: [
          `Check the weight against the destination: many chat apps and forums limit GIFs to a few megabytes. If it is too heavy, shorten the passage first, then lower the width, then the frame rate.`,
          `Make it readable without sound: a GIF is always silent, so anything that depends on what is said should be visible on screen.`,
          `Avoid flashing: content that flashes more than three times per second can trigger seizures in people with photosensitive epilepsy. Avoid strobing passages, rapid cuts and bright flickering.`,
          `Add a text alternative where you post it, such as alt text or a caption, describing what happens in the animation.`,
          `Mind the rights: only make GIFs from videos you made or are allowed to reuse, and ask before turning a person's private video into a GIF.`,
        ],
      },
    ],
    relatedTool: 'video-to-gif',
  },
  fr: {
    slug: `comment-creer-un-gif-a-partir-d-une-video`,
    title: `Comment créer un GIF à partir d'une vidéo, léger et net`,
    metaTitle: `Créer un GIF à partir d'une vidéo, léger et net | Toolvance`,
    metaDescription: `Transformez un extrait vidéo en GIF animé : la bonne durée, la bonne largeur, le bon nombre d'images, et quand un MP4 en boucle est un meilleur choix.`,
    publishedAt: `2026-12-06`,
    summary: `Les réglages qui décident de la qualité et du poids d'un GIF animé, les façons d'en créer un à partir d'une vidéo sur tous les appareils, et les cas où une courte vidéo en boucle vaut mieux qu'un GIF.`,
    intro: [
      `Les GIF animés sont partout où une vidéo ne passe pas : dans les e-mails, la documentation et les fichiers README, les rapports de bug, les messageries et les diapositives, où ils se lancent tout seuls, sans son et en boucle. En créer un à partir d'une vidéo prend quelques secondes, mais un GIF fait sans soin pèse facilement 20 Mo et paraît granuleux.`,
      `Ce guide explique le fonctionnement du format GIF, les réglages qui gardent un GIF léger et net, les façons d'en créer un sur tous les appareils, et les cas où un autre format fait mieux l'affaire.`,
    ],
    sections: [
      {
        heading: `Ce qui distingue un GIF d'une vidéo`,
        paragraphs: [
          `Le GIF est un format d'image de 1987 qui peut contenir plusieurs images lues l'une après l'autre. Chaque image est limitée à 256 couleurs, choisies parmi les millions d'une image vidéo, et chacune est compressée presque indépendamment, sans la prédiction du mouvement qui rend la vidéo moderne si efficace. Un GIF n'a pas de son, et la durée de chaque image est stockée en centièmes de seconde.`,
          `La conséquence est simple : un GIF pèse bien plus lourd qu'un MP4 du même passage, et son poids augmente directement avec sa durée, sa largeur et son nombre d'images par seconde. Bien choisir ces trois réglages compte bien plus que tout le reste.`,
        ],
      },
      {
        heading: `Les réglages qui comptent`,
        list: [
          `Durée : 2 à 6 secondes suffisent pour montrer un geste, une réaction ou un clic dans une interface. Chaque seconde de plus ajoute autant de poids que la précédente.`,
          `Largeur : 480 pixels conviennent aux messageries, aux e-mails et à la documentation ; 320 pixels suffisent pour une réaction ou une vignette ; ne montez à 640 ou plus que pour des enregistrements d'écran dont le texte doit rester lisible. Diviser la largeur par deux divise le poids par quatre environ.`,
          `Images par seconde : 10 images par seconde donnent un mouvement assez fluide pour la plupart des extraits et gardent le fichier léger ; 15 conviennent aux mouvements rapides. Au-delà de 20, le gain vaut rarement le poids.`,
          `Couleurs : une palette choisie pour chaque image garde les tons de peau et les dégradés plus fidèles qu'une palette unique pour toute l'animation. Les couleurs unies, comme les interfaces et les dessins, se compressent bien mieux que les images filmées.`,
          `Cadrage : coupez le passage précisément avant la conversion, et préférez les plans où la caméra ne bouge pas. Un arrière-plan qui bouge change chaque pixel de chaque image : c'est le pire cas pour un GIF.`,
        ],
      },
      {
        heading: `Méthode 1 : dans le navigateur, sans envoi`,
        paragraphs: [
          `L'outil Vidéo en GIF de Toolvance transforme un passage de vidéo en GIF en boucle, sur votre appareil. La vidéo n'est jamais envoyée. Chaque image reçoit sa propre palette de 256 couleurs, et les délais sont calculés pour que la durée totale reste exacte, même à 15 images par seconde.`,
        ],
        ordered: true,
        list: [
          `Ouvrez Vidéo en GIF et déposez-y votre vidéo. Les cinq premières secondes sont sélectionnées.`,
          `Réglez le début et la fin, en tapant les temps ou en mettant le lecteur en pause puis en cliquant sur Position actuelle. Un GIF dure 20 secondes au maximum.`,
          `Choisissez la largeur (320, 480 ou 640 pixels) et 10 ou 15 images par seconde. L'outil affiche la taille en pixels et le nombre d'images avant de commencer.`,
          `Cliquez sur Créer le GIF. L'animation s'affiche en aperçu ; cliquez sur Télécharger pour l'enregistrer.`,
        ],
      },
      {
        heading: `Sur iPhone et Mac : Raccourcis`,
        paragraphs: [
          `L'app Raccourcis, présente sur iPhone, iPad et Mac, propose une action Créer un GIF. Un raccourci qui prend une vidéo, lance Créer un GIF et enregistre le résultat dans Photos ou Fichiers transforme n'importe quel extrait en GIF en quelques touches, et la galerie de Raccourcis en propose des versions toutes prêtes. Découpez d'abord la vidéo dans Photos, pour que le GIF ne couvre que le passage voulu.`,
        ],
      },
      {
        heading: `En ligne de commande : FFmpeg`,
        paragraphs: [
          `FFmpeg produit de bons GIF quand il calcule d'abord une palette à partir de l'extrait lui-même, en une seule commande : ffmpeg -ss 2 -t 4 -i source.mp4 -vf "fps=10,scale=480:-1:flags=lanczos,split[a][b];[a]palettegen[p];[b][p]paletteuse" resultat.gif. Ici, -ss fixe le début, -t la durée, fps le nombre d'images par seconde et scale la largeur ; la hauteur suit les proportions. Sans l'étape de palette, FFmpeg utilise une palette générique et les couleurs paraissent délavées.`,
        ],
      },
      {
        heading: `Quand le GIF n'est pas le bon format`,
        paragraphs: [
          `Sur la plupart des sites web et des réseaux sociaux, une courte vidéo MP4 ou WebM en lecture automatique, muette et en boucle, est plus belle pour un dixième du poids ; beaucoup de sites qui affichent des GIF les convertissent d'ailleurs en vidéo en coulisses. Les images animées WebP et AVIF sont elles aussi bien plus légères que le GIF et sont prises en charge par les navigateurs actuels, mais pas par toutes les messageries ni tous les logiciels de courrier.`,
          `Le GIF reste le choix sûr quand la compatibilité compte plus que le poids : e-mails, documentation, fichiers README, tickets et outils anciens.`,
        ],
      },
      {
        heading: `Avant de partager : la liste de vérification`,
        list: [
          `Comparez le poids aux limites de la destination : beaucoup de messageries et de forums limitent les GIF à quelques mégaoctets. S'il est trop lourd, raccourcissez d'abord le passage, puis baissez la largeur, puis le nombre d'images par seconde.`,
          `Rendez-le compréhensible sans son : un GIF est toujours muet, donc tout ce qui dépend de ce qui est dit doit être visible à l'écran.`,
          `Évitez les flashs : un contenu qui clignote plus de trois fois par seconde peut déclencher des crises chez les personnes atteintes d'épilepsie photosensible. Évitez les passages stroboscopiques, les coupes très rapides et les scintillements lumineux.`,
          `Ajoutez une alternative textuelle là où vous le publiez, comme un texte alternatif ou une légende, qui décrit ce qui se passe dans l'animation.`,
          `Attention aux droits : ne créez de GIF qu'à partir de vidéos que vous avez faites ou que vous avez le droit de réutiliser, et demandez l'accord avant de transformer la vidéo privée de quelqu'un en GIF.`,
        ],
      },
    ],
    relatedTool: 'video-to-gif',
  },
};
