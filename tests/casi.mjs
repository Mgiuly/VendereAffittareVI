// Casi di accettazione (README §Casi). Valori attesi calcolati a mano dalle tabelle e dalle regole citate.
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
const M = require('../src/motore.js');
let ok = 0, ko = 0;
const eq = (nome, got, exp, tol = 0.005) => { if (Math.abs(got - exp) <= tol) ok++; else { ko++; console.log('KO', nome, 'atteso', exp, 'ottenuto', got); } };
const is = (nome, got, exp) => { if (got === exp) ok++; else { ko++; console.log('KO', nome, 'atteso', exp, 'ottenuto', got); } };

// --- Riscontro con il calcolatore online del Comune di Vicenza (27/12/2026) ---
// Tolleranza 0,01 euro: nessun coefficiente unico riproduce tutti i valori del Comune al centesimo
// (probabili aggiornamenti annui a catena con arrotondamenti intermedi). Scarto massimo osservato: 1 centesimo.
const eqC = (nome, got, exp) => eq(nome, got, exp, 0.0101);
const C = (zona, calp, tip, eta, acc) => M.fascia({ area: 'citta', zona, superficie: { calpestabile: calp }, punteggio: { tipologia: tip, eta, accessori: acc } });
let f = C(2, 80, 'fino14', 'oltre35', 2); eqC('Comune Z2 80 min', f.osservato.min, 418.17); eqC('Comune Z2 80 max', f.osservato.max, 574.71);
f = C(1, 66, 'fino14', 'oltre35', 2);     eqC('Comune Z1 66 min', f.osservato.min, 444.45); eqC('Comune Z1 66 max', f.osservato.max, 666.11);
f = C(3, 75, 'casa', '0-15', 12);         eqC('Comune Z3 75 min', f.osservato.min, 509.58); eqC('Comune Z3 75 max', f.osservato.max, 634.12); is('Z3 75 sub', f.subfascia, 'superiore');
f = C(2, 130, 'fino14', 'oltre35', 2);    eqC('Comune Z2 130 min', f.osservato.min, 520.00); eqC('Comune Z2 130 max', f.osservato.max, 816.40);
f = C(2, 48, 'fino14', 'oltre35', 2);     is('48 mq → classe 51–70', f.classe, '51–70 mq'); eqC('Comune Z2 48 min', f.osservato.min, 333.63);
f = C(2, 80, 'oltre14', '16-35', 0);      is('16–35 = 1 punto → inferiore', f.subfascia, 'inferiore'); eqC('Comune 16-35 max', f.osservato.max, 418.17);

// --- Caso 1: bilocale Vicenza Zona 2, concordato dentro fascia ---
// All. 2 p. 54, Zona 2, subfascia medio, 51–70 mq: 292–359 euro/mese (60 mq × 1,10 = 66 mq convenzionali)
f = C(2, 60, 'fino14', 'oltre35', 2);
is('C1 subfascia', f.subfascia, 'medio'); is('C1 classe', f.classe, '51–70 mq');
eq('C1 base min', f.base.min, 292); eq('C1 base max', f.base.max, 359);
eqC('C1 osservato min', f.osservato.min, 333.63); eqC('C1 osservato max', f.osservato.max, 410.18);
is('C1 330 dentro', M.controlloFascia(330, f).stato, 'dentro');
is('C1 380 solo osservato', M.controlloFascia(380, f).stato, 'solo-osservato');
is('C1 420 fuori', M.controlloFascia(420, f).stato, 'fuori');
let st = M.statoComune('citta'); is('C1 ATA', st.ata, true);
let a = M.annoAffitto({ regime: 'concordato', canoneMensile: 330, mesiSfitto: 1, rendita: 600, aliquotaImu: 0.66, condominio: 600, manutenzione: 300, assicurazione: 150, irpefMarginale: 35, ata: true, cedolare10: true });
eq('C1 IMU', a.imu, 498.96); eq('C1 cedolare', a.cedolare.imposta, 363); eq('C1 netto cedolare', a.cedolare.netto, 1718.04);
eq('C1 reddito IRPEF', a.irpef.reddito, 2413.95); eq('C1 registro', a.irpef.registro, 27.72); eq('C1 netto IRPEF', a.irpef.netto, 1208.44);

// --- Caso 2: trilocale Montecchio Maggiore (zona Arancione, sopra 10.000) ---
// All. 1 p. 13, Arancione medio 3,50–7,00 euro/mq; superficie 85 + 18×50% + 8×25% = 96 mq
const q2 = { area: 'provincia', comune: 'Montecchio Maggiore', superficie: { calpestabile: 85, garage: 18, balconiCantine: 8 }, punteggio: { tipologia: 'oltre14', eta: '16-35', accessori: 4 } };
f = M.fascia(q2);
is('C2 zona', f.zona.zona, 'ARANCIONE'); is('C2 sub', f.subfascia, 'medio'); eq('C2 sup', f.superficie.totale, 96);
eq('C2 min', f.base.min, 336); eq('C2 max', f.base.max, 672);
f = M.fascia(Object.assign({ baseProvincia: '2022' }, q2)); eq('C2 2022 min', f.base.min, 359.18); eq('C2 2022 max', f.base.max, 718.37);
f = M.fascia(Object.assign({ maggiorazioni: { durata: 6, arredo: 'completoRecente', art2: true } }, q2));
eq('C2 somma +21%', f.base.max, 813.12); eq('C2 maggiorazione', f.maggiorazione.totale, 21);
st = M.statoComune('provincia', 'Montecchio Maggiore', true); is('C2 non ATA', st.ata, false); is('C2 emergenza → 10%', st.cedolareConcordato10, true);
const base2 = { regime: 'concordato', canoneMensile: 480, mesiSfitto: 0, rendita: 700, aliquotaImu: 1.06, irpefMarginale: 38, ata: false };
a = M.annoAffitto(Object.assign({ cedolare10: true }, base2));
eq('C2 IMU', a.imu, 934.92); eq('C2 cedolare 10%', a.cedolare.imposta, 576); eq('C2 netto ced 10%', a.cedolare.netto, 4249.08);
eq('C2 IRPEF senza sconto 30%', a.irpef.reddito, 5472); eq('C2 registro pieno', a.irpef.registro, 57.6); eq('C2 netto IRPEF', a.irpef.netto, 2688.12);
a = M.annoAffitto(Object.assign({ cedolare10: false }, base2)); eq('C2 interruttore spento → 21%', a.cedolare.imposta, 1209.6);
st = M.statoComune('provincia', 'Arzignano', false); is('Arzignano ATA', st.ata, true); is('Arzignano 10% automatico', st.cedolareConcordato10, true);
is('Thiene periferia', M.zonaProvincia('Thiene', 'periferia').chiave, 'THIENE_PERIFERIA');
is('Vicenza esclusa dalla provincia', M.zonaProvincia('Vicenza'), null);
is('Valdagno escluso', M.zonaProvincia('Valdagno'), null);

// --- Caso 3: vendita con plusvalenza tassata e con esenzione ---
const v0 = { valore: 220000, provvigionePct: 3.66, altriCosti: 1500, irpefMarginale: 43 };
let v = M.vendita(Object.assign({ provenienza: 'acquisto', anniPossesso: 3, costoFiscale: 180000 }, v0));
eq('C3 costi', v.costiTransazione, 9552); eq('C3 plusvalenza', v.plusvalenza, 40000); eq('C3 sostitutiva', v.sostitutiva, 10400);
eq('C3 netto sost', v.nettoSostitutiva, 200048); eq('C3 netto IRPEF', v.nettoIrpef, 193248);
v = M.vendita(Object.assign({ provenienza: 'successione', anniPossesso: 1, costoFiscale: 0 }, v0)); eq('C3 successione', v.nettoSostitutiva, 210448); is('C3 esente', !!v.esenzione, true);
v = M.vendita(Object.assign({ provenienza: 'acquisto', anniPossesso: 2, abitazionePrincipale: true, costoFiscale: 180000 }, v0)); eq('C3 abitazione principale', v.plusvalenza, 0);
v = M.vendita(Object.assign({ provenienza: 'acquisto', anniPossesso: 6, costoFiscale: 180000 }, v0)); eq('C3 oltre 5 anni', v.plusvalenza, 0);

// --- Confronto e pareggio ---
const cf = M.confronto({ anni: 5, nettoVendita: 10000, concordato: Object.assign({ cedolare10: true, tassazione: 'cedolare' }, base2) });
eq('Cumulato 5 anni', cf.totali.concordato, 4249.08 * 5, 0.02); is('Pareggio 3° anno', cf.pareggio.concordato, 3);

// --- Contratto stipulato nel 2027 (art. 360-quinquies TUIR, L. 242/2026) ---
// Dati del caso 1. A mano: incassato 330 × 11 = 3.630; prima della cedolare 3.630 − 498,96 (IMU) − 1.050 = 2.081,04.
// 10%: 363,00 → 1.718,04. 5%: 181,50 → 1.899,54. 1%: 36,30 → 2.044,74.
const c1 = { canoneMensile: 330, mesiSfitto: 1, rendita: 600, aliquotaImu: 0.66, condominio: 600, manutenzione: 300, assicurazione: 150, irpefMarginale: 35, ata: true, cedolare10: true, tassazione: 'cedolare' };
const riga = (nome, q, anno, aliq, imposta, netto) => { const x = M.annoAffitto(Object.assign({ regime: 'concordato', anno }, c1, q)); is(nome + ' aliquota', x.cedolare.aliquota, aliq); eq(nome + ' imposta', x.cedolare.imposta, imposta); eq(nome + ' netto', x.cedolare.netto, netto); };
const tot = (nome, q, anni, atteso) => { const x = M.confronto({ anni, nettoVendita: 1e6, concordato: Object.assign({}, c1, q) }); eq(nome, x.totali.concordato, atteso); return x; };
const s27 = { stipula2027: true }, u36 = { stipula2027: true, under36: true };
riga('A 2027', s27, 2027, 0.05, 181.5, 1899.54); riga('A 2031', s27, 2031, 0.05, 181.5, 1899.54); tot('A cinque anni 5%', s27, 5, 9497.70);
riga('B under 36', u36, 2027, 0.01, 36.3, 2044.74); tot('B cinque anni 1%', u36, 5, 10223.70);
riga('C 2032', s27, 2032, 0.10, 363, 1718.04); riga('C under 36, 2032', u36, 2032, 0.10, 363, 1718.04);
let x = tot('C dieci anni 5% poi 10%', s27, 10, 18087.90); eq('C quinto anno', x.serie.concordato[4], 9497.70); eq('C sesto anno', x.serie.concordato[5], 11215.74);
tot('C dieci anni 1% poi 10%', u36, 10, 18813.90);
// Proroga o rinnovo nel 2027 di un contratto precedente: si risponde No, resta il 10%.
riga('D proroga', { stipula2027: false }, 2027, 0.10, 363, 1718.04); tot('D proroga, cinque anni', { stipula2027: false }, 5, 8590.20); tot('D proroga, dieci anni', { stipula2027: false }, 10, 17180.40);
riga('D under 36 senza stipula 2027', { under36: true }, 2027, 0.10, 363, 1718.04);
// Solo comuni ad alta tensione abitativa: con l'emergenza 2010 resta il 10%, senza il 21%.
riga('E emergenza 2010', { stipula2027: true, under36: true, ata: false }, 2027, 0.10, 363, 1718.04);
riga('E senza agevolazione', { stipula2027: true, ata: false, cedolare10: false }, 2027, 0.21, 762.3, 1318.74);
// Pareggio oltre l'orizzonte: dal 2032 il netto annuo è quello al 10%. 9.497,70 + 1.718,04 × 7 = 21.523,98 → 12 anni.
is('F pareggio stimato al 10%', M.confronto({ anni: 5, nettoVendita: 21500, concordato: Object.assign({}, c1, s27) }).pareggio.concordato.stima, 12);
is('F IRPEF invariata', M.confronto({ anni: 5, nettoVendita: 21500, concordato: Object.assign({}, c1, s27, { tassazione: 'irpef' }) }).totali.concordato, M.confronto({ anni: 5, nettoVendita: 21500, concordato: Object.assign({}, c1, { tassazione: 'irpef' }) }).totali.concordato);

console.log(`casi: ${ok} superati, ${ko} falliti`); process.exit(ko ? 1 : 0);
