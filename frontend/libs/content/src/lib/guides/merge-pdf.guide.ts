import { GuideContent, Lang } from '../types';

export const mergePdfGuide: Record<Lang, GuideContent> = {
  en: {
    slug: `how-to-merge-pdf-files`,
    title: `How to Merge PDF Files Without Uploading Them`,
    metaTitle: `How to Merge PDF Files (Free, Without Uploading) | Toolvance`,
    metaDescription: `Combine several PDFs into one on Windows, Mac, Linux or a phone: browser tools, Preview, Acrobat and the command line, with privacy and file-size tips.`,
    publishedAt: `2026-12-04`,
    summary: `The practical ways to combine several PDFs into one document, which ones keep your files private, and how to avoid the usual problems with order, size and protected files.`,
    intro: [
      `Merging PDF files is one of those tasks everyone needs once in a while: an application file with a CV, a cover letter and diplomas, receipts for an expense report, or the signed pages of a contract. The operation itself is simple. The real questions are which tool to use on your device, and what happens to your documents while they are being combined.`,
      `This guide covers the main methods on Windows, Mac, Linux and phones, explains the privacy difference between online tools, and lists the checks that avoid a second attempt: page order, final size, protected files and what is lost along the way.`,
    ],
    sections: [
      {
        heading: `First, a word on privacy`,
        paragraphs: [
          `Many online PDF services work by uploading your files to their servers, processing them there and letting you download the result. That is not necessarily a problem, and serious services delete files after a while, but it means a copy of your document travels and is stored, even briefly, by a third party. For a payslip, a contract, a medical report or an ID card, that is worth thinking about.`,
          `The alternative is a tool that processes the files locally, either installed software or a web page that does the work inside your browser. In that case the document never leaves your device. Before using an online tool for a sensitive file, check its privacy policy for where processing happens and how long files are kept.`,
        ],
      },
      {
        heading: `Method 1: in your browser, without uploading`,
        paragraphs: [
          `This method works the same on Windows, Mac, Linux, Android and iPhone, with nothing to install. The Toolvance PDF merger runs entirely in the browser: the files are read from your device, combined in memory and the result is saved straight back to your device.`,
        ],
        ordered: true,
        list: [
          `Open the Merge PDF tool and drop your files on it, or click to choose them.`,
          `Check the list: each file shows its number of pages. Use the arrows to put the files in the right order, from top to bottom.`,
          `Click Merge PDF, check the preview of the pages, then click Download.`,
          `Open the result and check the page order before you send it.`,
        ],
      },
      {
        heading: `Method 2: on a Mac, with Preview`,
        paragraphs: [
          `macOS can merge PDFs without extra software, using the built-in Preview app.`,
        ],
        ordered: true,
        list: [
          `Open the first PDF in Preview and show the page thumbnails with View, then Thumbnails.`,
          `Drag the other PDF files from the Finder into the thumbnail sidebar, at the position where they should appear.`,
          `Reorder pages by dragging thumbnails if needed.`,
          `To keep the original file untouched, use File, then Export as PDF, and save the result under a new name.`,
        ],
      },
      {
        heading: `Method 3: on Windows`,
        paragraphs: [
          `Windows does not include a tool that merges existing PDF files. Printing to Microsoft Print to PDF creates a new PDF from one document at a time; it cannot combine several. You therefore need either a browser tool such as Method 1, or a PDF application.`,
          `Adobe Acrobat offers a Combine Files tool in its paid desktop versions, and Adobe also has an online version with usage limits. Other free desktop applications exist; if you install one, download it from the publisher's official site.`,
        ],
      },
      {
        heading: `Method 4: on the command line`,
        paragraphs: [
          `On Linux and macOS, two common free command-line tools can merge PDFs, which is handy for scripts or for dozens of files. With pdfunite, part of the poppler-utils package on most Linux distributions: pdfunite first.pdf second.pdf merged.pdf. With qpdf: qpdf --empty --pages first.pdf second.pdf -- merged.pdf. The output file comes last in both cases; make sure it does not have the same name as one of the inputs.`,
          `Developers can do the same in code. In Python, the pypdf library merges files with a few lines: create a PdfWriter, call append for each input file, then write the result.`,
        ],
      },
      {
        heading: `Before you send: the checklist`,
        list: [
          `Order: open the merged file and scroll through it. In an application file, the usual order is cover letter, CV, then supporting documents, unless the posting says otherwise.`,
          `Size: email services limit attachments, for example 25 MB on Gmail and 20 MB on Outlook.com, and application forms often accept much less. Merging does not shrink anything: the result weighs about the sum of the files. Scanned pages are the usual culprit; compress or resize the images before turning them into a PDF.`,
          `File name: give the result a clear name, such as lastname-firstname-application.pdf, rather than merged.pdf.`,
          `Protected files: password-protected or encrypted PDFs usually cannot be merged. Open them with the password in a PDF reader, save an unprotected copy, and only do this for documents you are entitled to modify.`,
          `What may be lost: most merge tools keep the pages exactly as they are, but bookmarks, fillable form fields and links that jump to other pages may not survive. If a form must stay fillable, send it as a separate file.`,
          `Mixed formats: A4, US Letter, portrait and landscape pages can sit in the same PDF without problem. If some pages appear sideways, fix them with a rotate tool before or after merging.`,
        ],
      },
    ],
    relatedTool: 'merge-pdf',
  },
  fr: {
    slug: `comment-fusionner-des-pdf`,
    title: `Comment fusionner des PDF sans les envoyer en ligne`,
    metaTitle: `Comment fusionner des PDF (gratuit, sans envoi) | Toolvance`,
    metaDescription: `Assembler plusieurs PDF en un seul sur Windows, Mac, Linux ou téléphone : outil dans le navigateur, Aperçu, Acrobat, ligne de commande, et conseils de poids.`,
    publishedAt: `2026-12-04`,
    summary: `Les méthodes concrètes pour assembler plusieurs PDF en un seul document, celles qui gardent vos fichiers privés, et comment éviter les problèmes d'ordre, de poids et de fichiers protégés.`,
    intro: [
      `Fusionner des PDF fait partie de ces tâches dont tout le monde a besoin un jour : un dossier de candidature avec CV, lettre de motivation et diplômes, des justificatifs pour une note de frais, ou les pages signées d'un contrat. L'opération est simple. Les vraies questions sont l'outil à utiliser sur votre appareil, et ce que deviennent vos documents pendant l'assemblage.`,
      `Ce guide présente les principales méthodes sur Windows, Mac, Linux et téléphone, explique la différence entre les outils en ligne en matière de confidentialité, et liste les vérifications qui évitent de tout recommencer : ordre des pages, poids final, fichiers protégés et éléments perdus en route.`,
    ],
    sections: [
      {
        heading: `D'abord, un mot sur la confidentialité`,
        paragraphs: [
          `Beaucoup de services PDF en ligne fonctionnent en envoyant vos fichiers sur leurs serveurs, en les traitant là-bas, puis en vous laissant télécharger le résultat. Ce n'est pas forcément un problème, et les services sérieux suppriment les fichiers après un certain temps, mais cela signifie qu'une copie de votre document circule et est conservée, même brièvement, par un tiers. Pour une fiche de paie, un contrat, un compte rendu médical ou une pièce d'identité, cela mérite réflexion.`,
          `L'alternative est un outil qui traite les fichiers localement : un logiciel installé, ou une page web qui fait le travail dans votre navigateur. Dans ce cas, le document ne quitte jamais votre appareil. Avant d'utiliser un service en ligne pour un fichier sensible, cherchez dans sa politique de confidentialité où le traitement a lieu et combien de temps les fichiers sont conservés.`,
        ],
      },
      {
        heading: `Méthode 1 : dans le navigateur, sans envoi`,
        paragraphs: [
          `Cette méthode fonctionne de la même façon sur Windows, Mac, Linux, Android et iPhone, sans rien installer. L'outil de fusion de PDF de Toolvance fonctionne entièrement dans le navigateur : les fichiers sont lus depuis votre appareil, assemblés en mémoire, et le résultat est enregistré directement sur votre appareil.`,
        ],
        ordered: true,
        list: [
          `Ouvrez l'outil Fusionner des PDF et déposez-y vos fichiers, ou cliquez pour les choisir.`,
          `Vérifiez la liste : chaque fichier affiche son nombre de pages. Utilisez les flèches pour mettre les fichiers dans le bon ordre, de haut en bas.`,
          `Cliquez sur Fusionner les PDF, vérifiez l'aperçu des pages, puis cliquez sur Télécharger.`,
          `Ouvrez le résultat et vérifiez l'ordre des pages avant de l'envoyer.`,
        ],
      },
      {
        heading: `Méthode 2 : sur Mac, avec Aperçu`,
        paragraphs: [
          `macOS sait fusionner des PDF sans logiciel supplémentaire, grâce à l'application Aperçu intégrée.`,
        ],
        ordered: true,
        list: [
          `Ouvrez le premier PDF dans Aperçu et affichez les vignettes des pages avec Présentation, puis Vignettes.`,
          `Faites glisser les autres PDF depuis le Finder dans la barre des vignettes, à l'endroit où ils doivent apparaître.`,
          `Réorganisez les pages en faisant glisser les vignettes si besoin.`,
          `Pour ne pas modifier le fichier d'origine, utilisez Fichier, puis Exporter au format PDF, et enregistrez le résultat sous un nouveau nom.`,
        ],
      },
      {
        heading: `Méthode 3 : sur Windows`,
        paragraphs: [
          `Windows ne comprend pas d'outil pour fusionner des PDF existants. L'impression vers Microsoft Print to PDF crée un nouveau PDF à partir d'un seul document à la fois ; elle ne sait pas en assembler plusieurs. Il faut donc soit un outil dans le navigateur comme la méthode 1, soit une application PDF.`,
          `Adobe Acrobat propose un outil Combiner des fichiers dans ses versions de bureau payantes, et Adobe propose aussi une version en ligne avec des limites d'utilisation. D'autres applications de bureau gratuites existent ; si vous en installez une, téléchargez-la depuis le site officiel de son éditeur.`,
        ],
      },
      {
        heading: `Méthode 4 : en ligne de commande`,
        paragraphs: [
          `Sur Linux et macOS, deux outils gratuits en ligne de commande permettent de fusionner des PDF, pratique pour un script ou pour des dizaines de fichiers. Avec pdfunite, fourni par le paquet poppler-utils sur la plupart des distributions Linux : pdfunite premier.pdf second.pdf fusion.pdf. Avec qpdf : qpdf --empty --pages premier.pdf second.pdf -- fusion.pdf. Dans les deux cas, le fichier de sortie vient en dernier ; veillez à ce qu'il ne porte pas le nom d'un des fichiers d'entrée.`,
          `Les développeurs peuvent faire de même dans leur code. En Python, la bibliothèque pypdf fusionne des fichiers en quelques lignes : créez un PdfWriter, appelez append pour chaque fichier, puis écrivez le résultat.`,
        ],
      },
      {
        heading: `Avant d'envoyer : la liste de vérification`,
        list: [
          `Ordre : ouvrez le fichier fusionné et parcourez-le. Dans un dossier de candidature, l'ordre habituel est lettre de motivation, CV, puis pièces justificatives, sauf consigne contraire de l'annonce.`,
          `Poids : les messageries limitent les pièces jointes, par exemple 25 Mo sur Gmail et 20 Mo sur Outlook.com, et les formulaires de candidature acceptent souvent beaucoup moins. La fusion ne réduit rien : le résultat pèse à peu près la somme des fichiers. Les pages scannées sont le coupable habituel ; compressez ou redimensionnez les images avant de les transformer en PDF.`,
          `Nom du fichier : donnez au résultat un nom clair, comme nom-prenom-candidature.pdf, plutôt que fusion.pdf.`,
          `Fichiers protégés : les PDF protégés par un mot de passe ou chiffrés ne peuvent généralement pas être fusionnés. Ouvrez-les avec le mot de passe dans un lecteur PDF, enregistrez une copie non protégée, et ne le faites que pour des documents que vous avez le droit de modifier.`,
          `Ce qui peut se perdre : la plupart des outils conservent les pages telles quelles, mais les signets, les champs de formulaire remplissables et les liens vers d'autres pages peuvent ne pas survivre. Si un formulaire doit rester remplissable, envoyez-le dans un fichier séparé.`,
          `Formats mélangés : des pages A4, US Letter, en portrait et en paysage peuvent cohabiter dans le même PDF sans problème. Si certaines pages apparaissent couchées, corrigez-les avec un outil de rotation avant ou après la fusion.`,
        ],
      },
    ],
    relatedTool: 'merge-pdf',
  },
};
