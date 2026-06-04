/**
 * ⭐ SITE CONFIGURATION — preventivi-ristrutturazione.it
 * Niche : Confronto Preventivi Ristrutturazione — Gratuiti e Senza Impegno 2026
 */
export const siteConfig = {
  // === IDENTITÀ ===
  domain: "preventivi-ristrutturazione.it",
  name: "Preventivi Ristrutturazione",
  tagline: "Confronta Preventivi Ristrutturazione — Gratuiti e Senza Impegno 2026",
  description: "Cerchi preventivi per ristrutturazione? Confronta fino a 4 offerte gratuite da imprese edili verificate nella tua zona. Servizio 100% gratuito, rapido e senza impegno. Risparmia fino al 30%!",

  // === NICHE ===
  niche: {
    slug: "preventivi-ristrutturazione",
    name: "Preventivi Ristrutturazione",
    nameShort: "Confronto Preventivi",
    emoji: "📋",
    icon: "clipboard-list",
    seoTitleTemplate: "Preventivi ristrutturazione a {city} — Confronta gratis {zip}",
    metaDescTemplate: "Cerchi preventivi per ristrutturazione a {city}? Confronta fino a 4 offerte gratuite da imprese verificate nella tua zona. 100% gratis e senza impegno.",
    heroTitle: "Confronta Preventivi Ristrutturazione Casa — Gratuiti e Senza Impegno",
    heroSubtitle: "Ricevi fino a 4 preventivi personalizzati da imprese edili verificate nella tua zona. Servizio 100% gratuito e senza obblighi.",
  },

  // === PRIX ===
  pricing: [
    { service: "Ristrutturazione appartamento completo", price: "250 – 1.500€ / mq", details: "Opere murarie ed impiantistiche chiavi in mano per appartamenti di ogni metratura" },
    { service: "Ristrutturazione bagno completa", price: "2.500 – 10.000€", details: "Demolizione, rifacimento impianto idrico, posa rivestimenti, sanitari e rubinetteria" },
    { service: "Ristrutturazione cucina completa", price: "3.000 – 15.000€", details: "Predisposizione impianti gas/idrico, opere murarie, finiture e rivestimenti per mobili" },
    { service: "Rifacimento impianto elettrico a norma", price: "50 – 100€ / mq", details: "Messa a terra, cablaggio a norma CEI 64-8, quadro elettrico e certificazione DiCo" },
    { service: "Rifacimento impianto idraulico", price: "40 – 80€ / mq", details: "Nuove tubazioni multistrato, collettori e scarichi certificati" },
    { service: "Pavimentazione e rivestimenti (posa)", price: "30 – 80€ / mq", details: "Rimozione vecchio pavimento, massetto autolivellante e posa di gres o parquet" },
    { service: "Tinteggiatura e opere in cartongesso", price: "8 – 20€ / mq", details: "Rasatura, primer e due mani di pittura lavabile/traspirante di alta qualità" }
  ],
  pricingNote: "Prezzi medi indicativi in Italia per il 2026, IVA esclusa. I costi possono variare in base alla città, alla tipologia dell'edificio e alla qualità dei materiali scelti.",

  // === AIDES ===
  aids: [
    { name: "Bonus Casa 50% (Ristrutturazione)", amount: "Detrazione IRPEF 50%", condition: "Valido per manutenzione straordinaria o ristrutturazione edilizia su un massimale di 96.000€ in 10 anni" },
    { name: "Ecobonus (Riqualificazione Energetica)", amount: "Detrazione 50% – 65%", condition: "Per sostituzione infissi ad alta efficienza, cappotto termico e installazione pompe di calore" },
    { name: "IVA Agevolata 10%", amount: "Aliquota IVA ridotta", condition: "Applicabile su prestazioni di servizi e manodopera per interventi di recupero edilizio" },
    { name: "Bonus Mobili ed Elettrodomestici", amount: "Detrazione 50%", condition: "Detrazione del 50% su un massimo di 5.000€ per mobili e grandi elettrodomestici classe elevata" },
  ],

  // === MONÉTISATION (EDILNET) ===
  edilnet: {
    partnerId: "tpq5I",
    campaignId: "IOZzg",
    affiliateLink: "http://affiliationsoftware.co/edilnet/script/redirect.php?a=tpq5I&b=IOZzg",
    banners: {
      leaderboard: "IOZzg",
      mobile: "IOZzg",
      rectangleLarge: "IOZzg",
      halfPage: "IOZzg",
      mediumRectangle: "IOZzg"
    }
  },

  // === COULEURS ===
  colors: {
    primary: "065F46",     // Verde scuro — fiducia/risparmio
    primaryLight: "ECFDF5",// Sfondo sezioni chiare
    secondary: "047857",   // Variante hover
    accent: "DC2626",      // CTA — Rosso urgenza/azione
    accentHover: "B91C1C", // CTA hover
    dark: "111827",        // Footer background
  },

  // === PROCESSUS ===
  process: [
    { title: "Descrivi il tuo progetto", desc: "Indica la tipologia dei lavori, la metratura, la città o il CAP del cantiere.", icon: "📋", duration: "2 min" },
    { title: "Ricevi fino a 4 preventivi", desc: "Le migliori ditte edili verificate nella tua zona ti contatteranno per proporti le loro offerte.", icon: "📨", duration: "24-48 ore" },
    { title: "Scegli il preventivo migliore", desc: "Valuta le offerte ricevute, confronta i prezzi della manodopera e seleziona l'opzione ideale per te.", icon: "⚖️" },
  ],

  // === FAQ ===
  faq: [
    {
      q: "Perché conviene confrontare più preventivi di ristrutturazione?",
      a: "Confrontare le offerte ti permette di trovare il miglior rapporto qualità-prezzo e di risparmiare fino al 30% sul budget finale. Le ditte edili sanno di essere in competizione e formulano la loro migliore offerta commerciale, con computi metrici dettagliati per materiali e manodopera."
    },
    {
      q: "Il servizio di richiesta preventivi è davvero gratuito e senza impegno?",
      a: "Sì, il servizio è al 100% gratuito e non comporta alcun obbligo di firma o accettazione delle proposte ricevute. Se nessun preventivo soddisfa le tue aspettative, sarai libero di non accettarne alcuno."
    },
    {
      q: "Quali sono le ditte che formulano i preventivi?",
      a: "Il servizio si appoggia al network Edilnet, che comprende esclusivamente imprese edili e artigiani qualificati con partita IVA attiva, iscritti regolarmente alla Camera di Commercio e in regola con il DURC (Documento Unico di Regolarità Contributiva)."
    },
    {
      q: "Quali agevolazioni fiscali posso applicare alla mia ristrutturazione?",
      a: "Nel 2026 puoi usufruire del Bonus Casa (Bonus Ristrutturazioni) al 50% su un massimo di 96.000€, recuperabili in 10 anni come detrazione IRPEF. Per interventi energetici è attivo l'Ecobonus (50%-65%) e si applica l'IVA agevolata al 10% sui lavori e sulla fornitura di beni significativi."
    },
    {
      q: "Qual è la differenza tra un preventivo online ed un sopralluogo tecnico?",
      a: "I preventivi online basati sulle indicazioni fornite dal cliente sono stime orientative utilissime per impostare un budget. Il sopralluogo tecnico, eseguito gratuitamente dalla ditta prima dell'inizio dei lavori, è invece indispensabile per effettuare rilievi precisi e firmare il contratto d'appalto senza sorprese."
    },
    {
      q: "In quanto tempo riceverò le offerte delle ditte?",
      a: "Solitamente le prime ditte ti contatteranno entro 24-48 ore lavorative dalla richiesta per raccogliere eventuali dettagli o concordare un sopralluogo veloce. Riceverai fino ad un massimo di 4 preventivi concorrenti."
    }
  ],

  // === TRUST ===
  trustBadges: ["100% Gratuito", "Fino a 4 Preventivi", "Solo Imprese Verificate", "Nessun Obbligo"],

  // === CONTENT BLOCKS ===
  introText: `Ricevere più preventivi è il modo più intelligente per risparmiare sulla ristrutturazione della tua casa. Confrontare le offerte ti permette di trovare il miglior rapporto qualità-prezzo ed evitare sovrapprezzi inutili. Le imprese edili della tua zona competono per offrirti il prezzo migliore, consentendoti di pianificare i lavori in totale sicurezza.

Migliaia di italiani hanno già risparmiato confrontando i preventivi online. Descrivi il tuo progetto ed invia la richiesta in meno di due minuti: lascia che siano le ditte qualificate a contattarti per proporti le loro soluzioni.`,

  whyChooseUs: [
    "Ricevi fino a 4 preventivi concorrenti per confrontare i prezzi reali",
    "Servizio gratuito al 100%, rapido e senza alcun impegno",
    "Imprese edili verificate con DURC regolare e iscrizione CCIAA",
    "Risparmio garantito grazie alla competizione virtuosa tra ditte",
    "Supporto per l'applicazione delle detrazioni fiscali Bonus Casa al 50%",
  ],
} as const;

export type SiteConfig = typeof siteConfig;
