# Divergenze e riscontri — Progetto 2

Stato al 27 dicembre 2026, passo 2 (sosta per revisione di Marco). Sezioni separate per provincia e città, ciascuna con le sue fonti.

## A. Provincia

Fonti:
- Primaria: trascrizione dell'All. 1, pagina 13 di `fonti/Accordo_territoriale_Comuni_Provincia_Vicenza.pdf` (in `dati-fasce-e-verifica-fonti.md`, §2).
- Riscontro principale: `Mgiuly/CanoneConcordatoVI`, file `Accordo territoriale Provincia.html`, commit `24c2d86`.
- Regole: `dati-regole-corpo-provincia.md` (trascrizione pp. 1–12 del corpo, consegnata da Marco il 27/12/2026).
- Aggiornamento: comunicazione APE-Confedilizia del 7/10/2022, coefficiente 1,069.

### A.1 Valori delle fasce (base 2019)

Esito: 21/21 celle concordano (7 zone × 3 subfasce, min e max). La tabella `fasce` del calcolatore riproduce la trascrizione dell'All. 1 senza scarti.

### A.2 Divergenze ed esiti

1. **Aggiornamento ISTAT (base).** Il calcolatore usa la base 2019 e non applica il coefficiente 1,069 del 2022. La nuova pagina dichiara quale base usa. Resta da verificare se esistono aggiornamenti successivi al 2022.
2. **ISTAT, percentuali nei titoli: probabile refuso, non risolto.** Nel Titolo A le fasce si aggiornano fino al 100% per i nuovi contratti, mentre il canone in corso si aggiorna fino al 75%. Nel Titolo B le due percentuali risultano invertite. Lo segnalo come probabile refuso e non scelgo nessuna delle due letture in silenzio. In pagina, il Titolo B porta un'avvertenza.
3. **Transitori, +15%: confermato.** Il testo (Titolo B, punto 3) prevede la maggiorazione solo per i comuni sopra 10.000 abitanti, come già fa il calcolatore. Nessuna divergenza.
4. **Maggiorazioni: percentuali confermate, cumulo divergente.** Le percentuali sono identiche a quelle della città:
   - durata: +2 / +3 / +4%;
   - arredo: +15 / +10 / +5% e semi-arredato +5%;
   - art. 2: +2%.

   Il calcolatore le combina per **prodotto** dei fattori, mentre il Progetto 2 applica la **somma** delle percentuali sul canone base, per decisione di Marco del 27/12/2026. Il testo dice solo «tra essi cumulabili» e non indica la modalità, quindi la somma va dichiarata come interpretazione nel README e in pagina. Lo scarto è piccolo: con +4%, +15% e +2% il prodotto dà +22,0% e la somma +21%.
5. **Elenco dei comuni: 111 nel calcolatore, 110 nel PDF.** Il PDF non include Vicenza in nessuna zona, mentre il calcolatore la mette in zona Gialla (>10k). Il riscontro per zona e per classe di popolazione è questo:

   | Zona | PDF a) <10k | Calcolatore <10k | PDF b) >10k | Calcolatore >10k |
   |---|---|---|---|---|
   | Azzurra | 18 | 18, nomi identici | 0 | 0 |
   | Gialla | 22 (da Bolzano Vicentino a Zanè) | 22, stessi estremi | 12 | 12 + **Vicenza** |
   | Arancione | 21 (da Alonte a Zermeghedo) | 21, stessi estremi | 7 | 7, nomi identici |
   | Verde | 24 (da Arsiero a Zugliano) | 24, stessi estremi | 0 | 0 |
   | Bianca | 6 | 6, nomi identici | 0 | 0 |

   La differenza sostanziale è una sola: Vicenza, che il Progetto 2 esclude.

   **Riscontro voce per voce completo (passo 3).** I 67 comuni sotto 10.000 abitanti di Gialla, Arancione e Verde sono stati confrontati nome per nome tra `dati-elenchi-comuni-sotto10000.md` e il calcolatore (`node tests/riscontro-comuni.mjs <calcolatore>`):
   - Arancione 21/21 e Verde 24/24: nessuna differenza.
   - Gialla 22/22: una differenza di sola grafia. Il PDF scrive «San Vito Leguzzano», il calcolatore «San Vito di Leguzzano». Zona e classe di popolazione coincidono, quindi la divergenza è nominale, non di classificazione. Nel Progetto 2 il comune compare con la grafia del PDF e la forma «San Vito di Leguzzano» resta ricercabile.

   **Esito:** l'elenco dei comuni del Progetto 2, con 110 comuni, è interamente verificato contro il PDF. Nessuna parte dell'elenco viene più presa dal calcolatore come fonte operativa.

6. **Thiene.** È tra i comuni Gialla >10k sia nel PDF sia nel calcolatore. I valori di centro e periferia concordano con l'All. 1. Il confine tra centro e periferia non è definito, quindi lo sceglie l'utente, con un'avvertenza.

## B. Città di Vicenza

Fonti:
- Primaria: `dati-fasce-citta-da-allegati.md`, cioè l'All. 2 a pagina 54 di `fonti/Accordo_Territoriale_Vicenza_completo_allegati_2019.pdf`. Nel file dati è citato come `Accordo-Territoriale-Vicenza-8.1.19.pdf`.
- Riscontro: la tabella "accordotabelle" del sito del Comune (`dati-fasce-e-verifica-fonti.md`, §3), con la cautela su data e vigenza.
- `CanoneConcordatoVI` non è usato per i valori della città.

### B.1 Valori delle fasce

Esito del riscontro a vista: 90/90 celle concordano.
Esito del riscontro automatico (passo 2, `node tests/riscontro-citta.mjs`): 90 celle per fonte, **0 divergenze**, nessun minimo superiore al massimo.
La concordanza conferma la trascrizione. Non conferma la vigenza: restano fuori gli aggiornamenti ISTAT annui e il protocollo 2024.

### B.2 Punti aperti

- Vigenza: mancano gli aggiornamenti ISTAT annui (massimo 75%, Titolo A punto 4) e il protocollo 2024.
- Zonizzazione: l'All. 1.b non è trascritto, quindi la zona resta una scelta dell'utente con avvertenza.
- All. 3, età 16–35 anni: chiuso. Vale 1 punto, confermato dal calcolatore del Comune e dalla fonte stampata della provincia (All. 2, p. 15, schema identico).

## C. Riscontro aggiuntivo `ConvenienzaConcordato` (passo 4)

Fonte: `Mgiuly/ConvenienzaConcordato`, file `Concordato vs Libero.html`. Ne ho letto la logica e non l'ho copiata.

| Voce | ConvenienzaConcordato | Progetto 2 | Motivo |
|---|---|---|---|
| Base IMU | rendita × 1,05 × 160 | identica | concorda |
| IMU concordato | aliquota agevolata × 0,75 | identica | concorda |
| Cedolare concordato | 10% sempre | 10% solo a Vicenza città, Arzignano o con l'interruttore dell'emergenza; altrimenti 21% | art. 3 c. 2 D.Lgs. 23/2011 (D.5) |
| Riduzione IRPEF del 30% | sempre sul concordato | solo nei comuni ad alta tensione abitativa | art. 8 L. 431/1998 (D.5) |
| IRPEF | scaglioni 23/35/43% su un reddito inserito | aliquota marginale inserita dall'utente | specifica, punto 4: nessun valore presunto |
| Registro, sfitto, costi | assenti | presenti | specifica, funzioni 3–4 |
| Rendita contro canone | non considerata | base = maggiore tra canone e rendita rivalutata | Guida affitti AdE |

## E. Scelte di calcolo del passo 4 da segnalare

1. **Coefficiente 1,10/1,20 sulla sola calpestabile.** Il testo (Titolo A, punto 7, città e provincia) lo applica solo alla lettera a). `CanoneConcordatoVI` lo applica invece all'intera superficie convenzionale, accessori compresi: `fasciaMinMq * coeffArea * superficieUtile`. È una divergenza: il Progetto 2 segue il testo. Esempio: 50 mq calpestabili + garage di 20 mq. Testo: 50 × 1,10 + 10 = 65 mq. Calcolatore pubblicato: (50 + 10) × 1,10 = 66 mq.
2. **Punteggio della provincia: chiuso.** Allegato 2, p. 15 del PDF provincia, trascritto in `dati-punteggi-provincia-p15.md`. Lo schema è **identico** all'Allegato 3 della città in ogni voce: tipologia, età, 12 accessori, punti degli accessori, soglie delle subfasce. La fonte dichiarata passa da «calcolatore esistente» ad «Allegato 2, pagina 15, Accordo provincia». I calcoli non cambiano. Anche lo schema codificato in `CanoneConcordatoVI` coincide.
   - **Età 16–35 anni = 1 punto:** nella fonte della provincia è stampato e leggibile («Da sedici a trentacinque anni (1 punto)»). Questo conferma alla fonte primaria il valore della città, che sulla scansione non si legge e che era stato ricavato dal calcolatore del Comune.
1-bis. **Coefficiente di superficie: approvato da Marco il 27/12/2026.** Il coefficiente si applica alla sola calpestabile, come da testo. La divergenza con `CanoneConcordatoVI` resta aperta: **quella utility andrà corretta a parte.**
3. **Coefficiente osservato della città: precisione.** Con 1,14256 i valori del Comune si riproducono entro un centesimo. Tre celle su tredici differiscono di 0,01 € (per esempio 418,18 contro 418,17). Nessun coefficiente unico riproduce tutti i valori al centesimo, segno probabile di aggiornamenti annui a catena con arrotondamenti intermedi. Oltre 120 mq il Comune arrotonda prima l'euro/mq a due decimali, e il motore lo replica.
4. **Fuori dall'ambito della pagina:** contratti transitori e per studenti, locazione parziale, regime del Superbonus. La pagina copre il solo contratto agevolato 3+2.


## D. Passo 3 — esiti della verifica (27/12/2026), con stop

### D.1 Protocolli integrativi del 10/07/2024

- **Città.** "Protocollo integrativo dell'Accordo territoriale per il territorio del Comune di Vicenza", 10/07/2024, una pagina. Lettura visiva della copia in https://firebasestorage.googleapis.com/v0/b/locaonline-e8157.firebasestorage.app/o/accordi%2Fvicenza-2019-01-28-protocollo-integrativo-2024-07-10.pdf?alt=media&token=2a21a7e8-5886-4051-a9ca-3023ecf5835b (copia di terzi; quella del Comune non è stata reperita).
  - Contenuto: definisce chi sono le organizzazioni firmatarie e proroga la validità dell'Accordo «fino all'adozione di un nuovo decreto ministeriale ai sensi degli artt. 2 e 4 della legge n. 431 del 1998 ed alla attuazione di questo».
  - **Non modifica fasce né condizioni.** Nessuno stop per la città.
- **Provincia.** "Protocollo integrativo dell'Accordo territoriale per i Comuni di…", 10/07/2024, due pagine. Lettura visiva della copia SUNIA (firmatario) in https://www.sunia.info/wp-content/uploads/2024/09/Protocollo-integrativo-accordo-territoriale-locazioni-Comuni-della-Provincia-di-Vicenza.pdf, intestazione riletta a 300 dpi.
  - Il dispositivo è identico a quello della città: firmatari e proroga. Non modifica i valori delle fasce.
  - **Stop:** l'elenco dei comuni nell'intestazione diverge dall'Accordo del 2019 su tre comuni:

    | Comune | Accordo 2019 (110 comuni) | Protocollo 2024, intestazione |
    |---|---|---|
    | Cartigliano | Azzurra (<10k) | **Gialla** |
    | Sarcedo | Gialla (<10k) | **sia Gialla sia Verde** (doppio, incoerenza interna) |
    | Valdagno | assente (non nei 110) | **Arancione** |

  - Altri scostamenti dell'intestazione sono solo nominali e coerenti con le fusioni: Mason e Molvena (ora Colceresa), Gambugliano (ora Sovizzo), Conco e Lusiana (ora Lusiana Conco), Campolongo, Cismon, San Nazario e Valstagna (ora Valbrenta), Barbarano e Mossano elencati separatamente.
  - Non è dichiarato se l'intestazione intenda riclassificare questi comuni o sia un refuso di redazione. Il dispositivo non parla di zone, e Sarcedo compare in due zone. Con Cartigliano in Azzurra o in Gialla la fascia cambia. Valdagno ha probabilmente un Accordo proprio (elenco UNIAT: Arzignano, Bassano, Schio, Valdagno), ma il dato non è verificato.
  - **Non risolto. Decisione richiesta a Marco.**

### D.2 Aggiornamento ISTAT — città

- Il PDF delle fasce sul sito del Comune (`217637-fascecanoneagevolato.pdf`, identico a `217642-accordotabelle.pdf`; metadati: creato il 13/04/2018, modificato il 13/11/2018) contiene i valori base, ed è anteriore alla firma dell'Accordo. Questo conferma che quella tabella è una base e non un valore vigente.
- Il **calcolatore online del Comune** (https://servizi2.comune.vicenza.it/servizi/elenco/canone.php), interrogato il 27/12/2026, applica a tutte le celle un coefficiente costante **1,14256**. Prove registrate:

  | Prova | Superficie considerata | Subfascia | Base 2019 | Comune | Rapporto |
  |---|---|---|---|---|---|
  | Z2, 80 mq | 80,00 | medio (4 pt) | 366–503 | 418,17–574,71 | 1,14254 / 1,14256 |
  | Z2, 60 mq | 66,00 | medio (4 pt) | 292–359 | 333,63–410,18 | 1,14257 / 1,14256 |
  | Z2, 130 mq | 130,00 | medio | 3,50–5,50 €/mq | 4,00–6,28 €/mq | coerente, arrotondato |
  | Z1, 66 mq | 72,60 | medio | 389–583 | 444,45–666,11 | 1,14255 / 1,14256 |
  | Z3, 75 mq | 75,00 | superiore (10 pt) | 446–555 | 509,58–634,12 | 1,14256 / 1,14256 |

  - Il Comune non dichiara l'origine del coefficiente, cioè l'indice, il periodo e la quota del 75%. Il coefficiente è quindi un dato osservato e non una regola documentata. Va chiesta conferma all'Agenzia comunale per la locazione (aglocazione@comune.vicenza.it) o a un'organizzazione firmataria.
- **Due regole applicative osservate nel calcolatore del Comune**, utili alle istruzioni di calcolo:
  1. La classe di superficie si sceglie sulla superficie **dopo** il coefficiente 1,10/1,20. Esempio: 48 mq calpestabili × 1,10 = 52,8 mq, classe 51–70. Nelle classi fino a 120 mq il canone mensile della tabella non viene moltiplicato per il coefficiente: il coefficiente sposta solo la classe.
  2. Età 16–35 anni = **1 punto**. Prova: stabile con più di 14 alloggi (1 pt), 16–35 anni, nessun accessorio → «Inferiore n. 2». È conferma operativa del Comune, non lettura dell'originale, ma basta a togliere l'incertezza ai fini del calcolo, con la fonte dichiarata.

### D.3 Aggiornamento ISTAT — provincia

- Oltre al 2022 (1,069), esistono comunicazioni dei Comuni per la variazione aprile 2023–aprile 2024. Esempi: Comune di Longare, 26/06/2024; modulo del Comune di Marano Vicentino «con adeguamento ISTAT dal 23-04-2024».
- I coefficienti 2023, 2024, 2025 e 2026 non sono ancora raccolti da fonte primaria. Da completare dopo la decisione su D.1.

### D.1-bis Decisioni di Marco (27/12/2026, ore 9:56)

- **Valdagno:** escluso dall'elenco della provincia, con la nota «comune con accordo territoriale proprio» (Accordo comunale del 12/04/2007, verifica di Muse). La sua comparsa in zona Arancione nell'intestazione del protocollo 2024 è un'**incongruenza di quell'elenco**, non una riclassificazione.
- **Cartigliano e Sarcedo:** vale l'Accordo 2019 (Azzurra e Gialla). In pagina compare un'avvertenza sulla diversa intestazione del protocollo 2024.
- **Città:** base 2019 dichiarata. Accanto è mostrato il valore con il coefficiente 1,14256, indicato come «dato osservato sul calcolatore del Comune, origine non documentata». Due regole sono registrate come ricavate dal calcolatore ufficiale del Comune: età 16–35 anni = 1 punto; classe di superficie scelta dopo il coefficiente correttivo.
- **Comuni con accordo proprio, riscontro sui 110:**
  - **Schio** (Accordo proprio del 18/09/2019): non compare nei 110 né nel calcolatore. Coerente.
  - **Bassano del Grappa** (Accordo proprio): non compare nei 110 né nel calcolatore. Coerente.
  - **Valdagno:** non compare nei 110. Coerente con l'esclusione.
  - **Arzignano: compare nei 110** (Arancione, >10k). Il Comune di Arzignano pubblica tra i suoi documenti l'«ACCORDO TERRITORIALE 23.04.2019», cioè la data di deposito dell'Accordo provinciale (https://www.comune.arzignano.vi.it/home/amministrazione/documenti/Documento-116.html). L'Accordo provinciale dichiara che gli accordi precedenti sono «integralmente sostituiti». L'Accordo comunale di Arzignano del 18/05/2006, ancora scaricabile da UNIAT, risulta quindi superato. Arzignano **resta nel motore**. Il riscontro si basa sulla pagina del Comune e sulla clausola di sostituzione; il testo integrale non l'ho letto.

### D.4 Parametri fiscali

- **IMU Vicenza 2026: verificata.** Il Prospetto delle aliquote IMU 2026 (delibera C.C. n. 135 del 22/12/2025) e la Guida IMU 2026 del Comune riportano:
  - **0,66%** per le abitazioni locate a concordato ex art. 2 c. 3 L. 431/98, con conduttore residente e contratto registrato;
  - imposta **ridotta al 75%** (art. 1 c. 760 L. 160/2019);
  - attestazione di rispondenza obbligatoria per i contratti dal 28/01/2019;
  - 1,06% ordinaria (canone libero);
  - 0,48% per gli studenti.

  Il 2027 è da riverificare se il Comune approva aliquote nuove prima della pubblicazione.
- **Cedolare secca: verificata, con un vincolo territoriale che cambia il motore.** Fonti: scheda Agenzia delle Entrate «Cedolare secca – Che cos'è» (https://www.agenziaentrate.gov.it/portale/schede/fabbricatiterreni/cedolare-secca/scheda-informativa-cedolare-secca) e Guida affitti AdE (https://www.agenziaentrate.gov.it/portale/documents/20143/3015794/GUIDA+AFFITTI+17+OTTOBRE+INTERNET+(1).pdf).
  - 21% per tutti i contratti.
  - **10% solo per i contratti concordati in comuni con carenze di disponibilità abitative (capoluoghi di provincia compresi, quindi Vicenza), nei comuni ad alta tensione abitativa individuati dal CIPE e nei comuni con stato di emergenza deliberato nei 5 anni precedenti il 28/05/2014** (art. 3 c. 2 D.Lgs. 23/2011; art. 9 c. 2-bis DL 47/2014). Per questi ultimi l'AdE rimanda ai provvedimenti dei commissari delegati (Interpello 470/2019).
  - Negli altri comuni della provincia il concordato ha la riduzione IMU al 75%, ma la cedolare resta al 21%.
  - Nei soli comuni ad alta tensione abitativa valgono anche la riduzione del 30% del reddito IRPEF (imponibile al 70% invece del 95%) e la base dell'imposta di registro al 70%.
  - **Conseguenza: per la provincia serve, comune per comune, lo stato "alta tensione / emergenza 2009–2014".** Non è nei file dati. Delle province non capoluogo, una fonte secondaria cita per Vicenza i soli Arzignano, Bassano, Schio e Valdagno come comuni CIPE; tra i 110 ci sarebbe quindi solo Arzignano. L'elenco dei comuni in emergenza (per esempio l'alluvione del Veneto del 2010) non è verificato. **Stop.**
- **Legge di bilancio 2027: non ancora definitiva.** La Camera ha approvato il 22/12/2026; l'approvazione definitiva del Senato è attesa entro il 30/12. Testo in esame (dossier Senato, https://www.senato.it/service/PDF/PDFServer/BGT/1533374.pdf; MEF, https://www.mef.gov.it/focus/Principali-misure-della-manovra-2027/):
  - nuovo art. 360-quinquies del TUIR: cedolare al **5%** per i contratti concordati **stipulati nel 2027**, sui canoni dal 2027 al 2031 e sul primo rinnovo entro quella data;
  - **1%** se il conduttore ha meno di 36 anni alla stipula;
  - esclusi proroghe e rinnovi di contratti esistenti.

  Diverse fonti giornalistiche limitano la misura ai comuni ad alta tensione abitativa; va confermato sul testo pubblicato in Gazzetta. **Stop** fino alla pubblicazione: il motore dovrà distinguere la data di stipula e l'età del conduttore.
- **Riordino del TUIR:** dal 01/01/2027 è in vigore il D.Lgs. 19/06/2026 n. 117 (nuovo Testo unico imposte sui redditi). Le norme citate cambiano numero: plusvalenze all'art. 76 e all'art. 244, cedolare all'art. 206. Il README citerà i nuovi articoli, con il riferimento ai vecchi.
- **Plusvalenza: verificata.** Art. 244 D.Lgs. 117/2026 (ex art. 1 c. 496 L. 266/2005), Normattiva vigente dal 01/01/2027 (https://www.normattiva.it/uri-res/N2Ls?urn:nir:stato:decreto.legislativo:2026-06-19;117:1~art244!vig=2027-01-01); scheda AdE (https://www.agenziaentrate.gov.it/portale/web/guest/schede/pagamenti/tassazioneplusvalenze/cosa-tassazione-plusvalenze-immobiliari).
  - Imposta sostitutiva **26%** su richiesta al notaio, in alternativa all'IRPEF, per gli immobili acquistati o costruiti da non più di 5 anni.
  - Per le donazioni il quinquennio decorre dall'acquisto del donante.
  - **Esclusi** gli immobili acquisiti per successione e le unità adibite ad abitazione principale del cedente o dei familiari per la maggior parte del periodo.
  - Regime a parte per gli immobili con Superbonus (art. 76 c. 1 lett. c): da segnalare in pagina come caso escluso dal modulo.
- **Imposta di registro: verificata in parte** (Guida affitti AdE).
  - Non dovuta con la cedolare.
  - Altrimenti **2%** del canone annuo, a carico di locatore e conduttore al 50%.
  - Base al 70% per il concordato nei comuni ad alta tensione abitativa.
  - **Minimo e bollo: verificati.** Scheda AdE «Registrazione di un nuovo contratto – Quanto si paga» (https://www.agenziaentrate.gov.it/portale/web/guest/schede/fabbricatiterreni/registrazione-di-un-nuovo-contratto/quanto-si-paga-regime-ordinario-cittadini):
    - registro al 2% del canone annuo;
    - per la prima annualità **minimo 67 €**; con il pagamento anno per anno, le annualità successive possono essere inferiori a 67 €;
    - base al 70% per il concordato nei comuni «ad elevata tensione abitativa»;
    - **bollo 16 € ogni 4 facciate e comunque ogni 100 righe, per ogni copia**.

    Con la cedolare non sono dovuti né registro né bollo.

### D.5 Stato ATA ed emergenza dei 110 comuni (ricerca del 27/12/2026)

- **Alta tensione abitativa, CIPE.** Delibera 87/2003, G.U. n. 40 del 18/02/2004, Allegato A, sezione Veneto (https://ricerca-delibere.programmazioneeconomica.gov.it/media/docs/2003/E030087allegato.pdf). Per la provincia di Vicenza: **Arzignano, Bassano del Grappa, Schio, Valdagno, Vicenza**. Tra i 110 comuni dell'Accordo provincia c'è il solo **Arzignano**.
- **Emergenza nel quinquennio prima del 28/05/2014.**
  - Lo stato di emergenza per l'alluvione del 31/10–02/11/2010 è stato deliberato dal Governo il 05/11/2010 (OPCM 3906 del 13/11/2010). L'Ordinanza del Commissario delegato **n. 4 del 24/11/2010, Allegato A** (https://www.regione.veneto.it/c/document_library/get_file?uuid=92dbcf65-7600-43b5-ab92-4d8ac0bf398a&groupId=2596146), elenca 121 comuni della provincia di Vicenza (numeri 162–282). La trascrizione, da lettura visiva della scansione, è in `verifica/dati/oc4-2010-vicenza.txt`.
  - **Esito: tutti i 110 comuni dell'Accordo provincia compaiono nell'elenco**, direttamente o tramite i comuni che li hanno formati per fusione:
    - Barbarano Mossano = Barbarano Vicentino + Mossano;
    - Colceresa = Mason Vicentino + Molvena;
    - Lusiana Conco = Lusiana + Conco;
    - Valbrenta = Campolongo, Cismon, San Nazario, Valstagna;
    - Val Liona = Grancona + San Germano dei Berici.

    «Poiana Maggiore» nell'ordinanza corrisponde a Pojana Maggiore; «Fara Vincentino» è un refuso dell'ordinanza per Fara Vicentino.
  - Criterio dell'Agenzia delle Entrate: per individuare i comuni fanno fede i provvedimenti dei commissari delegati (Risposta 470/2019, https://www.agenziaentrate.gov.it/portale/documents/20143/2138217/Risposta+n.+470+del+2019.pdf/51bca8c7-41cf-3642-bce5-b2978a1c72e2). Nella Risposta 160/2023 l'AdE conferma il 10% per un contratto stipulato nel 2021 in un comune con emergenza deliberata prima del 28/05/2014 (https://www.agenziaentrate.gov.it/portale/documents/20143/4913743/Risposta+n.+160_2023+(1).pdf/73f4f7b4-f476-205a-9c78-8b5e974f9453).
  - **Cautela interpretativa.** Il DL 162/2019 ha riscritto il comma 2-bis riferendo il quinquennio all'entrata in vigore della «legge di conversione del presente decreto», cioè il 2020. Letto alla lettera, il periodo sarebbe 2015–2020 e l'alluvione del 2010 ne resterebbe fuori. L'AdE, nella risposta 160/2023, legge invece il quinquennio con riferimento al 28/05/2014. Le risposte a interpello non vincolano oltre il caso singolo.
- **Gli sconti del 30% non seguono l'emergenza.**
  - Lo stato di emergenza estende **solo l'aliquota del 10% della cedolare** (art. 9 c. 2-bis DL 47/2014).
  - La riduzione del 30% del reddito IRPEF e la base del registro al 70% (art. 8 L. 431/1998) spettano solo nei comuni ad alta tensione abitativa (Guida affitti AdE; scheda AdE «Quanto si paga»).
  - Nei comuni in emergenza non ATA, quindi, il 10% vale con la cedolare. Con il regime ordinario, invece, IRPEF e registro restano pieni.
