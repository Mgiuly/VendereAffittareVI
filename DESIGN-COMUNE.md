# Design comune a tutte le utility — linea grafica delle pagine Utility

Versione 2, 27 dicembre 2026. Fonte primaria: la specifica di Claude Code ricavata da `Adeguamento_ISTAT_canone.html` e salvata da Marco in `DESIGN_SPEC_Giuliato-Battistin.md`, cioè la linea grafica delle utility già pubblicate sul sito. Questa versione sostituisce la v1 basata sul foglio di stile del tema YOOtheme: il tema del sito dichiara Nunito e primario #226BF4, ma le pagine utility effettivamente pubblicate seguono la specifica qui sotto, ed è a quelle che le nuove utility devono risultare identiche. Decisione di Marco del 27 dicembre 2026: stesso carattere e stesso sfondo per tutti i progetti, secondo questa linea.

## Token vincolanti

- Sfondo pagina: **#2C3E50**.
- Form su pannello scuro: **#0D1F31**.
- Risultati su **foglio bianco**.
- Bottone primario: **#0F766E**. Accento: **#32D296**.
- Font: **Montserrat** (pesi 600/700, titoli e azioni) e **Open Sans** (testo). Il caricamento segue lo stesso modello delle pagine precedenti.
- Raggi: 16px i pannelli, 10px i campi, bottoni a pillola.
- Scala delle spaziature: 8 / 16 / 24 / 32 / 48.
- Contenitore: 960px.

## Integrazione nell'iframe (obbligatoria)

- Classe `embedded` su `<html>` quando la pagina è dentro un iframe: nasconde eyebrow e H1, come nelle pagine precedenti.
- Altezza dinamica: la pagina invia alla pagina ospitante `postMessage({source:'gb-calcolatore', type:'height', height})` a ogni variazione di altezza, con lo stesso protocollo delle utility esistenti.

## Modello di costruzione

Le pagine precedenti usano un modello unico con placeholder `{{...}}` e uno script Python che genera le versioni IT ed EN, così logica e grafica restano identiche tra le lingue. Per i progetti bilingui in file unico (Progetto 1) il commutatore interno sostituisce la doppia generazione, ma grafica, token e protocollo iframe restano questi.
