// Riscontro voce per voce dei 110 comuni della provincia: blocco dati del calcolatore vs trascrizioni del PDF.
// Uso: node tests/riscontro-comuni.mjs [percorso dati.js]   (predefinito: src/dati.js)
// Fonti trascritte: dati-elenchi-comuni-sotto10000.md (Gialla, Arancione, Verde sotto 10k: 67 comuni)
// e dati-regole-corpo-provincia.md §6 (Azzurra, Bianca e sottoelenchi sopra 10k: 43 comuni).
import { readFileSync, existsSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import vm from 'node:vm';

const radice = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const percorsi = {
  dati: resolve(process.argv[2] ?? resolve(radice, 'src/dati.js')),
  elenchi: resolve(radice, 'dati-elenchi-comuni-sotto10000.md'),
  regole: resolve(radice, 'dati-regole-corpo-provincia.md'),
};
for (const [nome, p] of Object.entries(percorsi)) {
  if (!existsSync(p)) { console.error(`riscontro-comuni: file ${nome} mancante: ${p}`); process.exit(2); }
}

const ctx = {}; vm.createContext(ctx);
vm.runInContext(readFileSync(percorsi.dati, 'utf8') + ';this.DATI = DATI;', ctx);
const C = ctx.DATI?.provincia?.comuni;
if (!C) { console.error(`riscontro-comuni: DATI.provincia.comuni non trovato in ${percorsi.dati}`); process.exit(2); }

// Atteso dal PDF: chiave "ZONA|sotto10k" o "ZONA|sopra10k"
const P = {};
let z = null;
for (const l of readFileSync(percorsi.elenchi, 'utf8').split('\n')) {
  const h = l.match(/^## Zona (\w+)/); if (h) { z = h[1]; continue; }
  const r = l.match(/^\d+\.\s+(.+?)\s*$/); if (z && r) (P[`${z}|sotto10k`] ??= []).push(r[1]);
}
const sez = readFileSync(percorsi.regole, 'utf8').split('## 6.')[1]?.split('\n## ')[0] ?? '';
for (const l of sez.split('\n')) {
  const m = l.match(/^- Zona (\w+): a\) (.*?); b\) (.*)$/); if (!m) continue;
  const zona = m[1].toUpperCase();
  for (const [parte, chiave] of [[m[2], 'sotto10k'], [m[3], 'sopra10k']]) {
    if (/^nessuno/.test(parte) || /\(da .+ a .+\)/.test(parte)) continue; // "da X a Y": elenco completo nell'altro file
    const nomi = parte.replace(/^\d+ comuni\s*[:(]\s*/, '').replace(/[).]+\s*$/, '').split(',').map(s => s.trim()).filter(Boolean);
    (P[`${zona}|${chiave}`] ??= []).push(...nomi);
  }
}
const chiavi = new Set([...Object.keys(P), ...Object.entries(C).flatMap(([zz, v]) => Object.keys(v).map(k => `${zz}|${k}`))]);

let tot = 0, bad = 0;
for (const k of [...chiavi].sort()) {
  const [zona, sub] = k.split('|');
  const p = P[k] ?? [], c = C[zona]?.[sub] ?? [];
  if (!p.length && !c.length) continue;
  tot += p.length;
  const soloP = p.filter(x => !c.includes(x)), soloC = c.filter(x => !p.includes(x));
  bad += soloP.length + soloC.length;
  console.log(`${zona} ${sub}: PDF=${p.length} calcolatore=${c.length}` + (soloP.length + soloC.length ? ` solo-PDF=${JSON.stringify(soloP)} solo-calc=${JSON.stringify(soloC)}` : ''));
}
console.log(`totale PDF=${tot} differenze=${bad}`);
if (tot !== 110) { console.error(`riscontro-comuni: attesi 110 comuni dalle trascrizioni, letti ${tot}`); process.exit(1); }
if (bad) process.exit(1);
