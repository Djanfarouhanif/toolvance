import { GuideContent, Lang } from '../types';

export const compressPdfGuide: Record<Lang, GuideContent> = {
  en: {
    slug: `how-to-compress-a-pdf`,
    title: `How to Compress a PDF: Why It Is Heavy and How to Make It Lighter`,
    metaTitle: `How to Compress a PDF and Reduce Its Size | Toolvance`,
    metaDescription: `Why some PDFs are huge and how to shrink them on Windows, Mac or Linux: Preview, Word export, Ghostscript, better scans, and checks to keep it readable.`,
    publishedAt: `2026-12-04`,
    summary: `What makes a PDF heavy, which compression methods actually work on each system, and how to get a small file from the start instead of fixing it afterwards.`,
    intro: [
      `An upload form that refuses anything above 2 MB, an email bouncing because the attachment is too large: a heavy PDF usually becomes a problem at the worst moment. Compressing it is possible, but results vary a lot from one file to another. A 30 MB scan can often drop to 3 MB, while a 2 MB text report may hardly shrink at all.`,
      `Understanding where the weight comes from is the key to choosing the right method. This guide explains it, then covers the tools available on each system, the option of producing a light file from the start, and the checks to do so that the compressed document stays readable.`,
    ],
    sections: [
      {
        heading: `Where the weight of a PDF comes from`,
        paragraphs: [
          `In the vast majority of heavy PDFs, the culprit is images. A page scanned in colour at 600 dots per inch, or a recent phone photo, holds millions of pixels, and a PDF made of twenty such pages quickly reaches tens of megabytes. Text, on the other hand, is very light: a 100-page report without images often weighs well under 1 MB.`,
          `Other causes are smaller but real: fonts embedded in full instead of only the characters used, the same logo stored again on every page, and files edited many times whose old versions are kept inside. These are what lossless optimisation removes.`,
        ],
      },
      {
        heading: `What compression actually does`,
        paragraphs: [
          `PDF compressors combine two kinds of operations. Lossless optimisation removes duplicates and unused objects, compresses internal data more tightly and keeps only the characters used from each font; the document stays identical, but the gain is usually modest. Lossy compression reduces the images: it lowers their resolution, for example to 150 dots per inch, and re-encodes them as JPEG at a lower quality. This is where large gains come from, at the cost of some image sharpness.`,
          `As a rule of thumb, around 150 dots per inch keeps scanned text readable on screen and in ordinary printing, while 72 dots per inch makes small print blurry. Choose the strongest setting that still passes the readability check described below.`,
        ],
      },
      {
        heading: `On a Mac: Preview`,
        paragraphs: [
          `Open the PDF in Preview, choose File, then Export, and in the Quartz Filter menu select Reduce File Size before saving under a new name. This built-in filter is aggressive and can make scanned pages noticeably blurry, so check the result. If it is too degraded, use one of the other methods, which let you choose the level.`,
        ],
      },
      {
        heading: `On Windows and from Office documents`,
        paragraphs: [
          `Windows has no built-in tool to compress an existing PDF. Adobe Acrobat offers it in its paid versions, and Adobe also has an online compressor with usage limits. Other free desktop applications exist; download them from the publisher's official site.`,
          `If the PDF was created from Word, the simplest fix is to export it again. When saving as PDF, Word offers an option to optimise for Minimum size (publishing online) instead of Standard, which reduces image resolution. Images inserted into the document can also be compressed with Word's Compress Pictures command before exporting.`,
        ],
      },
      {
        heading: `In the command line: Ghostscript and qpdf`,
        paragraphs: [
          `Ghostscript, free on Linux, macOS and Windows, is the reference tool for compressing PDFs with a chosen level: gs -sDEVICE=pdfwrite -dCompatibilityLevel=1.4 -dPDFSETTINGS=/ebook -dNOPAUSE -dQUIET -dBATCH -sOutputFile=small.pdf input.pdf. The /ebook preset targets about 150 dots per inch and suits most documents; /screen targets 72 dots per inch for the smallest files, and /printer 300 dots per inch for print quality.`,
          `For a lossless pass that does not touch the images, qpdf can recompress internal data and pack objects together: qpdf --recompress-flate --object-streams=generate input.pdf output.pdf. The gain is smaller but the document stays strictly identical.`,
        ],
      },
      {
        heading: `About online compressors`,
        paragraphs: [
          `Online PDF compressors usually upload your file to their servers, compress it there and let you download the result. They are convenient, but a copy of your document is handled by a third party, even briefly. For a payslip, a contract, a medical report or an identity document, check the service's privacy policy for where processing happens and how long files are kept, or prefer a local method.`,
        ],
      },
      {
        heading: `Better: make a light PDF from the start`,
        paragraphs: [
          `Compressing afterwards always costs some quality. When you create the PDF yourself, a few habits give a small file directly.`,
        ],
        list: [
          `Scanning: for text documents, 150 to 200 dots per inch in grayscale is enough; colour at 600 dots per inch is only useful for photos or archives.`,
          `Photos of documents: compress or resize the images before turning them into a PDF. About 2,000 pixels on the longest side is plenty for a page read on screen. The Toolvance image compressor does this in your browser, and the Image to PDF tool then assembles the pages.`,
          `Office documents: compress the pictures and export with the minimum size option.`,
          `Sending in parts: if a single file must stay under a strict limit and quality cannot drop further, split it into several PDFs, for example main document and annexes.`,
        ],
      },
      {
        heading: `Before you send: the checklist`,
        list: [
          `Readability: open the compressed file and zoom on the smallest text, figures, stamps and signatures. If anything becomes hard to read, use a lighter setting.`,
          `Keep the original: compression is not reversible. Save the result under a new name and keep the full-quality version.`,
          `Already compressed files: a PDF that was already optimised, or one containing mostly text, may shrink very little, and some tools can even make it slightly larger. In that case, look for the heavy element instead, usually one large image.`,
          `Signed documents: compressing a digitally signed PDF rewrites it, so the signature no longer validates. Send the original, or ask for a lighter version from the sender.`,
          `Size limits: aim for a margin below the limit of the form or email service, because some services count encoding overhead.`,
        ],
      },
    ],
    relatedTool: 'image-compressor',
  },
  fr: {
    slug: `comment-compresser-un-pdf`,
    title: `Comment compresser un PDF : pourquoi il est lourd et comment l'alléger`,
    metaTitle: `Compresser un PDF et réduire sa taille : le guide | Toolvance`,
    metaDescription: `Pourquoi certains PDF sont énormes et comment les alléger sur Windows, Mac ou Linux : Aperçu, export Word, Ghostscript, meilleurs scans et vérifications.`,
    publishedAt: `2026-12-04`,
    summary: `Ce qui rend un PDF lourd, les méthodes de compression qui fonctionnent vraiment sur chaque système, et comment obtenir un fichier léger dès le départ plutôt que de le corriger après coup.`,
    intro: [
      `Un formulaire qui refuse tout fichier de plus de 2 Mo, un e-mail renvoyé parce que la pièce jointe est trop lourde : un PDF trop gros pose généralement problème au pire moment. Le compresser est possible, mais les résultats varient beaucoup d'un fichier à l'autre. Un scan de 30 Mo peut souvent descendre à 3 Mo, alors qu'un rapport texte de 2 Mo ne diminuera presque pas.`,
      `Comprendre d'où vient le poids permet de choisir la bonne méthode. Ce guide l'explique, puis présente les outils disponibles sur chaque système, la possibilité de produire un fichier léger dès le départ, et les vérifications à faire pour que le document compressé reste lisible.`,
    ],
    sections: [
      {
        heading: `D'où vient le poids d'un PDF`,
        paragraphs: [
          `Dans la grande majorité des PDF lourds, le coupable, ce sont les images. Une page scannée en couleur à 600 points par pouce, ou une photo de téléphone récent, contient des millions de pixels, et un PDF de vingt pages de ce type atteint vite plusieurs dizaines de mégaoctets. Le texte, lui, est très léger : un rapport de 100 pages sans images pèse souvent bien moins de 1 Mo.`,
          `D'autres causes pèsent moins, mais existent : des polices intégrées en entier au lieu des seuls caractères utilisés, le même logo enregistré à nouveau sur chaque page, et des fichiers modifiés de nombreuses fois qui conservent leurs anciennes versions. C'est ce que supprime l'optimisation sans perte.`,
        ],
      },
      {
        heading: `Ce que fait réellement la compression`,
        paragraphs: [
          `Les outils de compression combinent deux types d'opérations. L'optimisation sans perte supprime les doublons et les objets inutilisés, compresse davantage les données internes et ne garde que les caractères utilisés de chaque police ; le document reste identique, mais le gain est généralement modeste. La compression avec perte réduit les images : elle baisse leur résolution, par exemple à 150 points par pouce, et les réencode en JPEG de qualité plus faible. C'est là que se font les gros gains, au prix d'un peu de netteté des images.`,
          `En règle générale, environ 150 points par pouce gardent un texte scanné lisible à l'écran et en impression courante, alors que 72 points par pouce rendent flous les petits caractères. Choisissez le réglage le plus fort qui passe encore la vérification de lisibilité décrite plus bas.`,
        ],
      },
      {
        heading: `Sur Mac : Aperçu`,
        paragraphs: [
          `Ouvrez le PDF dans Aperçu, choisissez Fichier, puis Exporter, et dans le menu Filtre Quartz sélectionnez Réduire la taille du fichier avant d'enregistrer sous un nouveau nom. Ce filtre intégré est agressif et peut rendre les pages scannées nettement floues : vérifiez le résultat. S'il est trop dégradé, utilisez une des autres méthodes, qui permettent de choisir le niveau.`,
        ],
      },
      {
        heading: `Sur Windows et depuis un document Office`,
        paragraphs: [
          `Windows ne comprend pas d'outil intégré pour compresser un PDF existant. Adobe Acrobat le propose dans ses versions payantes, et Adobe met aussi à disposition un compresseur en ligne avec des limites d'utilisation. D'autres applications de bureau gratuites existent ; téléchargez-les depuis le site officiel de leur éditeur.`,
          `Si le PDF a été créé depuis Word, le plus simple est de l'exporter à nouveau. Lors de l'enregistrement en PDF, Word propose d'optimiser pour une Taille minimale (publication en ligne) plutôt que Standard, ce qui réduit la résolution des images. Les images insérées dans le document peuvent aussi être compressées avec la commande Compresser les images de Word avant l'export.`,
        ],
      },
      {
        heading: `En ligne de commande : Ghostscript et qpdf`,
        paragraphs: [
          `Ghostscript, gratuit sous Linux, macOS et Windows, est l'outil de référence pour compresser un PDF avec un niveau choisi : gs -sDEVICE=pdfwrite -dCompatibilityLevel=1.4 -dPDFSETTINGS=/ebook -dNOPAUSE -dQUIET -dBATCH -sOutputFile=leger.pdf source.pdf. Le préréglage /ebook vise environ 150 points par pouce et convient à la plupart des documents ; /screen vise 72 points par pouce pour les fichiers les plus petits, et /printer 300 points par pouce pour une qualité d'impression.`,
          `Pour une passe sans perte qui ne touche pas aux images, qpdf peut recompresser les données internes et regrouper les objets : qpdf --recompress-flate --object-streams=generate source.pdf resultat.pdf. Le gain est plus faible, mais le document reste strictement identique.`,
        ],
      },
      {
        heading: `À propos des compresseurs en ligne`,
        paragraphs: [
          `Les compresseurs de PDF en ligne envoient généralement votre fichier sur leurs serveurs, le compressent là-bas et vous laissent télécharger le résultat. C'est pratique, mais une copie de votre document est traitée par un tiers, même brièvement. Pour une fiche de paie, un contrat, un compte rendu médical ou une pièce d'identité, cherchez dans la politique de confidentialité du service où le traitement a lieu et combien de temps les fichiers sont conservés, ou préférez une méthode locale.`,
        ],
      },
      {
        heading: `Mieux : créer un PDF léger dès le départ`,
        paragraphs: [
          `Compresser après coup coûte toujours un peu de qualité. Quand vous créez le PDF vous-même, quelques habitudes donnent directement un petit fichier.`,
        ],
        list: [
          `Numérisation : pour des documents texte, 150 à 200 points par pouce en niveaux de gris suffisent ; la couleur à 600 points par pouce n'est utile que pour des photos ou de l'archivage.`,
          `Photos de documents : compressez ou redimensionnez les images avant de les transformer en PDF. Environ 2 000 pixels sur le plus grand côté suffisent largement pour une page lue à l'écran. Le compresseur d'images de Toolvance le fait dans votre navigateur, et l'outil Image en PDF assemble ensuite les pages.`,
          `Documents Office : compressez les images et exportez avec l'option de taille minimale.`,
          `Envoi en plusieurs parties : si un fichier doit rester sous une limite stricte et que la qualité ne peut plus baisser, divisez-le en plusieurs PDF, par exemple le document principal et les annexes.`,
        ],
      },
      {
        heading: `Avant d'envoyer : la liste de vérification`,
        list: [
          `Lisibilité : ouvrez le fichier compressé et zoomez sur les plus petits caractères, les chiffres, les tampons et les signatures. Si quelque chose devient difficile à lire, choisissez un réglage plus léger.`,
          `Gardez l'original : la compression n'est pas réversible. Enregistrez le résultat sous un nouveau nom et conservez la version en pleine qualité.`,
          `Fichiers déjà compressés : un PDF déjà optimisé, ou composé surtout de texte, diminue parfois très peu, et certains outils peuvent même le rendre légèrement plus lourd. Cherchez alors l'élément lourd, généralement une grande image.`,
          `Documents signés : compresser un PDF signé numériquement le réécrit, et la signature n'est plus valide. Envoyez l'original, ou demandez une version plus légère à l'expéditeur.`,
          `Limites de taille : gardez une marge sous la limite du formulaire ou de la messagerie, car certains services comptent un surcoût d'encodage.`,
        ],
      },
    ],
    relatedTool: 'image-compressor',
  },
};
