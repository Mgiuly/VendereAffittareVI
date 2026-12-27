// Ricerca via + civico → zona sull'Allegato 1.b (src/stradario.js). Valori attesi letti sul PDF (Progetto 5, FONTI-zonizzazione.md).
import { createRequire } from 'node:module';
import { readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
const require = createRequire(import.meta.url);
const S = require('../src/stradario.js'), M = require('../src/motore.js');
let ok = 0, ko = 0;
const is = (nome, got, exp) => { if (JSON.stringify(got) === JSON.stringify(exp)) ok++; else { ko++; console.log('KO', nome, 'atteso', exp, 'ottenuto', got); } };
const Z = (v, c) => M.zonaDaIndirizzo(v, c);

// integrità: il blocco dati corrisponde al CSV della fonte
const csv = readFileSync('fonti/zonizzazione/zonizzazione-vicenza.csv', 'utf8');
is('sha256 CSV', S.sha256, createHash('sha256').update(csv).digest('hex'));
is('righe totali', S.righe.length, 2167);
const perZona = { '01': 0, '02': 0, '03': 0 }; S.righe.forEach(r => perZona[r[0]]++);
is('righe per zona', perZona, { '01': 316, '02': 971, '03': 880 });
const perPag = {}; S.righe.forEach(r => perPag[r[5]] = (perPag[r[5]] || 0) + 1);
is('pagina PDF 12', perPag[12], 52); is('pagina PDF 52', perPag[52], 48);
is('pagine 13–51 a 53 righe', Object.keys(perPag).filter(p => p >= 13 && p <= 51).every(p => perPag[p] === 53), true);
is('vie in elenco', M.elencoVie().length, 1103);

// casi trovati, con riga di riferimento
let r = Z("CONTRA' SAN FRANCESCO", '72'); is('San Francesco 72', [r.esito, r.zona, r.righe[0].paginaPdf, r.righe[0].paginaStampata, r.righe[0].da, r.righe[0].a], ['trovato', 2, 32, 21, '0004', '0160']);
is('Corso Palladio 1', Z('CORSO PALLADIO A.', '1').zona, 1);
is('Corso Palladio 212 (pari, fino a 0212)', Z('CORSO PALLADIO A.', '212').zona, 1);
is('Leva degli Angeli 2A (prima riga PDF 12)', Z("LEVA' DEGLI ANGELI", '2A').zona, 1);
is('Viale Trieste 361 (zona 03)', Z('VIALE TRIESTE', '361').zona, 3);
is('Viale Trieste 353 (zona 02)', Z('VIALE TRIESTE', '353').zona, 2);
is('Zugliano 51 (ultima riga)', Z('VIA ZUGLIANO G.', '51').zona, 3);
// lettere: VIALE VERONA 02 0001–0085A, 03 0085B–0099A
is('Viale Verona 85A', Z('VIALE VERONA', '85A').zona, 2);
is('Viale Verona 85B', Z('VIALE VERONA', '85B').zona, 3);
is('Viale Verona 85 senza lettera', Z('VIALE VERONA', '85').zona, 2);
is('Viale Verona 99A', Z('VIALE VERONA', '99A').zona, 3);
is('Viale Verona 99B fuori', Z('VIALE VERONA', '99B').esito, 'civico-fuori-intervallo');
is('civico con barra 85/B', Z('VIALE VERONA', '85/b').zona, 3);
// parità: Viale Trieste 02 pari 0004–0336; 400 pari non è in nessun intervallo
is('Viale Trieste 400 fuori', Z('VIALE TRIESTE', '400').esito, 'civico-fuori-intervallo');
is('Viale Trieste 2 fuori (pari da 0004)', Z('VIALE TRIESTE', '2').esito, 'civico-fuori-intervallo');
// estremi misti (Piazza del Duomo 0001–0012): pari e dispari
is('Piazza del Duomo 4', Z('PIAZZA DEL DUOMO', '4').zona, 1);
is('Piazza del Duomo 7', Z('PIAZZA DEL DUOMO', '7').zona, 1);

// i cinque casi dubbi decisi da Muse
is('Parini 2 (0002O vale 0002)', Z('VIA PARINI G.', '2').zona, 2);
is('Parini dato grezzo invariato', S.righe.some(x => x[1] === 'VIA PARINI G.' && x[3] === '0002O'), true);
is('Lampertico 4 (riga singola)', Z("CONTRA' LAMPERTICO F.", '4').zona, 1);
is('Lampertico 5 fuori', Z("CONTRA' LAMPERTICO F.", '5').esito, 'civico-fuori-intervallo');
is('Marcello doppio spazio come stampato', Z('VIA MARCELLO  B.', '2').zona, 3);
is('Marcello normalizzato', S.righe.find(x => x[1] === 'VIA MARCELLO  B.')[2], 'VIA MARCELLO B');
is('Monteverdi 1S', Z('VIA MONTEVERDI C.', '1S').zona, 3);
is('Monteverdi 1 fuori (parte da 0001S)', Z('VIA MONTEVERDI C.', '1').esito, 'civico-fuori-intervallo');
is('Parenzo 1S', Z('VIA PARENZO', '1S').zona, 3);
is('Rolle 781', Z('VIA ROLLE', '781').zona, 3);
is('Rolle 779 fuori', Z('VIA ROLLE', '779').esito, 'civico-fuori-intervallo');

// esiti di ricaduta
is('via non nell’elenco', Z('Contrà San Francesco', '72').esito, 'via-non-trovata');
is('via vuota', Z('', '1').esito, 'via-non-trovata');
is('civico vuoto', Z('VIALE VERONA', '').esito, 'civico-non-valido');
is('civico zero', Z('VIALE VERONA', '0').esito, 'civico-non-valido');
is('civico testo', Z('VIALE VERONA', 'abc').esito, 'civico-non-valido');

// nessun civico in due zone: ogni numero da 1 al massimo di ogni via
let amb = 0, cop = 0;
for (const v of M.elencoVie()) { const max = Math.max(...S.righe.filter(x => x[1] === v).map(x => Number(x[4].slice(0, 4))));
  for (let n = 1; n <= max; n++) { const e = Z(v, String(n)).esito; if (e === 'trovato') cop++; if (e === 'ambiguo') amb++; } }
is('nessun civico ambiguo', amb, 0); is('civici coperti', cop, 55837);

// fascia senza zona: nessuna zona preselezionata
is('fascia senza zona', !!M.fascia({ area: 'citta', zona: NaN, superficie: { calpestabile: 60 }, punteggio: {} }).errore, true);

console.log(`stradario: ${ok} OK, ${ko} KO`);
if (ko) process.exit(1);
