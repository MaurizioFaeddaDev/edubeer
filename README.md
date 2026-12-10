# EduBeer

Atlante consultabile della birra, per appassionati curiosi e degustatori. **116 stili BJCP 2021, 631 birre citate come esempi e 30 approfondimenti curati.**

## Avvio

```sh
npm ci
npm run dev
npm run build
npm test
npm run preview
```

React 19, TypeScript e Vite. Hosting statico; nessun backend o account necessario. I dati e i font sono locali: nessun servizio esterno richiesto durante la consultazione.

## Consultazione

- **Stili:** elenco per categoria ufficiale, ricerca globale, filtri per famiglia, categoria e intervalli, ordinamento e CSV. Su desktop un'anteprima affiancata consente di esplorare senza perdere l'elenco; su telefono i nomi aprono direttamente la scheda.
- **Scheda stile:** sintesi italiana, numeri, scala colore, testo ufficiale in inglese, dati per degustatori, birre citate e approfondimenti collegati.
- **Confronta:** da 2 a 5 stili, aggiungibili dalla guida, dalla scheda o dalla ricerca interna. Intervalli ABV/IBU/SRM su scale comuni, valori esatti, tabella con OG/FG e radar secondario ripiegabile. La selezione è salvata in localStorage.
- **Birre:** esempi commerciali citati dal BJCP, con filtri, ricerca, ordinamento e CSV.
- **Approfondimenti:** 30 schede con storia, origine, abbinamento e nota di degustazione, ricercabili per nome, stile e provenienza.

La ricerca globale suggerisce stili e birre. Frecce e Invio selezionano un suggerimento; Invio senza selezione cerca nel catalogo birre. Escape chiude i suggerimenti. Il tasto `/` porta alla ricerca quando non si sta già scrivendo in un campo.

## Fonti e limiti dei dati

Il BJCP descrive gli **stili**, non le singole birre commerciali: ABV, IBU, SRM, OG e FG sono intervalli di stile. Le liste e le schede dichiarano questa distinzione. I filtri numerici mostrano le birre il cui stile interseca l'intervallo richiesto.

Gli approfondimenti sono un corpus editoriale separato. I valori importati sono indicati come **da verificare** finché non sono disponibili fonte puntuale, variante e data di verifica. `src/lib/provenance.ts` conserva questa provenienza senza modificare i dataset generati. I colori SRM sono informazioni di colore, non punteggi. La tacca di un grafico indica il punto medio matematico dell'intervallo, non una misura della birra. Un valore mancante resta non dichiarato; i bicchieri senza dato SRM sono vuoti. La forma del bicchiere è illustrativa.

Gli stili e le birre citate sono generati dal documento ufficiale BJCP 2021:

```sh
python scripts/gen-bjcp-docx.py percorso/2021_Guidelines_Beer_1.25.docx
```

Le sintesi italiane sono in `scripts/bjcp_blurbs.py`. I testi ufficiali in `src/data/bjcp-texts.ts` restano verbatim in inglese; il modulo è caricato a parte (import dinamico in `src/lib/styleTexts.ts`) solo dalle schede, così non pesa sul bundle iniziale. Non modificare manualmente i dataset generati.

Gli approfondimenti (`src/data/beers.ts`, `src/data/styles.ts`, `src/data/types.ts`) sono curati direttamente in questo repository: si modificano a mano, verificando ogni dato su fonti citabili.

## Identità visiva

La homepage pubblica usa il tema **Amarena & burro**: un'apertura pop su fondo burro (`#fff5d6`) con amarena (`#7b193d`) per titoli, link, selezioni e azioni, girasole (`#f5ba42`) e malva (`#e4aed0`) come accenti. Sotto l'apertura le superfici di lettura tornano calme: carta neutra, inchiostro bruno, bordi sottili e amarena riservata a gerarchia e stati. Titoli in Archivo (pesante, famiglia locale `Archivo Pop`), testi e dati in Source Sans 3. Bicchieri SVG arrotondati con il vero colore SRM e microanimazioni che rispettano il movimento ridotto; logo coordinato in `output/branding/edubeer-pop-amarena.png`.

Il tema è uno strato sopra la stessa app: `src/main.tsx` monta `PopTemplate`, che avvolge `App` con logo, apertura e bicchieri pop. I token di base sono in `src/tokens.css`, la struttura pop in `src/pop.css`, la palette in `src/pop-palettes.css` e le rifiniture Amarena in `src/amarena.css` (limitate a `html[data-pop-palette='amarena']`). `DESIGN.md` descrive il sistema; `PRODUCT.md` registra pubblico e vincoli del prodotto. Font WOFF2 latini self-hosted; licenze OFL incluse in `src/assets/`.

La versione precedente («porcellana e petrolio», Source Serif 4, tema chiaro/scuro) resta pubblicata in `/original.html`. In sviluppo `/pop.html` è il laboratorio che confronta le nove palette studiate; non entra nella build.

## URL

```text
#/                            guida agli stili
#/?fam=Lager                  guida filtrata e condivisibile
#/stili                       alias della guida
#/stili/3B                    scheda dello stile
#/stili/27-kellerbier          stile storico
#/birre?q=pilsner              catalogo filtrato
#/birre?stile=3B               birre citate per lo stile
#/b/pilsner-urquell            scheda birra (ID del corpus)
#/confronta                    selezione locale persistente
#/confronta?stili=3B,5D         confronto condiviso (prevale sulla selezione locale)
#/approfondimenti?q=dupont     approfondimenti con ricerca condivisibile
#/a/saison              approfondimento (ID del corpus)
```

Gli ID delle birre e degli approfondimenti derivano dal corpus. I filtri cambiano l'URL senza aggiungere una voce di cronologia per ogni modifica. Gli URL malformati hanno una pagina di recupero.

## Struttura

```text
src/main.tsx                  entry pubblica: tema Amarena & burro
src/legacy.tsx                entry di original.html (versione precedente)
src/App.tsx                   shell, navigazione e stato delle query
src/lib/routes.ts             parsing e link delle route
src/lib/catalog.ts            catalogo e filtri birre
src/lib/styleFilter.ts        ricerca e filtri stili
src/lib/compare.ts            selezione, ordinamenti e metriche
src/lib/csv.ts                esportazione CSV
src/lib/__tests__/            test di dominio, route e contrasto
src/ui/StyleGuide.tsx          elenco e anteprima
src/ui/StylePage.tsx           scheda stile
src/ui/StyleElements.tsx       numeri, scala SRM e selezione confronto
src/ui/CompareView.tsx         confronto e ricerca interna
src/ui/PopTemplate.tsx         involucro del tema e animazioni dei bicchieri
src/ui/PopIntroduction.tsx     apertura della homepage
src/ui/charts/                intervalli e radar
src/ui/                       catalogo, schede, ricerca e filtri
src/data/                     dataset e provenienza
src/styles.css                layout, componenti e responsive
src/tokens.css                token di base
src/pop.css                   struttura pop: header, apertura, card
src/pop-palettes.css          le nove palette del laboratorio
src/amarena.css               rifiniture del tema Amarena & burro
```

## Verifica

`npm test` verifica filtri, ricerca, CSV, confronto, colori, route condivisibili e contrasto del tema. `npm run build` esegue TypeScript e produce `dist/`, con dati BJCP e dipendenze separati per caching.

Il refactor è verificato anche in Chrome headless: guida, schede, ricerca da tastiera, filtri e ricarica URL, CSV, confronto e limite di cinque stili, percorsi tra stili/birre/approfondimenti, stati vuoti e indirizzi malformati. Controlli responsive a 1440, 1024, 390 e 320 px. Evidenze locali non versionate in `.impeccable/review/`.

La configurazione di deploy statico è in `vercel.json`; Vercel pubblica automaticamente ogni push su `main`.


## Verifica dell'audit

```sh
npm ci
npx playwright install chromium
npm test
npm run test:e2e
npm run test:perf
```

Playwright è una dipendenza di sviluppo versionata. I test E2E avviano una preview della build, verificano regressioni, condivisione e sincronizzazione fra schede, accessibilità da tastiera e layout da 320 a 1440 px. In alternativa al Chromium scaricato, impostare `PLAYWRIGHT_CHANNEL=chrome` per un Chrome già installato. In PowerShell: `$env:PLAYWRIGHT_CHANNEL='chrome'`.

`npm run test:perf` misura digitazione e DOM con CPU rallentata 6× e viewport 390×844. È una diagnosi riproducibile, non un punteggio INP reale. Report e trace sono in `playwright-report/` e `test-results/` (non versionati). La CI esegue unit test, build ed E2E.

I filtri numerici da URL sono limitati al dominio e riordinati quando invertiti. Il colore interseca l'intervallo SRM di stile, su un dominio completo 1–40. Le categorie attive sono rimovibili dal riepilogo; il filtro stili è ricercabile per nome e codice.

Il ritorno alle liste conserva query e posizione durante la navigazione nella stessa sessione dell'app. Il cambio pagina porta il focus al contenuto. Il confronto si sincronizza fra schede aperte; un link condiviso importa una fotografia degli ID, validati e deduplicati (massimo cinque). Il link generato dal pannello Condividi riflette sempre la selezione corrente.

Le definizioni di ABV, IBU, SRM, OG e FG sono disponibili accanto ai numeri. Le relazioni fra approfondimenti e BJCP sono esplicitamente presentate come stili correlati, senza scegliere arbitrariamente un unico codice.

Il catalogo mostra 60 birre alla volta. «Mostra altre» aggiunge il gruppo successivo e porta il focus alla prima nuova voce; tornando dalla scheda resta visibile quanto già caricato. Ricerca, conteggi e CSV riguardano sempre tutte le birre corrispondenti.
