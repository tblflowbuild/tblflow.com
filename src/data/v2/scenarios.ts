import { HERO_DEMO_QUOTES } from '@/data/heroDemo';

/**
 * Fictional records of the /v2 scenes, one case per section (the home keeps
 * its own). Names and amounts are the illustrative ones already used on the
 * site: the accepted quotes of the hero demo, and the overdue invoices of the
 * hero tour. Locale-independent; labels come from the v2 copy.
 */
export interface V2Row {
  label: string;
  amount: number;
}

/** "Connect": orders created from the accepted quotes, waiting for approval. */
export const V2_PENDING_ORDERS: readonly V2Row[] = HERO_DEMO_QUOTES.filter((quote) => quote.accepted).map(
  (quote) => ({ label: quote.client, amount: quote.amount })
);

/** "AI under control": the invoices the reminder agent proposes to chase. */
export const V2_LATE_INVOICES: readonly V2Row[] = [
  { label: 'Studio Nova', amount: 2150 },
  { label: 'Bureau Duval', amount: 1720 },
  { label: 'Atelier Morel', amount: 1280 },
];
