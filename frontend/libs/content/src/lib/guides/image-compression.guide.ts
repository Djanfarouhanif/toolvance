import { GuideContent, Lang } from '../types';

export const imageCompressionGuide: Record<Lang, GuideContent> = {
  en: {
    slug: "how-to-reduce-image-size-for-website",
    title: "How to Reduce Image Size for a Website Without Visible Quality Loss",
    metaTitle: "How to Reduce Image Size for a Website | Toolvance",
    metaDescription:
      "Make web images lighter: choose JPEG, PNG or WebP, resize to display size, pick a quality setting, strip metadata and improve loading speed and LCP.",
    publishedAt: "2026-11-30",
    summary:
      "A step-by-step method to make website images lighter: pick the right format, resize before compressing, choose sensible quality settings and remove metadata.",
    intro: [
      "Images are often the heaviest part of a web page. A single photo copied straight from a phone or a camera can weigh more than all the text, styles and scripts of the page combined, and the visitor pays for it in waiting time and, on mobile, in data.",
      "The good news is that most of that weight can usually be removed without anyone noticing a difference on screen. It comes down to four decisions, taken in the right order: which format to use, what dimensions the image really needs, how much lossy compression to apply, and whether to keep the metadata. This guide explains each of them, then why it matters for loading speed and Core Web Vitals.",
    ],
    sections: [
      {
        heading: "Choose the right format: JPEG, PNG or WebP",
        paragraphs: [
          "The format determines how the image is compressed, so it has a large effect on the final size. Picking the wrong one can make a file several times heavier than necessary.",
        ],
        list: [
          "JPEG is designed for photographs and images with smooth gradients. Its lossy compression is very efficient on that kind of content, and every browser, email client and image editor supports it. It does not support transparency.",
          "PNG is lossless and supports transparency. It shines on logos, icons, diagrams, and screenshots with large flat areas and sharp text, but it is a poor choice for photographs, which usually end up much heavier than as JPEG.",
          "WebP supports both lossy and lossless compression as well as transparency. For photos, it generally produces smaller files than JPEG at a similar visual quality, and it is supported by all current major browsers. It is a sensible default for website images, while JPEG remains useful when a file must open in older software.",
        ],
      },
      {
        heading: "Resize to the display size before compressing",
        paragraphs: [
          "This is the step that often saves the most, and the one most often skipped. A recent phone takes photos several thousand pixels wide. If your blog layout shows images in a column about 800 pixels wide, the browser downloads every extra pixel and then throws it away when it scales the image down. No quality setting can compensate for an image that is several times larger than it is displayed.",
          "Find the largest width at which the image actually appears in your layout, for example by inspecting it in your browser's developer tools. To keep images crisp on high-density screens such as recent phones and laptops, many sites export at about twice the displayed width; going beyond that rarely brings a visible benefit. If you build pages yourself, the srcset attribute lets the browser choose between several sizes depending on the screen.",
          "Resize first, then compress. Downscaling also reduces visible artefacts, so a resized image often tolerates a slightly lower quality setting.",
        ],
      },
      {
        heading: "Lossy or lossless, and which quality setting",
        paragraphs: [
          "Lossless compression, as in PNG, rewrites the data more efficiently but keeps every pixel identical. Lossy compression, as in JPEG and lossy WebP, discards details the eye is unlikely to notice: fine texture, subtle color variations in busy areas. The quality setting controls how far the encoder goes.",
          "There is no universal best value, because the result depends on the image and on the encoder. Still, some starting points work well for photos. For JPEG, a quality between about 70 and 85 usually looks very close to the original while being much lighter than the maximum setting. For WebP, a similar range, often slightly lower, gives comparable results. Above roughly 90, files grow quickly for gains that are hard to see; below about 60, artefacts start to appear.",
          "Always judge with your eyes, zoomed to 100%. Look at the areas that reveal compression first: skies and other smooth gradients, which can show banding; edges around text and objects, which can show halos; and faces and skin. If those look fine, try a slightly lower value; if they do not, go back up. Avoid saving the same JPEG repeatedly, since each lossy pass adds degradation: always start from the best original you have.",
        ],
      },
      {
        heading: "Remove the metadata you do not need",
        paragraphs: [
          "Photos from phones and cameras carry EXIF metadata: date and time, camera model, lens settings and often the exact GPS coordinates where the picture was taken. On a website, this information adds bytes without helping the visitor, and the location data in particular can reveal more than you intended, such as where you live.",
          "Many tools strip metadata when they re-encode an image. Keep in mind two side effects: the orientation flag stored in the metadata must be applied to the pixels so the image does not appear rotated, and embedded color profiles may be converted to sRGB, which is the standard color space for the web. For the vast majority of web images, that is exactly what you want.",
        ],
      },
      {
        heading: "Why page weight matters for speed and Core Web Vitals",
        paragraphs: [
          "Every kilobyte has to travel over the network before it can be shown. On a fast office connection a heavy image may go unnoticed, but on a mobile connection in a train or in an area with weak coverage, it is the difference between a page that appears immediately and one that stays blank for a long time.",
          "Google measures part of the loading experience through Core Web Vitals. One of them, Largest Contentful Paint (LCP), records when the largest element visible in the viewport finishes rendering. On many pages that element is an image: a hero banner, a product photo, the cover of an article. Google considers an LCP of 2.5 seconds or less as good. A lighter LCP image downloads faster, so it is one of the most direct levers you have on this metric. Core Web Vitals are one of many signals Google uses, so lighter images will not guarantee a ranking, but they make the page genuinely faster for real visitors.",
          "Compression is only part of the picture. Also give images explicit width and height attributes so the layout does not jump while they load, lazy-load images that are below the fold, and do not lazy-load the main image at the top of the page.",
        ],
      },
      {
        heading: "A quick workflow to apply to every image",
        list: [
          "Start from the original, highest-quality file.",
          "Decide the format: WebP or JPEG for photos, PNG or WebP for graphics that need sharp edges or transparency.",
          "Resize to the largest displayed width, or about twice that for high-density screens.",
          "Set the quality, starting around 75 to 80 for photos, and compare before and after at full size.",
          "Make sure metadata is removed, especially location data.",
          "Check the final size and keep the original if the new file is not actually smaller.",
        ],
      },
    ],
    relatedTool: "image-compressor",
  },
  fr: {
    slug: "reduire-poids-image-site-web",
    title: "Réduire le poids d'une image pour un site web sans perte visible",
    metaTitle: "Réduire le poids d'une image pour le web | Toolvance",
    metaDescription:
      "Allégez vos images web : choisir entre JPEG, PNG et WebP, redimensionner, régler la qualité, supprimer les métadonnées et accélérer le chargement (LCP).",
    publishedAt: "2026-11-30",
    summary:
      "Une méthode pas à pas pour alléger les images d'un site : choisir le bon format, redimensionner avant de compresser, régler la qualité et supprimer les métadonnées.",
    intro: [
      "Les images représentent souvent la plus grosse part du poids d'une page web. Une seule photo copiée telle quelle depuis un smartphone ou un appareil photo peut peser plus lourd que l'ensemble du texte, des styles et des scripts de la page. C'est le visiteur qui en fait les frais, en temps d'attente et, sur mobile, en consommation de données.",
      "Bonne nouvelle : l'essentiel de ce poids peut généralement être supprimé sans que personne ne voie la différence à l'écran. Tout se joue sur quatre décisions, à prendre dans le bon ordre : le format, les dimensions réellement nécessaires, le niveau de compression avec perte et le sort des métadonnées. Ce guide détaille chacune d'elles, puis explique pourquoi cela compte pour la vitesse de chargement et les Core Web Vitals.",
    ],
    sections: [
      {
        heading: "Choisir le bon format : JPEG, PNG ou WebP",
        paragraphs: [
          "Le format détermine la manière dont l'image est compressée ; il pèse donc lourd sur la taille finale. Un mauvais choix peut rendre un fichier plusieurs fois plus volumineux que nécessaire.",
        ],
        list: [
          "Le JPEG est conçu pour les photographies et les images aux dégradés doux. Sa compression avec perte est très efficace sur ce type de contenu, et tous les navigateurs, clients e-mail et logiciels d'image le lisent. Il ne gère pas la transparence.",
          "Le PNG est sans perte et gère la transparence. Il excelle pour les logos, les icônes, les schémas et les captures d'écran composées d'aplats et de texte net, mais il convient mal aux photos, qui deviennent en général bien plus lourdes qu'en JPEG.",
          "Le WebP propose à la fois une compression avec et sans perte, ainsi que la transparence. Pour une photo, il donne généralement un fichier plus léger que le JPEG à qualité visuelle comparable, et tous les grands navigateurs actuels le prennent en charge. C'est un bon choix par défaut pour un site, le JPEG restant utile quand le fichier doit s'ouvrir dans un logiciel ancien.",
        ],
      },
      {
        heading: "Redimensionner à la taille d'affichage avant de compresser",
        paragraphs: [
          "C'est souvent l'étape qui fait gagner le plus, et celle que l'on oublie le plus souvent. Un smartphone récent prend des photos de plusieurs milliers de pixels de large. Si votre blog affiche les images dans une colonne d'environ 800 pixels, le navigateur télécharge tous les pixels en trop pour les jeter aussitôt en réduisant l'image. Aucun réglage de qualité ne compense une image plusieurs fois plus grande que sa taille d'affichage.",
          "Repérez la largeur maximale à laquelle l'image apparaît réellement dans votre mise en page, par exemple grâce aux outils de développement du navigateur. Pour qu'elle reste nette sur les écrans haute densité des téléphones et ordinateurs récents, beaucoup de sites l'exportent à environ deux fois la largeur affichée ; au-delà, le bénéfice visible est rare. Si vous codez vos pages vous-même, l'attribut srcset permet au navigateur de choisir entre plusieurs tailles selon l'écran.",
          "Redimensionnez d'abord, compressez ensuite. La réduction atténue aussi les défauts visibles : une image redimensionnée supporte souvent une qualité légèrement plus basse.",
        ],
      },
      {
        heading: "Avec ou sans perte, et quel réglage de qualité",
        paragraphs: [
          "La compression sans perte, comme celle du PNG, réécrit les données plus efficacement mais conserve chaque pixel à l'identique. La compression avec perte, celle du JPEG et du WebP avec perte, supprime des détails que l'œil remarque peu : textures fines, variations de couleur subtiles dans les zones chargées. Le réglage de qualité détermine jusqu'où va l'encodeur.",
          "Il n'existe pas de valeur idéale universelle, car le résultat dépend de l'image et de l'encodeur. Certains points de départ fonctionnent toutefois bien pour les photos. En JPEG, une qualité comprise entre 70 et 85 environ reste très proche de l'original tout en étant nettement plus légère que le réglage maximal. En WebP, une plage similaire, souvent un peu plus basse, donne des résultats comparables. Au-delà de 90 environ, le poids grimpe vite pour un gain difficile à percevoir ; en dessous de 60 environ, les défauts commencent à se voir.",
          "Jugez toujours à l'œil, avec un zoom à 100 %. Observez en priorité les zones qui trahissent la compression : les ciels et autres dégradés, où des bandes peuvent apparaître ; les contours du texte et des objets, où se forment parfois des halos ; les visages et la peau. Si tout est correct, essayez une valeur un peu plus basse ; sinon, remontez. Évitez d'enregistrer plusieurs fois le même JPEG, car chaque passage avec perte dégrade un peu plus l'image : partez toujours du meilleur original disponible.",
        ],
      },
      {
        heading: "Supprimer les métadonnées inutiles",
        paragraphs: [
          "Les photos issues d'un téléphone ou d'un appareil photo contiennent des métadonnées EXIF : date et heure, modèle d'appareil, réglages de l'objectif et souvent les coordonnées GPS exactes du lieu de prise de vue. Sur un site web, ces informations ajoutent des octets sans rien apporter au visiteur, et la localisation peut en dire plus que vous ne le souhaitez, par exemple sur votre domicile.",
          "Beaucoup d'outils suppriment les métadonnées en réencodant l'image. Deux effets secondaires sont à connaître : l'orientation enregistrée dans les métadonnées doit être appliquée aux pixels pour que l'image ne s'affiche pas de travers, et un éventuel profil colorimétrique peut être converti en sRGB, l'espace colorimétrique de référence du web. Pour l'immense majorité des images destinées à un site, c'est exactement le comportement souhaité.",
        ],
      },
      {
        heading: "Pourquoi le poids des pages compte pour la vitesse et les Core Web Vitals",
        paragraphs: [
          "Chaque kilo-octet doit transiter par le réseau avant de pouvoir s'afficher. Sur une connexion rapide au bureau, une image lourde passe parfois inaperçue ; sur une connexion mobile, dans un train ou dans une zone mal couverte, elle fait la différence entre une page qui s'affiche aussitôt et une page qui reste blanche de longues secondes.",
          "Google mesure une partie de l'expérience de chargement à travers les Core Web Vitals. L'un d'eux, le Largest Contentful Paint (LCP), indique le moment où le plus grand élément visible à l'écran a fini de s'afficher. Sur de nombreuses pages, cet élément est une image : bannière d'accueil, photo produit, visuel d'article. Google considère un LCP inférieur ou égal à 2,5 secondes comme bon. Une image principale plus légère se télécharge plus vite : c'est l'un des leviers les plus directs sur cet indicateur. Les Core Web Vitals ne sont qu'un signal parmi beaucoup d'autres pour Google ; alléger vos images ne garantit donc pas un meilleur classement, mais rend la page réellement plus rapide pour vos visiteurs.",
          "La compression n'est qu'une partie du travail. Indiquez aussi la largeur et la hauteur des images pour éviter que la mise en page ne saute pendant le chargement, utilisez le chargement différé (lazy loading) pour les images situées plus bas dans la page, mais pas pour l'image principale en haut de page.",
        ],
      },
      {
        heading: "Une méthode rapide à appliquer à chaque image",
        list: [
          "Partez du fichier original, dans sa meilleure qualité.",
          "Choisissez le format : WebP ou JPEG pour les photos, PNG ou WebP pour les graphismes qui exigent des contours nets ou de la transparence.",
          "Redimensionnez à la plus grande largeur d'affichage, ou à environ deux fois cette largeur pour les écrans haute densité.",
          "Réglez la qualité, en commençant autour de 75 à 80 pour une photo, et comparez avant et après en taille réelle.",
          "Vérifiez que les métadonnées ont bien été supprimées, en particulier la localisation.",
          "Contrôlez le poids final et gardez l'original si le nouveau fichier n'est pas réellement plus léger.",
        ],
      },
    ],
    relatedTool: "image-compressor",
  },
};
