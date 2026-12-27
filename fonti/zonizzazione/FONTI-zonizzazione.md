# FONTI — Zonizzazione di Vicenza (Allegato 1.b)

Stato: fine sosta S2, 27/12/2026. In attesa del riscontro a campione di Muse.

## Fonte

- File: `Accordo-Territoriale-Vicenza-8.1.19.pdf` (58 pagine, scansione senza livello di testo), copia locale di Marco (Scrivania).
- Allegato 1.b: da pagina PDF 12 (stampata «Pagina 1») a pagina PDF 52 (stampata «Pagina 41», ultima via VIA ZUGLIANO G., timbri e firme in calce). Pagina PDF 53: retro bianco.

## Metodo

1. Pagine convertite in immagini a 300 dpi (`pdftoppm`).
2. Lettura A: trascrizione visiva riga per riga di ogni pagina, in tre fasce da circa 18 righe (`work/man/NN.txt`). Le pagine PDF 13–17, dove la prima OCR sottocontava, sono state lette allo stesso modo.
3. Lettura B, indipendente: OCR con Tesseract (posizione delle parole, colonne assegnate per coordinata) (`work/tsv.json`).
4. Confronto campo per campo tra A e B. Ogni divergenza in cui la lettura B era un valore plausibile è stata ricontrollata sull'immagine ingrandita della riga. In tutti i casi controllati la scansione ha confermato la lettura A; le divergenze erano errori dell'OCR (0/6/9, O/Q, I/T, punti spuri).
5. Pagina PDF 12: trascrizione già riscontrata da Muse in S1, 52 righe identiche.
6. Controllo del numero di righe: per ogni pagina il numero di righe lette a vista coincide con il numero di righe-dato che trova l'OCR, escluse l'intestazione di pagina 12 e i timbri di pagina 52.

Regole applicate: indirizzi e civici trascritti come stanno (apici, abbreviazioni, doppi spazi). `indirizzo_normalizzato` è un campo separato: apostrofi e punti sostituiti da spazio, spazi multipli ridotti a uno, nient'altro. Nessun civico è stato normalizzato.

## Conteggi

- Righe totali: **2167**. È meno delle circa 2.280 stimate in partenza; il conteggio deriva dalle righe effettivamente trascritte.
- Per zona: 01 = 316, 02 = 971, 03 = 880.
- Estensione delle zone: 01 da PDF 12 a 17; 02 da PDF 17 a 36; 03 da PDF 36 a 52. Le zone non si alternano: ognuna occupa un blocco continuo.
- Indirizzi distinti: 1103. Indirizzi presenti in più di una zona: 49, elencati più sotto.
- Civici fuori dal formato a quattro cifre con eventuale lettera: 0. Righe con da_civico maggiore di a_civico: 0.
- Lettere usate come suffisso: A 43, C 16, B 15, D 10, Z 7, E 6, T 4, R 2, H 2, M 2, S 2, L 2, F 1, U 1, O 1, G 1.

### Righe per pagina

| PDF | Stampata | Righe | 01 | 02 | 03 |
|---|---|---|---|---|---|
| 12 | 1 | 52 | 52 | 0 | 0 |
| 13 | 2 | 53 | 53 | 0 | 0 |
| 14 | 3 | 53 | 53 | 0 | 0 |
| 15 | 4 | 53 | 53 | 0 | 0 |
| 16 | 5 | 53 | 53 | 0 | 0 |
| 17 | 6 | 53 | 52 | 1 | 0 |
| 18 | 7 | 53 | 0 | 53 | 0 |
| 19 | 8 | 53 | 0 | 53 | 0 |
| 20 | 9 | 53 | 0 | 53 | 0 |
| 21 | 10 | 53 | 0 | 53 | 0 |
| 22 | 11 | 53 | 0 | 53 | 0 |
| 23 | 12 | 53 | 0 | 53 | 0 |
| 24 | 13 | 53 | 0 | 53 | 0 |
| 25 | 14 | 53 | 0 | 53 | 0 |
| 26 | 15 | 53 | 0 | 53 | 0 |
| 27 | 16 | 53 | 0 | 53 | 0 |
| 28 | 17 | 53 | 0 | 53 | 0 |
| 29 | 18 | 53 | 0 | 53 | 0 |
| 30 | 19 | 53 | 0 | 53 | 0 |
| 31 | 20 | 53 | 0 | 53 | 0 |
| 32 | 21 | 53 | 0 | 53 | 0 |
| 33 | 22 | 53 | 0 | 53 | 0 |
| 34 | 23 | 53 | 0 | 53 | 0 |
| 35 | 24 | 53 | 0 | 53 | 0 |
| 36 | 25 | 53 | 0 | 16 | 37 |
| 37 | 26 | 53 | 0 | 0 | 53 |
| 38 | 27 | 53 | 0 | 0 | 53 |
| 39 | 28 | 53 | 0 | 0 | 53 |
| 40 | 29 | 53 | 0 | 0 | 53 |
| 41 | 30 | 53 | 0 | 0 | 53 |
| 42 | 31 | 53 | 0 | 0 | 53 |
| 43 | 32 | 53 | 0 | 0 | 53 |
| 44 | 33 | 53 | 0 | 0 | 53 |
| 45 | 34 | 53 | 0 | 0 | 53 |
| 46 | 35 | 53 | 0 | 0 | 53 |
| 47 | 36 | 53 | 0 | 0 | 53 |
| 48 | 37 | 53 | 0 | 0 | 53 |
| 49 | 38 | 53 | 0 | 0 | 53 |
| 50 | 39 | 53 | 0 | 0 | 53 |
| 51 | 40 | 53 | 0 | 0 | 53 |
| 52 | 41 | 48 | 0 | 0 | 48 |

| Totale | | 2167 | 316 | 971 | 880 |

## Corrispondenza zona → fascia

| Codice nell'Allegato 1.b | Area nell'Allegato 1.a (PDF 11) | Fascia nell'Allegato 2 (PDF 54) |
|---|---|---|
| 01 | ZONA 1 (verde, centro) | «FASCIA ZONA 1» |
| 02 | ZONA 2 (giallo) | «FASCIA ZONA 2» |
| 03 | ZONA 3 (bianco, resto del territorio) | «FASCIA ZONA 3» |

Fonti:
- Corpo dell'Accordo, Titolo A, punto 2 (PDF 1): «Il territorio del Comune di Vicenza […] viene suddiviso in aree omogenee come da allegato 1 (1.a Aree del Comune 1.b Zonizzazione).»
- Titolo A, punto 3 (PDF 1): «Per le aree omogenee, come sopra individuate, sono definite le fasce di oscillazione dei canoni come da allegato 2 (Fasce di oscillazione). Con ripartizione per Zona 1, Zona 2 e Zona 3 e per superficie delle abitazioni.»
- Allegato 1.a (PDF 11): la legenda della mappa riporta ZONA 1, ZONA 2 e ZONA 3. Allegato 2 (PDF 54): tabelle «FASCIA ZONA 1», «FASCIA ZONA 2» e «FASCIA ZONA 3».

Grado di certezza: che il codice «01» dell'elenco stradale sia la «Zona 1» non è scritto in nessuna frase; deriva dalla numerazione identica (tre zone, codici 01–03, Zona 1–3). Un riscontro indiretto la conferma: le vie con codice 01 (Corso Palladio, Piazza dei Signori, contrà del centro storico) corrispondono all'area verde centrale della mappa, e le vie dei quartieri periferici (Bertesina, Polegge, Riviera Berica) hanno codice 03, cioè l'area bianca esterna.

Le fasce dell'Allegato 2 sono già trascritte nel Progetto 2 (`src/dati.js`, fonte `dati-fasce-citta-da-allegati.md`). Ho riletto la tabella di PDF 54 e coincide.

## Casi dubbi: decisioni di Muse (27/12/2026, sugli ingrandimenti)

| PDF | Indirizzo | Valore stampato | Decisione |
|---|---|---|---|
| 30 | VIA PARINI G. | da_civico 0002O | La O è una lettera vera, refuso dell'originale. Il dato grezzo resta 0002O; per la ricerca vale 0002 (regola nel codice di ricerca, non nel CSV). |
| 13 | CONTRA' LAMPERTICO F. | sola riga 0002–0026 | Riga singola come stampata: si tiene. |
| 37 | VIA MARCELLO  B. | doppio spazio | Come stampata; nella normalizzazione il doppio spazio diventa uno. |
| 46, 47 | VIA MONTEVERDI C., VIA PARENZO | da_civico 0001S | Lettera S confermata. |
| 49 | VIA ROLLE | 0781–0781 | Come stampato; anomalia documentata. |

## Indirizzi presenti in più zone

Per questi indirizzi la zona dipende dal civico; la ricerca in S3 dovrà usare via e civico insieme.

CONTRA' CANTARANE (01/02), CONTRA' DEL QUARTIERE (01/02), CONTRA' MURE PORTA SANTA LUCIA (01/02), CONTRA' PEDEMURO SAN BIAGIO (01/02), CONTRA' PORTA NOVA (01/02), CONTRA' PUSTERLA (01/02), CORSO FOGAZZARO A. (01/02), CORSO SS. FELICE E FORTUNATO (01/02), LE SCALETTE (01/02), PIAZZA SAN BIAGIO (01/02), PIAZZALE DELLA STAZIONE (01/02), PIAZZALE GIUSTI G. (01/02), STRADA DEI MOLINI (02/03), STRADA DELLA COMMENDA (02/03), STRADA DELLA CRESOLELLA (02/03), STRADA DELLA PERGOLETTA (02/03), STRADA DELLA PORCIGLIA (02/03), STRADA DELLE CATTANE (02/03), STRADA DI GOGNA (02/03), STRADA MAROSTICANA (02/03), STRADA SANT'ANTONINO (02/03), VIA BRIGATA GRAN. DI SARDEGNA (02/03), VIA CECCARINI G. (01/02), VIA DEI LAGHI (02/03), VIA DELLA ROTONDA (02/03), VIA DELLO STADIO (02/03), VIA LAGO MAGGIORE (02/03), VIA MAGANZA G. (02/03), VIA MANTOVANI F. M. (02/03), VIA MONZAMBANO (02/03), VIA QUATTRO NOVEMBRE (01/02), VIALE CRICOLI (02/03), VIALE CRISPI F. (02/03), VIALE D'AZEGLIO M. (01/02), VIALE DAL VERME J. (02/03), VIALE DEL SOLE (02/03), VIALE DIAZ A. (02/03), VIALE FERRARIN A. (02/03), VIALE FIUME (02/03), VIALE MARGHERITA (01/02), VIALE MILANO (01/02), VIALE RISORGIMENTO NAZIONALE (01/02), VIALE RIVIERA BERICA (02/03), VIALE RODOLFI F. (01/02), VIALE RUMOR M. (01/02), VIALE TRIESTE (02/03), VIALE TRISSINO G. (02/03), VIALE VENEZIA (01/02), VIALE VERONA (02/03)
