# Vendere o affittare a Vicenza e provincia

Utility Giuliato&Battistin, Progetto 2. È un file unico, `vendere-o-affittare.html`, che fa tutti i calcoli nel browser. Confronta i netti di tre vie:

- vendere ora;
- affittare a canone libero;
- affittare a canone concordato (contratto agevolato 3+2).

I risultati sono indicativi, fondati sulle ipotesi inserite dall'utente. Non sono consulenza fiscale e la pagina non dà raccomandazioni automatiche.

## Struttura

| File | Ruolo |
|---|---|
| `vendere-o-affittare.html` | File da pubblicare. È generato: non modificarlo a mano. |
| `src/dati.js` | Blocco dati: fasce, comuni, parametri fiscali, ciascuno con fonte e data. |
| `src/stradario.js` | Elenco stradale della città (Allegato 1.b, 2.167 righe), generato da `tools/stradario.mjs` a partire da `fonti/zonizzazione/zonizzazione-vicenza.csv`: non modificarlo a mano. Fonti e casi dubbi in `fonti/zonizzazione/FONTI-zonizzazione.md`. |
| `src/motore.js` | Funzioni di calcolo pure, usate sia dalla pagina sia dai test. |
| `src/ui.js`, `src/pagina.html` | Interfaccia e modello della pagina. |
| `build.mjs` | Assembla il file unico. Si blocca se trova riferimenti esterni diversi da Google Fonts o la frase «valutazione gratuita». |
| `tests/` | `casi.mjs` (casi di accettazione), `riscontro-citta.mjs` (90/90 celle), `riscontro-comuni.mjs` (110/110 comuni: `src/dati.js` contro le trascrizioni del PDF; senza argomenti), `stradario.mjs` (ricerca via + civico → zona, 43 controlli). |
| `verifica/divergenze.md` | Riscontri e divergenze, elencate una per una. |

Comandi: `node tools/stradario.mjs` (solo se cambia il CSV dello stradario), `node build.mjs`, poi `node tests/casi.mjs`, `node tests/riscontro-citta.mjs`, `node tests/riscontro-comuni.mjs` e `node tests/stradario.mjs`.

**Zona della città.** Si sceglie la via dall'elenco delle 1.103 vie dell'Allegato 1.b (solo valori dell'elenco, nessun confronto approssimativo) e si scrive il civico: la zona viene selezionata con la riga e la pagina di riferimento. Nessuna zona è preselezionata. Se la via non è nell'elenco, il civico è fuori dagli intervalli o (caso oggi inesistente) cade in più zone, si torna alla scelta manuale con avvertenza. Corrispondenza dei codici 01/02/03 con Zona 1/2/3: Titolo A punti 2–3, All. 1.a p. 11, All. 2 p. 54 (numerazione identica; non c'è una frase che li equipari).

Il solo riferimento esterno è Google Fonts (Montserrat 600/700, Open Sans), come nelle utility già pubblicate: è un'eccezione approvata da Marco. In iframe la pagina aggiunge la classe `embedded`, che nasconde eyebrow e H1, e invia `postMessage({source:'gb-calcolatore', type:'height', height})`.

## Fonti dei dati (verifica del 27/12/2026)

**Fasce della città.** Accordo territoriale del Comune di Vicenza dell'08/01/2019, depositato il 28/01/2019, Allegato 2 a p. 54 di `fonti/Accordo_Territoriale_Vicenza_completo_allegati_2019.pdf`. La trascrizione è in `dati-fasce-citta-da-allegati.md` ed è riscontrata 90/90 con la tabella del sito del Comune (https://servizi2.comune.vicenza.it/file/217642-accordotabelle.pdf). La pagina mostra:
- la base 2019;
- accanto, come dato osservato, il coefficiente 1,14256 del calcolatore del Comune (https://servizi2.comune.vicenza.it/servizi/elenco/canone.php), la cui origine non è documentata.

**Fasce della provincia.** Accordo per i comuni della provincia del 03/04/2019, depositato il 23/04/2019, Allegato 1 a p. 13 di `fonti/Accordo_territoriale_Comuni_Provincia_Vicenza.pdf`. La trascrizione è in `dati-fasce-e-verifica-fonti.md` ed è riscontrata 21/21 con `CanoneConcordatoVI`. È disponibile come opzione l'aggiornamento ISTAT 2022 (×1,069, APE-Confedilizia: https://municipium-images-production.s3-eu-west-1.amazonaws.com/s3/2353/allegati/aggiornamento-istat-valori-minimi_massimi-accordo-territoriale.pdf). Gli aggiornamenti successivi non sono raccolti.

**Elenco dei comuni.** I 110 comuni sono verificati voce per voce sul PDF. Sono esclusi Vicenza, Bassano del Grappa, Schio e Valdagno, che hanno Accordi propri.

**Regole applicative.** Corpo degli Accordi (Titolo A, punti 4–11): superficie, coefficienti, maggiorazioni.
- Il cumulo delle maggiorazioni è per somma. È un'interpretazione decisa da Marco: il testo dice solo «tra essi cumulabili».
- Subfascia: Allegato 3 (p. 55) dell'Accordo città e Allegato 2 (p. 15) dell'Accordo provincia (`dati-punteggi-provincia-p15.md`), con schemi identici. L'età 16–35 anni vale 1 punto: stampato nella fonte della provincia e confermato dal calcolatore del Comune per la città.
- La classe di superficie si calcola dopo il coefficiente: regola ricavata dal calcolatore del Comune.
- Il coefficiente 1,10/1,20 si applica alla sola superficie calpestabile, come da testo (approvato da Marco). `CanoneConcordatoVI` lo applica anche agli accessori ed è da correggere a parte.

**Protocolli integrativi del 10/07/2024.** Prorogano gli Accordi e non modificano le fasce:
- città: https://firebasestorage.googleapis.com/v0/b/locaonline-e8157.firebasestorage.app/o/accordi%2Fvicenza-2019-01-28-protocollo-integrativo-2024-07-10.pdf?alt=media&token=2a21a7e8-5886-4051-a9ca-3023ecf5835b
- provincia: https://www.sunia.info/wp-content/uploads/2024/09/Protocollo-integrativo-accordo-territoriale-locazioni-Comuni-della-Provincia-di-Vicenza.pdf

L'intestazione del protocollo della provincia diverge dall'Accordo su Cartigliano, Sarcedo e Valdagno: si veda D.1 in `verifica/divergenze.md`.

### Parametri fiscali

| Parametro | Valore | Fonte |
|---|---|---|
| Cedolare libero | 21% | https://www.agenziaentrate.gov.it/portale/schede/fabbricatiterreni/cedolare-secca/scheda-informativa-cedolare-secca |
| Cedolare concordato | 10% nei comuni ad alta tensione abitativa (Vicenza città, Arzignano; delibera CIPE 87/2003, https://ricerca-delibere.programmazioneeconomica.gov.it/media/docs/2003/E030087allegato.pdf) e nei comuni con emergenza nel quinquennio prima del 28/05/2014 | art. 9 c. 2-bis DL 47/2014 |
| Emergenza 2010 | Interruttore attivo di default per i 109 comuni della provincia non ATA. Riguarda solo la cedolare, non gli sconti del 30%. | Ordinanza del Commissario delegato n. 4 del 24/11/2010: https://www.regione.veneto.it/c/document_library/get_file?uuid=92dbcf65-7600-43b5-ab92-4d8ac0bf398a&groupId=2596146 ; AdE Risposta 160/2023: https://www.agenziaentrate.gov.it/portale/documents/20143/4913743/Risposta+n.+160_2023+(1).pdf/73f4f7b4-f476-205a-9c78-8b5e974f9453 |
| Riduzione del 30% su reddito IRPEF e base del registro | solo nei comuni ad alta tensione abitativa | art. 8 L. 431/1998; Guida affitti AdE |
| Registro | 2% del canone annuo, metà a carico del locatore, minimo 67 € per la prima annualità; bollo 16 € ogni 4 facciate, non conteggiato | https://www.agenziaentrate.gov.it/portale/web/guest/schede/fabbricatiterreni/registrazione-di-un-nuovo-contratto/quanto-si-paga-regime-ordinario-cittadini |
| IMU Vicenza 2026 | 1,06% ordinaria; 0,66% concordato, poi ridotta al 75% | Prospetto aliquote IMU 2026, delibera C.C. n. 135 del 22/12/2025: https://www.comune.vicenza.it/ocmultibinary/download/1971/45943/5/42c0fbdc29824c39c0fae9133d3d4ad3.pdf/file/Prospetto+aliquote+IMU+2026.pdf |
| Plusvalenza | sostitutiva 26% entro cinque anni; esenti successione e abitazione principale | art. 244 D.Lgs. 117/2026: https://www.normattiva.it/uri-res/N2Ls?urn:nir:stato:decreto.legislativo:2026-06-19;117:1~art244!vig=2027-01-01 |
| IRPEF | aliquota marginale inserita dall'utente, addizionali comprese | specifica |

**Cautele dichiarate in pagina:**
- La lettura letterale del DL 162/2019 potrebbe escludere l'emergenza del 2010.
- Contratti stipulati nel 2027: 5%, o 1% con conduttore sotto i 36 anni alla stipula, sui canoni dal 2027 al 2031; dal 2032 torna il 10%. Fonte: L. 30/12/2026 n. 242 (G.U. n. 302 del 30/12/2026, S.O. n. 48/L), art. 1 c. 23, art. 360-quinquies TUIR.
  - Si applica solo con la scelta «Contratto stipulato nel 2027?» (`DATI.fisco.regime2027`, `attivo: true`). Senza la scelta il calcolo resta al 10%.
  - Vale solo nei comuni ad alta tensione abitativa (Vicenza città e Arzignano): il comma 2 rinvia all'art. 203 c. 2, quarto periodo, TUIR. L'interruttore dell'emergenza 2010 continua a dare solo il 10%.
  - Proroghe, rinnovi del 2027 e casi del comma 5: si risponde No.
  - Il primo anno del confronto è il 2027.

## Casi di accettazione (`node tests/casi.mjs`, 100 controlli)

1. **Bilocale a Vicenza, Zona 2, canone concordato dentro la fascia.** 60 mq calpestabili × 1,10 = 66 mq, classe 51–70. Stabile fino a 14 alloggi, oltre 35 anni, 2 accessori: 4 punti, subfascia medio.
   - All. 2, p. 54, Zona 2, medio, 51–70 mq: **292–359 €/mese**.
   - Con il coefficiente osservato: 333,63–410,18 €, identico al calcolatore del Comune.
   - Un canone di 330 € è dentro la fascia.
   - Netto annuo con cedolare al 10%: 1.718,04 €. Ipotesi: rendita 600 €, 1 mese di sfitto, costi 1.050 €, IMU 0,66% ridotta al 75%.
   - Netto annuo con IRPEF al 35%: 1.208,44 €, con reddito ridotto del 30% e registro su base 70%.
2. **Trilocale a Montecchio Maggiore, zona Arancione, sopra 10.000 abitanti.** 85 mq + garage di 18 mq al 50% + balconi di 8 mq al 25% = 96 mq. 5 punti, subfascia medio.
   - All. 1, p. 13, Arancione medio **3,50–7,00 €/mq**: 336–672 €/mese; con l'ISTAT 2022, 359,18–718,37 €.
   - Con le maggiorazioni +4% +15% +2% sommate: massimo 813,12 €.
   - Con l'interruttore dell'emergenza la cedolare scende al 10%, ma IRPEF e registro restano pieni.
   - Arzignano ha invece il 10% e gli sconti in automatico.
3. **Vendita con plusvalenza tassata e con esenzione.** Valore 220.000 €, provvigione 3,66%, altri costi 1.500 €.
   - Acquisto da 3 anni con costo fiscale di 180.000 €: plusvalenza 40.000 €, sostitutiva 10.400 €, netto **200.048 €** (con IRPEF al 43%: 193.248 €).
   - Successione, abitazione principale o possesso oltre 5 anni: plusvalenza esente, netto **210.448 €**.
4. **Contratto stipulato nel 2027**, con i dati del caso 1.
   - 5%: cedolare 181,50 €, netto annuo **1.899,54 €**; cinque anni 9.497,70 €.
   - 1% con conduttore sotto i 36 anni: cedolare 36,30 €, netto annuo **2.044,74 €**; cinque anni 10.223,70 €.
   - Dieci anni, 5% fino al 2031 e 10% dal 2032: **18.087,90 €** (1% e poi 10%: 18.813,90 €).
   - Proroga o rinnovo: resta il 10%, 1.718,04 € l'anno, 8.590,20 € in cinque anni.

Riscontri ulteriori: cinque prove contro il calcolatore online del Comune di Vicenza, entro 0,01 € (si veda E.3 in `verifica/divergenze.md`).

## Divergenze

Tutte elencate in `verifica/divergenze.md`. Le principali:
- `CanoneConcordatoVI`:
  - include Vicenza nell'elenco della provincia;
  - cumula le maggiorazioni per prodotto;
  - applica il coefficiente di superficie anche agli accessori (da correggere in quella utility);
  - non applica l'ISTAT 2022.
- Protocollo 2024 della provincia: intestazione incongruente su Cartigliano, Sarcedo e Valdagno.
- `ConvenienzaConcordato`: applica il 10% e la riduzione del 30% in ogni comune.
- Refusi degli Accordi: inversione delle percentuali ISTAT nel Titolo B della provincia; rinvii interni delle clausole di cumulabilità.

## Procedura di aggiornamento

1. **Ogni anno, dopo il 23 aprile (provincia) e dopo l'aggiornamento del Comune (città):** verificare i coefficienti ISTAT con un'organizzazione firmataria e aggiornare `src/dati.js` con fonte e data. Non applicare coefficienti senza una fonte.
2. **Ogni gennaio:** riverificare il prospetto IMU del Comune di Vicenza, le aliquote della cedolare e le regole del registro e della plusvalenza.
3. **Legge di bilancio 2028:** a fine 2027 verificare se il regime dei contratti stipulati nel 2027 è prorogato. Senza proroga la domanda va tolta o limitata ai contratti già firmati; il confronto parte dal 2027.
4. **Nuovo Accordo territoriale o nuovo decreto ministeriale:** sostituire le tabelle, aggiornare le fonti e rieseguire i test.
5. **Dopo ogni modifica:** `node build.mjs`, test, commit. Pubblicazione su GitHack con hash di commit, solo dopo l'approvazione di Marco.
