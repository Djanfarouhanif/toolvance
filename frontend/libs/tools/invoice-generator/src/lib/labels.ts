import { DocKind, DocLang } from './invoice';

/** Words printed ON the document (its own language, independent from the interface language). */
export interface DocLabels {
  title: Record<DocKind, string>;
  number: string;
  issueDate: string;
  secondDate: Record<DocKind, string>;
  from: string;
  to: Record<DocKind, string>;
  taxId: string;
  description: string;
  quantity: string;
  unitPrice: string;
  tax: string;
  amount: string;
  /** Column header when no line carries tax. */
  amountNoTax: string;
  subtotal: string;
  taxLine: string;
  total: Record<DocKind, string>;
  totalNoTax: Record<DocKind, string>;
  paid: string;
  paymentMethod: string;
  notes: string;
  page: string;
}

export const DOC_LABELS: Record<DocLang, DocLabels> = {
  en: {
    title: { invoice: 'Invoice', receipt: 'Receipt', quote: 'Quote' },
    number: 'No.',
    issueDate: 'Date',
    secondDate: { invoice: 'Due date', receipt: 'Paid on', quote: 'Valid until' },
    from: 'From',
    to: { invoice: 'Bill to', receipt: 'Received from', quote: 'Quote for' },
    taxId: 'Tax ID',
    description: 'Description',
    quantity: 'Qty',
    unitPrice: 'Unit price',
    tax: 'Tax',
    amount: 'Amount',
    amountNoTax: 'Amount',
    subtotal: 'Subtotal',
    taxLine: 'Tax',
    total: { invoice: 'Total due', receipt: 'Amount paid', quote: 'Total' },
    totalNoTax: { invoice: 'Total due', receipt: 'Amount paid', quote: 'Total' },
    paid: 'PAID',
    paymentMethod: 'Payment method',
    notes: 'Notes',
    page: 'Page',
  },
  fr: {
    title: { invoice: 'Facture', receipt: 'Reçu', quote: 'Devis' },
    number: 'N°',
    issueDate: 'Date',
    secondDate: { invoice: "Date d'échéance", receipt: 'Payé le', quote: "Valable jusqu'au" },
    from: 'Émetteur',
    to: { invoice: 'Facturé à', receipt: 'Reçu de', quote: 'Client' },
    taxId: 'N° TVA / SIRET',
    description: 'Désignation',
    quantity: 'Qté',
    unitPrice: 'Prix unitaire',
    tax: 'TVA',
    amount: 'Montant HT',
    amountNoTax: 'Montant',
    subtotal: 'Total HT',
    taxLine: 'TVA',
    total: { invoice: 'Total TTC', receipt: 'Montant payé', quote: 'Total TTC' },
    totalNoTax: { invoice: 'Total à payer', receipt: 'Montant payé', quote: 'Total' },
    paid: 'PAYÉ',
    paymentMethod: 'Moyen de paiement',
    notes: 'Notes',
    page: 'Page',
  },
};
