import { GuideContent, Lang } from '../types';

export const rotatePdfGuide: Record<Lang, GuideContent> = {
  en: {
    slug: `how-to-rotate-a-pdf`,
    title: `How to Rotate a PDF and Save It the Right Way Up`,
    metaTitle: `How to Rotate PDF Pages and Save the Change | Toolvance`,
    metaDescription: `Rotate all or some pages of a PDF and keep the new orientation when you send or print it: browser tool, Preview on Mac, command line and pitfalls.`,
    publishedAt: `2026-12-04`,
    summary: `Why the rotate button of most PDF readers does not fix the file, and the practical ways to turn pages permanently, without losing quality, on any device.`,
    intro: [
      `A scanned page upside down, a landscape table lying on its side, a form photographed with the phone held the wrong way: sideways pages are common, and annoying for whoever has to read them. The fix is a quarter turn, but there is a catch. In most PDF readers, the rotate button only changes what you see on your own screen. The file stays as it was, and the person who receives it sees the pages sideways again.`,
      `This guide explains the difference between rotating the view and rotating the file, then covers the methods that actually save the new orientation, on any device, with the checks to do before sending.`,
    ],
    sections: [
      {
        heading: `Rotating the view versus rotating the file`,
        paragraphs: [
          `Each page of a PDF carries an orientation setting, in quarter turns: 0, 90, 180 or 270 degrees. Rotating the file means changing that setting and saving the document, so that every reader, printer and recipient shows the page the right way up.`,
          `Rotating the view is only a display option of your reader. The rotate buttons of browser PDF viewers, and the Rotate View command of Adobe Acrobat Reader, belong to this category: helpful for reading, but nothing changes in the file. If you rotate a document, send it and the recipient sees it sideways, this is almost always the reason.`,
        ],
      },
      {
        heading: `Method 1: in your browser, without uploading`,
        paragraphs: [
          `The Toolvance Rotate PDF tool saves the new orientation in the file, on any computer or phone. The document is processed in your browser and never uploaded. The rotation is lossless: only the orientation setting of the pages changes, so text stays sharp and selectable and the file size barely moves.`,
        ],
        ordered: true,
        list: [
          `Open the Rotate PDF tool and drop your PDF on it.`,
          `Choose the rotation: 90° clockwise, 180° or 90° counter-clockwise.`,
          `Choose All pages, or Only these pages and type the pages to turn, for example 2, 5-7.`,
          `Click Rotate PDF, check the direction of the pages in the preview, then click Download.`,
        ],
      },
      {
        heading: `On a Mac: Preview`,
        paragraphs: [
          `Preview saves rotations in the file. Show the thumbnails with View, then Thumbnails, select the pages to turn, and use Tools, then Rotate Left or Rotate Right, or the keyboard shortcuts Command-L and Command-R. Then save the document. To keep the original untouched, duplicate the file first.`,
        ],
      },
      {
        heading: `On Windows`,
        paragraphs: [
          `Windows has no built-in tool that saves the rotation of PDF pages, and the free Adobe Acrobat Reader only rotates the view. You can use a browser tool such as Method 1, or a PDF application that can organise pages: Adobe Acrobat does it in its paid versions, and several free desktop applications offer it too. Download any software from its publisher's official site.`,
        ],
      },
      {
        heading: `In the command line`,
        paragraphs: [
          `With the free qpdf tool on Linux, macOS or Windows, the rotation is written into the file without touching the content: qpdf input.pdf output.pdf --rotate=+90 turns every page clockwise, and qpdf input.pdf output.pdf --rotate=+90:2,5-7 turns only pages 2 and 5 to 7. In Python, the pypdf library can call rotate(90) on chosen pages before writing a new file.`,
        ],
      },
      {
        heading: `Before you send: the checklist`,
        list: [
          `Direction: clockwise fixes a page whose top points to the left; counter-clockwise fixes a page whose top points to the right; 180 degrees fixes an upside-down page.`,
          `Rotations add up: turning a page that was already rotated adds another quarter turn. If a page ends up wrong, apply the opposite rotation rather than starting again.`,
          `Mixed directions: if some pages need a clockwise turn and others a counter-clockwise one, run the tool twice, once per direction, on the file from the previous step.`,
          `Landscape pages: a wide table or a plan in landscape is not a mistake. On screen it reads well as is, and printers turn such pages automatically, so only rotate pages that are genuinely sideways.`,
          `Tilted scans: rotation works in quarter turns. A page scanned slightly askew stays askew; scan it again, or use a scanning app with automatic straightening.`,
          `Signed documents: rotating pages modifies the file. On a digitally signed PDF, the signature then shows that the document was changed after signing, so ask the sender for a correct version instead.`,
          `Avoid print-to-PDF for rotation: printing a document again to change its orientation re-creates the pages, which can lose links and form fields and change the text. A method that saves the orientation setting keeps the document identical.`,
        ],
      },
    ],
    relatedTool: 'rotate-pdf',
  },
  fr: {
    slug: `comment-faire-pivoter-un-pdf`,
    title: `Comment faire pivoter un PDF et l'enregistrer dans le bon sens`,
    metaTitle: `Faire pivoter un PDF et enregistrer la rotation | Toolvance`,
    metaDescription: `Faites pivoter tout ou partie des pages d'un PDF et gardez la nouvelle orientation à l'envoi ou à l'impression : outil en ligne, Aperçu, ligne de commande.`,
    publishedAt: `2026-12-04`,
    summary: `Pourquoi le bouton de rotation de la plupart des lecteurs PDF ne corrige pas le fichier, et les façons concrètes de tourner les pages durablement, sans perte de qualité, sur tous les appareils.`,
    intro: [
      `Une page scannée à l'envers, un tableau en paysage couché sur le côté, un formulaire photographié avec le téléphone tenu dans le mauvais sens : les pages de travers sont fréquentes, et pénibles pour celui qui doit les lire. La correction tient en un quart de tour, mais il y a un piège. Dans la plupart des lecteurs PDF, le bouton de rotation ne change que ce que vous voyez sur votre écran. Le fichier reste tel quel, et la personne qui le reçoit voit de nouveau les pages couchées.`,
      `Ce guide explique la différence entre faire pivoter l'affichage et faire pivoter le fichier, puis présente les méthodes qui enregistrent vraiment la nouvelle orientation, sur tous les appareils, avec les vérifications à faire avant l'envoi.`,
    ],
    sections: [
      {
        heading: `Faire pivoter l'affichage ou faire pivoter le fichier`,
        paragraphs: [
          `Chaque page d'un PDF porte un réglage d'orientation, en quarts de tour : 0, 90, 180 ou 270 degrés. Faire pivoter le fichier, c'est modifier ce réglage et enregistrer le document, pour que tous les lecteurs, imprimantes et destinataires affichent la page dans le bon sens.`,
          `Faire pivoter l'affichage n'est qu'une option de présentation de votre lecteur. Les boutons de rotation des lecteurs PDF intégrés aux navigateurs, et la commande Rotation de l'affichage d'Adobe Acrobat Reader, entrent dans cette catégorie : pratiques pour lire, mais rien ne change dans le fichier. Si vous faites pivoter un document, l'envoyez, et que le destinataire le voit couché, c'est presque toujours la raison.`,
        ],
      },
      {
        heading: `Méthode 1 : dans le navigateur, sans envoi`,
        paragraphs: [
          `L'outil Faire pivoter un PDF de Toolvance enregistre la nouvelle orientation dans le fichier, sur n'importe quel ordinateur ou téléphone. Le document est traité dans votre navigateur et n'est jamais envoyé. La rotation est sans perte : seul le réglage d'orientation des pages change, le texte reste net et sélectionnable, et le poids du fichier bouge à peine.`,
        ],
        ordered: true,
        list: [
          `Ouvrez l'outil Faire pivoter un PDF et déposez-y votre PDF.`,
          `Choisissez la rotation : 90° sens horaire, 180° ou 90° sens antihoraire.`,
          `Choisissez Toutes les pages, ou Seulement ces pages et indiquez les pages à tourner, par exemple 2, 5-7.`,
          `Cliquez sur Faire pivoter, vérifiez le sens des pages dans l'aperçu, puis cliquez sur Télécharger.`,
        ],
      },
      {
        heading: `Sur Mac : Aperçu`,
        paragraphs: [
          `Aperçu enregistre les rotations dans le fichier. Affichez les vignettes avec Présentation, puis Vignettes, sélectionnez les pages à tourner, puis utilisez Outils, Faire pivoter vers la gauche ou Faire pivoter vers la droite, ou les raccourcis Commande-L et Commande-R. Enregistrez ensuite le document. Pour conserver l'original intact, dupliquez d'abord le fichier.`,
        ],
      },
      {
        heading: `Sur Windows`,
        paragraphs: [
          `Windows ne comprend pas d'outil intégré qui enregistre la rotation des pages d'un PDF, et Adobe Acrobat Reader gratuit ne fait pivoter que l'affichage. Vous pouvez utiliser un outil dans le navigateur comme la méthode 1, ou une application PDF capable d'organiser les pages : Adobe Acrobat le fait dans ses versions payantes, et plusieurs applications de bureau gratuites le proposent aussi. Téléchargez tout logiciel depuis le site officiel de son éditeur.`,
        ],
      },
      {
        heading: `En ligne de commande`,
        paragraphs: [
          `Avec l'outil gratuit qpdf, sous Linux, macOS ou Windows, la rotation est inscrite dans le fichier sans toucher au contenu : qpdf source.pdf resultat.pdf --rotate=+90 tourne toutes les pages dans le sens horaire, et qpdf source.pdf resultat.pdf --rotate=+90:2,5-7 ne tourne que les pages 2 et 5 à 7. En Python, la bibliothèque pypdf permet d'appeler rotate(90) sur les pages choisies avant d'écrire un nouveau fichier.`,
        ],
      },
      {
        heading: `Avant d'envoyer : la liste de vérification`,
        list: [
          `Sens : le sens horaire corrige une page dont le haut pointe vers la gauche ; le sens antihoraire corrige une page dont le haut pointe vers la droite ; 180 degrés corrige une page à l'envers.`,
          `Les rotations s'additionnent : tourner une page déjà pivotée ajoute un quart de tour. Si une page se retrouve dans le mauvais sens, appliquez la rotation inverse plutôt que de tout recommencer.`,
          `Sens différents : si certaines pages doivent tourner dans le sens horaire et d'autres dans le sens antihoraire, lancez l'outil deux fois, une par sens, sur le fichier issu de l'étape précédente.`,
          `Pages en paysage : un grand tableau ou un plan en paysage n'est pas une erreur. À l'écran, il se lit bien tel quel, et les imprimantes tournent ces pages automatiquement : ne faites pivoter que les pages vraiment couchées.`,
          `Scans penchés : la rotation fonctionne par quarts de tour. Une page scannée légèrement de travers le reste ; scannez-la de nouveau, ou utilisez une application de numérisation qui redresse automatiquement.`,
          `Documents signés : faire pivoter des pages modifie le fichier. Sur un PDF signé numériquement, la signature indique alors que le document a été modifié après signature : demandez plutôt une version correcte à l'expéditeur.`,
          `Évitez l'impression en PDF pour pivoter : réimprimer un document pour changer son orientation recrée les pages, ce qui peut faire perdre liens et champs de formulaire et modifier le texte. Une méthode qui enregistre le réglage d'orientation garde le document identique.`,
        ],
      },
    ],
    relatedTool: 'rotate-pdf',
  },
};
