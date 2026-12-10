import { GuideContent, Lang } from '../types';

export const invoiceMentionsGuide: Record<Lang, GuideContent> = {
  en: {
    slug: `what-to-include-on-an-invoice`,
    title: `What to Include on an Invoice: The Complete Checklist`,
    metaTitle: `What to Include on an Invoice: Checklist | Toolvance`,
    metaDescription: `The details every invoice should carry: number, dates, seller and client, lines, tax and totals, payment terms, plus the extra rules for VAT, the EU and France.`,
    publishedAt: `2026-12-10`,
    summary: `A practical checklist of what an invoice must show, why each item matters, and the extra requirements that apply when you charge VAT, sell in the EU or invoice in France.`,
    intro: [
      `An invoice is more than a request for payment. It is the document your client uses to pay you, record the expense and, for businesses, reclaim the tax they paid. A missing detail can delay payment, get the invoice rejected by an accounting department or cause problems in a tax audit.`,
      `The exact rules depend on the country, on whether you charge VAT or sales tax, and on whether your client is a business or a private person. This guide lists what almost every invoice needs, then the additional items required in the European Union and in France. When in doubt, check with your tax office or an accountant: this guide is general information, not legal advice.`,
    ],
    sections: [
      {
        heading: `The essentials every invoice should show`,
        paragraphs: [
          `Whatever the country, a clear and complete invoice carries the following information.`,
        ],
        list: [
          `The word "Invoice" and a unique invoice number. Numbers should follow a continuous sequence without gaps, for example INV-2026-001, INV-2026-002. Never reuse or skip a number; cancel a wrong invoice with a credit note instead.`,
          `The issue date, and the date of the sale or of the end of the service if it is different.`,
          `Your details: business name, address and, where you have them, your company registration number and tax or VAT number.`,
          `Your client's details: name or company name and address. For a business client, add their VAT number when the rules of your country require it.`,
          `One line per product or service: a precise description, the quantity, the unit price and, if you charge tax, the tax rate.`,
          `The totals: amount before tax, tax amount (per rate when several rates apply) and total to pay, with the currency.`,
          `Discounts granted on this sale, and any extra charges such as delivery.`,
          `Payment terms: due date, accepted payment methods, bank details and, where applicable, the penalties for late payment.`,
        ],
      },
      {
        heading: `When you charge VAT in the European Union`,
        paragraphs: [
          `In the EU, the minimum content of a VAT invoice is set by the VAT Directive and then applied by each country, sometimes with additions. On top of the essentials, a VAT invoice generally shows your VAT identification number and, for certain operations such as intra-EU sales to businesses, your client's VAT number; the taxable amount and the VAT amount per rate; and, when no VAT is charged, the reason, such as an exemption or the reverse charge, with a reference to the rule that applies.`,
          `Before invoicing a business client in another EU country without VAT, check their VAT number with the European Commission's free VIES service. Outside the EU, rules differ widely: the United Kingdom has its own VAT invoice requirements, while the United States has no single federal invoice format and sales tax rules depend on the state.`,
        ],
      },
      {
        heading: `In France: the mandatory mentions`,
        paragraphs: [
          `French law is particularly detailed. According to the official Service-Public Entreprendre site, an invoice must show, whether the client is a private person, a business or a public body: the issue date; a unique number based on a chronological and continuous sequence; the date of the sale or service; the seller's identity (for a sole trader, the name followed or preceded by "Entrepreneur individuel" or "EI", the address and SIREN number; for a company, its name, SIREN number, registered office address, legal form and share capital); the client's identity; the purchase order number if the buyer issued one; the VAT numbers of the seller and of a business client liable for VAT, except for invoices of 150 euros or less before tax; the designation and detailed breakdown of each product or service with quantity, unit price before tax and VAT rate; the totals before and including tax; discounts; the payment date and early-payment discount terms ("Escompte pour paiement anticipé : néant" if there is none); the late-payment penalty rate; and, between professionals, the fixed 40 euro indemnity for collection costs.`,
          `Some situations add specific mentions, for example "TVA non applicable, art. 293 B du code général des impôts" for a business under the VAT franchise, "Auto-liquidation" when the client pays the VAT, or professional insurance details for craft businesses. Missing mentions can be fined, including a tax fine of 15 euros per omission or error, capped at a quarter of the invoice amount.`,
        ],
      },
      {
        heading: `France: four new mentions with e-invoicing`,
        paragraphs: [
          `France is gradually making structured electronic invoices mandatory between VAT-registered businesses. All businesses must be able to receive them since September 1, 2026; the obligation to issue them applies first to large and mid-sized companies, then to small businesses and micro-enterprises from September 1, 2027. With this reform, four new mentions are added: the client's SIREN number when the client is a business; the delivery address of goods if it differs from the client's address; the nature of the operations (delivery of goods, services or both); and the mention "Option pour le paiement de la taxe d'après les débits" when the supplier has chosen to pay VAT on invoicing rather than on payment.`,
          `An important consequence: once the issuing obligation applies to your business, a PDF invoice is no longer enough for sales to French VAT-registered businesses. The invoice must be issued in a structured format, such as Factur-X, UBL or CII, and sent through an approved platform. A PDF remains suitable for private clients, clients abroad, quotes and receipts. Check the current timeline on impots.gouv.fr.`,
        ],
      },
      {
        heading: `Common mistakes to avoid`,
        list: [
          `Gaps or duplicates in the numbering, often caused by starting a new sequence in a new tool or deleting a cancelled invoice. Keep one continuous sequence and correct mistakes with a credit note.`,
          `Vague descriptions such as "services" or "consulting". Say what was done or delivered, and when.`,
          `Forgetting the reason when no tax is charged. A zero tax rate without an explanation looks like an error.`,
          `Missing payment terms. Without a due date and penalties stated on the invoice, chasing a late payment is harder.`,
          `Rounding differences between lines and totals. Calculate the tax per rate on the total of the lines and keep amounts to the cent.`,
          `Not keeping copies. In France, invoices must generally be kept for 10 years under commercial law; other countries set their own periods, often between 5 and 10 years.`,
        ],
      },
      {
        heading: `Create a complete invoice in a few minutes`,
        paragraphs: [
          `The Toolvance invoice generator lays out these elements for you: invoice number and dates, your details and your client's, one line per product or service with its tax rate, totals calculated per rate, payment method and a notes field. Use the tax or company ID fields for your SIREN or VAT numbers, and the notes for mentions such as payment terms, late-payment penalties, the 40 euro indemnity or "TVA non applicable, art. 293 B du CGI". Everything is calculated in your browser and you download a clean PDF. For French business clients, remember the e-invoicing timeline above.`,
        ],
      },
    ],
    relatedTool: 'invoice-generator',
  },
  fr: {
    slug: `mentions-obligatoires-facture`,
    title: `Mentions obligatoires d'une facture : la liste complète en 2026`,
    metaTitle: `Mentions obligatoires d'une facture en 2026 | Toolvance`,
    metaDescription: `Toutes les mentions obligatoires d'une facture en France : vendeur, client, numérotation, TVA, pénalités, cas particuliers et les 4 nouvelles mentions de 2026.`,
    publishedAt: `2026-12-10`,
    summary: `La liste des mentions obligatoires d'une facture en France, les mentions particulières selon votre situation, les quatre nouvelles mentions liées à la facture électronique et les erreurs à éviter.`,
    intro: [
      `Une facture n'est pas une simple demande de paiement. C'est la pièce qui permet à votre client de vous payer, d'enregistrer la dépense et, pour une entreprise, de récupérer la TVA. Une mention manquante peut retarder un règlement, faire rejeter la facture par un service comptable ou poser problème lors d'un contrôle.`,
      `Ce guide reprend les mentions exigées en France, telles que les présente le site officiel Service-Public Entreprendre, ainsi que les nouveautés liées à la généralisation de la facture électronique. Il s'agit d'informations générales : en cas de doute sur votre situation, vérifiez auprès de votre service des impôts ou d'un expert-comptable.`,
    ],
    sections: [
      {
        heading: `Les mentions obligatoires sur toutes les factures`,
        paragraphs: [
          `Que le client soit un particulier, un professionnel ou une entité publique, une facture doit comporter les mentions suivantes.`,
        ],
        list: [
          `La date d'émission de la facture.`,
          `Un numéro unique, basé sur une séquence chronologique et continue, sans trou ni doublon.`,
          `La date de la vente ou de la prestation : jour de la livraison, de la fin de la prestation ou du versement de l'acompte.`,
          `L'identité du vendeur. Pour un entrepreneur individuel : nom et prénom précédés ou suivis de la mention « Entrepreneur individuel » ou « EI », adresse et numéro SIREN. Pour une société : dénomination sociale, numéro SIREN, adresse du siège social, forme juridique (SARL, SAS, etc.) et montant du capital social. L'adresse de facturation doit figurer si elle diffère du siège.`,
          `L'identité du client : nom de l'entreprise ou nom complet du particulier, et adresse (sauf opposition d'un particulier).`,
          `Le numéro du bon de commande, s'il a été établi par l'acheteur.`,
          `Le numéro de TVA intracommunautaire du vendeur, et celui du client professionnel redevable de la TVA, sauf pour les factures d'un montant total inférieur ou égal à 150 € HT.`,
          `La désignation précise de chaque produit ou prestation (nature, marque, référence ; matériaux fournis et main-d'œuvre pour une prestation).`,
          `Le décompte détaillé de chaque ligne : quantité, prix unitaire HT et taux de TVA applicable, ou la mention de l'exonération.`,
          `Les totaux HT et TTC à payer, en précisant les éventuels frais de transport ou d'emballage.`,
          `Les réductions de prix acquises à la date de la vente : rabais, remises, ristournes.`,
          `La date de règlement et les conditions d'escompte. S'il n'y en a pas, la mention « Escompte pour paiement anticipé : néant ».`,
          `Le taux des pénalités de retard, exigibles sans rappel.`,
          `Entre professionnels, la mention de l'indemnité forfaitaire de 40 € pour frais de recouvrement.`,
        ],
      },
      {
        heading: `Les mentions particulières selon votre situation`,
        paragraphs: [
          `Certaines situations ajoutent des mentions à la liste générale.`,
        ],
        list: [
          `Micro-entrepreneur ou entreprise en franchise en base de TVA : « TVA non applicable, art. 293 B du code général des impôts ».`,
          `Client redevable de la TVA à la place du vendeur : « Auto-liquidation ».`,
          `Membre d'un centre de gestion ou d'une association agréée : « Membre d'une association agréée, le règlement par chèque et carte bancaire est accepté ».`,
          `Vente d'équipements électriques ou électroniques ou de meubles : l'éco-participation.`,
          `Facture établie par le client à la place du vendeur : la mention « Autofacturation ».`,
          `Activité artisanale : les références de l'assurance professionnelle, les coordonnées de l'assureur ou du garant et la couverture géographique.`,
          `Facture à un particulier pour certains biens (électroménager, informatique, téléphonie, jouets, meubles, etc.) : l'existence et la durée de la garantie légale de conformité, d'au moins 2 ans.`,
        ],
      },
      {
        heading: `Les 4 nouvelles mentions liées à la facture électronique`,
        paragraphs: [
          `La facture électronique devient progressivement obligatoire entre entreprises assujetties à la TVA. Toutes les entreprises doivent pouvoir en recevoir depuis le 1er septembre 2026. L'obligation d'en émettre, et avec elle les nouvelles mentions, concerne d'abord les grandes entreprises et les ETI, puis s'étend aux PME et aux micro-entreprises à partir du 1er septembre 2027.`,
        ],
        list: [
          `Le numéro SIREN du client, lorsqu'il s'agit d'une entreprise.`,
          `L'adresse de livraison des biens, si elle diffère de l'adresse du client.`,
          `La nature des opérations : livraison de biens, prestation de services, ou les deux.`,
          `La mention « Option pour le paiement de la taxe d'après les débits », si le prestataire a choisi de payer la TVA dès l'émission de la facture plutôt qu'à l'encaissement.`,
        ],
      },
      {
        heading: `Facture PDF ou facture électronique ?`,
        paragraphs: [
          `Une facture électronique au sens de la réforme n'est pas un simple PDF envoyé par e-mail. Il s'agit d'une facture structurée, dans un format comme Factur-X, UBL ou CII, transmise par une plateforme agréée. Une fois que l'obligation d'émettre s'applique à votre entreprise, un PDF ne suffit plus pour vos ventes à des entreprises françaises assujetties à la TVA.`,
          `Le PDF reste adapté aux clients particuliers, aux clients à l'étranger, aux devis et aux reçus, et pour les PME et micro-entreprises jusqu'à ce que l'obligation d'émettre s'applique à elles. Le calendrier détaillé et la liste des plateformes agréées sont disponibles sur impots.gouv.fr.`,
        ],
      },
      {
        heading: `Les sanctions en cas de mention manquante`,
        paragraphs: [
          `Une facture incomplète expose à des sanctions fiscales : une amende de 15 € par omission ou inexactitude, plafonnée au quart du montant de la facture. Le Code de commerce prévoit en outre des amendes administratives pour les manquements aux règles de facturation, pouvant aller jusqu'à 75 000 € pour une personne physique et 375 000 € pour une personne morale. Une facture non conforme peut aussi empêcher votre client de déduire la TVA, ce qui risque de retarder votre paiement.`,
        ],
      },
      {
        heading: `Les erreurs les plus fréquentes`,
        list: [
          `Une numérotation avec des trous ou des doublons, souvent après un changement d'outil ou la suppression d'une facture annulée. Gardez une seule séquence continue et corrigez une erreur par un avoir, jamais en supprimant la facture.`,
          `Une désignation vague, comme « prestation » ou « conseil ». Précisez ce qui a été fait ou livré, et quand.`,
          `Un taux de TVA à 0 sans la mention qui l'explique, par exemple l'article 293 B du CGI.`,
          `L'oubli des conditions de paiement : date d'échéance, pénalités de retard et indemnité de 40 € entre professionnels.`,
          `Des écarts d'arrondi entre les lignes et les totaux. Calculez la TVA par taux sur le total des lignes et gardez les montants au centime.`,
          `Ne pas conserver ses factures : elles doivent en principe être gardées 10 ans au titre du Code de commerce.`,
        ],
      },
      {
        heading: `Créer une facture complète en quelques minutes`,
        paragraphs: [
          `Le générateur de factures de Toolvance met en page ces éléments pour vous : numéro et dates, vos coordonnées et celles du client, une ligne par produit ou prestation avec son taux de TVA, totaux HT, TVA par taux et TTC calculés automatiquement, mode de paiement et zone de notes. Utilisez les champs d'identifiant pour vos numéros SIREN et de TVA, et les notes pour les mentions comme les conditions de paiement, les pénalités de retard, l'indemnité de 40 € ou « TVA non applicable, art. 293 B du CGI ». Tout est calculé dans votre navigateur et vous téléchargez un PDF propre. Pour vos clients professionnels français, tenez compte du calendrier de la facture électronique présenté plus haut.`,
        ],
      },
    ],
    relatedTool: 'invoice-generator',
  },
};
