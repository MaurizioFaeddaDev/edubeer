export type MetricEvidence =
  | { status: 'declared' | 'estimated'; source: string; url: string; checkedAt: string; variant: string }
  | { status: 'unverified'; source: string; checkedAt: null; variant: null }
  | { status: 'missing'; source: null; checkedAt: null; variant: null };
export type BeerEvidence = Record<'abv' | 'ibu' | 'srm', MetricEvidence>;

// Per-metric evidence for the deep-dive values in src/data/beers.ts. Only add a verified
// record with a precise source, product variant and actual review date.
export const BEER_EVIDENCE: Record<string, BeerEvidence> = {};
export function evidenceFor(id: string): BeerEvidence {
  const unverified: MetricEvidence = { status: 'unverified', source: 'Corpus editoriale EduBeer', checkedAt: null, variant: null };
  return BEER_EVIDENCE[id] ?? { abv: unverified, ibu: unverified, srm: unverified };
}
export const EVIDENCE_LABELS = { declared: 'Dichiarato dalla fonte', estimated: 'Stima documentata', unverified: 'Da verificare', missing: 'Non disponibile' };
