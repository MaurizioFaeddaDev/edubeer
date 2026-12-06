import { useEffect, useState } from 'react';
import type { BjcpStyleTexts } from '../data/bjcp-texts';

export type { BjcpStyleTexts };

// The official BJCP texts are the heaviest part of the corpus, so they live in
// their own chunk and are fetched only when a detail page needs them (T-004).
let corpus: Promise<Record<string, BjcpStyleTexts>> | undefined;

function loadCorpus(): Promise<Record<string, BjcpStyleTexts>> {
  // Drop the cached promise on failure so a later visit can retry the fetch.
  corpus ??= import('../data/bjcp-texts').then(m => m.BJCP_TEXTS).catch(err => { corpus = undefined; throw err; });
  return corpus;
}

export function loadStyleTexts(id: string): Promise<BjcpStyleTexts | undefined> {
  return loadCorpus().then(all => all[id]);
}

export type StyleTextsState =
  | { status: 'loading' }
  | { status: 'ready'; texts: BjcpStyleTexts | undefined }
  | { status: 'error' };

/** Loads the official texts of one style; re-runs when the style changes. */
export function useStyleTexts(id: string): StyleTextsState {
  const [state, setState] = useState<{ id: string; value: StyleTextsState }>({ id, value: { status: 'loading' } });
  useEffect(() => {
    let alive = true;
    loadStyleTexts(id).then(
      texts => { if (alive) setState({ id, value: { status: 'ready', texts } }); },
      () => { if (alive) setState({ id, value: { status: 'error' } }); },
    );
    return () => { alive = false; };
  }, [id]);
  // Never show the previous style's texts while the new ones are loading.
  return state.id === id ? state.value : { status: 'loading' };
}
