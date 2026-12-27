// Genera src/stradario.js da fonti/zonizzazione/zonizzazione-vicenza.csv (Allegato 1.b, trascritto e riscontrato nel Progetto 5).
// Uso: node tools/stradario.mjs   — non modificare src/stradario.js a mano.
import { readFileSync, writeFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
const src = 'fonti/zonizzazione/zonizzazione-vicenza.csv';
const txt = readFileSync(src, 'utf8');
const lines = txt.trim().split('\n'), head = lines.shift().split(',');
const parse = l => { const o = []; let cur = '', q = false; for (const ch of l) { if (ch === '"') q = !q; else if (ch === ',' && !q) { o.push(cur); cur = ''; } else cur += ch; } o.push(cur); return o; };
const ix = k => head.indexOf(k);
const righe = lines.map(parse).map(c => [c[ix('zona')], c[ix('indirizzo_originale')], c[ix('indirizzo_normalizzato')], c[ix('da_civico')], c[ix('a_civico')], Number(c[ix('pagina_pdf')])]);
const sha = createHash('sha256').update(txt).digest('hex');
const out = `/* Stradario della città — Allegato 1.b «Zonizzazione» dell'Accordo territoriale del Comune di Vicenza 08/01/2019, PDF pp. 12–52.
   Generato da tools/stradario.mjs da ${src} (sha256 ${sha}). Non modificare a mano.
   Trascrizione visiva riscontrata con OCR; riscontro di Muse su pp. PDF 12, 20, 44 (0 divergenze). Fonti e casi dubbi: fonti/zonizzazione/FONTI-zonizzazione.md.
   Corrispondenza codici: 01 = Zona 1, 02 = Zona 2, 03 = Zona 3 (All. 1.a p. 11, All. 2 p. 54, Titolo A punti 2–3).
   Colonne: zona, indirizzo come stampato, indirizzo normalizzato, da civico, a civico, pagina PDF. */
var STRADARIO = { sha256: '${sha}', righe: ${JSON.stringify(righe)} };
if (typeof module !== 'undefined') module.exports = STRADARIO;
`;
writeFileSync('src/stradario.js', out);
console.log('scritto src/stradario.js', righe.length, 'righe,', out.length, 'byte');
