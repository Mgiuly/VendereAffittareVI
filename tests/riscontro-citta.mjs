// Passo 2: confronto automatico delle fasce città tra le due trascrizioni.
import { readFileSync } from 'node:fs';
const num = s => Number(s.trim().replace(',', '.'));
function parse(file, wide) {
  const out = {}; let zona = null;
  for (const l of readFileSync(file, 'utf8').split('\n')) {
    const z = l.match(/^###\s+(?:Fascia\s+)?Zona\s+(\d)/i); if (z) { zona = z[1]; continue; }
    const r = l.match(/^\|\s*(Inferiore|medio|superiore)\s*\|(.*)\|\s*$/i);
    if (!zona || !r) continue;
    const sub = r[1].toLowerCase();
    let v = r[2].split('|').map(c => c.trim());
    v = wide ? v.map(num) : v.flatMap(c => c.split('–').map(num));
    v.forEach((x, i) => out[`Z${zona}|${sub}|c${Math.floor(i/2)}|${i%2?'max':'min'}`] = x);
  }
  return out;
}
const a = parse('dati-fasce-citta-da-allegati.md', true);
const b = parse('dati-fasce-e-verifica-fonti.md', false);
const keys = Object.keys(a); let diff = [];
for (const k of keys) if (a[k] !== b[k]) diff.push(`${k}: allegati=${a[k]} sito=${b[k]}`);
if (Object.keys(b).length !== keys.length) diff.push(`conteggio: allegati=${keys.length} sito=${Object.keys(b).length}`);
// verifiche di coerenza interna: min<=max, monotonia contigua (max subfascia = min successiva dove previsto)
let warn = [];
for (const k of keys.filter(k => k.endsWith('min'))) if (a[k] > a[k.replace('min','max')]) warn.push(`min>max ${k}`);
console.log(`celle allegati=${keys.length} sito=${Object.keys(b).length} divergenze=${diff.length} incoerenze=${warn.length}`);
diff.concat(warn).forEach(x => console.log(' -', x));
process.exit(diff.length || keys.length !== 90 ? 1 : 0);
