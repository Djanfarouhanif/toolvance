import { Lang, ToolContent } from '../types';

// Shared facts, kept identical on the four PDF tool pages.
const PRIVACY_EN = `The whole operation runs in your browser with pdf-lib, an open-source PDF library loaded with the page. Your files are read from your device, processed in memory and the result is saved straight back to your device: nothing is uploaded, stored or seen by Toolvance. This matters for PDFs, which often contain CVs, contracts, payslips, bank statements or identity documents. Once the page has loaded, the tool keeps working even if your connection drops.`;
const PRIVACY_FR = `Toute l'opération se déroule dans votre navigateur avec pdf-lib, une bibliothèque PDF open source chargée avec la page. Vos fichiers sont lus depuis votre appareil, traités en mémoire, et le résultat est enregistré directement sur votre appareil : rien n'est envoyé, stocké ni consulté par Toolvance. C'est important pour des PDF qui contiennent souvent des CV, des contrats, des fiches de paie, des relevés bancaires ou des pièces d'identité. Une fois la page chargée, l'outil fonctionne même si votre connexion se coupe.`;
const PROTECTED_EN = `Password-protected and encrypted PDFs cannot be processed. Open the file in a PDF reader with the password, save an unprotected copy, then use that copy. Only remove protection from documents you are entitled to modify.`;
const PROTECTED_FR = `Les PDF protégés par un mot de passe ou chiffrés ne peuvent pas être traités. Ouvrez le fichier dans un lecteur PDF avec le mot de passe, enregistrez une copie non protégée, puis utilisez cette copie. Ne retirez la protection que des documents que vous avez le droit de modifier.`;

export const mergePdfContent: Record<Lang, ToolContent> = {
  en: {
    title: `Merge PDF`,
    metaTitle: `Merge PDF Files Online, Free and Private | Toolvance`,
    metaDescription: `Combine several PDF files into one in the order you choose. Free, no sign-up, no watermark, and your files never leave your browser.`,
    tagline: `Drop your PDF files, put them in the right order and download a single document. Nothing is uploaded.`,
    sections: [
      {
        heading: `What this tool does`,
        paragraphs: [
          `Merge PDF combines several PDF files into one document. The pages of each file are copied one after the other, in the order you choose, without being converted or recompressed: text stays selectable, images keep their quality and the page sizes are preserved, so an A4 letter and a US Letter form can sit in the same file.`,
          `Typical uses are an application file that groups a CV, a cover letter and diplomas, a set of scanned receipts for an expense report, the chapters of a report exported separately, or signed pages that need to go back into one contract.`,
        ],
      },
      {
        heading: `How to merge PDF files`,
        ordered: true,
        list: [
          `Drop your PDF files on the area above, or click to choose them. You can add more files later with the Add files button.`,
          `Check the list: each file shows its number of pages and size. Use the up and down arrows to change the order; the files are combined from top to bottom.`,
          `Remove any file you added by mistake with the cross.`,
          `Click Merge PDF. The combined document is created in a moment and its pages are shown as a preview. Check them, then click Download to save merged.pdf.`,
        ],
      },
      {
        heading: `Privacy: the files stay on your device`,
        paragraphs: [PRIVACY_EN],
      },
      {
        heading: `Limits and good to know`,
        list: [
          `Up to 30 files at once, 100 MB per file and 250 MB in total. Very large documents depend on the memory of your device; on a phone, merge in smaller batches.`,
          PROTECTED_EN,
          `The pages are kept exactly as they are, but some document-level features are not carried over: bookmarks (the outline shown in the side panel of PDF readers) are dropped, fillable form fields may no longer be fillable, and links that jump to another page of the original file may stop working.`,
          `Merging never shrinks a file: the result is roughly the sum of the inputs. To reduce the weight of scanned pages, compress the images before turning them into a PDF.`,
        ],
      },
    ],
    faq: [
      { q: `Is it free?`, a: `Yes. There is no account, no daily limit and no watermark added to your document.` },
      { q: `Are my files uploaded to a server?`, a: `No. The PDF files are read and combined by your browser. Toolvance never receives them, which you can check by disconnecting from the internet after the page has loaded: the tool still works.` },
      { q: `Will the quality of my documents change?`, a: `No. Pages are copied as they are, without conversion or compression, so text, vector graphics and images look exactly the same as in the original files.` },
      { q: `Can I merge PDF files with different page sizes?`, a: `Yes. Each page keeps its own size and orientation, so you can mix A4, US Letter, landscape and portrait pages in the same document.` },
      { q: `Why is one of my files refused?`, a: `Either it is not a real PDF (a renamed file, for example), it is damaged, or it is password-protected. The message under the list tells you which file was refused and why.` },
      { q: `Can I merge on my phone?`, a: `Yes, the tool works in mobile browsers. Large files use a lot of memory, so on a phone it is safer to merge a few files at a time.` },
    ],
  },
  fr: {
    title: `Fusionner des PDF`,
    metaTitle: `Fusionner des PDF en ligne, gratuit et privé | Toolvance`,
    metaDescription: `Assemblez plusieurs fichiers PDF en un seul, dans l'ordre de votre choix. Gratuit, sans inscription, sans filigrane, et vos fichiers ne quittent pas votre navigateur.`,
    tagline: `Déposez vos fichiers PDF, mettez-les dans le bon ordre et téléchargez un document unique. Rien n'est envoyé.`,
    sections: [
      {
        heading: `À quoi sert cet outil`,
        paragraphs: [
          `Cet outil assemble plusieurs fichiers PDF en un seul document. Les pages de chaque fichier sont copiées les unes après les autres, dans l'ordre que vous choisissez, sans conversion ni recompression : le texte reste sélectionnable, les images gardent leur qualité et chaque page conserve son format, si bien qu'une lettre A4 et un formulaire US Letter peuvent cohabiter dans le même fichier.`,
          `Usages courants : un dossier de candidature qui réunit CV, lettre de motivation et diplômes, des justificatifs scannés pour une note de frais, les chapitres d'un rapport exportés séparément, ou des pages signées à réintégrer dans un contrat.`,
        ],
      },
      {
        heading: `Fusionner des PDF, étape par étape`,
        ordered: true,
        list: [
          `Déposez vos fichiers PDF dans la zone ci-dessus, ou cliquez pour les choisir. Vous pourrez en ajouter d'autres ensuite avec le bouton Ajouter des fichiers.`,
          `Vérifiez la liste : chaque fichier affiche son nombre de pages et son poids. Utilisez les flèches pour changer l'ordre ; les fichiers sont assemblés de haut en bas.`,
          `Retirez avec la croix un fichier ajouté par erreur.`,
          `Cliquez sur Fusionner les PDF. Le document est créé en un instant et ses pages s'affichent en aperçu. Vérifiez-les, puis cliquez sur Télécharger pour enregistrer fusion.pdf.`,
        ],
      },
      {
        heading: `Confidentialité : les fichiers restent sur votre appareil`,
        paragraphs: [PRIVACY_FR],
      },
      {
        heading: `Limites et bon à savoir`,
        list: [
          `Jusqu'à 30 fichiers à la fois, 100 Mo par fichier et 250 Mo au total. Les très gros documents dépendent de la mémoire de votre appareil : sur téléphone, fusionnez par petits lots.`,
          PROTECTED_FR,
          `Les pages sont conservées telles quelles, mais certains éléments propres au document ne sont pas repris : les signets (le sommaire affiché dans le panneau latéral des lecteurs PDF) disparaissent, les champs de formulaire peuvent ne plus être remplissables, et les liens qui renvoyaient vers une autre page du fichier d'origine peuvent ne plus fonctionner.`,
          `La fusion ne réduit jamais le poids : le résultat pèse à peu près la somme des fichiers. Pour alléger des pages scannées, compressez les images avant de les transformer en PDF.`,
        ],
      },
    ],
    faq: [
      { q: `Est-ce gratuit ?`, a: `Oui. Pas de compte, pas de limite quotidienne et aucun filigrane ajouté à votre document.` },
      { q: `Mes fichiers sont-ils envoyés sur un serveur ?`, a: `Non. Les PDF sont lus et assemblés par votre navigateur. Toolvance ne les reçoit jamais, ce que vous pouvez vérifier en coupant votre connexion après le chargement de la page : l'outil fonctionne toujours.` },
      { q: `La qualité de mes documents va-t-elle changer ?`, a: `Non. Les pages sont copiées telles quelles, sans conversion ni compression : le texte, les graphiques vectoriels et les images restent identiques aux fichiers d'origine.` },
      { q: `Puis-je fusionner des PDF de formats différents ?`, a: `Oui. Chaque page garde son format et son orientation : vous pouvez mélanger A4, US Letter, pages en paysage et en portrait dans le même document.` },
      { q: `Pourquoi un de mes fichiers est-il refusé ?`, a: `Soit ce n'est pas un vrai PDF (un fichier renommé, par exemple), soit il est endommagé, soit il est protégé par un mot de passe. Le message sous la liste indique quel fichier a été refusé et pourquoi.` },
      { q: `Puis-je fusionner depuis mon téléphone ?`, a: `Oui, l'outil fonctionne dans les navigateurs mobiles. Les gros fichiers consomment beaucoup de mémoire : sur téléphone, mieux vaut fusionner quelques fichiers à la fois.` },
    ],
  },
};

export const splitPdfContent: Record<Lang, ToolContent> = {
  en: {
    title: `Split PDF`,
    metaTitle: `Split PDF and Extract Pages Online, Free | Toolvance`,
    metaDescription: `Extract pages from a PDF or split it into several files by page range or page by page. Free, no sign-up, and the file never leaves your browser.`,
    tagline: `Extract the pages you need, or cut a PDF into several files. The document is processed on your device.`,
    sections: [
      {
        heading: `What this tool does`,
        paragraphs: [
          `Split PDF takes one PDF and creates new documents from its pages. You can extract a selection of pages into a single new PDF, create one PDF per page range, or turn every page into its own file. Pages are copied without conversion or recompression, so the result looks exactly like the original.`,
          `It is useful to send only the relevant pages of a long report, to separate documents that were scanned together, to extract a signed page or an annex, or to cut a large file into parts small enough for an email or an upload form.`,
        ],
      },
      {
        heading: `The three ways to split`,
        list: [
          `Extract pages into one PDF: type the pages you want, for example 1-3, 7, 10-, and they are copied into a single new file in the order you typed them. Typing 3, 1 puts page 3 before page 1; this is also a quick way to reorder pages.`,
          `One PDF per range: each range becomes a separate file. 1-5, 6-12, 13- gives three files. They are downloaded together as a .zip archive.`,
          `One PDF per page: every page becomes its own file, numbered so that they sort in the right order, and the files are downloaded together as a .zip archive.`,
        ],
      },
      {
        heading: `How to write page ranges`,
        paragraphs: [
          `Pages are numbered from 1, as in your PDF reader's page counter, not according to the numbers printed on the pages. Separate items with commas. A range is two numbers joined by a dash, 4-9. A range with no end, 10-, goes to the last page, and one with no start, -3, begins at page 1. The tool tells you immediately if a number is beyond the end of the document.`,
        ],
      },
      {
        heading: `Privacy: the file stays on your device`,
        paragraphs: [PRIVACY_EN],
      },
      {
        heading: `Limits and good to know`,
        list: [
          `One PDF at a time, up to 100 MB.`,
          PROTECTED_EN,
          `Extracted pages keep their content, size and orientation. Bookmarks are not carried over, and links pointing to pages that are not part of the extract stop working.`,
          `Each extracted file can be slightly larger than its share of the original, because shared resources such as fonts are copied into every file that uses them.`,
        ],
      },
    ],
    faq: [
      { q: `Is it free?`, a: `Yes, with no account, no limit on the number of splits and no watermark.` },
      { q: `Is my PDF uploaded?`, a: `No. The file is read and split by your browser, and the results are saved directly to your device. Toolvance never receives the document.` },
      { q: `How do I extract a single page?`, a: `Choose Extract pages into one PDF and type the page number, for example 4. You get a one-page PDF.` },
      { q: `Can I change the order of pages?`, a: `Yes. In extract mode, pages are written in the order you type them: 5, 1-4 moves page 5 to the front.` },
      { q: `Why do I get a .zip file?`, a: `When the result is several PDFs, they are grouped in a .zip archive so that your browser downloads them in one go. Every operating system can open it without extra software.` },
      { q: `The page numbers do not match the numbers printed on my document. Why?`, a: `The tool counts physical pages from the first page of the file, like the page counter of a PDF reader. Covers and roman-numbered front pages shift the printed numbers.` },
    ],
  },
  fr: {
    title: `Diviser un PDF`,
    metaTitle: `Diviser un PDF et extraire des pages, gratuit | Toolvance`,
    metaDescription: `Extrayez des pages d'un PDF ou découpez-le en plusieurs fichiers par plage ou page par page. Gratuit, sans inscription, et le fichier reste dans votre navigateur.`,
    tagline: `Extrayez les pages utiles ou découpez un PDF en plusieurs fichiers. Le document est traité sur votre appareil.`,
    sections: [
      {
        heading: `À quoi sert cet outil`,
        paragraphs: [
          `Cet outil prend un PDF et crée de nouveaux documents à partir de ses pages. Vous pouvez extraire une sélection de pages dans un nouveau PDF, créer un PDF par plage de pages, ou faire de chaque page un fichier séparé. Les pages sont copiées sans conversion ni recompression : le résultat est identique à l'original.`,
          `C'est utile pour n'envoyer que les pages pertinentes d'un long rapport, séparer des documents scannés ensemble, extraire une page signée ou une annexe, ou découper un gros fichier en parties assez légères pour un e-mail ou un formulaire en ligne.`,
        ],
      },
      {
        heading: `Les trois modes de découpage`,
        list: [
          `Extraire des pages dans un PDF : indiquez les pages voulues, par exemple 1-3, 7, 10-, et elles sont copiées dans un seul nouveau fichier, dans l'ordre saisi. Taper 3, 1 place la page 3 avant la page 1 : c'est aussi un moyen rapide de réordonner des pages.`,
          `Un PDF par plage : chaque plage devient un fichier distinct. 1-5, 6-12, 13- donne trois fichiers, téléchargés ensemble dans une archive .zip.`,
          `Un PDF par page : chaque page devient un fichier, numéroté pour rester dans le bon ordre, et l'ensemble est téléchargé dans une archive .zip.`,
        ],
      },
      {
        heading: `Comment écrire les plages de pages`,
        paragraphs: [
          `Les pages sont numérotées à partir de 1, comme dans le compteur de pages de votre lecteur PDF, et non selon les numéros imprimés sur les pages. Séparez les éléments par des virgules. Une plage s'écrit avec un tiret, 4-9. Une plage sans fin, 10-, va jusqu'à la dernière page, et une plage sans début, -3, commence à la page 1. L'outil vous signale immédiatement un numéro qui dépasse la fin du document.`,
        ],
      },
      {
        heading: `Confidentialité : le fichier reste sur votre appareil`,
        paragraphs: [PRIVACY_FR],
      },
      {
        heading: `Limites et bon à savoir`,
        list: [
          `Un PDF à la fois, 100 Mo maximum.`,
          PROTECTED_FR,
          `Les pages extraites conservent leur contenu, leur format et leur orientation. Les signets ne sont pas repris, et les liens vers des pages absentes de l'extrait ne fonctionnent plus.`,
          `Chaque fichier extrait peut peser un peu plus que sa part de l'original, car les ressources partagées, comme les polices, sont copiées dans chaque fichier qui les utilise.`,
        ],
      },
    ],
    faq: [
      { q: `Est-ce gratuit ?`, a: `Oui, sans compte, sans limite de découpages et sans filigrane.` },
      { q: `Mon PDF est-il envoyé en ligne ?`, a: `Non. Le fichier est lu et découpé par votre navigateur, et les résultats sont enregistrés directement sur votre appareil. Toolvance ne reçoit jamais le document.` },
      { q: `Comment extraire une seule page ?`, a: `Choisissez Extraire des pages dans un PDF et tapez le numéro de la page, par exemple 4. Vous obtenez un PDF d'une page.` },
      { q: `Puis-je changer l'ordre des pages ?`, a: `Oui. En mode extraction, les pages sont écrites dans l'ordre saisi : 5, 1-4 place la page 5 en tête.` },
      { q: `Pourquoi est-ce que je reçois un fichier .zip ?`, a: `Quand le résultat comporte plusieurs PDF, ils sont regroupés dans une archive .zip pour que votre navigateur les télécharge en une fois. Tous les systèmes d'exploitation savent l'ouvrir sans logiciel supplémentaire.` },
      { q: `Les numéros ne correspondent pas à ceux imprimés sur mon document. Pourquoi ?`, a: `L'outil compte les pages physiques à partir de la première page du fichier, comme le compteur d'un lecteur PDF. Une couverture ou des pages numérotées en chiffres romains décalent les numéros imprimés.` },
    ],
  },
};

export const rotatePdfContent: Record<Lang, ToolContent> = {
  en: {
    title: `Rotate PDF`,
    metaTitle: `Rotate PDF Pages Online, Free and Private | Toolvance`,
    metaDescription: `Rotate all pages of a PDF, or only some of them, by 90 or 180 degrees and download the result. Free, no sign-up, and nothing is uploaded.`,
    tagline: `Fix sideways or upside-down pages and save the PDF the right way up. The file stays on your device.`,
    sections: [
      {
        heading: `What this tool does`,
        paragraphs: [
          `Rotate PDF turns the pages of a document by 90 degrees clockwise, 180 degrees, or 90 degrees counter-clockwise, and saves the change in the file. Unlike the rotate button of a PDF reader, which only changes the view on your screen, the new orientation is kept when you send, print or reopen the document.`,
          `The rotation is lossless. A PDF page carries an orientation setting, and the tool updates that setting instead of redrawing the content, so text stays sharp and selectable and the file size barely changes.`,
        ],
      },
      {
        heading: `How to rotate a PDF`,
        ordered: true,
        list: [
          `Drop your PDF on the area above, or click to choose it.`,
          `Choose the rotation: 90° clockwise, 180° or 90° counter-clockwise.`,
          `Choose All pages, or Only these pages and type the pages to turn, for example 2, 5-7.`,
          `Click Rotate PDF. The pages are shown as a preview so you can check the direction, then click Download to save the file with -rotated added to its name.`,
        ],
      },
      {
        heading: `When it comes in handy`,
        list: [
          `Scanned documents in which some sheets were fed sideways or upside down.`,
          `Landscape tables or plans in the middle of a portrait report.`,
          `Photos of documents converted to PDF from a phone held in the wrong orientation.`,
          `A form you need to sign or annotate, which is much easier the right way up.`,
        ],
      },
      {
        heading: `Privacy: the file stays on your device`,
        paragraphs: [PRIVACY_EN],
      },
      {
        heading: `Limits and good to know`,
        list: [
          `One PDF at a time, up to 100 MB.`,
          PROTECTED_EN,
          `The rotation is added to the current orientation of each page. If a page is already turned, rotating it by 90° turns it once more; apply the opposite rotation to undo a change.`,
          `Rotating a page does not straighten a slightly tilted scan: only quarter turns are possible.`,
        ],
      },
    ],
    faq: [
      { q: `Is it free?`, a: `Yes, with no account and no watermark.` },
      { q: `Is my PDF uploaded?`, a: `No. The file is processed by your browser and the result is saved directly to your device.` },
      { q: `Does rotating reduce the quality?`, a: `No. Only the orientation setting of the pages changes; the content is not redrawn or compressed.` },
      { q: `Can I rotate only one page?`, a: `Yes. Choose Only these pages and type its number. You can also give several pages and ranges, such as 1, 4-6.` },
      { q: `Can I rotate different pages in different directions?`, a: `Run the tool once per direction: rotate some pages clockwise, then load the downloaded file and rotate other pages counter-clockwise.` },
      { q: `I rotated the PDF in my reader. Why is it still sideways when I send it?`, a: `Most readers only rotate the view. To change the file itself, the new orientation has to be saved into the PDF, which is what this tool does.` },
    ],
  },
  fr: {
    title: `Faire pivoter un PDF`,
    metaTitle: `Faire pivoter les pages d'un PDF, gratuit | Toolvance`,
    metaDescription: `Faites pivoter toutes les pages d'un PDF, ou seulement certaines, de 90 ou 180 degrés et téléchargez le résultat. Gratuit, sans inscription, rien n'est envoyé.`,
    tagline: `Redressez les pages couchées ou à l'envers et enregistrez le PDF dans le bon sens. Le fichier reste sur votre appareil.`,
    sections: [
      {
        heading: `À quoi sert cet outil`,
        paragraphs: [
          `Cet outil fait pivoter les pages d'un document de 90 degrés dans le sens horaire, de 180 degrés, ou de 90 degrés dans le sens antihoraire, et enregistre le changement dans le fichier. Contrairement au bouton de rotation d'un lecteur PDF, qui ne modifie que l'affichage à l'écran, la nouvelle orientation est conservée quand vous envoyez, imprimez ou rouvrez le document.`,
          `La rotation est sans perte. Une page PDF porte un réglage d'orientation, et l'outil modifie ce réglage au lieu de redessiner le contenu : le texte reste net et sélectionnable, et le poids du fichier change à peine.`,
        ],
      },
      {
        heading: `Faire pivoter un PDF, étape par étape`,
        ordered: true,
        list: [
          `Déposez votre PDF dans la zone ci-dessus, ou cliquez pour le choisir.`,
          `Choisissez la rotation : 90° sens horaire, 180° ou 90° sens antihoraire.`,
          `Choisissez Toutes les pages, ou Seulement ces pages et indiquez les pages à tourner, par exemple 2, 5-7.`,
          `Cliquez sur Faire pivoter. Les pages s'affichent en aperçu pour vérifier le sens, puis cliquez sur Télécharger pour enregistrer le fichier avec -pivote ajouté à son nom.`,
        ],
      },
      {
        heading: `Dans quels cas l'utiliser`,
        list: [
          `Des documents scannés dont certaines feuilles sont passées de travers ou à l'envers.`,
          `Des tableaux ou des plans en paysage au milieu d'un rapport en portrait.`,
          `Des photos de documents converties en PDF depuis un téléphone tenu dans le mauvais sens.`,
          `Un formulaire à signer ou à annoter, bien plus simple à remplir dans le bon sens.`,
        ],
      },
      {
        heading: `Confidentialité : le fichier reste sur votre appareil`,
        paragraphs: [PRIVACY_FR],
      },
      {
        heading: `Limites et bon à savoir`,
        list: [
          `Un PDF à la fois, 100 Mo maximum.`,
          PROTECTED_FR,
          `La rotation s'ajoute à l'orientation actuelle de chaque page. Une page déjà tournée le sera une fois de plus ; appliquez la rotation inverse pour annuler un changement.`,
          `La rotation ne redresse pas un scan légèrement penché : seuls des quarts de tour sont possibles.`,
        ],
      },
    ],
    faq: [
      { q: `Est-ce gratuit ?`, a: `Oui, sans compte et sans filigrane.` },
      { q: `Mon PDF est-il envoyé en ligne ?`, a: `Non. Le fichier est traité par votre navigateur et le résultat est enregistré directement sur votre appareil.` },
      { q: `La rotation dégrade-t-elle la qualité ?`, a: `Non. Seul le réglage d'orientation des pages change ; le contenu n'est ni redessiné ni compressé.` },
      { q: `Puis-je faire pivoter une seule page ?`, a: `Oui. Choisissez Seulement ces pages et tapez son numéro. Vous pouvez aussi indiquer plusieurs pages et plages, comme 1, 4-6.` },
      { q: `Puis-je tourner des pages dans des sens différents ?`, a: `Lancez l'outil une fois par sens : faites pivoter certaines pages dans le sens horaire, puis chargez le fichier téléchargé et tournez d'autres pages dans le sens antihoraire.` },
      { q: `J'ai tourné le PDF dans mon lecteur. Pourquoi est-il encore couché quand je l'envoie ?`, a: `La plupart des lecteurs ne font pivoter que l'affichage. Pour modifier le fichier lui-même, la nouvelle orientation doit être enregistrée dans le PDF : c'est ce que fait cet outil.` },
    ],
  },
};

export const imageToPdfContent: Record<Lang, ToolContent> = {
  en: {
    title: `Image to PDF`,
    metaTitle: `JPG to PDF: Convert Images to PDF, Free | Toolvance`,
    metaDescription: `Convert JPG, PNG and WebP images into one PDF, one image per page, on A4, US Letter or image-sized pages. Free, private, nothing is uploaded.`,
    tagline: `Turn photos, scans and screenshots into a single PDF document, in the order you choose. The images stay on your device.`,
    sections: [
      {
        heading: `What this tool does`,
        paragraphs: [
          `Image to PDF puts your images into one PDF document, one image per page, in the order of the list. It accepts JPG, PNG and WebP files, so it works with phone photos, scanner output and screenshots alike.`,
          `It is the quickest way to send photographed documents as a single file: an ID card front and back, receipts for an expense claim, handwritten homework, a signed form photographed on a desk, or a series of screenshots for a bug report.`,
        ],
      },
      {
        heading: `How to convert images to PDF`,
        ordered: true,
        list: [
          `Drop your images on the area above, or click to choose them. You can add more with the Add images button.`,
          `Put them in order with the arrows: the first image becomes page 1.`,
          `Choose the page size. A4 or US Letter is best for printing or for forms that expect a standard document. Same as the image creates pages with the exact proportions of each image, with no white borders, which suits on-screen reading.`,
          `Choose the margin, then click Create PDF.`,
        ],
      },
      {
        heading: `Image quality and orientation`,
        paragraphs: [
          `JPG and PNG images are placed in the PDF as they are, without recompression, so the PDF keeps their original quality. On A4 and US Letter pages, each image is scaled down to fit inside the margins, centred, and never enlarged beyond its own size, and the page is set to landscape automatically for wide images.`,
          `Phone cameras often store photos sideways with a tag saying how to turn them. The tool reads that tag and redraws those photos the right way up, as high-quality JPEG. WebP images are converted to JPEG in the same way, because PDF files cannot contain WebP; any transparent areas become white.`,
        ],
      },
      {
        heading: `Privacy: the images stay on your device`,
        paragraphs: [
          `The PDF is built in your browser with pdf-lib, an open-source PDF library loaded with the page. Your images are not uploaded, stored or seen by Toolvance, which matters for photos of identity documents, payslips or medical papers.`,
        ],
      },
      {
        heading: `Limits and good to know`,
        list: [
          `Up to 60 images at once, 25 MB per image and 250 MB in total.`,
          `The PDF weighs roughly the sum of the images. Phone photos are often 3 to 5 MB each; to send a lighter file, compress or resize the images first with the image compressor.`,
          `The images are placed as pictures: the text they contain is not searchable or selectable, because no text recognition (OCR) is performed.`,
          `GIF, HEIC and TIFF images are not accepted. Export them as JPG or PNG first; on an iPhone, photos shared by email or saved to Files are often converted to JPG automatically.`,
        ],
      },
    ],
    faq: [
      { q: `Is it free?`, a: `Yes, with no account, no watermark and no limit on the number of conversions.` },
      { q: `Are my images uploaded?`, a: `No. The images are read and assembled by your browser, and the PDF is saved directly to your device.` },
      { q: `Will my photos lose quality?`, a: `JPG and PNG images keep their original quality. Only rotated phone photos and WebP images are re-encoded, as high-quality JPEG, so the difference is not visible in normal use.` },
      { q: `Why is my PDF so heavy?`, a: `Each image is kept at full resolution. Compress or resize large photos before converting them, or choose fewer images per document.` },
      { q: `Can I put several images on one page?`, a: `Not at the moment: each image gets its own page. To combine several pictures on one page, assemble them into a single image first.` },
      { q: `My photo appears sideways in the PDF. What can I do?`, a: `Run the PDF through the Rotate PDF tool and turn that page by 90 degrees. This happens with images whose orientation was changed without updating the file.` },
    ],
  },
  fr: {
    title: `Mettre une photo en PDF`,
    metaTitle: `Photo en PDF gratuit : mettre des images en PDF | Toolvance`,
    metaDescription: `Mettez une ou plusieurs photos en PDF gratuitement : JPG, PNG et WebP, une image par page, au format A4 ou à la taille de la photo. Rien n'est envoyé en ligne.`,
    tagline: `Transformez une ou plusieurs photos, scans ou captures d'écran en un seul document PDF, dans l'ordre de votre choix. Les photos restent sur votre appareil.`,
    sections: [
      {
        heading: `À quoi sert cet outil`,
        paragraphs: [
          `Cet outil place vos images dans un seul document PDF, une image par page, dans l'ordre de la liste. Il accepte les fichiers JPG, PNG et WebP, et convient aussi bien aux photos de téléphone qu'aux numérisations et aux captures d'écran.`,
          `C'est le moyen le plus rapide d'envoyer des documents photographiés en un seul fichier : recto et verso d'une carte d'identité, justificatifs pour une note de frais, devoir manuscrit, formulaire signé photographié sur un bureau, ou série de captures d'écran pour signaler un problème.`,
        ],
      },
      {
        heading: `Mettre une photo en PDF, étape par étape`,
        ordered: true,
        list: [
          `Déposez vos photos ou images dans la zone ci-dessus, ou cliquez pour les choisir. Sur téléphone, touchez la zone pour prendre les photos dans votre galerie. Vous pourrez en ajouter avec le bouton Ajouter des images.`,
          `Mettez-les dans l'ordre avec les flèches : la première image devient la page 1.`,
          `Choisissez le format de page. A4 ou US Letter convient à l'impression et aux formulaires qui attendent un document standard. Taille de l'image crée des pages aux proportions exactes de chaque image, sans bordure blanche, idéal pour la lecture à l'écran.`,
          `Choisissez la marge, puis cliquez sur Créer le PDF.`,
        ],
      },
      {
        heading: `Qualité et orientation des images`,
        paragraphs: [
          `Les images JPG et PNG sont placées dans le PDF telles quelles, sans recompression : le PDF conserve leur qualité d'origine. Sur les pages A4 et US Letter, chaque image est réduite pour tenir dans les marges, centrée, jamais agrandie au-delà de sa taille, et la page passe automatiquement en paysage pour les images plus larges que hautes.`,
          `Les appareils photo des téléphones enregistrent souvent les photos couchées, avec une indication du sens dans lequel les tourner. L'outil lit cette indication et redessine ces photos dans le bon sens, en JPEG de haute qualité. Les images WebP sont converties en JPEG de la même façon, car un PDF ne peut pas contenir de WebP ; les zones transparentes deviennent blanches.`,
        ],
      },
      {
        heading: `Confidentialité : les images restent sur votre appareil`,
        paragraphs: [
          `Le PDF est construit dans votre navigateur avec pdf-lib, une bibliothèque PDF open source chargée avec la page. Vos images ne sont ni envoyées, ni stockées, ni consultées par Toolvance, ce qui compte pour des photos de pièces d'identité, de fiches de paie ou de documents médicaux.`,
        ],
      },
      {
        heading: `Limites et bon à savoir`,
        list: [
          `Jusqu'à 60 images à la fois, 25 Mo par image et 250 Mo au total.`,
          `Le PDF pèse à peu près la somme des images. Une photo de téléphone fait souvent 3 à 5 Mo ; pour envoyer un fichier plus léger, compressez ou redimensionnez d'abord les images avec le compresseur d'images.`,
          `Les images sont placées comme des illustrations : le texte qu'elles contiennent n'est ni recherchable ni sélectionnable, car aucune reconnaissance de caractères (OCR) n'est effectuée.`,
          `Les formats GIF, HEIC et TIFF ne sont pas acceptés. Exportez-les d'abord en JPG ou en PNG ; sur iPhone, les photos partagées par e-mail ou enregistrées dans Fichiers sont souvent converties en JPG automatiquement.`,
        ],
      },
    ],
    faq: [
      { q: `Est-ce gratuit ?`, a: `Oui, sans compte, sans filigrane et sans limite de conversions.` },
      { q: `Comment mettre une photo de mon téléphone en PDF ?`, a: `Ouvrez cette page dans le navigateur de votre téléphone, touchez la zone de dépôt et choisissez une ou plusieurs photos dans votre galerie, puis touchez Créer le PDF. Rien à installer, et les photos ne quittent pas votre téléphone.` },
      { q: `Mes images sont-elles envoyées en ligne ?`, a: `Non. Les images sont lues et assemblées par votre navigateur, et le PDF est enregistré directement sur votre appareil.` },
      { q: `Mes photos vont-elles perdre en qualité ?`, a: `Les images JPG et PNG gardent leur qualité d'origine. Seules les photos de téléphone tournées et les images WebP sont réencodées, en JPEG de haute qualité : la différence ne se voit pas en usage normal.` },
      { q: `Pourquoi mon PDF est-il si lourd ?`, a: `Chaque image est conservée en pleine résolution. Compressez ou redimensionnez les grandes photos avant de les convertir, ou répartissez-les sur plusieurs documents.` },
      { q: `Puis-je mettre plusieurs images sur une même page ?`, a: `Pas pour le moment : chaque image occupe sa propre page. Pour réunir plusieurs photos sur une page, assemblez-les d'abord en une seule image.` },
      { q: `Ma photo apparaît couchée dans le PDF. Que faire ?`, a: `Passez le PDF dans l'outil Faire pivoter un PDF et tournez la page de 90 degrés. Cela arrive avec des images dont l'orientation a été modifiée sans mettre le fichier à jour.` },
    ],
  },
};
