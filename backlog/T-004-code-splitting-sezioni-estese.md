# Ticket T-004 — Code-splitting delle sezioni estese

- **id**: T-004
- **tipo**: chore
- **stato**: done
- **priorità**: P2 (backlog)
- **complessità**: M
- **dipendenze**: T-003 (consigliata: misurare before/after con la suite verde)

## User story

Come visitatore del sito su mobile, voglio che il bundle iniziale non contenga
tutto il corpus, per avere un caricamento più rapido.

## Acceptance criteria

- [x] Le sezioni estese BJCP (testi lunghi: aroma, sapore, storia…) sono caricate
      **solo nella scheda** (lazy, non nel bundle iniziale)
- [x] Il bundle iniziale scende sotto i 500 KB raw (oggi li supera per via dei testi BJCP)
- [x] Le schede funzionano identicamente: i testi si vedono interi quando si apre la scheda
- [x] Le pagine hash del router (`#/`, `#/birre`, `#/confronta`, `#/approfondimenti`) restano accessibili
- [x] `vercel.json` **non viene modificato** (routing su hash: nessun rewrite SPA — regola dello skill)
- [x] `npm run build` passa in verde e la suite di T-003 resta verde

## Note

- Fonte del problema: tutto il corpus è compilato nel bundle (README, sezione Struttura).
- Misurare la dimensione del bundle prima/dopo e riportarla nel Registro.

## Registro

- 2025-12 — aperto da PO (da README "Non fatto"); PM materializza il ticket.

## Misura audit — 7 novembre 2026
Il profilo riproducibile `npm run test:perf` rileva il costo di rendering del catalogo. T-016 introduce gruppi da 60 schede; questa ottimizzazione non è lazy loading dei testi BJCP. La separazione del corpus resta una distinta evoluzione del generatore, da misurare sul trasferimento iniziale prima di modificare le fonti generate.

## Chiusura — 6 dicembre 2026
- Il generatore scrive i testi ufficiali in `src/data/bjcp-texts.ts`; `bjcp.ts` tiene solo dati vitali e blurb. `src/lib/styleTexts.ts` li carica con un import dinamico, solo nelle schede stile e birra.
- Misura con `npm run test:perf` (nuovo profilo `initial-load`, dimensioni decodificate, viewport 390×844):
  - JavaScript iniziale: 676 KB → 412 KB (chunk `bjcp` 351 KB → 85 KB; i testi, 268 KB, arrivano solo aprendo una scheda).
  - Logo da PNG 1.264 KB a WebP 41 KB.
  - Totale scaricato dalla home: 2.054 KB → 567 KB.
  - Profilo catalogo invariato (mediana 99 → 94 ms, rumore di misura).
- Nuovo test E2E `tests/e2e/lazy-texts.spec.ts`: la home non scarica i testi, le schede li mostrano interi.
