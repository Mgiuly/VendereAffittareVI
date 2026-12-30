// Genera vendere-o-affittare.html (file unico autonomo) da src/.
import { readFileSync, writeFileSync } from 'node:fs';
const strip = s => s.replace(/^if \(typeof module.*$/m, '');
const html = readFileSync('src/pagina.html', 'utf8')
  .replace('/*DATI*/', () => strip(readFileSync('src/dati.js', 'utf8')))
  .replace('/*STRADARIO*/', () => strip(readFileSync('src/stradario.js', 'utf8')))
  .replace('/*MOTORE*/', () => strip(readFileSync('src/motore.js', 'utf8')))
  .replace('/*UI*/', () => readFileSync('src/ui.js', 'utf8'));
writeFileSync('vendere-o-affittare.html', html);
const ext = [...html.matchAll(/(?:src|href)=["'](https?:[^"']+)/g)].map(m => m[1]);
console.log('scritto vendere-o-affittare.html', html.length, 'byte; riferimenti esterni:', ext.join(', '));
const linkAmmessi = ['https://cal.com/marco-giuliato-rhqsn0/valutazione-riservata', 'https://wa.me/390444525447?text='];
if (ext.some(u => !u.startsWith('https://fonts.g') && !linkAmmessi.some(l => u.startsWith(l)))) { console.error('Riferimento esterno non ammesso'); process.exit(1); }
if (/valutazione gratuita/i.test(html)) { console.error('Occorrenza vietata: valutazione gratuita'); process.exit(1); }
