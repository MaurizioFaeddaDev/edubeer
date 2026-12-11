// Privacy notice (GDPR art. 13). Keep it in sync with what the site actually
// loads: today only Vercel Web Analytics (cookieless) and self-hosted assets.
// If a third-party embed, font CDN or other tracker is ever added, this page
// and the need for a consent banner must be reviewed.

const UPDATED = '11 dicembre 2026';
const CONTACT_URL = 'https://github.com/MaurizioFaeddaDev/edubeer/issues';

export function PrivacyPage() {
  return <article className="prose privacy-page">
    <header className="page-heading"><div><h1>Privacy</h1><p className="lede">Cosa succede ai tuoi dati quando consulti EduBeer. In breve: quasi niente.</p></div><p className="source-label">Ultimo aggiornamento<br /><span>{UPDATED}</span></p></header>

    <section className="reading-section"><h2>Niente cookie, niente profilazione</h2>
      <p>EduBeer non usa cookie, né propri né di terze parti, e non ti profila. Non ci sono pubblicità, pixel dei social, video incorporati o font caricati da server esterni: caratteri e immagini sono serviti dal sito stesso. Per questo non trovi un banner dei cookie.</p></section>

    <section className="reading-section"><h2>Titolare e contatti</h2>
      <p>Il sito è un progetto personale curato da chi mantiene il repository pubblico di EduBeer. Per qualsiasi domanda sulla privacy, o per esercitare i tuoi diritti, scrivi tramite le <a href={CONTACT_URL} target="_blank" rel="noreferrer">segnalazioni del progetto su GitHub</a>.</p></section>

    <section className="reading-section"><h2>Statistiche di visita anonime</h2>
      <p>Per capire quali pagine vengono lette usiamo <a href="https://vercel.com/docs/analytics/privacy-policy" target="_blank" rel="noreferrer">Vercel Web Analytics</a>. Lo strumento non usa cookie e non salva l’indirizzo IP: riconosce una visita tramite un codice calcolato dalla richiesta, che si azzera ogni giorno e non permette di risalire a te. Raccoglie solo dati aggregati, come la pagina vista, il sito di provenienza, il paese e il tipo di dispositivo e di browser.</p>
      <p>La base giuridica è il legittimo interesse a conoscere l’uso del sito in forma aggregata (art. 6.1.f GDPR).</p></section>

    <section className="reading-section"><h2>Hosting</h2>
      <p>Il sito è ospitato da Vercel Inc., che agisce come responsabile del trattamento. Come ogni server web, per consegnarti le pagine e proteggere il servizio da abusi riceve dati tecnici della richiesta (per esempio indirizzo IP e browser), conservati per un tempo limitato. Vercel può trattare i dati anche fuori dall’Unione europea, con le garanzie previste dal GDPR (Data Privacy Framework UE–USA e clausole contrattuali standard). I dettagli sono nella <a href="https://vercel.com/legal/privacy-policy" target="_blank" rel="noreferrer">privacy policy di Vercel</a>.</p></section>

    <section className="reading-section"><h2>Dati salvati nel tuo browser</h2>
      <p>Se aggiungi stili al confronto, l’elenco resta salvato nel tuo browser (localStorage) per ritrovarlo quando torni; lo stesso vale per il tema chiaro o scuro, se lo scegli. Non viene mai inviato a nessuno e puoi cancellarlo svuotando il confronto o i dati del sito dal browser.</p></section>

    <section className="reading-section"><h2>I tuoi diritti</h2>
      <p>Puoi chiedere accesso, rettifica, cancellazione, limitazione od opporti al trattamento (artt. 15–21 GDPR). Poiché le statistiche sono anonime, di solito non abbiamo dati che ti identificano. Puoi anche presentare reclamo al <a href="https://www.garanteprivacy.it" target="_blank" rel="noreferrer">Garante per la protezione dei dati personali</a>.</p></section>
  </article>;
}
