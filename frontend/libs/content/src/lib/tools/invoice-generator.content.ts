import { Lang, ToolContent } from '../types';

export const invoiceGeneratorContent: Record<Lang, ToolContent> = {
  en: {
    title: 'Invoice Generator',
    metaTitle: 'Free Invoice, Quote & Receipt Generator (PDF) | Toolvance',
    metaDescription:
      'Create a professional invoice, quote or receipt in PDF. Add your logo, lines and tax rates, and the totals are calculated for you. Free, no sign-up, nothing uploaded.',
    tagline:
      'Fill in your details, your client and your lines: the totals are calculated as you type and you download a clean PDF invoice, quote or receipt.',
    sections: [
      {
        heading: 'What this invoice generator does',
        paragraphs: [
          'This tool builds three kinds of business documents: invoices, which ask a client to pay; quotes, which propose a price before the work starts; and receipts, which confirm that a payment was received. You type your business details, your client, and one line per product or service, and the tool calculates each line, the subtotal, the tax per rate and the total. When everything looks right, you download an A4 PDF ready to email or print.',
          'It is designed for freelancers, small shops, associations, tutors, craftspeople and anyone who sends a few documents a month and does not want to pay for invoicing software or create an account. The document can be written in English or French, independently of the language of this page, and amounts can be expressed in 19 currencies, including the euro, the US dollar, the pound sterling and the CFA francs.',
        ],
      },
      {
        heading: 'How to create an invoice, step by step',
        ordered: true,
        list: [
          'Choose the document type: Invoice, Quote or Receipt. The title, the date labels and the wording of the totals adapt automatically.',
          'Check the number, the issue date and the second date (due date for an invoice, validity date for a quote, payment date for a receipt). A number such as INV-2026-001 is suggested; replace it with the next number in your own sequence.',
          'Pick the currency and the language of the document.',
          'Fill in your business details and, optionally, add your logo as a PNG or JPG image.',
          'Fill in your client details: name, address, and their tax or company ID when they are a business.',
          'Add one line per product or service with its quantity, unit price and tax rate. Leave the tax rate at 0 if you do not charge tax.',
          'Add notes such as payment terms, bank details or required legal mentions, then download the PDF.',
        ],
      },
      {
        heading: 'Practical examples',
        list: [
          'A freelance designer invoices 12 hours of work at 45 per hour plus a fixed fee for the source files, with 20% VAT on both lines.',
          'A small shop gives a customer a receipt for a cash payment, with the payment method shown below the total and a clear PAID mark.',
          'A plumber sends a quote valid for 30 days, then turns it into an invoice by switching the document type once the work is done: the lines and the client stay in place.',
          'A trainer billing a client abroad writes the document in English, in US dollars, while keeping the interface in French.',
          'A one-off discount is entered as a line with a negative price, for example "Loyalty discount" at -15.',
        ],
      },
      {
        heading: 'How the totals are calculated',
        paragraphs: [
          'Each line total is the quantity multiplied by the unit price, rounded to the smallest unit of the currency (the cent for the euro and the dollar, the whole unit for the CFA franc or the yen). Lines are then grouped by tax rate, and the tax is calculated once per rate on the sum of those lines. This is how most accounting software and tax administrations expect it, and it avoids the small rounding gaps that appear when tax is rounded line by line.',
          'Numbers can be typed the way you usually write them: 1234.50, 1 234,50 or 1,234.50 are all understood. When a value cannot be read, or a tax rate is outside 0 to 100, the field is highlighted and the download stays disabled until it is fixed, so a wrong total never ends up in a PDF.',
          'The PDF is drawn directly in your browser with the jsPDF library, using the standard fonts built into every PDF reader. It contains real text, not an image, so it stays sharp when printed and your client can search or copy from it.',
        ],
      },
      {
        heading: 'Privacy: your data stays on your device',
        paragraphs: [
          'Invoices contain names, addresses, prices and sometimes bank details. None of this is sent to our servers: the calculations and the PDF are produced in your browser, and the file is saved straight to your device.',
          'If you tick "Remember my business details and logo on this device", your own details, your logo, your currency and your notes are kept in your browser\'s local storage so you do not retype them next time. Client details and lines are never stored. Untick the box to erase the saved copy.',
        ],
      },
      {
        heading: 'What an invoice usually needs to include',
        paragraphs: [
          'Requirements depend on the country and on whether your client is a business or a private individual, so check the rules that apply to you or ask an accountant. In most countries an invoice shows at least the following items.',
        ],
        list: [
          'A unique number that follows a continuous sequence, without gaps, and the issue date.',
          'The name and address of the seller and of the buyer, and the seller\'s company or tax registration number when it has one.',
          'For each line: a clear description, the quantity, the unit price before tax and the tax rate.',
          'The total before tax, the amount of tax per rate and the total to pay.',
          'The payment due date and the payment terms, for example penalties for late payment when the law requires them.',
          'Any mention required by your tax status, for example the reason why no VAT is charged.',
        ],
      },
      {
        heading: 'Limits',
        paragraphs: [
          'This tool produces a PDF document. It does not keep a register of your invoices, number them for you across sessions, send reminders or connect to accounting software, so keep your own list of the numbers you have used.',
          'Some countries now require structured electronic invoices between businesses, sent through approved platforms, instead of PDF files. If that applies to your business, use a compliant solution for those invoices; a PDF from this tool remains useful for private customers, for clients abroad and for quotes and receipts.',
          'The PDF uses standard fonts that cover Western European languages. Characters outside that set, such as Cyrillic, Arabic or Chinese, are replaced by a question mark, and currency symbols the fonts lack are replaced by the currency code, for example NGN instead of the naira sign.',
        ],
      },
    ],
    faq: [
      {
        q: 'Is the invoice generator really free?',
        a: 'Yes. There is no account, no watermark and no limit on the number of documents. The site is funded by advertising shown on the page, never inside your PDF.',
      },
      {
        q: 'Can I add my logo?',
        a: 'Yes. Add a PNG or JPG image of up to 1 MB. It is placed at the top left of the document and scaled to fit, keeping its proportions.',
      },
      {
        q: 'How do I invoice without charging VAT?',
        a: 'Leave the tax rate at 0 on every line. The tax column and the tax totals then disappear from the document. Add the legal reason in the notes if your country requires one, for example "VAT not applicable, art. 293 B of the French CGI" for a French micro-entrepreneur.',
      },
      {
        q: 'Can I turn a quote into an invoice?',
        a: 'Yes. Keep the page open, switch the document type from Quote to Invoice, update the number and the dates, and download again. The client and the lines stay as they are.',
      },
      {
        q: 'Are my invoices saved somewhere?',
        a: 'No. Nothing is sent to a server and the documents are not stored. Only your own business details can be remembered in your browser if you choose to. Keep the PDF files you download, they are your copies.',
      },
      {
        q: 'Which number should I use?',
        a: 'Use the next number of your own sequence. Numbers must usually be unique and continuous, for example INV-2026-001, INV-2026-002 and so on. The suggested number is only a starting point.',
      },
    ],
  },
  fr: {
    title: 'Générateur de factures',
    metaTitle: 'Générateur de facture, devis et reçu gratuit (PDF) | Toolvance',
    metaDescription:
      'Créez une facture, un devis ou un reçu en PDF. Ajoutez votre logo, vos lignes et la TVA : les totaux se calculent seuls. Gratuit, sans inscription, rien n’est envoyé.',
    tagline:
      'Saisissez vos coordonnées, votre client et vos lignes : les totaux se calculent pendant la saisie et vous téléchargez une facture, un devis ou un reçu en PDF.',
    sections: [
      {
        heading: 'Ce que fait ce générateur de factures',
        paragraphs: [
          'Cet outil crée trois types de documents commerciaux : la facture, qui demande un paiement au client ; le devis, qui propose un prix avant le début du travail ; et le reçu, qui confirme qu’un paiement a bien été encaissé. Vous saisissez vos coordonnées, celles du client et une ligne par produit ou service, et l’outil calcule chaque ligne, le total HT, la TVA par taux et le total TTC. Quand tout est correct, vous téléchargez un PDF au format A4, prêt à envoyer par e-mail ou à imprimer.',
          'Il s’adresse aux indépendants, auto-entrepreneurs, petits commerces, associations, professeurs particuliers et artisans qui émettent quelques documents par mois sans vouloir payer un logiciel de facturation ni créer de compte. Le document peut être rédigé en français ou en anglais, indépendamment de la langue de cette page, et les montants peuvent être exprimés dans 19 devises, dont l’euro, le dollar, la livre sterling et les francs CFA.',
        ],
      },
      {
        heading: 'Créer une facture, étape par étape',
        ordered: true,
        list: [
          'Choisissez le type de document : Facture, Devis ou Reçu. Le titre, les libellés de dates et les intitulés des totaux s’adaptent automatiquement.',
          'Vérifiez le numéro, la date d’émission et la seconde date (échéance pour une facture, fin de validité pour un devis, date du paiement pour un reçu). Un numéro comme FAC-2026-001 est proposé : remplacez-le par le numéro suivant de votre propre série.',
          'Choisissez la devise et la langue du document.',
          'Renseignez les coordonnées de votre entreprise et, si vous le souhaitez, ajoutez votre logo en PNG ou JPG.',
          'Renseignez le client : nom, adresse et, s’il s’agit d’une entreprise, son SIRET ou son numéro de TVA.',
          'Ajoutez une ligne par produit ou service avec la quantité, le prix unitaire HT et le taux de TVA. Laissez 0 si vous ne facturez pas de TVA.',
          'Ajoutez vos notes (conditions de paiement, IBAN, mentions légales obligatoires), puis téléchargez le PDF.',
        ],
      },
      {
        heading: 'Exemples concrets',
        list: [
          'Une graphiste indépendante facture 12 heures de travail à 45 € de l’heure et un forfait pour les fichiers sources, avec 20 % de TVA sur les deux lignes.',
          'Un petit commerce remet un reçu pour un paiement en espèces, avec le moyen de paiement sous le total et la mention PAYÉ bien visible.',
          'Un plombier envoie un devis valable 30 jours, puis le transforme en facture en changeant simplement le type de document une fois le chantier terminé : client et lignes restent en place.',
          'Un formateur qui facture un client à l’étranger rédige le document en anglais et en dollars, tout en gardant l’interface en français.',
          'Une remise ponctuelle se saisit comme une ligne à prix négatif, par exemple « Remise fidélité » à -15.',
        ],
      },
      {
        heading: 'Comment les totaux sont calculés',
        paragraphs: [
          'Le montant de chaque ligne est la quantité multipliée par le prix unitaire, arrondi à la plus petite unité de la devise (le centime pour l’euro, l’unité pour le franc CFA ou le yen). Les lignes sont ensuite regroupées par taux de TVA et la taxe est calculée une seule fois par taux, sur la somme de ces lignes. C’est la méthode attendue par la plupart des logiciels comptables et des administrations fiscales, et elle évite les petits écarts d’arrondi qui apparaissent quand on arrondit la TVA ligne par ligne.',
          'Les nombres se saisissent comme vous en avez l’habitude : 1234,50, 1 234,50 ou 1234.50 sont compris. Si une valeur est illisible ou si un taux sort de l’intervalle 0 à 100, le champ est signalé et le téléchargement reste bloqué jusqu’à la correction : un total faux ne peut pas se retrouver dans un PDF.',
          'Le PDF est dessiné directement dans votre navigateur avec la bibliothèque jsPDF, en utilisant les polices standard intégrées à tous les lecteurs PDF. Il contient du vrai texte, pas une image : il reste net à l’impression et votre client peut le rechercher ou le copier.',
        ],
      },
      {
        heading: 'Confidentialité : vos données restent sur votre appareil',
        paragraphs: [
          'Une facture contient des noms, des adresses, des prix et parfois des coordonnées bancaires. Rien de tout cela n’est envoyé à nos serveurs : les calculs et le PDF sont produits dans votre navigateur et le fichier est enregistré directement sur votre appareil.',
          'Si vous cochez « Mémoriser mes coordonnées et mon logo sur cet appareil », vos propres coordonnées, votre logo, votre devise et vos notes sont conservés dans le stockage local de votre navigateur pour ne pas avoir à les ressaisir. Les données des clients et les lignes ne sont jamais conservées. Décochez la case pour effacer la copie enregistrée.',
        ],
      },
      {
        heading: 'Les mentions obligatoires d’une facture en France',
        paragraphs: [
          'Les règles dépendent du pays et du type de client (professionnel ou particulier) : vérifiez celles qui s’appliquent à votre activité ou demandez à votre expert-comptable. En France, une facture entre professionnels comporte notamment les éléments suivants.',
        ],
        list: [
          'Un numéro unique, issu d’une série chronologique et continue, et la date d’émission.',
          'Le nom ou la raison sociale et l’adresse du vendeur et de l’acheteur, le numéro SIREN ou SIRET du vendeur et, le cas échéant, les numéros de TVA intracommunautaire.',
          'Pour chaque ligne : la désignation précise, la quantité, le prix unitaire HT et le taux de TVA.',
          'Le total HT, le montant de la TVA par taux et le total TTC.',
          'La date d’échéance, le taux des pénalités de retard et, entre professionnels, l’indemnité forfaitaire de 40 € pour frais de recouvrement.',
          'Pour un micro-entrepreneur en franchise de TVA, la mention « TVA non applicable, art. 293 B du CGI ».',
        ],
      },
      {
        heading: 'Limites',
        paragraphs: [
          'Cet outil produit un document PDF. Il ne tient pas de registre de vos factures, ne numérote pas automatiquement d’une session à l’autre, n’envoie pas de relances et ne se connecte pas à un logiciel comptable : tenez vous-même la liste des numéros utilisés.',
          'En France, la réforme de la facturation électronique impose progressivement des factures électroniques structurées (Factur-X, UBL ou CII), transmises par une plateforme agréée, pour les ventes entre entreprises assujetties à la TVA : toutes les entreprises doivent pouvoir les recevoir depuis septembre 2026, et l’obligation d’émettre s’applique aux PME et micro-entreprises à partir de septembre 2027. Consultez le calendrier sur impots.gouv.fr. Un PDF reste adapté aux clients particuliers, aux clients à l’étranger, aux devis et aux reçus.',
          'Le PDF utilise des polices standard qui couvrent les langues d’Europe de l’Ouest. Les caractères hors de cet ensemble (cyrillique, arabe, chinois…) sont remplacés par un point d’interrogation, et les symboles monétaires absents de ces polices par le code de la devise, par exemple NGN au lieu du symbole du naira.',
        ],
      },
    ],
    faq: [
      {
        q: 'Le générateur de factures est-il vraiment gratuit ?',
        a: 'Oui. Pas de compte, pas de filigrane et aucune limite sur le nombre de documents. Le site est financé par la publicité affichée sur la page, jamais dans votre PDF.',
      },
      {
        q: 'Puis-je ajouter mon logo ?',
        a: 'Oui. Ajoutez une image PNG ou JPG de 1 Mo maximum. Elle est placée en haut à gauche du document et redimensionnée en gardant ses proportions.',
      },
      {
        q: 'Comment faire une facture sans TVA ?',
        a: 'Laissez le taux à 0 sur toutes les lignes : la colonne TVA et les totaux de TVA disparaissent du document. Ajoutez la mention légale dans les notes, par exemple « TVA non applicable, art. 293 B du CGI » si vous êtes micro-entrepreneur en franchise de TVA.',
      },
      {
        q: 'Puis-je transformer un devis en facture ?',
        a: 'Oui. Gardez la page ouverte, passez le type de document de Devis à Facture, mettez à jour le numéro et les dates, puis téléchargez à nouveau. Le client et les lignes restent en place.',
      },
      {
        q: 'Mes factures sont-elles enregistrées quelque part ?',
        a: 'Non. Rien n’est envoyé à un serveur et les documents ne sont pas conservés. Seules vos propres coordonnées peuvent être mémorisées dans votre navigateur si vous le choisissez. Conservez les PDF téléchargés : ce sont vos copies.',
      },
      {
        q: 'Quel numéro de facture utiliser ?',
        a: 'Le numéro suivant de votre propre série. En France, la numérotation doit être unique, chronologique et continue, sans trou : par exemple FAC-2026-001, FAC-2026-002, etc. Le numéro proposé n’est qu’un point de départ.',
      },
    ],
  },
};
