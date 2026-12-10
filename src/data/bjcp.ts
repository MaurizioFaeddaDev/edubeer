// ⚠ FILE GENERATO da scripts/gen-bjcp-docx.py — non modificare a mano.
// Fonte: 2021_Guidelines_Beer_1.25.docx (documento ufficiale BJCP).
// 116 stili: tutti i numerati (1A–34C) e i 9 storici della categoria 27.
// I blurb italiani sono in scripts/bjcp-blurbs.py; i testi ufficiali (inglese,
// verbatim) sono in bjcp-texts.ts, caricato a parte solo dalle schede.

import type { BeerStyleId } from './types';

/** Uno stile BJCP 2021, con i dati vitali ufficiali. */
export interface BjcpStyle {
  /** Chiave unica e slug nell'URL, es. "3B" oppure "27-kellerbier". */
  id: string;
  /** Etichetta ufficiale: "3B", "27" per gli stili storici. */
  code: string;
  name: string;
  categoryId: string;
  category: string;
  /** Famiglia larga, allineata a quelle dell'archivio. */
  family: string;
  /** Colore SRM al centro dell'intervallo ufficiale. */
  srm: number | null;
  /** Intervallo SRM ufficiale [min, max]. */
  color: [number, number] | null;
  /** [min, max] in % vol, o null quando lo stile non lo dichiara. */
  abv: [number, number] | null;
  /** [min, max] IBU, o null quando lo stile non lo dichiara. */
  ibu: [number, number] | null;
  og: [number, number] | null;
  fg: [number, number] | null;
  /** Rilettura italiana: cosa definisce lo stile e cosa lo distingue. */
  blurb: string;
}

export const BJCP_STYLES: BjcpStyle[] = [
  {
    id: "1A", code: "1A", name: "American Light Lager",
    categoryId: "1", category: "Standard American Beer", family: "Lager",
    srm: 2.5, color: [2, 3],
    abv: [2.8, 4.2], ibu: [8, 12], og: [1.028, 1.04], fg: [0.998, 1.008],
    blurb: "Lager americana leggerissima, altamente gasata e quasi senza sapori, pensata per essere bevuta ghiacciata. Mais o riso alleggeriscono il corpo: è la birra che ha separato per sempre il mercato di massa dalla tradizione europea.",
  },
  {
    id: "1B", code: "1B", name: "American Lager",
    categoryId: "1", category: "Standard American Beer", family: "Lager",
    srm: 2.8, color: [2, 3.5],
    abv: [4.2, 5.3], ibu: [8, 18], og: [1.04, 1.05], fg: [1.004, 1.01],
    blurb: "Lager pallida, neutra e ben attenuata, con amaro basso e carbonazione alta. Il suo pregio è non avere difetti, non avere carattere.",
  },
  {
    id: "1C", code: "1C", name: "Cream Ale",
    categoryId: "1", category: "Standard American Beer", family: "Speciale",
    srm: 3.5, color: [2, 5],
    abv: [4.2, 5.6], ibu: [8, 20], og: [1.042, 1.055], fg: [1.006, 1.012],
    blurb: "Ale americana chiara brassata con lievito da lager o a fermentazione mista: pulita, secca, molto gasata. Il nome non significa «cremosa»: è un'ale che imita la lager, nata nella seconda metà dell'Ottocento nel Nord-Est degli Stati Uniti per competere con le lager.",
  },
  {
    id: "1D", code: "1D", name: "American Wheat Beer",
    categoryId: "1", category: "Standard American Beer", family: "Speciale",
    srm: 4.5, color: [3, 6],
    abv: [4, 5.5], ibu: [15, 30], og: [1.04, 1.055], fg: [1.008, 1.013],
    blurb: "Birra di frumento americana dal lievito neutro: niente banana né chiodi di garofano. Anchor l'ha introdotta nel 1984 e Widmer l'ha resa popolare; è il ponte fra la Weissbier bavarese e la sensibilità americana del luppolo.",
  },
  {
    id: "2A", code: "2A", name: "International Pale Lager",
    categoryId: "2", category: "International Lager", family: "Lager",
    srm: 4, color: [2, 6],
    abv: [4.5, 6], ibu: [18, 25], og: [1.042, 1.05], fg: [1.008, 1.012],
    blurb: "Lager chiara internazionale, ben attenuata e senza spigoli, spesso prodotta con succedanei come mais o riso. Raccoglie le lager commerciali esportate: competenti, dissetanti, dimenticabili.",
  },
  {
    id: "2B", code: "2B", name: "International Amber Lager",
    categoryId: "2", category: "International Lager", family: "Lager",
    srm: 10, color: [6, 14],
    abv: [4.5, 6], ibu: [8, 25], og: [1.042, 1.055], fg: [1.008, 1.014],
    blurb: "Lager ambrata morbida, con caramello e tostato leggeri e amaro contenuto. È la Vienna o la Märzen reinterpretata su scala industriale multinazionale.",
  },
  {
    id: "2C", code: "2C", name: "International Dark Lager",
    categoryId: "2", category: "International Lager", family: "Lager",
    srm: 22, color: [14, 30],
    abv: [4.2, 6], ibu: [8, 20], og: [1.044, 1.056], fg: [1.008, 1.012],
    blurb: "Versione scura e più dolce della lager internazionale, con corpo e sapore poco maggiori e amaro sempre basso. Il colore viene dal malto scuro, non dalla tostatura: niente caffè.",
  },
  {
    id: "3A", code: "3A", name: "Czech Pale Lager",
    categoryId: "3", category: "Czech Lager", family: "Lager",
    srm: 4.5, color: [3, 6],
    abv: [3, 4.1], ibu: [20, 35], og: [1.028, 1.044], fg: [1.008, 1.014],
    blurb: "Lager ceca chiara, leggera e luppolata, più beverina della Premium Pils: stesso vocabolario di Saaz e stessa maltosità, volume abbassato. In Repubblica Ceca si chiama světlé výčepní pivo.",
  },
  {
    id: "3B", code: "3B", name: "Czech Premium Pale Lager",
    categoryId: "3", category: "Czech Lager", family: "Lager",
    srm: 4.8, color: [3.5, 6],
    abv: [4.2, 5.8], ibu: [30, 45], og: [1.044, 1.06], fg: [1.013, 1.017],
    blurb: "La Pilsner di Plzeň: maltosità complessa, amaro di Saaz lungo e rotondo, finale che non finisce mai. Il decotto di mosto è ciò che dà la profondità di pane che le versioni semplificate non hanno.",
  },
  {
    id: "3C", code: "3C", name: "Czech Amber Lager",
    categoryId: "3", category: "Czech Lager", family: "Lager",
    srm: 13, color: [10, 16],
    abv: [4.4, 5.8], ibu: [20, 35], og: [1.044, 1.06], fg: [1.013, 1.017],
    blurb: "Lager ambrata ceca, maltata, con luppolatura da bassa a sostenuta. Polotmavé: il colore è quello del miele scuro e l'equilibrio può pendere dal pane biscottato al caramello.",
  },
  {
    id: "3D", code: "3D", name: "Czech Dark Lager",
    categoryId: "3", category: "Czech Lager", family: "Lager",
    srm: 26, color: [17, 35],
    abv: [4.4, 5.8], ibu: [18, 34], og: [1.044, 1.06], fg: [1.013, 1.017],
    blurb: "Lager scura ceca, ricca e maltata, con tostatura variabile da quasi assente a decisa. Tmavé pivo: può somigliare a una Dunkel o a una stout leggera, e resta sempre beverina.",
  },
  {
    id: "4A", code: "4A", name: "Munich Helles",
    categoryId: "4", category: "Pale Malty European Lager", family: "Lager",
    srm: 4, color: [3, 5],
    abv: [4.7, 5.4], ibu: [16, 22], og: [1.044, 1.048], fg: [1.006, 1.012],
    blurb: "Lager bavarese dorata, dal finale morbido e asciutto, con luppolo appena percettibile. Nata a Monaco nel 1894 per contrastare l'invasione delle Pilsner boeme: la maltosità vince, ma non diventa dolce.",
  },
  {
    id: "4B", code: "4B", name: "Festbier",
    categoryId: "4", category: "Pale Malty European Lager", family: "Lager",
    srm: 5, color: [4, 6],
    abv: [5.8, 6.3], ibu: [18, 25], og: [1.054, 1.057], fg: [1.01, 1.012],
    blurb: "Lager bavarese chiara e più forte, brassata per l'Oktoberfest moderna. Dal 1990 ha soppiantato la Märzen sui banchi della festa: più chiara, più secca, pericolosamente beverina.",
  },
  {
    id: "4C", code: "4C", name: "Helles Bock",
    categoryId: "4", category: "Pale Malty European Lager", family: "Lager",
    srm: 7.5, color: [6, 9],
    abv: [6.3, 7.4], ibu: [23, 35], og: [1.064, 1.072], fg: [1.011, 1.018],
    blurb: "Bock chiara e forte, con finale ben attenuato che la rende scorrevole. Il luppolo è più presente e il malto meno profondo rispetto agli altri Bock: è la Maibock di maggio.",
  },
  {
    id: "5A", code: "5A", name: "German Leichtbier",
    categoryId: "5", category: "Pale Bitter European Beer", family: "Lager",
    srm: 2.8, color: [1.5, 4],
    abv: [2.4, 3.6], ibu: [15, 28], og: [1.026, 1.034], fg: [1.006, 1.01],
    blurb: "Lager tedesca leggera, molto attenuata e a basso contenuto calorico, con amaro e aromi ancora riconoscibili. È la risposta tedesca alla birra «light»: stessa pulizia, meno alcol.",
  },
  {
    id: "5B", code: "5B", name: "Kölsch",
    categoryId: "5", category: "Pale Bitter European Beer", family: "Ale",
    srm: 4.2, color: [3.5, 5],
    abv: [4.4, 5.2], ibu: [18, 30], og: [1.044, 1.05], fg: [1.007, 1.011],
    blurb: "Ale di Colonia, chiara e brillante, con equilibrio delicato fra malto, frutta e luppolo e finale morbido. Si serve in un cilindro da 0,2 litri (Stange) e solo i birrifici dell'area di Colonia possono chiamarla così.",
  },
  {
    id: "5C", code: "5C", name: "German Helles Exportbier",
    categoryId: "5", category: "Pale Bitter European Beer", family: "Lager",
    srm: 5, color: [4, 6],
    abv: [5, 6], ibu: [20, 30], og: [1.05, 1.058], fg: [1.008, 1.015],
    blurb: "Lager dorata di Dortmund, più forte e con corpo maggiore, che bilancia maltosità morbida e amaro deciso. L'acqua solfatica della Ruhr ne esalta il finale luppolato.",
  },
  {
    id: "5D", code: "5D", name: "German Pils",
    categoryId: "5", category: "Pale Bitter European Beer", family: "Lager",
    srm: 3, color: [2, 4],
    abv: [4.4, 5.2], ibu: [22, 40], og: [1.044, 1.05], fg: [1.008, 1.013],
    blurb: "Pils tedesca secca e amara, con aroma di luppolo in primo piano e colore oro brillante. Più asciutta e aggressiva della cugina boema: qui il luppolo è il protagonista, non l'ospite.",
  },
  {
    id: "6A", code: "6A", name: "Märzen",
    categoryId: "6", category: "Amber Malty European Lager", family: "Lager",
    srm: 12.5, color: [8, 17],
    abv: [5.6, 6.3], ibu: [18, 24], og: [1.054, 1.06], fg: [1.01, 1.014],
    blurb: "Lager ambrata bavarese, tostata e morbida, con amaro contenuto e finale asciutto. Brassata in marzo e maturata in cantina fino all'autunno: era la birra dell'Oktoberfest prima della Festbier.",
  },
  {
    id: "6B", code: "6B", name: "Rauchbier",
    categoryId: "6", category: "Amber Malty European Lager", family: "Lager",
    srm: 17, color: [12, 22],
    abv: [4.8, 6], ibu: [20, 30], og: [1.05, 1.057], fg: [1.012, 1.016],
    blurb: "Lager ambrata affumicata con legno di faggio, dal profilo Märzen arricchito di fumo. A Bamberga il riferimento è la Schlenkerla: l'affumicato è il punto, non un difetto.",
  },
  {
    id: "6C", code: "6C", name: "Dunkles Bock",
    categoryId: "6", category: "Amber Malty European Lager", family: "Lager",
    srm: 18, color: [14, 22],
    abv: [6.3, 7.2], ibu: [20, 27], og: [1.064, 1.072], fg: [1.013, 1.019],
    blurb: "Lager scura e forte, maltata e tostata, senza dolcezza stucchevole in finale. È il Bock invernale: pane scuro, frutta secca, corpo sostenuto.",
  },
  {
    id: "7A", code: "7A", name: "Vienna Lager",
    categoryId: "7", category: "Amber Bitter European Beer", family: "Lager",
    srm: 12, color: [9, 15],
    abv: [4.7, 5.5], ibu: [18, 30], og: [1.048, 1.055], fg: [1.01, 1.014],
    blurb: "Lager ambrata continentale di forza media, maltata e tostata con eleganza, dall'amaro moderato e finale asciutto. Nata a Vienna nel 1841, a fine Ottocento è emigrata in Messico con birrai austriaci come Santiago Graf.",
  },
  {
    id: "7B", code: "7B", name: "Altbier",
    categoryId: "7", category: "Amber Bitter European Beer", family: "Ale",
    srm: 13, color: [9, 17],
    abv: [4.3, 5.5], ibu: [25, 50], og: [1.044, 1.052], fg: [1.008, 1.014],
    blurb: "Ale tedesca di Düsseldorf, ambrata, ben attenuata e amara, con corpo fermo e palato morbido. «Alt» significa vecchio: fermentata più fredda e maturata a lungo, è il ponte fra Ale e Lager.",
  },
  {
    id: "8A", code: "8A", name: "Munich Dunkel",
    categoryId: "8", category: "Dark European Lager", family: "Lager",
    srm: 22.5, color: [17, 28],
    abv: [4.5, 5.6], ibu: [18, 28], og: [1.048, 1.056], fg: [1.01, 1.016],
    blurb: "Lager scura bavarese, profondamente maltata, di pane e crosta di pane, senza note tostate o bruciate. È l'opposto della Schwarzbier: qui conta la crosta di pane, non il caffè.",
  },
  {
    id: "8B", code: "8B", name: "Schwarzbier",
    categoryId: "8", category: "Dark European Lager", family: "Lager",
    srm: 24.5, color: [19, 30],
    abv: [4.4, 5.4], ibu: [20, 35], og: [1.046, 1.052], fg: [1.01, 1.016],
    blurb: "Lager nera tedesca che unisce tostato morbido e amaro moderato, con corpo leggero e finale asciutto. Il colore inganna: è più leggera e beverina di molte bionde.",
  },
  {
    id: "9A", code: "9A", name: "Doppelbock",
    categoryId: "9", category: "Strong European Beer", family: "Lager",
    srm: 15.5, color: [6, 25],
    abv: [7, 10], ibu: [16, 26], og: [1.072, 1.112], fg: [1.016, 1.024],
    blurb: "Lager tedesca forte e molto maltata, chiara o scura. I nomi finiscono in -ator (Salvator, Celebrator); i monaci la bevevano come «pane liquido» durante la Quaresima.",
  },
  {
    id: "9B", code: "9B", name: "Eisbock",
    categoryId: "9", category: "Strong European Beer", family: "Lager",
    srm: 23.5, color: [17, 30],
    abv: [9, 14], ibu: [25, 35], og: [1.078, 1.12], fg: [1.02, 1.035],
    blurb: "Lager scura forte e viscosa, concentrata congelando la birra e rimuovendo il ghiaccio. L'alcol è alto ma deve scaldare, non bruciare: la tecnica toglie acqua, non sapore.",
  },
  {
    id: "9C", code: "9C", name: "Baltic Porter",
    categoryId: "9", category: "Strong European Beer", family: "Speciale",
    srm: 23.5, color: [17, 30],
    abv: [6.5, 9.5], ibu: [20, 40], og: [1.06, 1.09], fg: [1.016, 1.024],
    blurb: "Birra scura e forte del Baltico, maltata e calda, con frutta scura e tostato senza note bruciate. Spesso fermentata con lievito da lager: il risultato è una porter dal finale morbido.",
  },
  {
    id: "10A", code: "10A", name: "Weissbier",
    categoryId: "10", category: "German Wheat Beer", family: "Ale",
    srm: 4, color: [2, 6],
    abv: [4.3, 5.6], ibu: [8, 15], og: [1.044, 1.053], fg: [1.008, 1.014],
    blurb: "Birra di frumento bavarese chiara, molto gasata, dal profilo di banana e chiodi di garofano del lievito. Il 4-vinilguaiacolo e l'isoamil acetato non sono difetti: sono lo stile.",
  },
  {
    id: "10B", code: "10B", name: "Dunkles Weissbier",
    categoryId: "10", category: "German Wheat Beer", family: "Ale",
    srm: 18.5, color: [14, 23],
    abv: [4.3, 5.6], ibu: [10, 18], og: [1.044, 1.057], fg: [1.008, 1.014],
    blurb: "Weissbier scura, con banana e chiodi di garofano sostenuti da pane tostato e caramello. Corpo cremoso e finale leggero: la versione invernale della Weissbier.",
  },
  {
    id: "10C", code: "10C", name: "Weizenbock",
    categoryId: "10", category: "German Wheat Beer", family: "Ale",
    srm: 15.5, color: [6, 25],
    abv: [6.5, 9], ibu: [15, 30], og: [1.064, 1.09], fg: [1.015, 1.022],
    blurb: "Birra di frumento forte che unisce il lievito della Weissbier alla ricchezza del Bock. Esiste chiara e scura, e copre sia la forza del Bock sia quella del Doppelbock.",
  },
  {
    id: "11A", code: "11A", name: "Ordinary Bitter",
    categoryId: "11", category: "British Bitter", family: "Ale",
    srm: 11, color: [8, 14],
    abv: [3.2, 3.8], ibu: [25, 35], og: [1.03, 1.039], fg: [1.007, 1.011],
    blurb: "Bitter inglese di bassa gradazione, pensata per la sessione: amaro erbaceo, corpo snello, servita dalla cask a 11-13 °C. L'amaro c'è, ma la beva conta di più.",
  },
  {
    id: "11B", code: "11B", name: "Best Bitter",
    categoryId: "11", category: "British Bitter", family: "Ale",
    srm: 12, color: [8, 16],
    abv: [3.8, 4.6], ibu: [25, 40], og: [1.04, 1.048], fg: [1.008, 1.012],
    blurb: "Il gradino intermedio della scala Bitter: più corpo e malto dell'Ordinary, amaro sempre sostenuto. Il nome «best» indica la gradazione, non la qualità.",
  },
  {
    id: "11C", code: "11C", name: "Strong Bitter",
    categoryId: "11", category: "British Bitter", family: "Ale",
    srm: 13, color: [8, 18],
    abv: [4.6, 6.2], ibu: [30, 50], og: [1.048, 1.06], fg: [1.01, 1.016],
    blurb: "Bitter inglese di forza media o medio-alta, con equilibrio variabile fra malto e luppolo. È la fascia più larga della famiglia: ogni birraio la interpreta a modo suo.",
  },
  {
    id: "12A", code: "12A", name: "British Golden Ale",
    categoryId: "12", category: "Pale Commonwealth Beer", family: "Ale",
    srm: 3.5, color: [2, 5],
    abv: [3.8, 5], ibu: [20, 45], og: [1.038, 1.053], fg: [1.006, 1.012],
    blurb: "Ale britannica chiara e luppolata, nata come birra estiva da bere fresca. Più beverina della Bitter e con luppoli moderni: il ponte fra la tradizione inglese e la pale ale americana.",
  },
  {
    id: "12B", code: "12B", name: "Australian Sparkling Ale",
    categoryId: "12", category: "Pale Commonwealth Beer", family: "Ale",
    srm: 5.5, color: [4, 7],
    abv: [4.5, 6], ibu: [20, 35], og: [1.038, 1.05], fg: [1.004, 1.006],
    blurb: "Ale australiana chiara e molto gasata, dal corpo medio-pieno ma finale asciutto. Coopers la produce dal 1862: luppolo terroso e frutta a nocciolo per un clima caldo.",
  },
  {
    id: "12C", code: "12C", name: "English IPA",
    categoryId: "12", category: "Pale Commonwealth Beer", family: "Ale",
    srm: 10, color: [6, 14],
    abv: [5, 7.5], ibu: [40, 60], og: [1.05, 1.07], fg: [1.01, 1.015],
    blurb: "IPA inglese: amara, ben attenuata, secca, con aroma di luppoli britannici. Più terrosa e meno fruttata di quella americana, discende dalle birre d'esportazione di Burton upon Trent.",
  },
  {
    id: "13A", code: "13A", name: "Dark Mild",
    categoryId: "13", category: "Brown British Beer", family: "Ale",
    srm: 19.5, color: [14, 25],
    abv: [3, 3.8], ibu: [10, 25], og: [1.03, 1.038], fg: [1.008, 1.013],
    blurb: "Ale inglese scura e leggera, maltata e bevibile in quantità. L'amaro è basso e la tostatura delicata: era la birra quotidiana dell'operaio inglese.",
  },
  {
    id: "13B", code: "13B", name: "British Brown Ale",
    categoryId: "13", category: "Brown British Beer", family: "Ale",
    srm: 17, color: [12, 22],
    abv: [4.2, 5.9], ibu: [20, 30], og: [1.04, 1.052], fg: [1.008, 1.013],
    blurb: "Ale inglese bruna, caramellata e maltata, senza la tostatura della Porter. Equilibrata e saporita, di solito un po' più forte della media britannica.",
  },
  {
    id: "13C", code: "13C", name: "English Porter",
    categoryId: "13", category: "Brown British Beer", family: "Ale",
    srm: 25, color: [20, 30],
    abv: [4, 5.4], ibu: [18, 35], og: [1.04, 1.052], fg: [1.008, 1.014],
    blurb: "Porter inglese di forza media, bruna scura, con tostato contenuto e note di cioccolato e caramello. È la madre della Stout, nata per gli scaricatori dei mercati londinesi.",
  },
  {
    id: "14A", code: "14A", name: "Scottish Light",
    categoryId: "14", category: "Scottish Ale", family: "Ale",
    srm: 21, color: [17, 25],
    abv: [2.5, 3.3], ibu: [10, 20], og: [1.03, 1.035], fg: [1.01, 1.013],
    blurb: "Ale scozzese leggera, maltata, con caramello, tostato e frutta. Una punta di tostatura asciutta tiene a bada il residuo dolce: 60 scellini, nella vecchia nomenclatura.",
  },
  {
    id: "14B", code: "14B", name: "Scottish Heavy",
    categoryId: "14", category: "Scottish Ale", family: "Ale",
    srm: 16, color: [12, 20],
    abv: [3.3, 3.9], ibu: [10, 20], og: [1.035, 1.04], fg: [1.01, 1.015],
    blurb: "Ale scozzese di bassa gradazione, morbida e maltata, con caramello e frutta leggera. Corrisponde ai vecchi «70 scellini».",
  },
  {
    id: "14C", code: "14C", name: "Scottish Export",
    categoryId: "14", category: "Scottish Ale", family: "Ale",
    srm: 16, color: [12, 20],
    abv: [3.9, 6], ibu: [15, 30], og: [1.04, 1.06], fg: [1.01, 1.016],
    blurb: "Ale scozzese di forza media, maltata e rotonda, con caramello e frutta. Gli «80 scellini» della nomenclatura storica.",
  },
  {
    id: "15A", code: "15A", name: "Irish Red Ale",
    categoryId: "15", category: "Irish Beer", family: "Ale",
    srm: 11.5, color: [9, 14],
    abv: [3.8, 5], ibu: [18, 28], og: [1.036, 1.046], fg: [1.01, 1.014],
    blurb: "Ale irlandese rossa, facile da bere, con caramello leggero, biscotto e una punta di tostatura in finale. Può pendere sul dolce o sul secco: entrambe le letture sono corrette.",
  },
  {
    id: "15B", code: "15B", name: "Irish Stout",
    categoryId: "15", category: "Irish Beer", family: "Ale",
    srm: 32.5, color: [25, 40],
    abv: [3.8, 5], ibu: [25, 45], og: [1.036, 1.044], fg: [1.007, 1.011],
    blurb: "Stout irlandese nera, dal tostato di caffè e dall'amaro variabile. La Guinness è leggera di corpo e un filo acida: la reputazione di «pesante» è un falso storico.",
  },
  {
    id: "15C", code: "15C", name: "Irish Extra Stout",
    categoryId: "15", category: "Irish Beer", family: "Ale",
    srm: 35, color: [30, 40],
    abv: [5, 6.5], ibu: [35, 50], og: [1.052, 1.062], fg: [1.01, 1.014],
    blurb: "Stout irlandese più forte e piena, con tostato di caffè e cioccolato e una certa complessità maltata. È la versione da bottiglia, non da spillatura a nitro.",
  },
  {
    id: "16A", code: "16A", name: "Sweet Stout",
    categoryId: "16", category: "Dark British Beer", family: "Ale",
    srm: 35, color: [30, 40],
    abv: [4, 6], ibu: [20, 40], og: [1.044, 1.06], fg: [1.012, 1.024],
    blurb: "Stout molto scura, dolce e piena, con tostato leggero che ricorda caffè e crema. Il lattosio, zucchero non fermentabile, è ciò che la rende dolce.",
  },
  {
    id: "16B", code: "16B", name: "Oatmeal Stout",
    categoryId: "16", category: "Dark British Beer", family: "Ale",
    srm: 31, color: [22, 40],
    abv: [4.2, 5.9], ibu: [25, 40], og: [1.045, 1.065], fg: [1.01, 1.018],
    blurb: "Stout scura e tostata con avena, che aggiunge corpo e una morbidezza setosa. L'avena dà soprattutto texture, più un leggero sapore di nocciola e cereale.",
  },
  {
    id: "16C", code: "16C", name: "Tropical Stout",
    categoryId: "16", category: "Dark British Beer", family: "Ale",
    srm: 35, color: [30, 40],
    abv: [5.5, 8], ibu: [30, 50], og: [1.056, 1.075], fg: [1.01, 1.018],
    blurb: "Stout molto scura e dolce, fruttata e di forza moderata, con tostato morbido senza asprezza. Nata per i mercati caldi del Commonwealth, è pensata per essere bevuta fresca.",
  },
  {
    id: "16D", code: "16D", name: "Foreign Extra Stout",
    categoryId: "16", category: "Dark British Beer", family: "Ale",
    srm: 35, color: [30, 40],
    abv: [6.3, 8], ibu: [50, 70], og: [1.056, 1.075], fg: [1.01, 1.018],
    blurb: "Stout molto scura e forte, secca, con tostatura importante. Brassata per l'esportazione con più luppolo e alcol: la versione caraibica è la più nota.",
  },
  {
    id: "17A", code: "17A", name: "British Strong Ale",
    categoryId: "17", category: "Strong British Ale", family: "Ale",
    srm: 15, color: [8, 22],
    abv: [5.5, 8], ibu: [30, 60], og: [1.055, 1.08], fg: [1.015, 1.022],
    blurb: "Ale britannica forte, da invecchiamento in bottiglia, con maltosità, frutta e calore alcolico. Categoria larga: dentro ci sta quasi tutto ciò che è forte e inglese.",
  },
  {
    id: "17B", code: "17B", name: "Old Ale",
    categoryId: "17", category: "Strong British Ale", family: "Ale",
    srm: 16, color: [10, 22],
    abv: [5.5, 9], ibu: [30, 60], og: [1.055, 1.088], fg: [1.015, 1.022],
    blurb: "Ale inglese forte e maltata, invecchiata, con note di sherry e frutta secca. La maturazione è parte del profilo, non un incidente.",
  },
  {
    id: "17C", code: "17C", name: "Wee Heavy",
    categoryId: "17", category: "Strong British Ale", family: "Ale",
    srm: 19.5, color: [14, 25],
    abv: [6.5, 10], ibu: [17, 35], og: [1.07, 1.13], fg: [1.018, 1.04],
    blurb: "Ale scozzese forte, dolce e maltata, con caramello, toffee e frutta, corpo pieno e alcol caldo. Il torbato scozzese era leggero e accidentale, non cercato.",
  },
  {
    id: "17D", code: "17D", name: "English Barley Wine",
    categoryId: "17", category: "Strong British Ale", family: "Ale",
    srm: 15, color: [8, 22],
    abv: [8, 12], ibu: [35, 70], og: [1.08, 1.12], fg: [1.018, 1.03],
    blurb: "Barley wine inglese: forte, riccamente maltato, con frutta e luppolo. Da meditazione, in bicchiere piccolo, meglio se invecchiato.",
  },
  {
    id: "18A", code: "18A", name: "Blonde Ale",
    categoryId: "18", category: "Pale American Ale", family: "Speciale",
    srm: 4.5, color: [3, 6],
    abv: [3.8, 5.5], ibu: [15, 28], og: [1.038, 1.054], fg: [1.008, 1.013],
    blurb: "Ale americana bionda e accessibile, orientata al malto, con frutta e luppolo leggeri. È la porta d'ingresso della craft beer americana.",
  },
  {
    id: "18B", code: "18B", name: "American Pale Ale",
    categoryId: "18", category: "Pale American Ale", family: "Ale",
    srm: 7.5, color: [5, 10],
    abv: [4.5, 6.2], ibu: [30, 50], og: [1.045, 1.06], fg: [1.01, 1.015],
    blurb: "Pale ale americana di forza media, luppolata ma con malto di supporto. Sierra Nevada (1980) l'ha codificata: è il punto di partenza della rivoluzione craft.",
  },
  {
    id: "19A", code: "19A", name: "American Amber Ale",
    categoryId: "19", category: "Amber and Brown American Beer", family: "Ale",
    srm: 13.5, color: [10, 17],
    abv: [4.5, 6.2], ibu: [25, 40], og: [1.045, 1.06], fg: [1.01, 1.015],
    blurb: "Ale americana ambrata, luppolata, con caramello maltato. L'equilibrio varia molto: c'è chi la fa maltata e chi aggressivamente luppolata.",
  },
  {
    id: "19B", code: "19B", name: "California Common",
    categoryId: "19", category: "Amber and Brown American Beer", family: "Lager",
    srm: 11.5, color: [9, 14],
    abv: [4.5, 5.5], ibu: [30, 45], og: [1.048, 1.054], fg: [1.011, 1.014],
    blurb: "Birra ambrata e tostata, fermentata con lievito da lager a temperatura alta. È lo steam beer di San Francisco dell'epoca della corsa all'oro; le versioni moderne discendono dal rilancio di Anchor negli anni Settanta.",
  },
  {
    id: "19C", code: "19C", name: "American Brown Ale",
    categoryId: "19", category: "Amber and Brown American Beer", family: "Ale",
    srm: 26.5, color: [18, 35],
    abv: [4.3, 6.2], ibu: [20, 30], og: [1.045, 1.06], fg: [1.01, 1.016],
    blurb: "Ale americana bruna, maltata ma luppolata, con cioccolato e caramello. Il luppolo completa il malto invece di combatterlo.",
  },
  {
    id: "20A", code: "20A", name: "American Porter",
    categoryId: "20", category: "American Porter and Stout", family: "Ale",
    srm: 31, color: [22, 40],
    abv: [4.8, 6.5], ibu: [25, 50], og: [1.05, 1.07], fg: [1.012, 1.018],
    blurb: "Porter americana, maltata e amara, spesso luppolata, con tostato e cioccolato. Più decisa della cugina inglese.",
  },
  {
    id: "20B", code: "20B", name: "American Stout",
    categoryId: "20", category: "American Porter and Stout", family: "Ale",
    srm: 35, color: [30, 40],
    abv: [5, 7], ibu: [35, 75], og: [1.05, 1.075], fg: [1.01, 1.022],
    blurb: "Stout americana forte e molto tostata, amara e luppolata. Luppolo americano e tostatura spingono nella stessa direzione.",
  },
  {
    id: "20C", code: "20C", name: "Imperial Stout",
    categoryId: "20", category: "American Porter and Stout", family: "Ale",
    srm: 35, color: [30, 40],
    abv: [8, 12], ibu: [50, 90], og: [1.075, 1.115], fg: [1.018, 1.03],
    blurb: "Stout imperiale: intensa, molto forte, molto scura, con tostato bruciato e frutta scura. Malgrado l'intensità deve essere armoniosa, non un «hot mess»: a volte serve l'invecchiamento.",
  },
  {
    id: "21A", code: "21A", name: "American IPA",
    categoryId: "21", category: "IPA", family: "Ale",
    srm: 10, color: [6, 14],
    abv: [5.5, 7.5], ibu: [40, 70], og: [1.056, 1.07], fg: [1.008, 1.014],
    blurb: "IPA americana: luppolata e amara, di forza media, con finale asciutto e malto pulito di supporto. È il banco di prova di ogni luppolo moderno.",
  },
  {
    id: "21B", code: "21B", name: "Specialty IPA",
    categoryId: "21", category: "IPA", family: "Ale",
    srm: null, color: null,
    abv: null, ibu: null, og: null, fg: null,
    blurb: "IPA speciale: un contenitore per birre riconoscibili come IPA (luppolate, amare, abbastanza secche) ma con un elemento distintivo. I tipi definiti sono Belgian, Black, Brown, Red, Rye, White e Brut IPA, in forza session, standard o double: i dati vitali cambiano da tipo a tipo.",
  },
  {
    id: "21C", code: "21C", name: "Hazy IPA",
    categoryId: "21", category: "IPA", family: "Ale",
    srm: 5, color: [3, 7],
    abv: [6, 9], ibu: [25, 60], og: [1.06, 1.085], fg: [1.01, 1.015],
    blurb: "IPA torbida e succosa, con frutta intensa, corpo morbido e amaro percepito più basso. La torbidità è voluta: proteine e luppolo, non lievito in sospensione.",
  },
  {
    id: "22A", code: "22A", name: "Double IPA",
    categoryId: "22", category: "Strong American Ale", family: "Ale",
    srm: 10, color: [6, 14],
    abv: [7.5, 10], ibu: [60, 100], og: [1.065, 1.085], fg: [1.008, 1.018],
    blurb: "IPA doppia: intensamente luppolata e forte, ma senza la ricchezza maltata del barley wine. Deve mostrare la forza e restare beverina.",
  },
  {
    id: "22B", code: "22B", name: "American Strong Ale",
    categoryId: "22", category: "Strong American Ale", family: "Ale",
    srm: 12.5, color: [7, 18],
    abv: [6.3, 10], ibu: [50, 100], og: [1.062, 1.09], fg: [1.014, 1.024],
    blurb: "Ale americana forte e maltata, nello spazio fra barley wine, Double IPA e Red IPA. Malta e luppolo forti ma in equilibrio.",
  },
  {
    id: "22C", code: "22C", name: "American Barleywine",
    categoryId: "22", category: "Strong American Ale", family: "Ale",
    srm: 13.5, color: [9, 18],
    abv: [8, 12], ibu: [50, 100], og: [1.08, 1.12], fg: [1.016, 1.03],
    blurb: "Barley wine americano: molto forte, maltato e luppolato, con corpo pieno e finale caldo. Da sorseggiare, con il luppolo che contrattacca il malto.",
  },
  {
    id: "22D", code: "22D", name: "Wheatwine",
    categoryId: "22", category: "Strong American Ale", family: "Ale",
    srm: 10, color: [6, 14],
    abv: [8, 12], ibu: [30, 60], og: [1.08, 1.12], fg: [1.016, 1.03],
    blurb: "Barley wine di frumento: molto forte, dal corpo snello ma ricco di pane e frumento. L'enfasi è sul grano, poi su malto, luppolo e alcol.",
  },
  {
    id: "23A", code: "23A", name: "Berliner Weisse",
    categoryId: "23", category: "European Sour Ale", family: "Ale",
    srm: 2.5, color: [2, 3],
    abv: [2.8, 3.8], ibu: [3, 8], og: [1.028, 1.032], fg: [1.003, 1.006],
    blurb: "Birra di frumento acida di Berlino, leggerissima e molto gasata, con acidità lattica pulita. I berlinesi la bevono con sciroppo di lampone o di asperula (Waldmeister): le truppe di Napoleone la chiamarono «lo champagne del nord».",
  },
  {
    id: "23B", code: "23B", name: "Flanders Red Ale",
    categoryId: "23", category: "European Sour Ale", family: "Ale",
    srm: 13.5, color: [10, 17],
    abv: [4.6, 6.5], ibu: [10, 25], og: [1.048, 1.057], fg: [1.002, 1.012],
    blurb: "Ale rossa delle Fiandre, acida e fruttata, invecchiata in botte di rovere. Il finale tannico e secco ricorda un vino rosso d'annata: Roeselare è la capitale.",
  },
  {
    id: "23C", code: "23C", name: "Oud Bruin",
    categoryId: "23", category: "European Sour Ale", family: "Ale",
    srm: 19.5, color: [17, 22],
    abv: [4, 8], ibu: [20, 25], og: [1.04, 1.074], fg: [1.008, 1.012],
    blurb: "Ale bruna acida delle Fiandre orientali, maltata, con caramello e cioccolato e alcol spesso sostenuto. Più maltata e meno acida della Flanders Red.",
  },
  {
    id: "23D", code: "23D", name: "Lambic",
    categoryId: "23", category: "European Sour Ale", family: "Fermentazione spontanea",
    srm: 4.5, color: [3, 6],
    abv: [5, 6.5], ibu: [0, 10], og: [1.04, 1.054], fg: [1.001, 1.01],
    blurb: "Lambic: birra di frumento a fermentazione spontanea della valle della Senna, acida e funky, servita tradizionalmente senza gas. Nessun lievito aggiunto: raffredda in coolship e fermenta con lieviti e batteri dell'ambiente (Brettanomyces, Pediococcus, Lactobacillus e altri).",
  },
  {
    id: "23E", code: "23E", name: "Gueuze",
    categoryId: "23", category: "European Sour Ale", family: "Fermentazione spontanea",
    srm: 5.5, color: [5, 6],
    abv: [5, 8], ibu: [0, 10], og: [1.04, 1.054], fg: [1, 1.006],
    blurb: "Gueuze: taglio di lambic di 1, 2 e 3 anni, rifermentato in bottiglia. Lo «champagne di Bruxelles» — secca, acidissima, con carbonazione finissima.",
  },
  {
    id: "23F", code: "23F", name: "Fruit Lambic",
    categoryId: "23", category: "European Sour Ale", family: "Fermentazione spontanea",
    srm: 5, color: [3, 7],
    abv: [5, 7], ibu: [0, 10], og: [1.04, 1.06], fg: [1, 1.01],
    blurb: "Lambic alla frutta: kriek, framboise, cassis. La frutta fermenta nel lambic e ne accentua l'acidità invece di addolcirla.",
  },
  {
    id: "23G", code: "23G", name: "Gose",
    categoryId: "23", category: "European Sour Ale", family: "Ale",
    srm: 3.5, color: [3, 4],
    abv: [4.2, 4.8], ibu: [5, 12], og: [1.036, 1.056], fg: [1.006, 1.01],
    blurb: "Gose: birra di frumento di Goslar, acida e salata, con coriandolo. Rinata negli ultimi vent'anni, è il fossile vivente della tradizione tedesca acida.",
  },
  {
    id: "24A", code: "24A", name: "Witbier",
    categoryId: "24", category: "Belgian Ale", family: "Ale",
    srm: 3, color: [2, 4],
    abv: [4.5, 5.5], ibu: [8, 20], og: [1.044, 1.052], fg: [1.008, 1.012],
    blurb: "Bianca belga di grano non maltato, coriandolo e scorza d'arancia amara. Hoegaarden l'ha resuscitata nel 1966 dopo decenni di oblio.",
  },
  {
    id: "24B", code: "24B", name: "Belgian Pale Ale",
    categoryId: "24", category: "Belgian Ale", family: "Ale",
    srm: 11, color: [8, 14],
    abv: [4.8, 5.5], ibu: [20, 30], og: [1.048, 1.054], fg: [1.01, 1.014],
    blurb: "Ale belga di forza media, ambrata e maltata, con frutta e tostato leggero. Meno aggressiva di altre belghe: equilibrio, non eccesso.",
  },
  {
    id: "24C", code: "24C", name: "Bière de Garde",
    categoryId: "24", category: "Belgian Ale", family: "Speciale",
    srm: 12.5, color: [6, 19],
    abv: [6, 8.5], ibu: [18, 28], og: [1.06, 1.08], fg: [1.008, 1.016],
    blurb: "Birra artigianale francese, forte e maltata, maturata a freddo («da conservare»). Esiste bionda, ambrata o bruna; tutte maltate ma asciutte.",
  },
  {
    id: "25A", code: "25A", name: "Belgian Blond Ale",
    categoryId: "25", category: "Strong Belgian Ale", family: "Ale",
    srm: 5, color: [4, 6],
    abv: [6, 7.5], ibu: [15, 30], og: [1.062, 1.075], fg: [1.008, 1.018],
    blurb: "Ale belga bionda, di forza moderata, con lievito agrumato e speziato, palato morbido e finale asciutto. È la sorella minore della Strong Golden.",
  },
  {
    id: "25B", code: "25B", name: "Saison",
    categoryId: "25", category: "Strong Belgian Ale", family: "Ale",
    srm: 9.5, color: [5, 14],
    abv: [5, 7], ibu: [20, 35], og: [1.048, 1.065], fg: [1.002, 1.008],
    blurb: "Saison: ale belga rinfrescante, molto attenuata, luppolata e amara, dal finale secchissimo. Lievito fruttato, speziato, a volte fenolico; nasce come birra dei contadini dell'Hainaut.",
  },
  {
    id: "25C", code: "25C", name: "Belgian Golden Strong Ale",
    categoryId: "25", category: "Strong Belgian Ale", family: "Ale",
    srm: 4.5, color: [3, 6],
    abv: [7.5, 10.5], ibu: [22, 35], og: [1.07, 1.095], fg: [1.005, 1.016],
    blurb: "Ale belga bionda molto forte, attenuata e fruttata più che speziata. Duvel (Moortgat, 1923; dorata dal 1970) è il riferimento: lo zucchero candito alleggerisce il corpo e alza l'alcol.",
  },
  {
    id: "26A", code: "26A", name: "Belgian Single",
    categoryId: "26", category: "Monastic Ale", family: "Ale",
    srm: 4, color: [3, 5],
    abv: [4.8, 6], ibu: [25, 45], og: [1.044, 1.054], fg: [1.004, 1.01],
    blurb: "Birra da tavola di monastero, bionda, amara e luppolata, molto secca e gasata. Il carattere del lievito belga in versione quotidiana.",
  },
  {
    id: "26B", code: "26B", name: "Belgian Dubbel",
    categoryId: "26", category: "Monastic Ale", family: "Ale",
    srm: 13.5, color: [10, 17],
    abv: [6, 7.6], ibu: [15, 25], og: [1.062, 1.075], fg: [1.008, 1.018],
    blurb: "Dubbel: ale belga rosso-rame, di forza moderata, maltata e complessa, con frutta scura e alcol leggero. Riferimento: Westmalle Dubbel.",
  },
  {
    id: "26C", code: "26C", name: "Belgian Tripel",
    categoryId: "26", category: "Monastic Ale", family: "Ale",
    srm: 5.8, color: [4.5, 7],
    abv: [7.5, 9.5], ibu: [20, 40], og: [1.075, 1.085], fg: [1.008, 1.014],
    blurb: "Tripel: ale belga chiara e forte, speziata e amara, dal finale asciutto. Westmalle la codifica nel 1934; va servita nel calice, non nella pinta.",
  },
  {
    id: "26D", code: "26D", name: "Belgian Dark Strong Ale",
    categoryId: "26", category: "Monastic Ale", family: "Ale",
    srm: 17, color: [12, 22],
    abv: [8, 12], ibu: [20, 35], og: [1.075, 1.11], fg: [1.01, 1.024],
    blurb: "Ale belga scura molto forte, con maltosità, frutta scura e spezie. È la Quadrupel dei trappisti: complessa, ricca, pericolosa.",
  },
  {
    id: "27-kellerbier", code: "27", name: "Kellerbier",
    categoryId: "27", category: "Historical Beer", family: "Lager",
    srm: null, color: null,
    abv: null, ibu: null, og: null, fg: null,
    blurb: "Lager tedesca non filtrata e non pastorizzata, servita dal recipiente di maturazione. Più ricca e cremosa della base, con lievito in sospensione: è più uno stile di servizio che uno stile di birra.",
  },
  {
    id: "27-kentucky-common", code: "27", name: "Kentucky Common",
    categoryId: "27", category: "Historical Beer", family: "Ale",
    srm: 15.5, color: [11, 20],
    abv: [4, 5.5], ibu: [15, 30], og: [1.044, 1.055], fg: [1.01, 1.018],
    blurb: "Birra ambrata-bruna americana di Louisville, leggera e dissetante, con mais e un tocco di caramello. Intorno al 1900 era la birra quotidiana del Kentucky: fermentazione pulita, alta carbonazione, servita fresca.",
  },
  {
    id: "27-lichtenhainer", code: "27", name: "Lichtenhainer",
    categoryId: "27", category: "Historical Beer", family: "Ale",
    srm: 4.5, color: [3, 6],
    abv: [3.5, 4.7], ibu: [5, 12], og: [1.032, 1.04], fg: [1.004, 1.008],
    blurb: "Birra di frumento tedesca acida e affumicata della Turingia. L'acidità lattica pulita incontra il fumo di malto: una combinazione insolita, per palati allenati, nel solco delle birre di frumento storiche dell'Europa centrale.",
  },
  {
    id: "27-london-brown-ale", code: "27", name: "London Brown Ale",
    categoryId: "27", category: "Historical Beer", family: "Ale",
    srm: 28.5, color: [22, 35],
    abv: [2.8, 3.6], ibu: [15, 20], og: [1.033, 1.038], fg: [1.012, 1.015],
    blurb: "Brown ale londinese dolce e maltata, di bassa gradazione, con caramello e toffee. Lanciata da Mann's nel 1902 come birra in bottiglia, «la più dolce di Londra»: oggi è quasi estinta.",
  },
  {
    id: "27-piwo-grodziskie", code: "27", name: "Piwo Grodziskie",
    categoryId: "27", category: "Historical Beer", family: "Ale",
    srm: 4.5, color: [3, 6],
    abv: [2.5, 3.3], ibu: [20, 35], og: [1.028, 1.032], fg: [1.006, 1.012],
    blurb: "Birra di frumento polacca di Grodzisk, affumicata con legno di quercia e molto amara. Leggera come una Berliner Weisse ma mai acida: fumo e luppolo la rendono unica. Si pronuncia «pivo grow-JEES-kee-uh».",
  },
  {
    id: "27-pre-prohibition-lager", code: "27", name: "Pre-Prohibition Lager",
    categoryId: "27", category: "Historical Beer", family: "Lager",
    srm: 4.5, color: [3, 6],
    abv: [4.5, 6], ibu: [25, 40], og: [1.044, 1.06], fg: [1.01, 1.015],
    blurb: "Lager chiara americana del periodo precedente al Proibizionismo, con mais o riso fino al 30% e luppolatura generosa. Della scuola dei birrai tedeschi emigrati: più amara e più ricca di una lager moderna.",
  },
  {
    id: "27-pre-prohibition-porter", code: "27", name: "Pre-Prohibition Porter",
    categoryId: "27", category: "Historical Beer", family: "Ale",
    srm: 25, color: [20, 30],
    abv: [4.5, 6], ibu: [20, 30], og: [1.046, 1.06], fg: [1.01, 1.016],
    blurb: "Porter americana storica di Filadelfia, adattata dai birrai tedeschi con ingredienti locali. Più morbida e meno amara di una porter moderna, con cioccolato, caramello e zucchero bruciato.",
  },
  {
    id: "27-roggenbier", code: "27", name: "Roggenbier",
    categoryId: "27", category: "Historical Beer", family: "Ale",
    srm: 16.5, color: [14, 19],
    abv: [4.5, 6], ibu: [10, 20], og: [1.046, 1.056], fg: [1.01, 1.014],
    blurb: "Birra di segale bavarese: di fatto una Dunkles Weissbier con la segale al posto del frumento. La segale porta pepe, corpo e una masticabilità che la rende subito riconoscibile. Nata a Regensburg nel 1988.",
  },
  {
    id: "27-sahti", code: "27", name: "Sahti",
    categoryId: "27", category: "Historical Beer", family: "Ale",
    srm: 13, color: [4, 22],
    abv: [7, 11], ibu: [0, 15], og: [1.076, 1.12], fg: [1.016, 1.038],
    blurb: "Birra di fattoria finlandese, forte, dolce e viscosa, con segale e ginepro. Non viene bollita: il mosto filtra attraverso rami di ginepro, e il risultato è torbido, denso, con banana da lievito. Almeno 500 anni di tradizione.",
  },
  {
    id: "28A", code: "28A", name: "Brett Beer",
    categoryId: "28", category: "American Wild Ale", family: "Fermentazione spontanea",
    srm: null, color: null,
    abv: null, ibu: null, og: null, fg: null,
    blurb: "Birra con Brettanomyces: più secca e fruttata della base, con note funky variabili. L'acidità è leggera e non lattica.",
  },
  {
    id: "28B", code: "28B", name: "Mixed-Fermentation Sour Beer",
    categoryId: "28", category: "American Wild Ale", family: "Fermentazione spontanea",
    srm: null, color: null,
    abv: null, ibu: null, og: null, fg: null,
    blurb: "Versione acida e funky di uno stile base, fermentata con lieviti e batteri misti. La base dà il vocabolario, la fermentazione mista la grammatica.",
  },
  {
    id: "28C", code: "28C", name: "Wild Specialty Beer",
    categoryId: "28", category: "American Wild Ale", family: "Fermentazione spontanea",
    srm: null, color: null,
    abv: null, ibu: null, og: null, fg: null,
    blurb: "Birra selvatica con frutta, erbe o spezie. La fermentazione mista è il punto di partenza, gli ingredienti aggiunti il tema.",
  },
  {
    id: "28D", code: "28D", name: "Straight Sour Beer",
    categoryId: "28", category: "American Wild Ale", family: "Ale",
    srm: 2.5, color: [2, 3],
    abv: [4.5, 7], ibu: [3, 8], og: [1.048, 1.065], fg: [1.006, 1.013],
    blurb: "Birra acida pulita e chiara, con acidità lattica di agrumi e lievi esteri fruttati. Senza Brett: l'acidità è netta, non funky.",
  },
  {
    id: "29A", code: "29A", name: "Fruit Beer",
    categoryId: "29", category: "Fruit Beer", family: "Speciale",
    srm: null, color: null,
    abv: null, ibu: null, og: null, fg: null,
    blurb: "Birra alla frutta: la frutta deve essere evidente ma in equilibrio, senza sembrare un prodotto artificiale. Deve restare riconoscibile come birra.",
  },
  {
    id: "29B", code: "29B", name: "Fruit and Spice Beer",
    categoryId: "29", category: "Fruit Beer", family: "Speciale",
    srm: null, color: null,
    abv: null, ibu: null, og: null, fg: null,
    blurb: "Birra con frutta e spezie insieme, entrambe percepibili e bilanciate. L'unione riesce solo se nessuna delle due copre l'altra.",
  },
  {
    id: "29C", code: "29C", name: "Specialty Fruit Beer",
    categoryId: "29", category: "Fruit Beer", family: "Speciale",
    srm: null, color: null,
    abv: null, ibu: null, og: null, fg: null,
    blurb: "Birra con frutta e zuccheri aggiunti: entrambi evidenti e in equilibrio. La frutta dà aroma, lo zucchero corpo e alcol.",
  },
  {
    id: "29D", code: "29D", name: "Grape Ale",
    categoryId: "29", category: "Fruit Beer", family: "Speciale",
    srm: 6, color: [4, 8],
    abv: [6, 8.5], ibu: [10, 30], og: [1.059, 1.075], fg: [1.004, 1.013],
    blurb: "Birra all'uva: un incrocio fra vino spumante e birra neutra, in cui l'aroma del vitigno si fonde con luppolo e lievito. Può essere rinfrescante o complessa.",
  },
  {
    id: "30A", code: "30A", name: "Spice, Herb, or Vegetable Beer",
    categoryId: "30", category: "Spiced Beer", family: "Speciale",
    srm: null, color: null,
    abv: null, ibu: null, og: null, fg: null,
    blurb: "Birra con spezie, erbe o verdure: il carattere aggiunto deve essere evidente ma in equilibrio. Deve restare una birra, non un infuso.",
  },
  {
    id: "30B", code: "30B", name: "Autumn Seasonal Beer",
    categoryId: "30", category: "Spiced Beer", family: "Speciale",
    srm: null, color: null,
    abv: null, ibu: null, og: null, fg: null,
    blurb: "Birra autunnale speziata, maltata e di corpo moderato, con finale leggermente caldo. Evoca il raccolto e il Ringraziamento: zucca, cannella, noce moscata.",
  },
  {
    id: "30C", code: "30C", name: "Winter Seasonal Beer",
    categoryId: "30", category: "Spiced Beer", family: "Speciale",
    srm: null, color: null,
    abv: null, ibu: null, og: null, fg: null,
    blurb: "Birra invernale più forte e scura, speziata, dal corpo ricco e finale caldo. È la birra delle feste: chiodi di garofano, arancia, cannella.",
  },
  {
    id: "30D", code: "30D", name: "Specialty Spice Beer",
    categoryId: "30", category: "Spiced Beer", family: "Speciale",
    srm: null, color: null,
    abv: null, ibu: null, og: null, fg: null,
    blurb: "Birra con spezie, erbe o verdure più zuccheri aggiunti: entrambi evidenti e bilanciati. La spezia dà il carattere, lo zucchero il corpo.",
  },
  {
    id: "31A", code: "31A", name: "Alternative Grain Beer",
    categoryId: "31", category: "Alternative Fermentables Beer", family: "Speciale",
    srm: null, color: null,
    abv: null, ibu: null, og: null, fg: null,
    blurb: "Birra base arricchita con cereali alternativi (segale, avena, grano saraceno, riso). Il carattere dipende dal cereale scelto: la base resta riconoscibile.",
  },
  {
    id: "31B", code: "31B", name: "Alternative Sugar Beer",
    categoryId: "31", category: "Alternative Fermentables Beer", family: "Speciale",
    srm: null, color: null,
    abv: null, ibu: null, og: null, fg: null,
    blurb: "Birra con zuccheri alternativi (miele, melassa, sciroppo d'acero). Lo zucchero deve essere evidente e in equilibrio, senza coprire la birra.",
  },
  {
    id: "32A", code: "32A", name: "Classic Style Smoked Beer",
    categoryId: "32", category: "Smoked Beer", family: "Speciale",
    srm: null, color: null,
    abv: null, ibu: null, og: null, fg: null,
    blurb: "Stile classico con malto affumicato: il fumo completa malto e luppolo della base. L'equilibrio è la chiave, non l'intensità del fumo.",
  },
  {
    id: "32B", code: "32B", name: "Specialty Smoked Beer",
    categoryId: "32", category: "Smoked Beer", family: "Speciale",
    srm: null, color: null,
    abv: null, ibu: null, og: null, fg: null,
    blurb: "Stile speciale affumicato: il fumo si aggiunge a una base già speciale (frutta, spezie, cereali alternativi). Deve restare armoniosa.",
  },
  {
    id: "33A", code: "33A", name: "Wood-Aged Beer",
    categoryId: "33", category: "Wood Beer", family: "Speciale",
    srm: null, color: null,
    abv: null, ibu: null, og: null, fg: null,
    blurb: "Stile classico affinato in legno, con il carattere del contenitore — quercia, vaniglia, tostato — a completare la base. Malti e luppoli dello stile di partenza restano riconoscibili: il legno aggiunge, non copre.",
  },
  {
    id: "33B", code: "33B", name: "Specialty Wood-Aged Beer",
    categoryId: "33", category: "Wood Beer", family: "Speciale",
    srm: null, color: null,
    abv: null, ibu: null, og: null, fg: null,
    blurb: "Stile speciale affinato in botte che ha contenuto alcol, con il carattere del liquore precedente (bourbon, rum, vino) a integrarsi con la base. È la famiglia delle barrel-aged stout e delle birre da meditazione.",
  },
  {
    id: "34A", code: "34A", name: "Commercial Specialty Beer",
    categoryId: "34", category: "Specialty Beer", family: "Speciale",
    srm: null, color: null,
    abv: null, ibu: null, og: null, fg: null,
    blurb: "Birra commerciale speciale, giudicata secondo la descrizione dichiarata dal produttore. Categoria di servizio per ciò che non entra altrove.",
  },
  {
    id: "34B", code: "34B", name: "Mixed-Style Beer",
    categoryId: "34", category: "Specialty Beer", family: "Speciale",
    srm: null, color: null,
    abv: null, ibu: null, og: null, fg: null,
    blurb: "Birra che combina stili diversi: il risultato deve essere armonioso e bilanciato. La somma deve avere senso, non essere un collage.",
  },
  {
    id: "34C", code: "34C", name: "Experimental Beer",
    categoryId: "34", category: "Specialty Beer", family: "Speciale",
    srm: null, color: null,
    abv: null, ibu: null, og: null, fg: null,
    blurb: "Birra sperimentale: tecniche o ingredienti nuovi, senza uno stile di riferimento. Deve essere un'esperienza unica, nel bene e nel male.",
  },
];

export const BJCP_BY_ID: Map<string, BjcpStyle> = new Map(BJCP_STYLES.map((s) => [s.id, s]));

/** Le categorie BJCP in ordine ufficiale, con i loro stili. */
export const BJCP_CATEGORIES: { id: string; name: string; styles: BjcpStyle[] }[] = (() => {
  const out: { id: string; name: string; styles: BjcpStyle[] }[] = [];
  for (const s of BJCP_STYLES) {
    let c = out.find((x) => x.id === s.categoryId && x.name === s.category);
    if (!c) { c = { id: s.categoryId, name: s.category, styles: [] }; out.push(c); }
    c.styles.push(s);
  }
  return out;
})();

/** Ponte fra gli stili dell'archivio (approfondimenti) e il catalogo BJCP. */
export const APP_TO_BJCP: Partial<Record<BeerStyleId, string[]>> = {
  'pilsner': ["3B"],
  'helles': ["4A"],
  'marzen': ["6A"],
  'bock': ["6C"],
  'doppelbock': ["9A"],
  'weizenbock': ["10C"],
  'hefeweizen': ["10A"],
  'witbier': ["24A"],
  'saison': ["25B"],
  'berliner': ["23A"],
  'lambic': ["23D"],
  'gueuze': ["23E"],
  'pale-ale': ["18B", "12A"],
  'bitter': ["11A", "11B", "11C"],
  'amber': ["19A"],
  'ipa': ["21A", "12C"],
  'neipa': ["21C"],
  'dipa': ["22A"],
  'porter': ["13C", "20A"],
  'stout': ["15B"],
  'imperial-stout': ["20C"],
  'strong-golden': ["25C"],
  'dubbel': ["26B"],
  'tripel': ["26C"],
  'quadrupel': ["26D"],
  'rauchbier': ["6B"],
  'barleywine': ["17D", "22C"],
};

/** Inverso: da codice BJCP agli stili dell'archivio che lo incarnano. */
export const BJCP_TO_APP: Map<string, BeerStyleId[]> = (() => {
  const out = new Map<string, BeerStyleId[]>();
  for (const [app, codes] of Object.entries(APP_TO_BJCP) as [BeerStyleId, string[]][]) {
    for (const c of codes) {
      const arr = out.get(c);
      if (arr) arr.push(app);
      else out.set(c, [app]);
    }
  }
  return out;
})();
