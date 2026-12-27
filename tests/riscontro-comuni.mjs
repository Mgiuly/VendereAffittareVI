// Riscontro voce per voce dei 67 comuni sotto 10k (Gialla, Arancione, Verde): PDF trascritto vs CanoneConcordatoVI.
import { readFileSync } from 'node:fs';
const calc = readFileSync(process.argv[2], 'utf8');
const C = {}; for (const m of calc.matchAll(/comune: "([^"]+)", zona: "(\w+)", popCat: "([<>]10k)"/g)) if (m[3]==='<10k') (C[m[2]] ??= []).push(m[1]);
const P = {}; let z = null;
for (const l of readFileSync('dati-elenchi-comuni-sotto10000.md','utf8').split('\n')) {
  const h = l.match(/^## Zona (\w+)/); if (h) { z = h[1]; continue; }
  const r = l.match(/^\d+\.\s+(.+?)\s*$/); if (z && r) (P[z] ??= []).push(r[1]);
}
let tot = 0, bad = 0;
for (const zona of ['GIALLA','ARANCIONE','VERDE']) {
  const p = P[zona], c = C[zona]; tot += p.length;
  const soloP = p.filter(x => !c.includes(x)), soloC = c.filter(x => !p.includes(x));
  console.log(`${zona}: PDF=${p.length} calcolatore=${c.length} solo-PDF=${JSON.stringify(soloP)} solo-calc=${JSON.stringify(soloC)}`);
  bad += soloP.length + soloC.length;
}
console.log(`totale PDF=${tot} differenze=${bad}`);
