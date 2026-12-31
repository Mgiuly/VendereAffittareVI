/* Blocco dati — Progetto 2 «Vendere o affittare a Vicenza».
   Ogni valore porta fonte e data di verifica. Nessun valore è stato estratto dalle scansioni in fonti/:
   le tabelle provengono dai file dati trascritti e riscontrati (vedi verifica/divergenze.md). */
var DATI = {
  verificatoIl: '27/12/2026',

  citta: {
    fonte: 'Accordo territoriale Comune di Vicenza 08/01/2019 (dep. 28/01/2019), All. 2 "Fasce di oscillazione"; valori riscontrati con la tabella pubblicata dal Comune di Vicenza.',
    classi: ['fino 50 mq', '51–70 mq', '71–100 mq', '101–120 mq', 'oltre 120 mq'],
    limitiClassi: [50, 70, 100, 120],          // classe scelta sulla superficie convenzionale (regola osservata sul calcolatore del Comune)
    // colonne 0–3: canone mensile complessivo in euro; colonna 4: euro/mq al mese
    fasce: {
      1: { inferiore: [[116,255],[255,308],[308,389],[389,442],[3.50,4.50]],
           medio:     [[255,354],[308,416],[389,583],[442,608],[4.50,6.00]],
           superiore: [[354,434],[416,487],[583,730],[608,762],[6.00,8.00]] },
      2: { inferiore: [[116,244],[244,292],[292,366],[366,414],[3.00,3.50]],
           medio:     [[244,324],[292,359],[366,503],[414,555],[3.50,5.50]],
           superiore: [[324,393],[359,439],[503,624],[555,694],[5.50,7.00]] },
      3: { inferiore: [[116,229],[229,272],[272,338],[338,381],[2.50,3.50]],
           medio:     [[229,307],[272,324],[338,446],[381,497],[3.50,5.00]],
           superiore: [[307,370],[324,399],[446,555],[497,624],[5.00,6.50]] }
    },
    coeffOsservatoComune: 1.14256,
    coeffOsservatoFonte: 'Calcolatore online del Comune di Vicenza (servizi2.comune.vicenza.it/servizi/elenco/canone.php), interrogato il 27/12/2026: coefficiente costante sulle fasce base 2019. Origine (indice, periodo, quota 75%) non documentata dal Comune.'
  },

  provincia: {
    fonte: 'Accordo territoriale Comuni della provincia di Vicenza 03/04/2019 (dep. 23/04/2019), All. 1, p. 13 di fonti/Accordo_territoriale_Comuni_Provincia_Vicenza.pdf; trascrizione dati-fasce-e-verifica-fonti.md §2, riscontrata 21/21 con CanoneConcordatoVI.',
    fasce: { // euro/mq al mese
      AZZURRA:          { inferiore:[2.5,4.0], medio:[3.0,5.0], superiore:[3.5,5.5] },
      GIALLA:           { inferiore:[2.5,4.5], medio:[3.5,5.5], superiore:[4.5,7.0] },
      THIENE_CENTRO:    { inferiore:[3.5,5.5], medio:[4.5,7.0], superiore:[5.0,8.0] },
      THIENE_PERIFERIA: { inferiore:[2.5,4.5], medio:[3.5,5.5], superiore:[4.5,7.0] },
      ARANCIONE:        { inferiore:[3.0,5.5], medio:[3.5,7.0], superiore:[4.0,8.0] },
      VERDE:            { inferiore:[2.5,4.0], medio:[3.0,5.0], superiore:[3.5,6.0] },
      BIANCA:           { inferiore:[3.5,5.5], medio:[4.5,7.0], superiore:[5.0,8.0] }
    },
    coeffIstat2022: 1.069,
    coeffIstat2022Fonte: 'APE-Confedilizia Vicenza, comunicazione del 07/10/2022 (prot. 0018481 del 10/10/2022): 100% della variazione ISTAT aprile 2019–aprile 2022 (+6,9%).',
    // Elenchi da dati-regole-corpo-provincia.md e dati-elenchi-comuni-sotto10000.md (110 comuni, verificati sul PDF). Vicenza esclusa (Accordo proprio).
    comuni: {
      AZZURRA: { sotto10k: ['Agugliaro','Albettone','Asigliano Veneto','Barbarano Mossano','Campiglia dei Berici','Cartigliano','Castegnero','Longare','Montegalda','Montegaldella','Nanto','Noventa Vicentina','Orgiano','Pojana Maggiore','Sossano','Val Liona','Villaga','Zovencedo'], sopra10k: [] },
      GIALLA: { sotto10k: ['Bolzano Vicentino','Breganze','Bressanvido','Colceresa','Grisignano di Zocco','Grumolo delle Abbadesse','Marano Vicentino','Montecchio Precalcino','Monticello Conte Otto','Mussolente','Nove','Pianezze','Pozzoleone','Quinto Vicentino','Rossano Veneto','Sandrigo','Santorso','San Vito Leguzzano','Sarcedo','Schiavon','Villaverla','Zanè'],
                sopra10k: ['Caldogno','Camisano Vicentino','Cassola','Dueville','Isola Vicentina','Malo','Marostica',"Romano d'Ezzelino",'Rosà','Tezze sul Brenta','Thiene','Torri di Quartesolo'] },
      ARANCIONE: { sotto10k: ['Alonte','Altissimo','Arcugnano','Brendola','Brogliano','Castelgomberto','Costabissara','Crespadoro','Gambellara','Gambugliano','Montebello Vicentino','Monte di Malo','Monteviale','Montorso Vicentino','Nogarole Vicentino','Recoaro Terme','San Pietro Mussolino','Sarego','Sovizzo','Trissino','Zermeghedo'],
                   sopra10k: ['Altavilla Vicentina','Arzignano','Chiampo','Cornedo Vicentino','Creazzo','Lonigo','Montecchio Maggiore'] },
      VERDE: { sotto10k: ['Arsiero','Caltrano','Calvene','Carrè','Chiuppano','Cogollo del Cengio','Fara Vicentino','Laghi','Lastebasse','Lugo di Vicenza','Lusiana Conco','Pedemonte','Piovene Rocchette','Posina','Pove del Grappa','Salcedo','Solagna','Tonezza del Cimone','Torrebelvicino','Valbrenta','Valdastico','Valli del Pasubio',"Velo d'Astico",'Zugliano'], sopra10k: [] },
      BIANCA: { sotto10k: ['Asiago','Enego','Foza','Gallio','Roana','Rotzo'], sopra10k: [] }
    },
    avvertenzeComune: {
      'Cartigliano': "Nell'intestazione del protocollo integrativo del 10/07/2024 compare in zona Gialla; qui vale l'Accordo 2019 (zona Azzurra).",
      'Sarcedo': "Nell'intestazione del protocollo integrativo del 10/07/2024 compare sia in zona Gialla sia in zona Verde; qui vale l'Accordo 2019 (zona Gialla).",
      'San Vito Leguzzano': 'Grafia del PDF dell\u2019Accordo; nome ufficiale del Comune: San Vito di Leguzzano.',
      'Gambugliano': 'Dal 2024 fuso nel Comune di Sovizzo (ISTAT, novità 2024); l\u2019Accordo 2019 lo elenca ancora separato.'
    },
    esclusi: 'Vicenza (Accordo proprio), Bassano del Grappa, Schio e Valdagno (Accordi territoriali propri) non sono tra i 110 comuni dell\u2019Accordo provincia.'
  },

  // Allegato 3 città (p. 55) e Allegato 2 provincia (p. 15, trascrizione dati-punteggi-provincia-p15.md): schemi identici in ogni voce
  punteggio: {
    tipologia: { casa: 3, fino14: 2, oltre14: 1 },
    eta: { '0-15': 2, '16-35': 1, 'oltre35': 0 },
    etaNota: 'Età 16–35 anni = 1 punto: stampato e leggibile nell\u2019Allegato 2, p. 15, Accordo provincia; illeggibile sulla scansione della città, dove il valore è confermato dal calcolatore ufficiale del Comune di Vicenza (prova del 27/12/2026).',
    fonte: 'Città: Allegato 3, p. 55, Accordo Comune di Vicenza. Provincia: Allegato 2, p. 15, Accordo provincia (schema identico).',
    accessori: [[10,5],[7,4],[4,3],[2,2],[1,1],[0,0]],
    soglie: { superiore: 6, medio: 3 }
  },

  superficie: { // Titolo A punto 7, identico per città e provincia
    garage: 0.50, postoAutoComune: 0.20, balconiCantine: 0.25, scoperta: 0.15, verdeCondominiale: 0.10,
    coeff: [[70, 1.00], [46, 1.10], [0, 1.20]]
  },

  maggiorazioni: { // Titolo A punti 8–11; cumulo per SOMMA (interpretazione decisa da Marco il 27/12/2026)
    durata: { 3: 0, 4: 2, 5: 3, 6: 4 },
    arredo: { nessuno: 0, semi: 5, completoRecente: 15, completoMedio: 10, completoVecchio: 5 },
    art2: 2
  },

  fisco: {
    cedolareLibero: 0.21,
    cedolareConcordato: 0.10,
    cedolareFonte: 'Art. 3 c. 2 D.Lgs. 23/2011; art. 9 c. 2-bis DL 47/2014; scheda AdE «Cedolare secca – Che cos\u2019è» e Guida affitti AdE (verifica 27/12/2026).',
    regime2027: { attivo: true, concordato: 0.05, under36: 0.01, primoAnno: 2027, ultimoAnno: 2031,   // solo comuni ad alta tensione abitativa: c. 2 rinvia all'art. 203 c. 2, quarto periodo
      nota: 'Legge 30 dicembre 2026, n. 242 (legge di bilancio 2027, Gazzetta Ufficiale n. 302 del 30/12/2026), art. 1 c. 23, nuovo art. 360-quinquies TUIR: per i contratti a canone concordato stipulati nel 2027 la cedolare è ridotta al 5% sui canoni dovuti dal 1° gennaio 2027 al 31 dicembre 2031, e all\'1% se alla stipula il conduttore ha meno di 36 anni. Non si applica a proroghe e rinnovi del 2027 né ai casi di interruzione anticipata previsti dal comma 5.' },
    forfaitIrpef: 0.95,
    riduzioneAta: 0.30,          // art. 8 L. 431/1998: reddito IRPEF e base del registro, solo comuni ad alta tensione abitativa
    registro: 0.02, registroMinimo: 67, quotaLocatore: 0.5,
    registroFonte: 'Scheda AdE «Registrazione di un nuovo contratto – Quanto si paga» (verifica 27/12/2026).',
    rivalutazioneRendita: 1.05, moltiplicatoreImu: 160, riduzioneImuConcordato: 0.75,
    imuVicenza: { libero: 1.06, concordato: 0.66,
      fonte: 'Prospetto aliquote IMU 2026 del Comune di Vicenza, delibera C.C. n. 135 del 22/12/2025; Guida IMU 2026. Concordato: art. 2 c. 3 L. 431/98, conduttore residente, contratto registrato, attestazione di rispondenza.' },
    plusvalenza: 0.26,
    plusvalenzaFonte: 'Art. 244 D.Lgs. 117/2026 (ex art. 1 c. 496 L. 266/2005), vigente dal 01/01/2027; scheda AdE «Tassazione plusvalenze immobiliari».'
  },

  comuniAta: ['VICENZA', 'Arzignano'],   // delibera CIPE 87/2003, G.U. n. 40 del 18/02/2004 (provincia di Vicenza: Arzignano, Bassano, Schio, Valdagno, Vicenza)
  ataFonte: 'Delibera CIPE 13/11/2003 n. 87, G.U. n. 40 del 18/02/2004, Allegato A, Veneto.',
  emergenzaFonte: 'Ordinanza del Commissario delegato n. 4 del 24/11/2010, Allegato A (alluvione 31/10–02/11/2010; stato di emergenza deliberato il 05/11/2010): tutti i 110 comuni dell\u2019Accordo provincia compresi. Lettura dell\u2019Agenzia delle Entrate: Risposta 160/2023. Cautela: il DL 162/2019 ha riscritto la norma riferendo il quinquennio alla legge di conversione del 2020; letta alla lettera, escluderebbe l\u2019alluvione 2010.'
};
if (typeof module !== 'undefined') module.exports = DATI;
