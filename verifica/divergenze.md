# Divergenze e riscontri — Progetto 2

Stato al 27 dicembre 2026, passo 1. Sezioni separate per provincia e città, ciascuna con le sue fonti.

## A. Provincia

Fonti:
- Primaria: trascrizione dell'All. 1, pagina 13 di `fonti/Accordo_territoriale_Comuni_Provincia_Vicenza.pdf` (in `dati-fasce-e-verifica-fonti.md`, §2).
- Riscontro principale: `Mgiuly/CanoneConcordatoVI`, file `Accordo territoriale Provincia.html`, commit `24c2d86`.
- Aggiornamento: comunicazione APE-Confedilizia del 7/10/2022, coefficiente 1,069.

### A.1 Valori delle fasce (base 2019)

Esito: 21/21 celle concordano (7 zone × 3 subfasce, min e max). La tabella `fasce` del calcolatore riproduce la trascrizione dell'All. 1 senza scarti.

### A.2 Divergenze e punti da chiudere

1. **Aggiornamento ISTAT.** Il calcolatore usa la base 2019 e non applica il coefficiente 1,069 del 2022. Questa è una scelta di base, non un errore di valori, ma va dichiarata in pagina.
2. **Vicenza nell'elenco dei comuni.** L'elenco include `Vicenza` in zona GIALLA. La città ha però un Accordo proprio (Zona 1/2/3), quindi nel Progetto 2 va esclusa dall'elenco della provincia. Da segnalare anche ai fini della manutenzione di `CanoneConcordatoVI`.
3. **Thiene.** Il calcolatore lo classifica GIALLA, con le sottotabelle centro e periferia. I valori concordano con l'All. 1. Resta da chiarire come si delimitano centro e periferia: il calcolatore lascia la scelta all'utente.
4. **Fascia di popolazione.** Il calcolatore classifica i comuni come <10k o >10k. I valori delle fasce non cambiano con la popolazione, ma la classe determina se applicare il +15% ai transitori, che il calcolatore riconosce solo per i comuni sopra 10k. La regola sta nel corpo dell'Accordo della provincia, che è una scansione non trascritta, quindi non è ancora riscontrata.
5. **Maggiorazioni.** Il calcolatore applica per la provincia le stesse percentuali della città:
   - durata: +2 / +3 / +4%;
   - arredo: +5 / +10 / +15% e semi-arredato +5%;
   - art. 2: +2%.

   Le combina per moltiplicazione (prodotto dei fattori). Restano due punti aperti: le percentuali non sono riscontrate sul corpo dell'Accordo della provincia, e la somma prevista dal punto 11 dell'Accordo città ("cumulabili") potrebbe intendere un'addizione invece di un prodotto. Nel Progetto 2 non applico nessuna maggiorazione alla provincia finché la regola non viene confermata.
6. **Elenco dei comuni.** Il calcolatore elenca 111 comuni, Vicenza compresa. L'elenco ufficiale dei comuni per zona sta nel corpo dell'Accordo della provincia, che non è trascritto. Per ora l'elenco del calcolatore vale come fonte operativa dichiarata, non come riscontro.

## B. Città di Vicenza

Fonti:
- Primaria: `dati-fasce-citta-da-allegati.md`, cioè l'All. 2 a pagina 54 di `fonti/Accordo_Territoriale_Vicenza_completo_allegati_2019.pdf`. Nel file dati è citato come `Accordo-Territoriale-Vicenza-8.1.19.pdf`.
- Riscontro: la tabella "accordotabelle" del sito del Comune (`dati-fasce-e-verifica-fonti.md`, §3), con la cautela su data e vigenza.
- `CanoneConcordatoVI` non è usato per i valori della città.

### B.1 Valori delle fasce

Esito del riscontro a vista: 90/90 celle concordano (3 zone × 3 subfasce × 5 classi di superficie × min/max). La conferma automatica è prevista al passo 2.

### B.2 Punti aperti

- Vigenza: mancano gli aggiornamenti ISTAT annui (massimo 75%, Titolo A punto 4) e il protocollo 2024.
- Zonizzazione: l'All. 1.b non è trascritto, quindi la zona resta una scelta dell'utente con avvertenza.
- All. 3, età 16–35 anni: il punteggio è incerto. Il calcolatore della provincia usa 1 punto, ma quel valore viene dall'Accordo della provincia e non vale come riscontro per la città.

## C. Riscontro aggiuntivo `ConvenienzaConcordato`

Da eseguire al passo 4, sui calcoli libero contro concordato.
