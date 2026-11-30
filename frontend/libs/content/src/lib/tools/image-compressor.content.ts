import { Lang, ToolContent } from '../types';

export const imageCompressorContent: Record<Lang, ToolContent> = {
  en: {
    title: "Image Compressor",
    metaTitle: "Compress JPG, PNG and WebP Images Online | Toolvance",
    metaDescription:
      "Reduce image file size in your browser: convert to JPEG, WebP or PNG, set quality, resize to a max width and compare before and after. Nothing is uploaded.",
    tagline:
      "Shrink a JPG, PNG or WebP image, convert it to another format and compare the result side by side, without the file ever leaving your device.",
    sections: [
      {
        heading: "What this image compressor does",
        paragraphs: [
          "This tool takes one image at a time (JPG, PNG or WebP, up to 20 MB), re-encodes it with the settings you choose and shows you how much space you saved. You can pick the output format (JPEG, WebP or PNG), set a quality level from 10 to 100, and optionally limit the width so that an oversized photo is scaled down proportionally. A before/after slider lets you check whether the compression is visible before you download anything.",
          "It is useful for people who publish images on the web and want lighter pages, for anyone who needs to fit a photo under an upload limit on a form or a messaging app, and for those who simply want to remove the hidden metadata a phone adds to its pictures before sharing them.",
        ],
      },
      {
        heading: "How to compress an image",
        ordered: true,
        list: [
          "Drag and drop a JPG, PNG or WebP file onto the drop area, or click to open the file picker.",
          "Choose the output format. WebP usually gives the smallest files, JPEG is the most universally supported for photos, and PNG keeps every pixel intact.",
          "Move the quality slider. It applies to JPEG and WebP only; with PNG output the setting has no effect, as the page indicates.",
          "If the image is larger than it needs to be, enter a maximum width in pixels. The height is adjusted automatically to keep the proportions, and smaller images are never enlarged.",
          "Drag the comparison slider across the image to inspect details such as skin, sky gradients, text and sharp edges.",
          "Check the original size, compressed size and percentage saved, then download the result.",
        ],
      },
      {
        heading: "When it comes in handy",
        list: [
          "Blog posts and product pages: a photo straight from a camera or phone is often several thousand pixels wide and several megabytes. Resizing it to the width your layout actually displays and saving it as WebP or JPEG can make it far lighter.",
          "Upload limits: administrative portals, job applications and some email services cap the size of attachments. Lowering the quality a little or reducing the width is usually enough to get under the limit.",
          "Screenshots: a screenshot saved as PNG can be heavy. If it contains mostly text and flat colors, try WebP at high quality and compare; if fine text becomes blurry, keep PNG.",
          "Sharing photos privately: re-encoding removes EXIF data such as the GPS coordinates where the photo was taken and the camera model.",
          "Format conversion: turn a PNG photo into a JPEG or WebP, or a WebP into a JPEG for software that does not open WebP files.",
        ],
      },
      {
        heading: "How it works technically",
        paragraphs: [
          "The tool relies on features built into your browser. The file is decoded with createImageBitmap, drawn onto a canvas at the target dimensions, then exported with canvas.toBlob in the format and quality you selected. JPEG and WebP are lossy formats: the encoder discards details the eye is less likely to notice, and the quality setting controls how aggressive it is. PNG is lossless: it compresses the pixel data without throwing any of it away, so its size depends on the content of the image rather than on a quality setting.",
          "Because the image is redrawn from its pixels, the original metadata is not copied to the new file. That means EXIF fields such as GPS location, date and camera information are removed. It also has side effects worth knowing: the orientation stored in the metadata is applied to the pixels so the image appears the right way up, and embedded color profiles may be converted to sRGB, which can slightly change the colors of photos shot in a wide-gamut space.",
          "The exact output depends on the encoder of your browser, so the same settings can give slightly different sizes in Chrome, Firefox or Safari.",
        ],
      },
      {
        heading: "Privacy: the file stays on your device",
        paragraphs: [
          "Nothing is uploaded. Decoding, resizing and re-encoding all happen locally in your browser tab, and the compressed file is created in memory before you download it. You can use the tool for personal photos, scans of documents or unpublished visuals without sending them to a third-party server. Closing the tab discards everything.",
        ],
      },
      {
        heading: "Limits and practical tips",
        list: [
          "Sometimes the result is larger than the original, typically when a file that was already well optimized is re-encoded at high quality, or when a photo is converted to PNG. The tool warns you in that case; keep the original, or try another format or a lower quality.",
          "Converting a transparent PNG to JPEG fills the transparent areas with white, since JPEG has no transparency. Choose WebP or PNG to keep it.",
          "Animated GIF or WebP files lose their animation: only the first frame is kept.",
          "Images are processed one at a time, with a maximum of 20 MB per file.",
          "Avoid compressing the same JPEG over and over: each lossy pass adds a little more degradation. Start from the best original you have.",
          "For photos, a quality between roughly 70 and 85 is a reasonable starting point. Lower values save more but can show blocky areas and halos around edges; always check with the comparison slider.",
        ],
      },
    ],
    faq: [
      {
        q: "Are my images uploaded to a server?",
        a: "No. The whole process runs in your browser using its built-in image functions. The file never leaves your device.",
      },
      {
        q: "Which format gives the smallest file?",
        a: "For photos, WebP is usually smaller than JPEG at similar visual quality, and both are much smaller than PNG. For flat graphics or screenshots, results vary, so try a couple of formats and compare the sizes shown.",
      },
      {
        q: "Why does the quality slider do nothing when I choose PNG?",
        a: "PNG is a lossless format, so there is no quality trade-off to adjust. To make a PNG smaller with this tool, reduce its width or switch to WebP or JPEG.",
      },
      {
        q: "Why is my compressed image bigger than the original?",
        a: "The original may already have been compressed efficiently, or the chosen format may not suit the content, for example a photo saved as PNG. The tool flags this; lower the quality, change format, or simply keep the original.",
      },
      {
        q: "Does compression remove the location data from my photos?",
        a: "Yes. Re-encoding through the canvas does not copy EXIF metadata, so GPS coordinates, camera model and capture date are not present in the downloaded file.",
      },
      {
        q: "Will my transparent background be kept?",
        a: "With WebP or PNG output, yes. With JPEG output, transparent areas become white because the JPEG format cannot store transparency.",
      },
      {
        q: "Can I compress several images at once?",
        a: "Not at the moment. The tool handles one image at a time, up to 20 MB, which keeps the before/after comparison clear for each file.",
      },
      {
        q: "Why do the colors look slightly different after compression?",
        a: "If the original contained a color profile other than sRGB, the browser may convert it to sRGB when redrawing the image. Strong compression can also shift subtle gradients. Raising the quality usually reduces the difference.",
      },
    ],
  },
  fr: {
    title: "Compresseur d'images",
    metaTitle: "Compresser une image JPG, PNG ou WebP | Toolvance",
    metaDescription:
      "Allégez vos images dans le navigateur : conversion en JPEG, WebP ou PNG, réglage de la qualité, largeur maximale et comparaison avant/après. Aucun envoi.",
    tagline:
      "Réduisez le poids d'une image JPG, PNG ou WebP, changez son format et comparez le résultat, sans que le fichier quitte votre appareil.",
    sections: [
      {
        heading: "À quoi sert ce compresseur d'images",
        paragraphs: [
          "Cet outil traite une image à la fois (JPG, PNG ou WebP, jusqu'à 20 Mo), la réencode selon vos réglages et vous indique le gain obtenu. Vous choisissez le format de sortie (JPEG, WebP ou PNG), un niveau de qualité de 10 à 100 et, si besoin, une largeur maximale pour réduire proportionnellement une photo trop grande. Un curseur avant/après permet de vérifier si la compression se voit avant de télécharger quoi que ce soit.",
          "Il rendra service à ceux qui publient des images sur le web et veulent des pages plus légères, à quiconque doit faire passer une photo sous la limite de taille d'un formulaire ou d'une messagerie, et à ceux qui souhaitent simplement retirer les métadonnées qu'un téléphone ajoute à ses clichés avant de les partager.",
        ],
      },
      {
        heading: "Compresser une image, étape par étape",
        ordered: true,
        list: [
          "Glissez-déposez un fichier JPG, PNG ou WebP dans la zone prévue, ou cliquez pour ouvrir le sélecteur de fichiers.",
          "Choisissez le format de sortie. Le WebP donne en général les fichiers les plus légers, le JPEG reste le plus compatible pour les photos et le PNG conserve chaque pixel à l'identique.",
          "Réglez le curseur de qualité. Il ne s'applique qu'au JPEG et au WebP ; en sortie PNG, ce réglage est sans effet, comme la page le signale.",
          "Si l'image est plus grande que nécessaire, indiquez une largeur maximale en pixels. La hauteur s'ajuste automatiquement pour respecter les proportions, et une image plus petite n'est jamais agrandie.",
          "Faites glisser le curseur de comparaison sur l'image pour examiner les zones sensibles : peau, dégradés de ciel, texte, contours nets.",
          "Consultez le poids d'origine, le poids compressé et le pourcentage économisé, puis téléchargez le résultat.",
        ],
      },
      {
        heading: "Dans quels cas l'utiliser",
        list: [
          "Articles de blog et fiches produits : une photo sortie d'un appareil ou d'un smartphone fait souvent plusieurs milliers de pixels de large et plusieurs mégaoctets. La ramener à la largeur réellement affichée par votre mise en page et l'enregistrer en WebP ou en JPEG l'allège considérablement.",
          "Limites de taille : portails administratifs, candidatures en ligne et certaines messageries plafonnent le poids des pièces jointes. Baisser un peu la qualité ou réduire la largeur suffit généralement.",
          "Captures d'écran : enregistrée en PNG, une capture peut peser lourd. Si elle contient surtout du texte et des aplats, essayez le WebP en haute qualité et comparez ; si les petits caractères deviennent flous, gardez le PNG.",
          "Partage de photos personnelles : le réencodage supprime les données EXIF, comme les coordonnées GPS du lieu de prise de vue ou le modèle de l'appareil.",
          "Conversion de format : transformez une photo PNG en JPEG ou en WebP, ou un WebP en JPEG pour un logiciel qui ne lit pas le WebP.",
        ],
      },
      {
        heading: "Le fonctionnement technique",
        paragraphs: [
          "L'outil s'appuie sur des fonctions intégrées à votre navigateur. Le fichier est décodé avec createImageBitmap, dessiné sur un canvas aux dimensions cibles, puis exporté avec canvas.toBlob dans le format et la qualité choisis. JPEG et WebP sont des formats avec perte : l'encodeur supprime des détails que l'œil remarque peu, et le réglage de qualité détermine jusqu'où il va. Le PNG est sans perte : il compresse les pixels sans en sacrifier aucun, et son poids dépend du contenu de l'image plutôt que d'un niveau de qualité.",
          "Comme l'image est redessinée à partir de ses pixels, les métadonnées d'origine ne sont pas recopiées. Les champs EXIF (position GPS, date, informations sur l'appareil) disparaissent donc du nouveau fichier. Cela entraîne aussi deux effets à connaître : l'orientation indiquée dans les métadonnées est appliquée directement aux pixels, pour que l'image s'affiche dans le bon sens, et un éventuel profil colorimétrique peut être converti en sRGB, ce qui modifie parfois légèrement les couleurs des photos prises dans un espace colorimétrique étendu.",
          "Le résultat exact dépend de l'encodeur de votre navigateur : les mêmes réglages peuvent donner des poids un peu différents dans Chrome, Firefox ou Safari.",
        ],
      },
      {
        heading: "Confidentialité : le fichier reste sur votre appareil",
        paragraphs: [
          "Rien n'est envoyé en ligne. Le décodage, le redimensionnement et le réencodage se font localement dans l'onglet de votre navigateur, et le fichier compressé est créé en mémoire avant le téléchargement. Vous pouvez donc traiter des photos personnelles, des documents numérisés ou des visuels confidentiels sans les confier à un serveur tiers. Fermer l'onglet efface tout.",
        ],
      },
      {
        heading: "Limites et conseils pratiques",
        list: [
          "Il arrive que le résultat soit plus lourd que l'original, notamment quand un fichier déjà bien optimisé est réencodé en haute qualité, ou qu'une photo est convertie en PNG. L'outil vous en avertit : conservez l'original, ou essayez un autre format ou une qualité plus basse.",
          "Convertir un PNG transparent en JPEG remplit les zones transparentes de blanc, car le JPEG ne gère pas la transparence. Choisissez le WebP ou le PNG pour la conserver.",
          "Les GIF ou WebP animés perdent leur animation : seule la première image est conservée.",
          "Les images sont traitées une par une, dans la limite de 20 Mo par fichier.",
          "Évitez de recompresser plusieurs fois le même JPEG : chaque passage avec perte dégrade un peu plus l'image. Partez toujours de l'original le plus propre possible.",
          "Pour une photo, une qualité comprise entre 70 et 85 environ constitue un bon point de départ. En dessous, le gain augmente mais des blocs et des halos peuvent apparaître autour des contours : vérifiez toujours avec le curseur de comparaison.",
        ],
      },
    ],
    faq: [
      {
        q: "Mes images sont-elles envoyées sur un serveur ?",
        a: "Non. Tout le traitement se fait dans votre navigateur grâce à ses fonctions d'image intégrées. Le fichier ne quitte jamais votre appareil.",
      },
      {
        q: "Quel format donne le fichier le plus léger ?",
        a: "Pour une photo, le WebP est généralement plus léger que le JPEG à qualité visuelle comparable, et tous deux sont bien plus légers que le PNG. Pour un graphisme en aplats ou une capture d'écran, les résultats varient : testez deux formats et comparez les poids affichés.",
      },
      {
        q: "Pourquoi le curseur de qualité n'a-t-il aucun effet en PNG ?",
        a: "Le PNG est un format sans perte : il n'y a pas de compromis qualité/poids à régler. Pour alléger un PNG avec cet outil, réduisez sa largeur ou passez au WebP ou au JPEG.",
      },
      {
        q: "Pourquoi mon image compressée est-elle plus lourde que l'originale ?",
        a: "L'original était peut-être déjà très bien compressé, ou le format choisi ne convient pas au contenu, par exemple une photo enregistrée en PNG. L'outil le signale : baissez la qualité, changez de format ou gardez simplement l'original.",
      },
      {
        q: "La compression supprime-t-elle la localisation de mes photos ?",
        a: "Oui. Le réencodage via le canvas ne recopie pas les métadonnées EXIF : coordonnées GPS, modèle d'appareil et date de prise de vue sont absents du fichier téléchargé.",
      },
      {
        q: "La transparence de mon image sera-t-elle conservée ?",
        a: "Oui en sortie WebP ou PNG. En sortie JPEG, les zones transparentes deviennent blanches, car ce format ne sait pas stocker la transparence.",
      },
      {
        q: "Puis-je compresser plusieurs images d'un coup ?",
        a: "Pas pour l'instant. L'outil traite une image à la fois, jusqu'à 20 Mo, ce qui permet une comparaison avant/après claire pour chaque fichier.",
      },
      {
        q: "Pourquoi les couleurs changent-elles légèrement après compression ?",
        a: "Si l'original contenait un profil colorimétrique autre que sRGB, le navigateur peut le convertir en sRGB en redessinant l'image. Une compression forte peut aussi altérer les dégradés subtils. Augmenter la qualité réduit généralement l'écart.",
      },
    ],
  },
};
