#!/usr/bin/env node
/**
 * generate-local-content-it.mjs — preventivi-ristrutturazione.it
 * Generates highly unique, SEO-optimized local content for 2,367+ Italian cities.
 * Combines massive spintax choices and structural section shuffling.
 */
import { readFileSync, writeFileSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));

const citiesPath = join(__dirname, '..', 'src', 'data', 'cities-it.ts');
const raw = readFileSync(citiesPath, 'utf-8');
const match = raw.match(/export const cities[^=]*=\s*(\[[\s\S]*\]);?\s*$/m);
if (!match) { console.error('Cannot parse cities-it.ts'); process.exit(1); }
const cities = eval(match[1]);
console.log(`📊 Loaded ${cities.length} Italian cities`);

// ════════════════════════════════════════════════
// CLIMATE DATA — per region
// ════════════════════════════════════════════════
const CLIMATE = {
  "Lombardia": { zone: "E", gg: 2404, winters: "inverno freddo e nebbioso", summers: "estati calde e afose", humidity: "75-85%", rain: "950 mm/anno", soil: "argilloso-limoso", material: "laterizio e cemento armato", insulation: "cappotto esterno EPS 12-14 cm", heating: "caldaia a condensazione o pompa di calore aria-acqua" },
  "Veneto": { zone: "E", gg: 2383, winters: "inverno freddo e umido", summers: "estati calde con temporali", humidity: "70-80%", rain: "850 mm/anno", soil: "alluvionale e ghiaioso", material: "mattone e pietra d'Istria", insulation: "cappotto esterno in lana di roccia 12 cm", heating: "pompa di calore ibrida o caldaia a condensazione" },
  "Piemonte": { zone: "E", gg: 2617, winters: "inverno rigido continentale", summers: "estati calde con escursioni termiche", humidity: "70-80%", rain: "900 mm/anno", soil: "argilloso o limoso", material: "mattone pieno e pietra di Luserna", insulation: "cappotto esterno con fibra di legno 14 cm", heating: "pompa di calore geotermica o caldaia a condensazione" },
  "Liguria": { zone: "C", gg: 1435, winters: "inverno mite costiero", summers: "estati calde e ventilate", humidity: "65-75%", rain: "1000 mm/anno", soil: "roccioso e calcareo", material: "ardesia e pietra di Finale", insulation: "cappotto esterno EPS 8-10 cm", heating: "pompa di calore aria-aria o caldaia murale" },
  "Trentino-Alto Adige": { zone: "F", gg: 3175, winters: "inverno molto freddo alpino", summers: "estati fresche e piovose", humidity: "60-70%", rain: "900 mm/anno", soil: "dolomitico e roccioso", material: "legno lamellare e pietra locale", insulation: "cappotto con fibra di legno 16-20 cm", heating: "stufa a pellet o pompa di calore geotermica" },
  "Trentino Alto Adige": { zone: "F", gg: 3175, winters: "inverno molto freddo alpino", summers: "estati fresche e piovose", humidity: "60-70%", rain: "900 mm/anno", soil: "dolomitico e roccioso", material: "legno lamellare e pietra locale", insulation: "cappotto con fibra di legno 16-20 cm", heating: "stufa a pellet o pompa di calore geotermica" },
  "Friuli-Venezia Giulia": { zone: "E", gg: 2388, winters: "inverno freddo e ventoso (bora)", summers: "estati calde e umide", humidity: "70-80%", rain: "1200 mm/anno", soil: "ghiaioso e carsico", material: "pietra del Carso e mattone", insulation: "cappotto esterno lana di roccia 12 cm", heating: "caldaia a condensazione con solare termico" },
  "Friuli Venezia Giulia": { zone: "E", gg: 2388, winters: "inverno freddo e ventoso (bora)", summers: "estati calde e umide", humidity: "70-80%", rain: "1200 mm/anno", soil: "ghiaioso e carsico", material: "pietra del Carso e mattone", insulation: "cappotto esterno lana di roccia 12 cm", heating: "caldaia a condensazione con solare termico" },
  "Valle d'Aosta": { zone: "F", gg: 3400, winters: "inverno rigido di montagna", summers: "estati fresche", humidity: "55-65%", rain: "800 mm/anno", soil: "granitico e montano", material: "pietra locale e legno di larice", insulation: "cappotto con fibra di legno 18-22 cm + triplo vetro", heating: "stufa a legna o pellet + pompa di calore" },
  "Emilia-Romagna": { zone: "E", gg: 2259, winters: "inverno freddo e umido", summers: "estati calde e afose", humidity: "75-85%", rain: "750 mm/anno", soil: "argilloso e limoso di pianura", material: "mattone faccia a vista e laterizio", insulation: "cappotto esterno EPS con grafite 12 cm", heating: "caldaia a condensazione o pompa di calore ibrida" },
  "Emilia Romagna": { zone: "E", gg: 2259, winters: "inverno freddo e umido", summers: "estati calde e afose", humidity: "75-85%", rain: "750 mm/anno", soil: "argilloso e limoso di pianura", material: "mattone faccia a vista e laterizio", insulation: "cappotto esterno EPS con grafite 12 cm", heating: "caldaia a condensazione o pompa di calore ibrida" },
  "Toscana": { zone: "D", gg: 1821, winters: "inverno temperato", summers: "estati calde e secche", humidity: "60-70%", rain: "800 mm/anno", soil: "argilloso-calcareo", material: "pietra serena, cotto toscano e travertino", insulation: "cappotto esterno EPS 10 cm o sughero", heating: "pompa di calore aria-acqua o caldaia a condensazione" },
  "Lazio": { zone: "D", gg: 1415, winters: "inverno mite", summers: "estati calde e secche", humidity: "60-70%", rain: "750 mm/anno", soil: "vulcanico o tufaceo", material: "tufo, peperino e laterizio", insulation: "cappotto esterno EPS 8-10 cm", heating: "pompa di calore aria-aria split o caldaia murale" },
  "Umbria": { zone: "D", gg: 1958, winters: "inverno freddo all'interno", summers: "estati calde", humidity: "65-75%", rain: "850 mm/anno", soil: "argilloso e marnoso", material: "pietra calcarea locale e mattone", insulation: "cappotto esterno lana di roccia 10-12 cm", heating: "caldaia a condensazione con termosifoni in acciaio" },
  "Marche": { zone: "D", gg: 1714, winters: "inverno temperato fresco", summers: "estati calde con brezza marina", humidity: "65-75%", rain: "800 mm/anno", soil: "marnoso-arenaceo", material: "laterizio e pietra arenaria", insulation: "cappotto esterno EPS 10 cm", heating: "pompa di calore aria-acqua con riscaldamento a pavimento" },
  "Abruzzo": { zone: "E", gg: 2139, winters: "inverno freddo in quota", summers: "estati temperate", humidity: "60-70%", rain: "850 mm/anno", soil: "calcareo e argilloso", material: "pietra della Majella e mattone", insulation: "cappotto esterno con fibra di legno o EPS 12 cm", heating: "pompa di calore ibrida + stufa a pellet" },
  "Campania": { zone: "C", gg: 1034, winters: "inverno mite", summers: "estati calde e umide", humidity: "60-70%", rain: "850 mm/anno", soil: "piroclastico e vulcanico", material: "tufo giallo napoletano e piperno", insulation: "cappotto esterno EPS 8 cm", heating: "pompa di calore aria-aria o caldaia murale a condensazione" },
  "Molise": { zone: "D", gg: 2044, winters: "inverno freddo all'interno", summers: "estati moderate", humidity: "65-75%", rain: "800 mm/anno", soil: "argilloso-calcareo", material: "pietra locale e muratura mista", insulation: "cappotto esterno lana di roccia 10-12 cm", heating: "caldaia a condensazione + stufa a pellet" },
  "Puglia": { zone: "C", gg: 1071, winters: "inverno molto mite", summers: "estati molto calde e secche", humidity: "50-60%", rain: "550 mm/anno", soil: "calcareo e carsico", material: "pietra leccese, tufo e chianca", insulation: "cappotto esterno EPS 8 cm + schermature solari", heating: "pompa di calore aria-aria (climatizzazione integrata)" },
  "Basilicata": { zone: "D", gg: 1873, winters: "inverno freddo in montagna", summers: "estati calde e secche", humidity: "55-65%", rain: "700 mm/anno", soil: "argilloso-sabbioso", material: "tufo di Matera e pietra calcarea", insulation: "cappotto esterno EPS o lana di roccia 10 cm", heating: "caldaia a condensazione + stufa a biomassa" },
  "Calabria": { zone: "C", gg: 1173, winters: "inverno mite costiero", summers: "estati molto calde", humidity: "50-65%", rain: "800 mm/anno", soil: "granitico e argilloso", material: "granito silano e laterizio", insulation: "cappotto esterno EPS 8 cm", heating: "pompa di calore aria-aria (inverter)" },
  "Sicilia": { zone: "B", gg: 751, winters: "inverno molto mite", summers: "estati torride e ventose", humidity: "45-60%", rain: "500 mm/anno", soil: "sabbioso, calcareo o vulcanico", material: "pietra lavica, tufo e calcarenite", insulation: "cappotto esterno 6-8 cm + isolamento tetto riflettente", heating: "pompa di calore aria-aria (inverter freddo/caldo)" },
  "Sardegna": { zone: "C", gg: 990, winters: "inverno molto mite e ventoso", summers: "estati calde e secche", humidity: "50-65%", rain: "550 mm/anno", soil: "granitico e roccioso", material: "granito sardo e trachite", insulation: "cappotto esterno EPS 8 cm + ventilazione tetto", heating: "pompa di calore aria-acqua con solare termico" }
};

// ════════════════════════════════════════════════
// HOUSING TYPES — per region
// ════════════════════════════════════════════════
const BATI = {
  "Lombardia": { types: "condomini moderni, villette a schiera e palazzine residenziali anni '60-'70", dominant: "casa", avgSize: "95 mq", floors: "3-6 piani" },
  "Veneto": { types: "rustici ristrutturati, condomini d'epoca e villette suburbane", dominant: "villetta", avgSize: "110 mq", floors: "2-3 piani" },
  "Piemonte": { types: "palazzi d'epoca con soffitti alti, palazzine e case indipendenti", dominant: "appartamento d'epoca", avgSize: "90 mq", floors: "3-5 piani" },
  "Liguria": { types: "case storiche del centro, palazzine costiere e appartamenti compatti", dominant: "appartamento in condominio", avgSize: "70 mq", floors: "4-6 piani" },
  "Trentino-Alto Adige": { types: "case alpine in legno e pietra, villette indipendenti e appartamenti moderni", dominant: "casa indipendente", avgSize: "120 mq", floors: "2-3 piani" },
  "Trentino Alto Adige": { types: "case alpine in legno e pietra, villette indipendenti e appartamenti moderni", dominant: "casa indipendente", avgSize: "120 mq", floors: "2-3 piani" },
  "Friuli-Venezia Giulia": { types: "case in pietra tradizionali, condomini dopoguerra e villette a schiera", dominant: "villetta", avgSize: "100 mq", floors: "2-3 piani" },
  "Friuli Venezia Giulia": { types: "case in pietra tradizionali, condomini dopoguerra e villette a schiera", dominant: "villetta", avgSize: "100 mq", floors: "2-3 piani" },
  "Valle d'Aosta": { types: "chalet tradizionali in legno e pietra e case montane", dominant: "chalet", avgSize: "115 mq", floors: "2 piani" },
  "Emilia-Romagna": { types: "case coloniche restaurate, villette residenziali e appartamenti in condominio", dominant: "villetta residenziale", avgSize: "105 mq", floors: "2-4 piani" },
  "Emilia Romagna": { types: "case coloniche restaurate, villette residenziali e appartamenti in condominio", dominant: "villetta residenziale", avgSize: "105 mq", floors: "2-4 piani" },
  "Toscana": { types: "casali in pietra, appartamenti storici con travi a vista e villette indipendenti", dominant: "casa in pietra", avgSize: "100 mq", floors: "2-3 piani" },
  "Lazio": { types: "palazzi storici del centro, condomini in cemento armato e villette a schiera", dominant: "appartamento", avgSize: "85 mq", floors: "3-6 piani" },
  "Umbria": { types: "borghi storici in pietra, case coloniche e palazzine residenziali", dominant: "casa rurale", avgSize: "105 mq", floors: "2-3 piani" },
  "Marche": { types: "case in mattoni a vista, casali rurali e appartamenti vicini alla costa", dominant: "casa in mattoni", avgSize: "95 mq", floors: "2-3 piani" },
  "Abruzzo": { types: "case indipendenti in pietra o muratura, condomini moderni e villette in collina", dominant: "casa indipendente", avgSize: "105 mq", floors: "2-3 piani" },
  "Campania": { types: "edifici storici in tufo, palazzine signorili del centro e villette costiere", dominant: "palazzina", avgSize: "80 mq", floors: "3-6 piani" },
  "Molise": { types: "case in muratura tradizionali nei borghi e villette unifamiliari", dominant: "casa in muratura", avgSize: "90 mq", floors: "2 piani" },
  "Puglia": { types: "case in pietra o tufo, palazzine storiche e villette", dominant: "casa in pietra", avgSize: "90 mq", floors: "2-3 piani" },
  "Basilicata": { types: "abitazioni tradizionali in pietra e appartamenti residenziali moderni", dominant: "casa tradizionale", avgSize: "85 mq", floors: "2-3 piani" },
  "Calabria": { types: "palazzine moderne vicine alla costa, case in muratura nei borghi e villette", dominant: "palazzina moderna", avgSize: "90 mq", floors: "3-4 piani" },
  "Sicilia": { types: "case storiche in tufo o pietra lavica, appartamenti in città e case costiere", dominant: "casa singola", avgSize: "90 mq", floors: "2-4 piani" },
  "Sardegna": { types: "case in granito tradizionali, appartamenti residenziali e ville vicine al mare", dominant: "casa in granito", avgSize: "100 mq", floors: "2 piani" }
};

// ════════════════════════════════════════════════
// SEISMIC ZONES — per province code
// ════════════════════════════════════════════════
const SEISMIC = {
  "AQ": 1, "CS": 1, "CZ": 1, "RC": 1, "VV": 1, "KR": 1, "ME": 1, "CT": 1, "SR": 1, "RG": 1, "EN": 1, "CL": 1,
  "PG": 2, "TR": 2, "RI": 2, "FR": 2, "IS": 2, "CB": 2, "BN": 2, "AV": 2, "SA": 2, "PZ": 2, "MT": 2,
  "TE": 2, "PE": 2, "CH": 2, "AP": 2, "MC": 2, "FM": 2, "AN": 2, "PU": 2,
  "FG": 2, "BT": 2, "BA": 2, "TA": 2, "LE": 2, "BR": 2, "NA": 2, "CE": 2,
  "TP": 2, "PA": 2, "AG": 2,
  "FI": 2, "AR": 2, "SI": 2, "GR": 2, "LU": 2, "MS": 2,
  "RM": 3, "LT": 3, "VT": 3, "PI": 3, "LI": 3, "PT": 3, "PO": 3,
  "BO": 3, "MO": 3, "RE": 3, "PR": 3, "PC": 3, "FE": 3, "RA": 3, "FC": 3, "RN": 3,
  "VR": 3, "VI": 3, "TV": 3, "PD": 3, "RO": 3, "VE": 3, "BL": 3,
  "UD": 3, "GO": 3, "PN": 3, "TS": 3,
  "BS": 3, "BG": 3, "MN": 3, "CR": 3, "LO": 3, "LC": 3,
  "GE": 3, "SP": 3, "SV": 3, "IM": 3, "TN": 3, "BZ": 3,
  "NU": 3, "OR": 3, "SS": 3, "CA": 3,
  "MI": 4, "MB": 4, "VA": 4, "CO": 4, "PV": 4, "SO": 4,
  "TO": 4, "CN": 4, "AT": 4, "AL": 4, "BI": 4, "VC": 4, "NO": 4, "VB": 4, "AO": 4
};

// Province-level price multipliers
const PROVINCE_PRICE = {
  "MI": 1.35, "RM": 1.22, "FI": 1.18, "BO": 1.16, "VE": 1.17, "BZ": 1.25, "TN": 1.15,
  "TO": 1.10, "GE": 1.08, "PD": 1.08, "VR": 1.07, "BS": 1.09, "BG": 1.07, "VA": 1.10,
  "CO": 1.12, "MB": 1.12, "PR": 1.06, "MO": 1.06, "RE": 1.05, "UD": 1.05, "TS": 1.06,
  "PI": 1.04, "LU": 1.03, "SI": 1.05, "AR": 1.02, "AN": 1.02, "PG": 1.01, "TR": 1.00,
  "LT": 0.98, "VT": 0.96, "FR": 0.95, "RI": 0.93,
  "NA": 0.95, "SA": 0.90, "CE": 0.88, "BN": 0.85, "AV": 0.84,
  "BA": 0.88, "LE": 0.85, "TA": 0.83, "BR": 0.82, "FG": 0.80, "BT": 0.82,
  "PA": 0.82, "CT": 0.83, "ME": 0.80, "SR": 0.78, "RG": 0.77, "AG": 0.76, "CL": 0.75, "EN": 0.74, "TP": 0.78,
  "CA": 0.82, "SS": 0.80, "NU": 0.78, "OR": 0.76,
  "CS": 0.78, "RC": 0.76, "CZ": 0.77, "KR": 0.75, "VV": 0.74,
  "PZ": 0.78, "MT": 0.77, "CB": 0.80, "IS": 0.78,
  "AQ": 0.88, "PE": 0.86, "TE": 0.85, "CH": 0.84,
  "MC": 0.98, "FM": 0.97, "AP": 0.95, "PU": 1.00,
  "PC": 1.03, "FE": 1.02, "RA": 1.04, "FC": 1.03, "RN": 1.05,
  "PV": 1.04, "CR": 1.02, "LO": 1.03, "LC": 1.08, "MN": 1.02, "SO": 1.03,
  "VI": 1.06, "TV": 1.06, "BL": 1.02, "RO": 0.98,
  "SP": 1.05, "SV": 1.02, "IM": 1.06,
  "PT": 1.03, "PO": 1.06, "LI": 1.04, "GR": 0.98, "MS": 1.00,
  "NO": 1.04, "BI": 0.98, "VC": 0.98, "VB": 1.02, "CN": 1.00, "AT": 0.97, "AL": 0.96, "AO": 1.08,
  "GO": 1.03, "PN": 1.04
};

// HELPERS
function hash(str) { return str.split('').reduce((a, c, i) => a + c.charCodeAt(0) * (i + 1), 0); }
function pick(arr, seed) { return arr[Math.abs(seed) % arr.length]; }
function pickN(arr, seed, n) {
  const shuffled = [...arr].sort((a, b) => hash(a.toString() + seed) - hash(b.toString() + seed));
  return shuffled.slice(0, n);
}
function fmt(n) { return n.toLocaleString('it-IT'); }

function priceVar(base, seed, region, cityName, deptCode) {
  const provMult = PROVINCE_PRICE[deptCode] || 1.0;
  let cityMult = 1.0;
  if (cityName === 'Milano') cityMult = 1.08;
  else if (cityName === 'Roma') cityMult = 1.05;
  else if (['Firenze', 'Bologna', 'Venezia', 'Napoli'].includes(cityName)) cityMult = 1.03;
  const variation = 0.95 + (hash(String(seed)) % 11) / 100;
  return Math.round(base * provMult * cityMult * variation);
}

function popCategory(pop) {
  if (pop > 500000) return 'metropoli';
  if (pop > 100000) return 'grande città';
  if (pop > 50000) return 'città medio-grande';
  if (pop > 20000) return 'città media';
  if (pop > 10000) return 'comune medio';
  return 'piccolo comune';
}

function densityDesc(pop) {
  if (pop > 200000) return 'molto elevata';
  if (pop > 80000) return 'elevata';
  if (pop > 30000) return 'moderata';
  if (pop > 15000) return 'medio-bassa';
  return 'bassa';
}

// ════════════════════════════════════════════════
// SPINTAX ENGINE (LCG deterministic)
// ════════════════════════════════════════════════
function parseSpintax(text, seed) {
  let output = text;
  const regex = /\{([^{}]*)\}/g;
  let iterations = 0;
  let hashVal = seed;
  
  function getNextChoice(choices) {
    hashVal = (hashVal * 16807) % 2147483647; // Lehmer LCG
    return choices[Math.abs(hashVal) % choices.length];
  }
  
  while (regex.test(output) && iterations < 20) {
    output = output.replace(regex, (match, choicesStr) => {
      const choices = choicesStr.split('|');
      return getNextChoice(choices);
    });
    iterations++;
  }
  return output;
}

// Deterministic Layout Shuffler
function getShuffledLayout(seed) {
  const sections = [
    'price_breakdown',
    'market_data',
    'contractor_guide',
    'timeline_local',
    'energy_class_info',
    'local_materials',
    'regulatory_info',
    'water_hardness',
    'housing_stats',
    'technical_specs',
    'seismic_info'
  ];
  
  const shuffled = [...sections];
  let hashVal = seed;
  
  function getNextRand() {
    hashVal = (hashVal * 16807) % 2147483647;
    return Math.abs(hashVal);
  }
  
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = getNextRand() % (i + 1);
    const temp = shuffled[i];
    shuffled[i] = shuffled[j];
    shuffled[j] = temp;
  }
  
  // Keep all sections but in completely shuffled order to prevent footprint detection
  return shuffled;
}

// ════════════════════════════════════════════════
// MASTER TEMPLATES DEFINITIONS
// ════════════════════════════════════════════════

const introTemplate = `{Avviare|Pianificare|Realizzare|Intraprendere} {una ristrutturazione|un intervento edilizio|il rinnovo} {della propria abitazione|del proprio appartamento|di una casa} a **{name}** ({zip}, {deptCode}) {rappresenta|costituisce|si rivela} {un progetto importante|un investimento di rilievo|una scelta strategica} per il 2026, {specialmente|in particolare|soprattutto} {grazie alla presenza di|sfruttando|potendo contare su} {interessanti agevolazioni fiscali|detrazioni statali confermate|incentivi come il Bonus Casa}. {Con una popolazione di|Questo comune, che conta|La cittadina, popolata da} **{pop} residenti**, {presenta|mostra|ha} un {tessuto immobiliare|patrimonio edilizio} {prevalentemente composto da|caratterizzato in massima parte da|costituito da} {bati_types}. {I costi medi per mq nel territorio|Nel mercato locale, i prezzi|A livello di budget, le quotazioni} {variano|oscillano|si attestano} tra **{pMin}€** e **{pMax}€** per metro quadro, {in linea con le tariffe medie|risentendo del posizionamento geografico|variando a seconda delle finiture} della provincia di **{deptName}**.`;

const tipTemplate = `{Durante|In fase di} {pianificazione|progettazione} dei lavori a **{name}**, {si suggerisce di|è vivamente consigliato|si raccomanda di} {verificare sempre|richiedere preventivamente|accertarsi di controllare} il {DURC|DURC (Documento Unico di Regolarità Contributiva)} e la {visura camerale della ditta|regolarità contributiva delle imprese coinvolte}. {Considerando che|Dato che|Poiché} ci troviamo in zona climatica **{clZone}** con **{clGG} gradi-giorno**, {ogni opera di isolamento|la sostituzione degli infissi|l'efficientamento termico} {deve rispettare|è tenuto a soddisfare|deve garantire} i {valori minimi di trasmittanza|requisiti di legge} per {poter accedere|usufruire|beneficiare} delle {agevolazioni fiscali al 50%|detrazioni previste per l'Ecobonus}.`;

const anecdoteTemplate = `{Il patrimonio storico|L'assetto edilizio|La conformazione urbana} di **{name}** {riflette|mostra|racconta} {il legame con le tradizioni della regione|la storia costruttiva del territorio di} **{region}**, {evidenziato dall'uso|caratterizzato dall'impiego|dove spicca la presenza} di materiali storici come **{clMaterial}**. {Negli interventi di ristrutturazione|Quando si rinnova una casa|Nel recupero di questi immobili}, {l'obiettivo principale|la sfida fondamentale} {consiste nel coniugare|è integrare|è conciliare} {queste caratteristiche tradizionali|il fascino estetico originario} con {soluzioni tecnologiche moderne|impianti ad alta efficienza energetica|sistemi termici di ultima generazione}.`;

const marketDataTemplate = `{L'analisi del mercato edilizio|La situazione dei costi|Il monitoraggio dei prezzi} a **{name}** {evidenzia|mostra|rileva} {un range tariffario diversificato|una notevole variabilità delle quotazioni}. {Per una ristrutturazione parziale o leggera|In caso di rinfrescata estetica} {si parte da|la base minima si attesta sui} **{pMin}€/mq**, mentre {per un intervento completo e profondo|la ristrutturazione chiavi in mano} {richiede un budget di circa|oscilla solitamente tra} **{pMid}€/mq** e **{pMax}€/mq**. {Se si opta per|Chi desidera} finiture di pregio e impianti tecnologici di classe A, {la cifra può raggiungere|le quotazioni salgono a} **{pLux}€/mq**. {Nel territorio comunale operano|La presenza di} circa **{nbDitte} imprese edili** nel raggio di 15 km {garantisce|comporta|determina} {un livello di concorrenza {concorrenza}|una sana competitività}, {utile per negoziare tariffe orarie della manodopera comprese tra|che mantiene i prezzi della manodopera tra} **{manod}€** e **{manodMax}€** all'ora.`;

const energyTemplate = `{Migliorare la classe energetica|L'efficientamento energetico|L'ottimizzazione dei consumi} {dell'immobile|di un'abitazione} a **{name}** {è una scelta lungimirante|consente di abbattere i costi delle bollette|rappresenta un passo decisivo per il risparmio}. {Essendo il comune situato|Poiché la città ricade} in **zona climatica {clZone}** con **{clGG} gradi-giorno**, {il riscaldamento invernale e il raffrescamento estivo|la gestione del microclima interno} {richiedono|esigono} {soluzioni isolanti adeguate|interventi mirati}. {In particolare, si consiglia la posa di|La soluzione standard consiste nel realizzare un} **{clInsulation}** {per minimizzare i ponti termici|sulle pareti perimetrali}, {abbinata all'installazione di|integrando un impianto con} **{clHeating}**. {Il passaggio ad una classe superiore|Un salto di due classi energetiche} (attestato dal certificato APE redatto da un tecnico abilitato a un costo medio di **{pApe}€**) {può aumentare il valore di mercato della casa del 10%|consente l'accesso alle detrazioni statali del 65%}.`;

const materialsTemplate = `{La scelta dei materiali|La selezione delle finiture} per {ristrutturare|rinnovare} a **{name}** {deve tenere conto|deve armonizzarsi con|dovrebbe considerare} {le specificità del clima locale|le peculiarità climatiche della zona} ({clWinters}). 🧱 {Per le opere in muratura e le strutture|Per i restauri di pregio}, {l'impiego di|si predilige l'uso di} **{clMaterial}**, {che garantisce|capace di offrire} {ottima resistenza nel tempo|durabilità e continuità con lo stile locale}. 🪟 {Per i serramenti, la soluzione ottimale è rappresentata da|Dal punto di vista degli infissi, si consigliano} {infissi in PVC a taglio termico con doppi vetri basso-emissivi|serramenti ad alte prestazioni isolanti con gas argon}, {mentre per gli impianti termici|mentre lato riscaldamento} {si suggerisce di installare|è ideale l'abbinamento con} **{clHeating}**. 🪨 {Infine, per le pavimentazioni dei bagni e delle cucine|Per i pavimenti interni}, il gres porcellanato {è la scelta più diffusa per la sua praticità|coniuga resistenza all'usura e resa estetica}.`;

const contractorTemplate = `{Selezionare l'impresa edile giusta|Come scegliere la ditta di ristrutturazione} a **{name}** {richiede attenzione e metodo|è una fase cruciale del cantiere|impone alcune verifiche fondamentali}. {Considerata la concorrenza {concorrenza} sul territorio|Con circa {nbDitte} imprese operanti nella zona}, {si suggerisce di effettuare questi controlli|è ottimale seguire questi passaggi}:<br><br>• **DURC in regola** — {Accertarsi che l'impresa paghi regolarmente i contributi previdenziali|Verificare la regolarità contributiva degli operai} per evitare sanzioni co-obbligate.<br>• **Visura camerale** — {Controllare l'anzianità di attività|Verificare che la ditta sia attiva e non in liquidazione} presso la Camera di Commercio.<br>• **Polizza RC** — {Assicurarsi della presenza di una copertura assicurativa per danni in cantiere|Richiedere copia della polizza di responsabilità civile}.<br>• **Computo metrico** — {Confrontare le offerte solo sulla base di un elenco di lavorazioni identiche|Pretendere un preventivo dettagliato voce per voce}.<br><br>⚠️ {Diffidare sempre di|Attenzione a} preventivi chiavi in mano {estremamente bassi|sotto la soglia di mercato} (inferiori a **{pMinLow}€/mq** a {name}): {spesso nascono da|potrebbero nascondere} {lavori eseguiti male|varianti in corso d'opera obbligatorie|l'impiego di materiali scadenti e non conformi}.`;

const timelineTemplate = `{La pianificazione temporale|Il cronoprogramma dei lavori} per {una ristrutturazione|un cantiere} a **{name}** {si articola generalmente in diverse fasi consecutive|prevede una durata complessiva stimata tra 6 e 10 settimane per un appartamento tipo}:<br><br>📋 **Pratiche e permessi** (2-3 settimane): {redazione del progetto e deposito CILA/SCIA presso gli uffici del Comune|presentazione dei documenti al SUE di {name}}.<br>🔨 **Demolizioni e rimozioni** (1 settimana): {smantellamento di tramezzi, pavimenti e rivestimenti con trasporto delle macerie in discarica|demolizione interna e sgombero calcinacci}.<br>⚡ **Impiantistica** (2 settimane): {posa delle nuove reti idraulica ed elettrica a norma|rifacimento degli impianti tecnologici sotto traccia}.<br>🧱 **Massetti e intonaci** (1-2 settimane): {consolidamento dei sottofondi, getto del massetto e rasatura pareti|realizzazione delle opere murarie di finitura}.<br>🪨 **Posa e montaggi** (2 settimane): {posa di pavimenti in gres o parquet, pittura, installazione di sanitari, porte e infissi|finitura dei locali ed installazione degli elementi arredo}.<br><br>⏱️ {Per tutelarsi da ritardi|A garanzia dei tempi di consegna}, {si raccomanda di inserire nel contratto d'appalto|è fondamentale pattuire} una **penale giornaliera** (es. 50€-100€ per ogni giorno di ritardo) {decurtabile dal saldo finale|a carico della ditta}.`;

const regulatoryTemplate = `{Sotto il profilo burocratico,|Per quanto riguarda la normativa edilizia,} prima di avviare il cantiere a **{name}** {è necessario presentare la pratica amministrativa corretta|occorre depositare la documentazione richiesta} presso lo **Sportello Unico per l'Edilizia (SUE)** del Comune di {name}. {Per la manutenzione straordinaria|In caso di modifiche interne non strutturali} {la procedura standard è la CILA|sarà sufficiente presentare una CILA (Comunicazione Inizio Lavori Asseverata)}, {mentre in presenza di modifiche a muri portanti o solai|se si toccano parti strutturali} {sarà necessaria una SCIA|occorrerà presentare una SCIA (Segnalazione Certificata Inizio Attività)}. {A fine lavori,|Una volta ultimato l'intervento,} il progettista dovrà presentare {la variazione catastale (DOCFA)|l'aggiornamento della planimetria catastale} {per registrare la nuova disposizione degli ambienti|per mantenere l'immobile in regola ed evitare sanzioni}.`;

const waterTemplate = `{La durezza dell'acqua nel territorio di|L'acqua di rete a} **{name}** {presenta caratteristiche specifiche|si attesta su valori mediamente} di tipo **{hardnessVal}**. {Un'elevata concentrazione di sali di calcio e magnesio|La presenza di calcare} {può ostruire nel tempo le tubazioni|tende a danneggiare la caldaia, la lavatrice e le rubinetterie}. {Durante il rifacimento dell'impianto idraulico,|In fase di ristrutturazione dei bagni,} {si suggerisce di prevedere|è consigliabile far installare} {un dosatore di polifosfati|un addolcitore a scambio ionico} {a monte dell'impianto|sotto la caldaia} {per preservare la durata dei nuovi dispositivi|riducendo i consumi energetici e prevenendo guasti prematuri}.`;

const housingTemplate = `{Il patrimonio immobiliare residenziale di|Le statistiche sulle abitazioni a} **{name}** {è costituito principalmente da|vedono una prevalenza di} **{bati_types}**, {con una superficie interna media per abitazione pari a circa|dove la dimensione media degli appartamenti si attesta sui} **{bati_avgSize}**. {Gran parte delle costruzioni risale al periodo|Molti edifici sono stati realizzati negli anni} {del boom economico (1960-1980)|1970-1990}, {il che rende gli impianti tecnologici obsoleti|presentando soluzioni energetiche ed elettriche da aggiornare}. {Una ristrutturazione mirata|Rinnovare queste proprietà} {permette di ridistribuire gli spazi eliminando corridoi superflui|consente di modernizzare i layout interni}, {innalzando il valore di mercato dell'immobile fino al 20%|migliorando il comfort e rivalutando l'investimento}.`;

const technicalTemplate = `{Le ditte edili qualificate che operano a|Le specifiche tecniche consigliate per i cantieri a} **{name}** {utilizzano soluzioni costruttive all'avanguardia|devono rispecchiare i migliori standard del settore}: {tubazioni multistrato coibentate per ridurre la dispersione termica degli impianti idrici|collettori di distribuzione complanari per riscaldamento ed idrico}, {cavi elettrici antifiamma conformi al regolamento CPR e sfilabili all'interno di corrugati da almeno 25mm|quadri elettrici modulari con interruttori magnetotermici differenziali suddivisi per zone}, {massetti autolivellanti a rapida asciugatura|isolamenti acustici da calpestio posati sotto il pavimento} per garantire {il massimo comfort abitativo|la conformità ai requisiti acustici passivi degli edifici (D.P.C.M. 5/12/97)}.`;

const seismicTemplate = `**{name}** {ricade in zona sismica {sz}|è classificata come zona a rischio sismico {sz}} ({seismicDesc}). {Questo fattore condiziona|Tale classificazione comporta} {gli adempimenti strutturali in caso di ristrutturazione|le regole da seguire per modifiche a pareti o solai}. {Se il progetto prevede la demolizione di setti murari o l'apertura di varchi strutturali,|In caso di interventi su elementi portanti,} {è obbligatorio depositare il progetto strutturale al Genio Civile della provincia di {deptName}|occorre la firma di un ingegnere abilitato e la conformità alle Norme Tecniche per le Costruzioni (NTC 2018)}. {Nelle zone a maggior rischio sismico (zona 1 o 2),|Per i comuni in zona sismica 1 o 2,} {è possibile usufruire del Sismabonus|sono previste detrazioni fiscali specifiche per il consolidamento statico}.`;

// ════════════════════════════════════════════════
// MAIN CONTENT GENERATOR
// ════════════════════════════════════════════════
function generateContent(city) {
  const s = hash(city.slug);
  const cl = CLIMATE[city.region] || CLIMATE["Lazio"];
  const bt = BATI[city.region] || BATI["Lazio"];
  const sz = SEISMIC[city.deptCode] || 3;
  const popCat = popCategory(city.pop);
  const denDesc = densityDesc(city.pop);

  const pMin = priceVar(250, s, city.region, city.name, city.deptCode);
  const pMid = priceVar(650, s, city.region, city.name, city.deptCode);
  const pMax = priceVar(1200, s, city.region, city.name, city.deptCode);
  const pLux = priceVar(1500, s, city.region, city.name, city.deptCode);
  const pDemo = priceVar(30, s, city.region, city.name, city.deptCode);
  const pElec = priceVar(50, s, city.region, city.name, city.deptCode);
  const pIdra = priceVar(40, s, city.region, city.name, city.deptCode);
  const pPavim = priceVar(35, s, city.region, city.name, city.deptCode);
  const pInton = priceVar(10, s, city.region, city.name, city.deptCode);
  const pInfissi = priceVar(350, s, city.region, city.name, city.deptCode);
  const pBagno = priceVar(5000, s, city.region, city.name, city.deptCode);
  const pCucina = priceVar(6000, s, city.region, city.name, city.deptCode);
  const manod = priceVar(28, s, city.region, city.name, city.deptCode);
  const manodMax = priceVar(45, s, city.region, city.name, city.deptCode);
  const nbDitte = Math.max(4, Math.round(city.pop / 8000) + (s % 5));
  const concorrenza = nbDitte > 15 ? 'molto elevata' : nbDitte > 8 ? 'elevata' : nbDitte > 4 ? 'moderata' : 'contenuta';

  // Seismic description
  let seismicDesc = "sismicità molto bassa";
  if (sz === 1) seismicDesc = "sismicità elevata";
  else if (sz === 2) seismicDesc = "sismicità media";
  else if (sz === 3) seismicDesc = "sismicità bassa";

  // Water Hardness values
  let hardnessVal = "media (15-22 °F)";
  if (['Lombardia', 'Veneto', 'Emilia-Romagna', 'Emilia Romagna', 'Puglia', 'Sicilia'].includes(city.region)) {
    hardnessVal = "elevata o molto elevata (25-35 °F)";
  } else if (['Valle d\'Aosta', 'Valle d’Aosta', 'Trentino-Alto Adige', 'Friuli-Venezia Giulia', 'Friuli Venezia Giulia'].includes(city.region)) {
    hardnessVal = "moderata o bassa (8-15 °F)";
  }

  // SUE & External links
  const comuneUrl = `https://it.wikipedia.org/wiki/${encodeURIComponent(city.name.replace(/ /g, '_'))}`;
  const immUrl = `https://www.immobiliare.it/mercato-immobiliare/${city.slug}/`;
  const municipalWebsite = `https://www.comune.${city.slug}.it/`;

  const external_links = [
    { label: `Wikipedia — ${city.name}`, url: comuneUrl, desc: `Scheda geografica e demografica ufficiale di ${city.name} su Wikipedia` },
    { label: `Sito ufficiale del Comune di ${city.name}`, url: municipalWebsite, desc: `Sito istituzionale e uffici amministrativi del Comune di ${city.name}` },
    { label: "Sportello Unico Edilizia (SUE) Nazionale", url: "https://www.sportellounico.gov.it/", desc: "Portale nazionale del SUE per l'invio telematico delle pratiche CILA e SCIA" },
    { label: "Agenzia delle Entrate — Ristrutturazioni Casa", url: "https://www.agenziaentrate.gov.it/portale/web/guest/aree-tematiche/casa/ristrutturazioni-edilizie", desc: "Regolamenti e detrazioni fiscali ufficiali del 50% Bonus Ristrutturazione" },
    { label: "ENEA — Portale Asseverazioni", url: "https://detrazionifiscali.enea.it/", desc: "Portale nazionale per l'invio asseverazioni risparmio energetico ed Ecobonus" },
    { label: `Immobiliare.it — Prezzi mq a ${city.name}`, url: immUrl, desc: `Quotazioni al metro quadro per compravendita e affitto a ${city.name}` },
    { label: "Istat — ISTAT Dati Territorio", url: "https://www.istat.it/it/archivio/comuni", desc: `Dati Istat ufficiali per il territorio di ${city.name}` }
  ];

  if (['Lombardia', 'Veneto', 'Piemonte', 'Emilia-Romagna', 'Emilia Romagna'].includes(city.region)) {
    external_links.push({ label: "Catasto Energetico Regionale (CENED)", url: "https://www.cened.it/", desc: "Certificazioni APE e catasto termico regionale" });
  }

  // Internal links
  const allInternalLinks = [
    { label: "Come confrontare i preventivi di ristrutturazione", url: "/guida/come-confrontare-preventivi-ristrutturazione" },
    { label: "Cosa deve contenere un preventivo completo", url: "/guida/cosa-deve-contenere-preventivo-ristrutturazione" },
    { label: "I rischi di un preventivo troppo basso", url: "/guida/preventivo-ristrutturazione-troppo-basso-rischi" },
    { label: "5 domande da fare all'impresa edile", url: "/guida/domande-da-fare-impresa-ristrutturazione" },
    { label: "Come calcolare il budget al mq", url: "/guida/preventivo-ristrutturazione-mq-calcolo-budget" },
    { label: "Contratto di ristrutturazione: clausole chiave", url: "/guida/contratto-ristrutturazione-clausole-essenziali" },
    { label: "Come risparmiare sui lavori di casa", url: "/guida/come-risparmiare-ristrutturazione-casa" },
    { label: "Pianificare i tempi di ristrutturazione", url: "/guida/tempi-ristrutturazione-cosa-chiedere-preventivo" },
    { label: `Preventivi in provincia di ${city.deptName}`, url: `/provincia/${city.deptCode.toLowerCase()}` }
  ];
  const internal_links = pickN(allInternalLinks, s, 6);

  // Dynamic layout sections sequence
  const layout = getShuffledLayout(s);

  // Variable mappings for spintax templates
  const vars = {
    name: city.name,
    zip: city.zip,
    deptCode: city.deptCode,
    deptName: city.deptName,
    pop: fmt(city.pop),
    bati_types: bt.types,
    pMin: fmt(pMin),
    pMax: fmt(pMax),
    pMid: fmt(pMid),
    pLux: fmt(pLux),
    pDemo: fmt(pDemo),
    pInton: fmt(pInton),
    pElec: fmt(pElec),
    pIdra: fmt(pIdra),
    pPavim: fmt(pPavim),
    pInfissi: fmt(pInfissi),
    pBagno: fmt(pBagno),
    pCucina: fmt(pCucina),
    manod: fmt(manod),
    manodMax: fmt(manodMax),
    nbDitte: nbDitte,
    concorrenza: concorrenza,
    clZone: cl.zone,
    clGG: fmt(cl.gg),
    clInsulation: cl.insulation,
    clHeating: cl.heating,
    region: city.region,
    clMaterial: cl.material,
    bati_avgSize: bt.avgSize,
    clWinters: cl.winters,
    pMinLow: fmt(Math.round(pMin * 0.7)),
    pApe: fmt(priceVar(180, s, city.region, city.name, city.deptCode)),
    sz: sz,
    seismicDesc: seismicDesc,
    hardnessVal: hardnessVal
  };

  function applyVars(template) {
    let replaced = template;
    for (const [key, value] of Object.entries(vars)) {
      replaced = replaced.replace(new RegExp(`{${key}}`, 'g'), value);
    }
    return replaced;
  }

  // Parse Spintax templates deterministically using city seed
  const introParsed = parseSpintax(applyVars(introTemplate), s);
  const localTipParsed = parseSpintax(applyVars(tipTemplate), s + 1);
  const anecdoteParsed = parseSpintax(applyVars(anecdoteTemplate), s + 2);
  const marketDataParsed = parseSpintax(applyVars(marketDataTemplate), s + 3);
  const energyParsed = parseSpintax(applyVars(energyTemplate), s + 4);
  const materialsParsed = parseSpintax(applyVars(materialsTemplate), s + 5);
  const contractorParsed = parseSpintax(applyVars(contractorTemplate), s + 6);
  const timelineParsed = parseSpintax(applyVars(timelineTemplate), s + 7);
  const regulatoryParsed = parseSpintax(applyVars(regulatoryTemplate), s + 8);
  const waterParsed = parseSpintax(applyVars(waterTemplate), s + 9);
  const housingParsed = parseSpintax(applyVars(housingTemplate), s + 10);
  const technicalParsed = parseSpintax(applyVars(technicalTemplate), s + 11);
  const seismicParsed = parseSpintax(applyVars(seismicTemplate), s + 12);

  // Hardcoded html fragments populated deterministically
  const priceBreakdownTable = `<table class="w-full text-sm">
    <thead>
      <tr class="border-b border-gray-200">
        <th class="text-left py-2 font-bold text-gray-900">Tipo di intervento</th>
        <th class="text-right py-2 font-bold text-gray-900">Prezzo medio a ${city.name}</th>
      </tr>
    </thead>
    <tbody>
      <tr class="border-b border-gray-100"><td class="py-2 text-gray-700">Demolizione e rimozione macerie</td><td class="text-right font-semibold text-accent-600 font-data">${fmt(pDemo)}€/mq</td></tr>
      <tr class="border-b border-gray-100"><td class="py-2 text-gray-700">Posa massetto e intonaco civile</td><td class="text-right font-semibold text-accent-600 font-data">${fmt(pInton)}€/mq</td></tr>
      <tr class="border-b border-gray-100"><td class="py-2 text-gray-700">Impianto elettrico completo (a punto)</td><td class="text-right font-semibold text-accent-600 font-data">${fmt(pElec)}€/punto</td></tr>
      <tr class="border-b border-gray-100"><td class="py-2 text-gray-700">Impianto idraulico certificato (a punto)</td><td class="text-right font-semibold text-accent-600 font-data">${fmt(pIdra)}€/punto</td></tr>
      <tr class="border-b border-gray-100"><td class="py-2 text-gray-700">Posa piastrelle gres o parquet</td><td class="text-right font-semibold text-accent-600 font-data">${fmt(pPavim)}€/mq</td></tr>
      <tr class="border-b border-gray-100"><td class="py-2 text-gray-700">Fornitura e posa infissi PVC</td><td class="text-right font-semibold text-accent-600 font-data">${fmt(pInfissi)}€/mq</td></tr>
      <tr class="border-b border-gray-100"><td class="py-2 text-gray-700">Rifacimento bagno completo</td><td class="text-right font-semibold text-accent-600 font-data">${fmt(pBagno)}€</td></tr>
      <tr class="border-b border-gray-100"><td class="py-2 text-gray-700">Rinnovo cucina completa</td><td class="text-right font-semibold text-accent-600 font-data">${fmt(pCucina)}€</td></tr>
      <tr class="border-b border-gray-100"><td class="py-2 text-gray-700">Cappotto isolante esterno</td><td class="text-right font-semibold text-accent-600 font-data">${fmt(priceVar(90, s, city.region, city.name, city.deptCode))}€/mq</td></tr>
      <tr><td class="py-2 font-bold text-gray-800">Manodopera edile (muratori)</td><td class="text-right font-bold text-accent-600 font-data">${fmt(manod)}€ – ${fmt(manodMax)}€/h</td></tr>
    </tbody>
  </table>`;

  // Local FAQ questions
  const selectedFaqs = [
    { 
      q: `Quanto costa ristrutturare casa al mq a ${city.name} nel 2026?`, 
      a: `A ${city.name} (in provincia di ${city.deptName}), il costo per una ristrutturazione completa si attesta mediamente tra ${fmt(pMid)}€ e ${fmt(pMax)}€ al metro quadro. Un intervento leggero di rinnovo estetico parte da ${fmt(pMin)}€/mq, mentre finiture di pregio con impianti ad alta efficienza superano i ${fmt(pLux)}€/mq.` 
    },
    { 
      q: `Quali permessi edilizi vanno depositati nel Comune di ${city.name}?`, 
      a: `Per la maggior parte dei lavori di ristrutturazione interna (come spostamento tramezzi, rifacimento bagni o nuovi impianti) è necessario presentare la CILA telematicamente presso il SUE (Sportello Unico Edilizia) di ${city.name}. Modifiche strutturali complesse richiedono invece la SCIA.` 
    },
    { 
      q: `Come posso ricevere preventivi da ditte edili vicino a ${city.name}?`, 
      a: `Utilizzando il modulo gratuito su questo portale, puoi descrivere i dettagli del tuo progetto e ricevere fino a 4 offerte dettagliate e senza impegno da parte di ditte verificate operanti a ${city.name} o nei comuni limitrofi della provincia di ${city.deptName}.` 
    }
  ];

  return {
    intro: introParsed,
    local_tip: localTipParsed,
    history_anecdote: anecdoteParsed,
    faq_local: selectedFaqs,
    market_data: marketDataParsed,
    price_breakdown: priceBreakdownTable,
    energy_class_info: energyParsed,
    local_materials: materialsParsed,
    contractor_guide: contractorParsed,
    timeline_local: timelineParsed,
    regulatory_info: regulatoryParsed,
    water_hardness: waterParsed,
    housing_stats: housingParsed,
    technical_specs: technicalParsed,
    seismic_info: seismicParsed,
    external_links,
    internal_links,
    layout
  };
}

// ════════════════════════════════════════════════
// RUN GENERATION
// ════════════════════════════════════════════════
const content = {};
let dupeIntro = new Set();
let dupeTip = new Set();
let dupeAnecdote = new Set();
let dupeFaq = new Set();
let diIntro = 0, diTip = 0, diAnecdote = 0, diFaq = 0;

for (const city of cities) {
  const c = generateContent(city);

  // We audit uniqueness using 100 character prefixes
  const sigIntro = c.intro.substring(0, 100);
  if (dupeIntro.has(sigIntro)) diIntro++;
  dupeIntro.add(sigIntro);

  const sigTip = c.local_tip.substring(0, 100);
  if (dupeTip.has(sigTip)) diTip++;
  dupeTip.add(sigTip);

  const sigAnecdote = c.history_anecdote.substring(0, 100);
  if (dupeAnecdote.has(sigAnecdote)) diAnecdote++;
  dupeAnecdote.add(sigAnecdote);

  const sigFaq = c.faq_local.map(f => f.q).join('|').substring(0, 100);
  if (dupeFaq.has(sigFaq)) diFaq++;
  dupeFaq.add(sigFaq);

  content[city.slug] = c;
}

const outPath = join(__dirname, '..', 'src', 'data', 'local-content.json');
writeFileSync(outPath, JSON.stringify(content, null, 0), 'utf-8');
const sizeMB = (Buffer.byteLength(JSON.stringify(content)) / 1024 / 1024).toFixed(2);
console.log(`\n💾 Written ${Object.keys(content).length} entries (${sizeMB} MB)`);
console.log(`📊 Uniqueness Report:`);
console.log(`   Intros:    ${dupeIntro.size} unique / ${cities.length} total (${((dupeIntro.size/cities.length)*100).toFixed(1)}% unique) — ${diIntro} dupes`);
console.log(`   Tips:      ${dupeTip.size} unique / ${cities.length} total (${((dupeTip.size/cities.length)*100).toFixed(1)}% unique) — ${diTip} dupes`);
console.log(`   Anecdotes: ${dupeAnecdote.size} unique / ${cities.length} total (${((dupeAnecdote.size/cities.length)*100).toFixed(1)}% unique) — ${diAnecdote} dupes`);
console.log(`   FAQ sets:  ${dupeFaq.size} unique / ${cities.length} total (${((dupeFaq.size/cities.length)*100).toFixed(1)}% unique) — ${diFaq} dupes`);
console.log(`\n✅ Generation complete!`);
