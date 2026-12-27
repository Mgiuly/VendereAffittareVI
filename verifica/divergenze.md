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
