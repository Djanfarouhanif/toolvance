import { GuideContent, Lang } from '../types';

export const splitPdfGuide: Record<Lang, GuideContent> = {
  en: {
    slug: `how-to-split-a-pdf`,
    title: `How to Split a PDF or Extract Pages, on Any Device`,
    metaTitle: `How to Split a PDF and Extract Pages (Free) | Toolvance`,
    metaDescription: `Extract pages from a PDF or split it into several files on Windows, Mac, Linux or a phone: browser tool, print to PDF, Preview and command line.`,
    publishedAt: `2026-12-04`,
    summary: `The practical ways to extract a few pages from a PDF or cut it into several files, which methods keep the pages intact, and the pitfalls with page numbers and signed documents.`,
    intro: [
      `You rarely need to send a whole 80-page document. A recruiter wants one certificate, an administration asks for the page with your signature, an accountant needs a single month of statements, and an upload form refuses anything above a few megabytes. Splitting the PDF solves all of these, and it also means you share only what is needed.`,
      `This guide covers a method that works on every device, the options already available on Windows, macOS and Linux, and the details to check so that the extracted file is complete and correct.`,
    ],
    sections: [
      {
        heading: `Three different needs`,
        paragraphs: [
          `Splitting a PDF can mean three things, and it helps to know which one you want before you start.`,
        ],
        list: [
          `Extract some pages into a new file: for example pages 5 to 10 of a report, or pages 1 and 4 of a contract.`,
          `Cut a document into parts: for example a 60-page scan into three files of 20 pages, or one file per chapter.`,
          `Separate every page: one PDF per page, often to send scanned documents individually.`,
        ],
      },
      {
        heading: `Method 1: in your browser, without uploading`,
        paragraphs: [
          `The Toolvance Split PDF tool covers the three needs above on any computer or phone, with nothing to install. The file is processed in your browser and never uploaded, and pages are copied as they are, without being re-rendered or compressed.`,
        ],
        ordered: true,
        list: [
          `Open the Split PDF tool and drop your PDF on it. The number of pages is displayed.`,
          `Choose the mode: Extract pages into one PDF, One PDF per range, or One PDF per page.`,
          `Type the pages, for example 1-3, 7, 10- (a range with no end goes to the last page). In extract mode, pages are written in the order you type them, so 5, 1-4 moves page 5 to the front.`,
          `Click Split PDF and check the preview, then click Download. A single file is saved as a PDF; several files come together in a .zip archive.`,
        ],
      },
      {
        heading: `On Windows, Mac and Linux: print a page range to PDF`,
        paragraphs: [
          `Every system can extract pages by printing them to a new PDF. Open the PDF in your browser (Edge, Chrome or Firefox) or in a PDF reader, choose Print, select a PDF printer such as Microsoft Print to PDF on Windows or Save as PDF in Chrome, and enter the pages to keep, for example 5-10, in the page range field.`,
          `This method has a limit: printing re-creates the pages instead of copying them. Links, bookmarks and fillable form fields are usually lost, and depending on the printer, text may no longer be selectable or the file may become heavier. It is fine for a quick extract, less so for a document that must stay identical to the original.`,
        ],
      },
      {
        heading: `On a Mac: Preview`,
        paragraphs: [
          `In Preview, show the thumbnails with View, then Thumbnails. Select the pages you want to keep, then use File, then Print, choose Selected Pages in Sidebar, and save with Save as PDF in the PDF menu. Another approach: duplicate the file, then delete the pages you do not need in the copy with the Delete key and save it.`,
        ],
      },
      {
        heading: `In the command line`,
        paragraphs: [
          `On Linux and macOS, free tools split PDFs by copying pages without changing them, which suits large files and scripts. With qpdf, extract pages 5 to 10 with qpdf input.pdf --pages . 5-10 -- extract.pdf, and create one numbered file per page with qpdf --split-pages input.pdf page.pdf. With pdfseparate, from the poppler-utils package: pdfseparate input.pdf page-%d.pdf. In Python, the pypdf library can copy chosen pages from a PdfReader into a PdfWriter in a few lines.`,
        ],
      },
      {
        heading: `Before you send: the checklist`,
        list: [
          `Page numbers: tools count physical pages from the first page of the file, as the page counter of a PDF reader does. A cover or roman-numbered introduction shifts the numbers printed on the pages, so check the counter, not the footer.`,
          `Completeness: open the extracted file and check the first and last page. It is easy to forget an annex, the back of a two-sided scan, or the page carrying the signature.`,
          `Signed documents: an electronic signature applies to the whole original file. An extract of a digitally signed PDF no longer carries a valid signature, so send the complete original when the signature itself must be verified.`,
          `File size: each extracted file can be a little heavier than its share of the original, because shared resources such as fonts are copied into every file that uses them. For scanned documents, the size mostly comes from the images.`,
          `Protected files: password-protected or encrypted PDFs usually cannot be split. Open them with the password in a reader, save an unprotected copy, and only do this for documents you are entitled to modify.`,
          `Removing pages: to delete a few pages from a document, extract all the others. For example, to remove page 3 of a 10-page file, extract 1-2, 4-10.`,
        ],
      },
    ],
    relatedTool: 'split-pdf',
  },
  fr: {
    slug: `comment-diviser-un-pdf`,
    title: `Comment diviser un PDF ou extraire des pages, sur tous les appareils`,
    metaTitle: `Diviser un PDF et extraire des pages : le guide | Toolvance`,
    metaDescription: `Extrayez des pages d'un PDF ou découpez-le en plusieurs fichiers sur Windows, Mac, Linux ou téléphone : outil dans le navigateur, impression PDF, Aperçu.`,
    publishedAt: `2026-12-04`,
    summary: `Les méthodes concrètes pour extraire quelques pages d'un PDF ou le découper en plusieurs fichiers, celles qui gardent les pages intactes, et les pièges des numéros de page et des documents signés.`,
    intro: [
      `On a rarement besoin d'envoyer un document de 80 pages en entier. Un recruteur veut une seule attestation, une administration demande la page qui porte votre signature, un comptable a besoin d'un seul mois de relevés, et un formulaire en ligne refuse tout fichier de plus de quelques mégaoctets. Diviser le PDF règle tous ces cas, et permet au passage de ne partager que le nécessaire.`,
      `Ce guide présente une méthode qui fonctionne sur tous les appareils, les solutions déjà disponibles sur Windows, macOS et Linux, et les détails à vérifier pour que le fichier extrait soit complet et correct.`,
    ],
    sections: [
      {
        heading: `Trois besoins différents`,
        paragraphs: [
          `Diviser un PDF peut vouloir dire trois choses, et mieux vaut savoir laquelle vous voulez avant de commencer.`,
        ],
        list: [
          `Extraire certaines pages dans un nouveau fichier : par exemple les pages 5 à 10 d'un rapport, ou les pages 1 et 4 d'un contrat.`,
          `Découper un document en parties : par exemple un scan de 60 pages en trois fichiers de 20 pages, ou un fichier par chapitre.`,
          `Séparer chaque page : un PDF par page, souvent pour envoyer des documents scannés un par un.`,
        ],
      },
      {
        heading: `Méthode 1 : dans le navigateur, sans envoi`,
        paragraphs: [
          `L'outil Diviser un PDF de Toolvance couvre ces trois besoins sur n'importe quel ordinateur ou téléphone, sans rien installer. Le fichier est traité dans votre navigateur et n'est jamais envoyé, et les pages sont copiées telles quelles, sans être redessinées ni compressées.`,
        ],
        ordered: true,
        list: [
          `Ouvrez l'outil Diviser un PDF et déposez-y votre PDF. Le nombre de pages s'affiche.`,
          `Choisissez le mode : Extraire des pages dans un PDF, Un PDF par plage, ou Un PDF par page.`,
          `Indiquez les pages, par exemple 1-3, 7, 10- (une plage sans fin va jusqu'à la dernière page). En mode extraction, les pages sont écrites dans l'ordre saisi : 5, 1-4 place la page 5 en tête.`,
          `Cliquez sur Diviser le PDF et vérifiez l'aperçu, puis cliquez sur Télécharger. Un fichier unique est enregistré en PDF ; plusieurs fichiers arrivent ensemble dans une archive .zip.`,
        ],
      },
      {
        heading: `Sur Windows, Mac et Linux : imprimer une plage de pages en PDF`,
        paragraphs: [
          `Tous les systèmes permettent d'extraire des pages en les imprimant dans un nouveau PDF. Ouvrez le PDF dans votre navigateur (Edge, Chrome ou Firefox) ou dans un lecteur PDF, choisissez Imprimer, sélectionnez une imprimante PDF comme Microsoft Print to PDF sous Windows ou Enregistrer au format PDF dans Chrome, puis indiquez les pages à garder, par exemple 5-10, dans le champ des pages.`,
          `Cette méthode a une limite : l'impression recrée les pages au lieu de les copier. Les liens, les signets et les champs de formulaire sont généralement perdus, et selon l'imprimante, le texte peut ne plus être sélectionnable ou le fichier devenir plus lourd. C'est suffisant pour un extrait rapide, moins pour un document qui doit rester identique à l'original.`,
        ],
      },
      {
        heading: `Sur Mac : Aperçu`,
        paragraphs: [
          `Dans Aperçu, affichez les vignettes avec Présentation, puis Vignettes. Sélectionnez les pages à garder, puis utilisez Fichier, Imprimer, choisissez les pages sélectionnées dans la barre latérale, et enregistrez avec Enregistrer au format PDF dans le menu PDF. Autre approche : dupliquez le fichier, supprimez dans la copie les pages inutiles avec la touche Supprimer, puis enregistrez.`,
        ],
      },
      {
        heading: `En ligne de commande`,
        paragraphs: [
          `Sur Linux et macOS, des outils gratuits divisent les PDF en copiant les pages sans les modifier, ce qui convient aux gros fichiers et aux scripts. Avec qpdf, extrayez les pages 5 à 10 avec qpdf source.pdf --pages . 5-10 -- extrait.pdf, et créez un fichier numéroté par page avec qpdf --split-pages source.pdf page.pdf. Avec pdfseparate, du paquet poppler-utils : pdfseparate source.pdf page-%d.pdf. En Python, la bibliothèque pypdf permet de copier les pages choisies d'un PdfReader vers un PdfWriter en quelques lignes.`,
        ],
      },
      {
        heading: `Avant d'envoyer : la liste de vérification`,
        list: [
          `Numéros de page : les outils comptent les pages physiques à partir de la première page du fichier, comme le compteur d'un lecteur PDF. Une couverture ou une introduction numérotée en chiffres romains décale les numéros imprimés : fiez-vous au compteur, pas au pied de page.`,
          `Complétude : ouvrez le fichier extrait et vérifiez la première et la dernière page. On oublie facilement une annexe, le verso d'un scan recto verso ou la page qui porte la signature.`,
          `Documents signés : une signature électronique porte sur l'ensemble du fichier d'origine. Un extrait d'un PDF signé numériquement ne porte plus de signature valide : envoyez l'original complet quand la signature elle-même doit pouvoir être vérifiée.`,
          `Poids : chaque fichier extrait peut peser un peu plus que sa part de l'original, car les ressources partagées, comme les polices, sont copiées dans chaque fichier qui les utilise. Pour un document scanné, le poids vient surtout des images.`,
          `Fichiers protégés : les PDF protégés par un mot de passe ou chiffrés ne peuvent généralement pas être divisés. Ouvrez-les avec le mot de passe dans un lecteur, enregistrez une copie non protégée, et ne le faites que pour des documents que vous avez le droit de modifier.`,
          `Supprimer des pages : pour retirer quelques pages d'un document, extrayez toutes les autres. Par exemple, pour supprimer la page 3 d'un fichier de 10 pages, extrayez 1-2, 4-10.`,
        ],
      },
    ],
    relatedTool: 'split-pdf',
  },
};
