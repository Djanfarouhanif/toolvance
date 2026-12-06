import { GuideContent, Lang } from '../types';

export const imageToPdfGuide: Record<Lang, GuideContent> = {
  en: {
    slug: `how-to-convert-images-to-pdf`,
    title: `How to Convert Images (JPG, PNG) to PDF on Any Device`,
    metaTitle: `How to Convert JPG and PNG Images to PDF | Toolvance`,
    metaDescription: `Turn photos, scans and screenshots into one PDF on Windows, Mac, iPhone, Android or Linux, with tips on order, orientation, size and print quality.`,
    publishedAt: `2026-12-04`,
    summary: `The simplest ways to turn photos, scans and screenshots into a single PDF on every device, and how to get a document that is readable, upright and light enough to send.`,
    intro: [
      `Forms and administrations rarely accept a handful of loose photos: they ask for one PDF. You may need to send the two sides of an ID card, receipts for an expense claim, handwritten homework, or a signed form photographed on a desk. Converting images to PDF takes a minute, as long as you pick the right method for your device and check a few details before sending.`,
      `This guide covers a method that works everywhere, the tools already built into Windows, macOS, iPhone, Android and Linux, and the checklist that avoids a rejected file: order, orientation, weight and readability.`,
    ],
    sections: [
      {
        heading: `Method 1: in your browser, on any device`,
        paragraphs: [
          `The Toolvance Image to PDF tool works the same on a computer or a phone, with nothing to install. The images are processed inside your browser and are never uploaded, which matters for photos of identity documents, payslips or medical papers.`,
        ],
        ordered: true,
        list: [
          `Open the Image to PDF tool and drop your JPG, PNG or WebP images on it, or tap to choose them.`,
          `Put the images in order with the arrows: the first image becomes page 1.`,
          `Choose the page size: A4 or US Letter for printing and official forms, or Same as the image for on-screen reading without white borders.`,
          `Choose a margin, then click Create PDF. Check the pages in the preview, then click Download.`,
        ],
      },
      {
        heading: `On Windows: print to PDF`,
        paragraphs: [
          `Windows can turn images into a PDF with its built-in virtual printer. In File Explorer, select the images, right-click and choose Print (on Windows 11, it may be under Show more options). In the print window, choose Microsoft Print to PDF as the printer, pick a layout, then save the file. The images are printed in the order Windows lists them, so rename them first, for example 01, 02, 03, if the order matters.`,
        ],
      },
      {
        heading: `On a Mac: Preview`,
        paragraphs: [
          `Select the images in the Finder and open them together in Preview. In the thumbnail sidebar, drag them into the right order, select them all, then use File, then Print, and choose Save as PDF in the PDF menu at the bottom of the window. This creates one PDF with one image per page.`,
        ],
      },
      {
        heading: `On iPhone and Android`,
        paragraphs: [
          `On an iPhone, the Files app can create a PDF: save the photos to Files, tap Select, choose the images, then tap the More button and Create PDF. To photograph paper documents, the Notes app can also scan them straight into a PDF, with automatic cropping.`,
          `On Android, many devices can save a picture as a PDF through the print menu: open the image, choose Print in the menu, then select Save as PDF as the printer. The exact wording depends on the manufacturer and the gallery app, and combining several images in one PDF is not always offered; the browser method works on every phone.`,
        ],
      },
      {
        heading: `On Linux and in the command line`,
        paragraphs: [
          `The free img2pdf tool, available in most Linux distributions, puts JPG and PNG images into a PDF without recompressing them: img2pdf page1.jpg page2.jpg -o document.pdf. ImageMagick can also do it, but it re-encodes the images by default, which can reduce quality or increase the file size.`,
        ],
      },
      {
        heading: `Before you send: the checklist`,
        list: [
          `Order: check that page 1 is the right image, for example the front of an ID card before the back.`,
          `Orientation: phones often store photos sideways with a tag that says how to display them. Not every tool reads that tag, so open the PDF and check every page. The Toolvance tool reads it and straightens the photos; if a page is still sideways, a rotate tool fixes it in seconds.`,
          `Weight: a recent phone photo often weighs 3 to 5 MB, and the PDF weighs roughly the sum of its images. Ten photos can easily exceed the limit of an upload form. Compress or resize the images first; about 2,000 pixels on the longest side is usually plenty for a document read on screen.`,
          `Print quality: for a full A4 page printed at 300 pixels per inch, an image needs about 2,480 × 3,508 pixels. Around 150 pixels per inch, about half that size, is generally enough for readable text on documents.`,
          `Readability: photograph documents flat, in good light, without shadows, filling the frame. A crooked, dark photo stays crooked and dark in the PDF.`,
          `Text is not searchable: an image in a PDF remains a picture. To select or search the text, you need a tool with text recognition (OCR), which a simple conversion does not perform.`,
          `iPhone HEIC photos: many tools, including the Toolvance converter, do not accept HEIC. Photos shared by email or exported to Files are often converted to JPG automatically; otherwise, set the camera format to Most Compatible in the iPhone settings.`,
        ],
      },
    ],
    relatedTool: 'image-to-pdf',
  },
  fr: {
    slug: `convertir-images-en-pdf`,
    title: `Comment convertir des images (JPG, PNG) en PDF sur tous les appareils`,
    metaTitle: `Convertir des images JPG et PNG en PDF : le guide | Toolvance`,
    metaDescription: `Transformez photos, scans et captures d'écran en un seul PDF sur Windows, Mac, iPhone, Android ou Linux, avec des conseils d'ordre, d'orientation et de poids.`,
    publishedAt: `2026-12-04`,
    summary: `Les façons les plus simples de transformer photos, scans et captures d'écran en un seul PDF sur chaque appareil, et comment obtenir un document lisible, dans le bon sens et assez léger pour être envoyé.`,
    intro: [
      `Les formulaires et les administrations acceptent rarement une poignée de photos en vrac : ils demandent un PDF. Vous devez peut-être envoyer le recto et le verso d'une pièce d'identité, des justificatifs pour une note de frais, un devoir manuscrit ou un formulaire signé photographié sur un bureau. Convertir des images en PDF prend une minute, à condition de choisir la bonne méthode pour votre appareil et de vérifier quelques détails avant l'envoi.`,
      `Ce guide présente une méthode qui fonctionne partout, les outils déjà intégrés à Windows, macOS, iPhone, Android et Linux, et la liste de vérification qui évite un fichier refusé : ordre, orientation, poids et lisibilité.`,
    ],
    sections: [
      {
        heading: `Méthode 1 : dans le navigateur, sur tous les appareils`,
        paragraphs: [
          `L'outil Image en PDF de Toolvance fonctionne de la même façon sur ordinateur et sur téléphone, sans rien installer. Les images sont traitées dans votre navigateur et ne sont jamais envoyées, ce qui compte pour des photos de pièces d'identité, de fiches de paie ou de documents médicaux.`,
        ],
        ordered: true,
        list: [
          `Ouvrez l'outil Image en PDF et déposez-y vos images JPG, PNG ou WebP, ou touchez la zone pour les choisir.`,
          `Mettez les images dans l'ordre avec les flèches : la première image devient la page 1.`,
          `Choisissez le format de page : A4 ou US Letter pour l'impression et les formulaires officiels, ou Taille de l'image pour une lecture à l'écran sans bordures blanches.`,
          `Choisissez une marge, puis cliquez sur Créer le PDF. Vérifiez les pages dans l'aperçu, puis cliquez sur Télécharger.`,
        ],
      },
      {
        heading: `Sur Windows : imprimer en PDF`,
        paragraphs: [
          `Windows sait transformer des images en PDF grâce à son imprimante virtuelle intégrée. Dans l'Explorateur de fichiers, sélectionnez les images, faites un clic droit et choisissez Imprimer (sous Windows 11, l'option peut se trouver dans Afficher plus d'options). Dans la fenêtre d'impression, choisissez Microsoft Print to PDF comme imprimante, sélectionnez une mise en page, puis enregistrez le fichier. Les images sont imprimées dans l'ordre où Windows les liste : renommez-les d'abord, par exemple 01, 02, 03, si l'ordre compte.`,
        ],
      },
      {
        heading: `Sur Mac : Aperçu`,
        paragraphs: [
          `Sélectionnez les images dans le Finder et ouvrez-les ensemble dans Aperçu. Dans la barre des vignettes, faites-les glisser dans le bon ordre, sélectionnez-les toutes, puis utilisez Fichier, Imprimer, et choisissez Enregistrer au format PDF dans le menu PDF en bas de la fenêtre. Vous obtenez un seul PDF avec une image par page.`,
        ],
      },
      {
        heading: `Sur iPhone et Android`,
        paragraphs: [
          `Sur iPhone, l'application Fichiers sait créer un PDF : enregistrez les photos dans Fichiers, touchez Sélectionner, choisissez les images, puis touchez le bouton Plus et Créer un PDF. Pour photographier des documents papier, l'application Notes peut aussi les numériser directement en PDF, avec recadrage automatique.`,
          `Sur Android, beaucoup d'appareils permettent d'enregistrer une image en PDF par le menu d'impression : ouvrez l'image, choisissez Imprimer dans le menu, puis sélectionnez Enregistrer au format PDF comme imprimante. Les intitulés varient selon le fabricant et l'application de galerie, et l'assemblage de plusieurs images dans un même PDF n'est pas toujours proposé ; la méthode du navigateur fonctionne sur tous les téléphones.`,
        ],
      },
      {
        heading: `Sur Linux et en ligne de commande`,
        paragraphs: [
          `L'outil gratuit img2pdf, disponible dans la plupart des distributions Linux, place des images JPG et PNG dans un PDF sans les recompresser : img2pdf page1.jpg page2.jpg -o document.pdf. ImageMagick sait aussi le faire, mais il réencode les images par défaut, ce qui peut réduire la qualité ou alourdir le fichier.`,
        ],
      },
      {
        heading: `Avant d'envoyer : la liste de vérification`,
        list: [
          `Ordre : vérifiez que la page 1 est la bonne image, par exemple le recto d'une carte d'identité avant le verso.`,
          `Orientation : les téléphones enregistrent souvent les photos couchées, avec une indication du sens d'affichage. Tous les outils ne la lisent pas : ouvrez le PDF et contrôlez chaque page. L'outil de Toolvance lit cette indication et redresse les photos ; si une page reste couchée, un outil de rotation la corrige en quelques secondes.`,
          `Poids : une photo de téléphone récent pèse souvent 3 à 5 Mo, et le PDF pèse à peu près la somme de ses images. Dix photos dépassent facilement la limite d'un formulaire en ligne. Compressez ou redimensionnez d'abord les images ; environ 2 000 pixels sur le plus grand côté suffisent généralement pour un document lu à l'écran.`,
          `Qualité d'impression : pour une page A4 entière imprimée à 300 pixels par pouce, une image doit mesurer environ 2 480 × 3 508 pixels. Autour de 150 pixels par pouce, soit environ la moitié, le texte d'un document reste généralement bien lisible.`,
          `Lisibilité : photographiez les documents bien à plat, sous une bonne lumière, sans ombre, en remplissant le cadre. Une photo penchée et sombre le restera dans le PDF.`,
          `Texte non recherchable : une image dans un PDF reste une image. Pour sélectionner ou rechercher le texte, il faut un outil de reconnaissance de caractères (OCR), ce que ne fait pas une simple conversion.`,
          `Photos HEIC de l'iPhone : beaucoup d'outils, dont le convertisseur de Toolvance, n'acceptent pas le HEIC. Les photos partagées par e-mail ou exportées dans Fichiers sont souvent converties en JPG automatiquement ; sinon, réglez le format de l'appareil photo sur Le plus compatible dans les réglages de l'iPhone.`,
        ],
      },
    ],
    relatedTool: 'image-to-pdf',
  },
};
