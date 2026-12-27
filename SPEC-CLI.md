> **Correzione del 27 dicembre 2026, da leggere per prima:** la verifica pagina per pagina ha mostrato che il PDF del Comune di Vicenza in `fonti/` contiene solo il corpo dell'Accordo e non gli allegati (mancano zonizzazione e fasce Zona 1/2/3), mentre il PDF della provincia contiene le sue tabelle. Entrambi sono scansioni senza testo estraibile. Le tabelle trascritte, la tabella città reperita sul sito del Comune con le sue cautele e l'aggiornamento ISTAT provincia 2022 sono nel file `dati-fasce-e-verifica-fonti.md` in questa cartella: la CLI deve partire da quel file e non estrarre numeri dalle scansioni.

# Specifica CLI Perplexity — Progetto 2: Vendere o affittare a Vicenza

Secondo passo, deciso da Marco il 26 dicembre 2026. Condizione posta da Marco — recuperare il PDF ufficiale dell'Accordo Territoriale e passarlo nel repository — soddisfatta: entrambi i PDF ufficiali sono nella cartella `fonti/` di questo progetto, caricati da Marco il 26 dicembre 2026.

## Regole comuni

Valgono integralmente le regole comuni della specifica del Progetto 1 (repository locale, commit a ogni passo, file HTML unico autonomo con calcolo nel browser, nessun dato inventato, pubblicazione GitHack con hash di commit solo dopo approvazione di Marco). Tetto crediti proposto per questo progetto: 15.000, con piano preventivo e stop in caso di superamento.

## Fonti dati (nella cartella `fonti/`)

1. `Accordo_territoriale_Comune_Vicenza_2019_prot.pdf` — Accordo Territoriale per il Comune di Vicenza, protocollo Comune di Vicenza n. 0013696/2019 del 28 gennaio 2019, in attuazione della L. 431/1998 e del D.M. 16 gennaio 2017. Struttura verificata sulla prima pagina: Titolo A contratti agevolati, Allegato 1 con aree e zonizzazione (1.a Aree, 1.b Zonizzazione), Allegato 2 con le fasce di oscillazione dei canoni per Zona 1, Zona 2 e Zona 3 e per superficie dell'abitazione. Il Comune di Vicenza risulta inoltre interessato dal protocollo aggiuntivo del 2024 richiamato nella ricerca: se il protocollo modifica fasce o condizioni, la versione vigente va usata e citata; in caso di dubbio, fermarsi e segnalarlo invece di scegliere in silenzio.
2. `Accordo_territoriale_Comuni_Provincia_Vicenza.pdf` — Accordo per i comuni della provincia, con suddivisione in zone colorate (Azzurra, Gialla, Arancione, Verde, Bianca) ed elenchi dei comuni per fascia di popolazione, con le relative tabelle allegate.
3. Entrambi i PDF sono scansioni (immagini, senza testo estraibile): le tabelle numeriche vanno estratte dagli allegati con lettura delle pagine pertinenti e ricontrollate due volte. Fonte di riscontro incrociato obbligatoria: il calcolatore del canone concordato già pubblicato dall'agenzia (repository GitHub `CanoneConcordatoVI`), che codifica già le stesse tabelle; ogni divergenza tra PDF e calcolatore esistente va segnalata nel README, mai risolta in silenzio.
4. Parametri fiscali da dichiarare nel blocco dati con fonte e anno: cedolare secca 10% per i contratti a canone concordato e 21% per i liberi; aliquota IRPEF marginale come input dell'utente, non come valore presunto; IMU del Comune di Vicenza per il concordato 0,66% con base imponibile al 75% (dato da riverificare sul bilancio comunale vigente al momento della costruzione e da citare con la sua fonte); registro e bolli secondo le regole vigenti per ciascun regime.

## Design obbligatorio (tutti i progetti)

Si applica il file `DESIGN-COMUNE.md`, ricavato dalle utility già pubblicate (Adeguamento ISTAT): sfondo #2C3E50, form su pannello #0D1F31, risultati su foglio bianco, primario #0F766E, accento #32D296, font Montserrat 600/700 e Open Sans, raggi 16px/10px/pillola, contenitore 960px, classe `embedded` in iframe (nasconde eyebrow e H1) e altezza via postMessage({source:'gb-calcolatore', type:'height', height}). Nessuna palette o guida generica diversa.

## Obiettivo

Un confronto netto a tre vie per il proprietario di Vicenza e provincia: vendere ora, affittare a canone libero, affittare a canone concordato. Il calcolatore del solo canone concordato esiste già (sito del Comune e strumento dell'agenzia): il valore di questo progetto è il confronto completo dei netti, che nessuno dei due offre.

## Funzioni richieste

1. Input: comune e zona (per Vicenza città: Zona 1/2/3 e superficie, con calcolo del canone concordato minimo–massimo da Allegato 2; per la provincia: comune → zona colorata e tabella corrispondente), superficie commerciale, valore di vendita stimato dall'utente (input libero, dichiarato come tale), canone libero ipotizzato, aliquota IRPEF marginale, mesi di sfitto attesi all'anno, costi annui ricorrenti (condominio a carico proprietario, manutenzione, assicurazione), quota IMU applicabile.
2. Via vendita: netto indicativo dopo plusvalenza (regola dei 5 anni e sostitutiva 26% contro IRPEF, come modulo con le sue avvertenze; immobile ereditato o abitazione principale per la maggior parte del periodo con le esenzioni dichiarate in interfaccia), costi di transazione dichiarati come voci separate. Risultato: netto una tantum.
3. Via affitto libero: canone annuo lordo → netto dopo cedolare 21% oppure IRPEF marginale (scelta dell'utente, mostrate entrambe se possibile), IMU piena, sfitto e costi; rendimento netto annuo e rendimento percentuale sul valore di vendita.
4. Via affitto concordato: canone dentro la fascia dell'Accordo (il calcolatore deve impedire o segnalare valori fuori fascia), netto dopo cedolare 10%, IMU ridotta dove applicabile, stessi costi e sfitto; rendimento netto annuo e percentuale.
5. Confronto finale su orizzonte scelto dall'utente (5 o 10 anni): netto cumulato delle tre vie con ipotesi dichiarate in pagina, e punto di pareggio indicativo tra affitto e vendita. Nessuna raccomandazione automatica del tipo «ti conviene»: la pagina mostra i numeri e le ipotesi, la lettura resta al proprietario e alla consulenza.
6. Integrazione del modulo di triangolazione valore (OMI ultimo semestre pubblicato, Borsino immobiliare della Camera di Commercio di Vicenza, prezzo richiesto corretto con lo sconto medio di trattativa dichiarato) solo come aiuto facoltativo alla compilazione del valore di vendita, con le tre fonti mostrate separatamente e mai fuse in un unico numero.
7. Avvertenze: calcoli indicativi su ipotesi dell'utente, non consulenza fiscale; le fasce concordato sono quelle dell'Accordo del 2019 e del protocollo vigente citato; per il contratto serve l'asseverazione delle organizzazioni firmatarie dove prevista.

## Criteri di accettazione

- Tre casi documentati nel README: bilocale a Vicenza Zona 2 con canone concordato dentro fascia (verifica del valore contro Allegato 2 del PDF e contro il calcolatore esistente), trilocale in un comune di provincia in zona Arancione, confronto vendita con plusvalenza tassata e con esenzione.
- Ogni valore di fascia usato nei test è citato con pagina e allegato del PDF di provenienza.
- Divergenze PDF/calcolatore esistente elencate nel README, nessuna nascosta.
- Nessuna occorrenza di «valutazione gratuita»; valori sempre presentati come indicativi e fondati sulle ipotesi inserite.
- File unico autonomo, nessun riferimento esterno, README con fonti, data di verifica dei parametri fiscali e procedura di aggiornamento.
