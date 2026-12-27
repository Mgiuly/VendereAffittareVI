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
- All. 3, età 16–35 anni: il punteggio è incerto. Il calcolatore della provincia usa 1 punto, ma quel valore viene dall'Accordo della provincia e non vale come riscontro per la città.

## C. Riscontro aggiuntivo `ConvenienzaConcordato`

Da eseguire al passo 4, sui calcoli libero contro concordato.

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

### D.4 Parametri fiscali

- **IMU Vicenza 2026: verificata.** Il Prospetto delle aliquote IMU 2026 (delibera C.C. n. 135 del 22/12/2025) e la Guida IMU 2026 del Comune riportano:
  - **0,66%** per le abitazioni locate a concordato ex art. 2 c. 3 L. 431/98, con conduttore residente e contratto registrato;
  - imposta **ridotta al 75%** (art. 1 c. 760 L. 160/2019);
  - attestazione di rispondenza obbligatoria per i contratti dal 28/01/2019;
  - 1,06% ordinaria (canone libero);
  - 0,48% per gli studenti.

  Il 2027 è da riverificare se il Comune approva aliquote nuove prima della pubblicazione.
- **Ancora da verificare:** cedolare secca 10% e 21%, imposta di registro, plusvalenza al 26%. Una fonte secondaria (locaonline.it) segnala una possibile riduzione della cedolare concordato dal 2027 «non ancora legge». A ridosso del 31/12/2026, prima della pubblicazione, va verificata la legge di bilancio 2027 approvata.
