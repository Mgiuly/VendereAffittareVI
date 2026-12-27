# Progetto 2 — Verifica delle fonti e tabelle delle fasce

Verifica eseguita da Muse il 27 dicembre 2026, prima dell'avvio della costruzione nella CLI Perplexity. Questo file corregge un presupposto della specifica e va letto dalla CLI prima di qualsiasi calcolo: le tabelle qui sotto sono già trascritte, quindi la CLI non deve tentare di estrarle dalle scansioni e non deve inventare valori mancanti.

## 1. Che cosa contengono davvero i due PDF in `fonti/`

Entrambi i PDF sono scansioni pure, senza testo estraibile (estrazione testuale locale: 12 caratteri per il PDF del Comune di Vicenza e 22 per quello dei comuni della provincia, essenzialmente solo separatori di pagina). Richiamarli con `@fonti/...` nella CLI non dà quindi alla CLI il testo delle tabelle.

### Comune di Vicenza — gli allegati non sono nel file

`Accordo_territoriale_Comune_Vicenza_2019_prot.pdf` ha 10 pagine: le pagine 1-9 sono il corpo dell'Accordo (Titoli A-G e firme, sottoscritto l'8 gennaio 2019) e la pagina 10 è sostanzialmente bianca. A pagina 9 l'Accordo elenca gli allegati che ne sono parte integrante (All. 1 Aree, All. 2 Fasce di oscillazione, All. 3 Elementi oggettivi, All. 4 Attestazione, All. 5 Modulo subentro, All. 6 Modulo di richiesta), ma nessuno degli allegati è incluso nel PDF. In particolare mancano la zonizzazione (All. 1) e le fasce Zona 1/2/3 per superficie (All. 2): la condizione posta da Marco è quindi soddisfatta solo per il corpo dell'Accordo, non per le tabelle numeriche della città.

### Comuni della provincia — le tabelle ci sono

`Accordo_territoriale_Comuni_Provincia_Vicenza.pdf` ha 22 pagine e contiene gli allegati: All. 1 a pagina 13 (fasce per zona colorata, trascritte sotto), All. 2 a pagina 15 (elementi oggettivi e punteggio), All. 3 a pagina 17 (attestazione, con un esempio di calcolo), All. 4 a pagina 19 (recesso parziale con cessione) e All. 5 a pagina 21 (modulo di richiesta). Le pagine pari sono in gran parte i retro bianchi delle scansioni.

## 2. Fasce provincia — trascrizione dell'All. 1 (pagina 13 del PDF)

Valori in euro al metro quadro, minimo e massimo per subfascia. Trascrizione visiva della pagina, da ricontrollare contro il calcolatore esistente dell'agenzia prima dell'uso, come già richiede la specifica.

| Zona | Inferiore min–max | Medio min–max | Superiore min–max |
|---|---|---|---|
| Verde | 2,5 – 4,0 | 3,0 – 5,0 | 3,5 – 6,0 |
| Gialla | 2,5 – 4,5 | 3,5 – 5,5 | 4,5 – 7,0 |
| Thiene centro | 3,5 – 5,5 | 4,5 – 7,0 | 5,0 – 8,0 |
| Thiene periferia | 2,5 – 4,5 | 3,5 – 5,5 | 4,5 – 7,0 |
| Arancione | 3,0 – 5,5 | 3,5 – 7,0 | 4,0 – 8,0 |
| Azzurra (zona unica) | 2,5 – 4,0 | 3,0 – 5,0 | 3,5 – 5,5 |
| Bianca | 3,5 – 5,5 | 4,5 – 7,0 | 5,0 – 8,0 |

### Aggiornamento ISTAT 2022 delle fasce provincia

I valori qui sopra sono quelli base del 2019. Una comunicazione di APE-Confedilizia Vicenza del 7 ottobre 2022 ai Comuni della provincia (protocollo n. 0018481 del 10/10/2022) aggiorna i minimi e massimi delle fasce dell'Accordo territoriale depositato il 23/04/2019 del 100% della variazione ISTAT aprile 2019–aprile 2022, pari al 6,9% (coefficiente 1,069): per esempio Zona Bianca superiore da 5,00–8,00 a 5,35–8,55 euro/mq e Zona Azzurra inferiore da 2,50–4,00 a 2,67–4,28 euro/mq. Fonte: https://municipium-images-production.s3-eu-west-1.amazonaws.com/s3/2353/allegati/aggiornamento-istat-valori-minimi_massimi-accordo-territoriale.pdf

La CLI deve quindi dichiarare in pagina quale base usa (2019 oppure aggiornata 2022 con coefficiente 1,069) e verificare se esistono aggiornamenti ISTAT successivi al 2022 prima di presentare i valori come vigenti. Nessun aggiornamento va applicato in silenzio.

## 3. Fasce Comune di Vicenza — tabella reperita sul sito del Comune

Poiché l'All. 2 non è nel PDF in `fonti/`, la tabella seguente è trascritta dal documento «accordotabelle» pubblicato sul sito del Comune di Vicenza: https://servizi2.comune.vicenza.it/file/217642-accordotabelle.pdf

Valori mensili minimi e massimi per zona, subfascia e classe di superficie; per «oltre 120 mq» i valori sono in euro al metro quadro. La data e la vigenza di questa tabella rispetto all'Accordo del 2019 e ai suoi aggiornamenti ISTAT annuali (massimo 75% della variazione, Titolo A punto 4) non sono dichiarate nel documento del Comune: la CLI deve trattarla come base da verificare contro il calcolatore esistente dell'agenzia e segnalare ogni divergenza nel README, senza presentarla come allegato ufficiale 2019 finché la verifica non è chiusa.

### Zona 1

| Subfascia | fino 50 mq | 51–70 mq | 71–100 mq | 101–120 mq | oltre 120 mq (€/mq) |
|---|---|---|---|---|---|
| Inferiore | 116 – 255 | 255 – 308 | 308 – 389 | 389 – 442 | 3,50 – 4,50 |
| Medio | 255 – 354 | 308 – 416 | 389 – 583 | 442 – 608 | 4,50 – 6,00 |
| Superiore | 354 – 434 | 416 – 487 | 583 – 730 | 608 – 762 | 6,00 – 8,00 |

### Zona 2

| Subfascia | fino 50 mq | 51–70 mq | 71–100 mq | 101–120 mq | oltre 120 mq (€/mq) |
|---|---|---|---|---|---|
| Inferiore | 116 – 244 | 244 – 292 | 292 – 366 | 366 – 414 | 3,00 – 3,50 |
| Medio | 244 – 324 | 292 – 359 | 366 – 503 | 414 – 555 | 3,50 – 5,50 |
| Superiore | 324 – 393 | 359 – 439 | 503 – 624 | 555 – 694 | 5,50 – 7,00 |

### Zona 3

| Subfascia | fino 50 mq | 51–70 mq | 71–100 mq | 101–120 mq | oltre 120 mq (€/mq) |
|---|---|---|---|---|---|
| Inferiore | 116 – 229 | 229 – 272 | 272 – 338 | 338 – 381 | 2,50 – 3,50 |
| Medio | 229 – 307 | 272 – 324 | 338 – 446 | 381 – 497 | 3,50 – 5,00 |
| Superiore | 307 – 370 | 324 – 399 | 446 – 555 | 497 – 624 | 5,00 – 6,50 |

## 4. Istruzioni per la CLI

1. Leggi questo file prima della specifica e usalo come fonte delle tabelle; i due PDF restano la fonte per le regole (superficie utile, coefficienti 1,00/1,10/1,20, maggiorazioni per durata e arredo, attestazione), che stanno nel corpo dell'Accordo.
2. Non tentare l'estrazione numerica dalle scansioni e non colmare vuoti con valori plausibili: se un valore serve e non è in questo file o nel calcolatore esistente, fermati e segnalalo.
3. Confronta ogni tabella con il calcolatore del canone concordato già pubblicato dall'agenzia (repository `CanoneConcordatoVI`) ed elenca le divergenze nel README, come già richiede la specifica.
4. Dichiara in pagina base e data di ogni fascia usata, inclusi l'aggiornamento ISTAT provincia 2022 e lo stato di verifica della tabella città.
5. Resta aperto, fuori da questo file, il reperimento dell'All. 1 (zonizzazione della città) e dell'eventuale protocollo aggiuntivo 2024 richiamato nella specifica: senza zonizzazione, l'input «Zona 1/2/3» va presentato come scelta dell'utente con l'avvertenza che la zona va verificata sull'allegato ufficiale.
