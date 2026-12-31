/* Motore di calcolo — funzioni pure, nessun accesso al DOM. Usa DATI (src/dati.js). */
var Motore = (function () {
  var D = (typeof DATI !== 'undefined') ? DATI : require('./dati.js');
  var S = (typeof STRADARIO !== 'undefined') ? STRADARIO : require('./stradario.js');
  var r2 = function (x) { return Math.round(x * 100) / 100; };
  var num = function (x) { x = Number(x); return isFinite(x) && x > 0 ? x : 0; };

  function superficie(s) {
    var a = num(s.calpestabile), k = D.superficie;
    var coeff = a >= 70 ? 1.00 : (a >= 46 ? 1.10 : 1.20);
    var parti = {
      calpestabile: a * coeff,
      garage: num(s.garage) * k.garage,
      postoAutoComune: num(s.postoAutoComune) * k.postoAutoComune,
      balconiCantine: num(s.balconiCantine) * k.balconiCantine,
      scoperta: Math.min(num(s.scoperta), a) * k.scoperta,
      verdeCondominiale: num(s.verdeCondominiale) * k.verdeCondominiale
    };
    var tot = 0; for (var p in parti) tot += parti[p];
    return { calpestabile: a, coeff: coeff, parti: parti, totale: r2(tot) };
  }

  function punteggio(p) {
    var P = D.punteggio;
    var tipo = P.tipologia[p.tipologia] || 0, eta = P.eta[p.eta] || 0;
    var n = Math.max(0, Math.min(12, p.accessori | 0)), acc = 0;
    for (var i = 0; i < P.accessori.length; i++) if (n >= P.accessori[i][0]) { acc = P.accessori[i][1]; break; }
    var tot = tipo + eta + acc;
    var sub = tot >= P.soglie.superiore ? 'superiore' : (tot >= P.soglie.medio ? 'medio' : 'inferiore');
    return { tipo: tipo, eta: eta, accessori: acc, numAccessori: n, totale: tot, subfascia: sub, etaIncerta: p.eta === '16-35' };
  }

  function classeCitta(sup) {
    var L = D.citta.limitiClassi;
    for (var i = 0; i < L.length; i++) if (sup <= L[i]) return i;
    return 4;
  }

  function maggiorazione(m) {
    var M = D.maggiorazioni;
    var d = M.durata[m.durata] || 0, a = M.arredo[m.arredo] || 0, x = m.art2 ? M.art2 : 0;
    return { durata: d, arredo: a, art2: x, totale: d + a + x };   // SOMMA delle percentuali
  }

  function zonaProvincia(comune, thiene) {
    var C = D.provincia.comuni;
    for (var z in C) {
      var sopra = C[z].sopra10k.indexOf(comune) >= 0, sotto = C[z].sotto10k.indexOf(comune) >= 0;
      if (sopra || sotto) {
        var chiave = (comune === 'Thiene') ? (thiene === 'periferia' ? 'THIENE_PERIFERIA' : 'THIENE_CENTRO') : z;
        return { zona: z, chiave: chiave, sopra10k: sopra };
      }
    }
    return null;
  }

  /* Zona della città da via e civico, sull'Allegato 1.b (src/stradario.js).
     La via è uno degli indirizzi dell'elenco, come stampati: niente confronto approssimativo.
     Civico: numero con eventuale lettera (es. 85B). Una riga vale se il civico è nell'intervallo e,
     se gli estremi hanno la stessa parità, se ha quella parità; estremi misti valgono per pari e dispari.
     Eccezione: «0002O» di VIA PARINI G. è un refuso dell'originale (decisione Muse 27/12/2026) e vale 0002. */
  var indiceVie = null;
  function vie() {
    if (!indiceVie) { indiceVie = {}; S.righe.forEach(function (r) { (indiceVie[r[1]] = indiceVie[r[1]] || []).push(r); }); }
    return indiceVie;
  }
  function civicoAllegato(c) {
    var m = /^(\d{4})([A-Z]?)$/.exec(c); if (!m) return null;
    return [Number(m[1]), c === '0002O' ? '' : m[2]];
  }
  function cmpCivico(a, b) { return a[0] - b[0] || (a[1] < b[1] ? -1 : a[1] > b[1] ? 1 : 0); }
  function elencoVie() { return Object.keys(vie()).sort(function (a, b) { return a.localeCompare(b, 'it'); }); }
  function zonaDaIndirizzo(via, civico) {
    var righe = vie()[via];
    if (!righe) return { esito: 'via-non-trovata' };
    var m = /^\s*(\d{1,4})\s*\/?\s*([A-Za-z]?)\s*$/.exec(String(civico == null ? '' : civico));
    if (!m || Number(m[1]) === 0) return { esito: 'civico-non-valido' };
    var c = [Number(m[1]), m[2].toUpperCase()], par = c[0] % 2;
    var hit = righe.filter(function (r) {
      var d = civicoAllegato(r[3]), a = civicoAllegato(r[4]);
      if (cmpCivico(d, c) > 0 || cmpCivico(c, a) > 0) return false;
      return d[0] % 2 !== a[0] % 2 || d[0] % 2 === par;
    }).map(function (r) { return { zona: Number(r[0]), indirizzo: r[1], da: r[3], a: r[4], paginaPdf: r[5], paginaStampata: r[5] - 11 }; });
    if (!hit.length) return { esito: 'civico-fuori-intervallo' };
    var zone = hit.map(function (h) { return h.zona; }).filter(function (z, i, a) { return a.indexOf(z) === i; });
    if (zone.length > 1) return { esito: 'ambiguo', zone: zone, righe: hit };
    return { esito: 'trovato', zona: zone[0], righe: hit };
  }

  /* Fascia del canone concordato (contratto agevolato 3+2), mensile. */
  function fascia(q) {
    var sup = superficie(q.superficie), pt = punteggio(q.punteggio);
    var sub = q.subfasciaManuale || pt.subfascia;
    var mg = maggiorazione(q.maggiorazioni || {});
    var f = 1 + mg.totale / 100, out = { superficie: sup, punteggio: pt, subfascia: sub, subfasciaManuale: !!q.subfasciaManuale, maggiorazione: mg };
    if (q.area === 'citta') {
      if (!D.citta.fasce[q.zona]) return { errore: 'Zona della città non scelta' };
      var c = classeCitta(sup.totale), v = D.citta.fasce[q.zona][sub][c];
      var mul = c === 4 ? sup.totale : 1;
      out.classe = D.citta.classi[c]; out.unita = c === 4 ? 'euro/mq al mese × superficie' : 'canone mensile complessivo';
      out.valoriTabella = v;
      out.base = { min: r2(v[0] * mul * f), max: r2(v[1] * mul * f) };
      var k = D.citta.coeffOsservatoComune;
      // oltre 120 mq il Comune arrotonda prima l'euro/mq aggiornato a due decimali (prova del 27/12/2026: 4,00–6,28 euro/mq)
      out.osservato = c === 4 ? { min: r2(r2(v[0] * k) * mul * f), max: r2(r2(v[1] * k) * mul * f) } : { min: r2(v[0] * k * f), max: r2(v[1] * k * f) };
      out.baseDichiarata = 'base 2019';
    } else {
      var zp = zonaProvincia(q.comune, q.thiene);
      if (!zp) return { errore: 'Comune non presente nell\u2019Accordo provincia' };
      var w = D.provincia.fasce[zp.chiave][sub];
      var ki = q.baseProvincia === '2022' ? D.provincia.coeffIstat2022 : 1;
      out.zona = zp; out.unita = 'euro/mq al mese × superficie'; out.valoriTabella = w;
      out.base = { min: r2(w[0] * ki * sup.totale * f), max: r2(w[1] * ki * sup.totale * f) };
      out.baseDichiarata = q.baseProvincia === '2022' ? 'aggiornamento ISTAT 2022 (×1,069)' : 'base 2019';
    }
    return out;
  }

  /* Esito del controllo di un canone contro la fascia. */
  function controlloFascia(canone, fx) {
    if (!fx || fx.errore || !(canone > 0)) return { stato: 'nd' };
    if (canone >= fx.base.min && canone <= fx.base.max) return { stato: 'dentro' };
    if (fx.osservato && canone >= fx.osservato.min && canone <= fx.osservato.max) return { stato: 'solo-osservato' };
    return { stato: 'fuori' };
  }

  function statoComune(area, comune, emergenza) {
    var ata = area === 'citta' || D.comuniAta.indexOf(comune) >= 0;
    return { ata: ata, cedolareConcordato10: ata || !!emergenza, motivo: ata ? 'alta tensione abitativa (CIPE)' : (emergenza ? 'stato di emergenza 2010 (interruttore attivo)' : 'nessuna agevolazione di cedolare') };
  }

  /* Aliquota della cedolare del concordato per l'anno di calendario del canone.
     Contratto stipulato nel 2027 in un comune ad alta tensione abitativa: 5% o 1% sui canoni 2027–2031,
     compreso il primo rinnovo. Senza la scelta, dopo il 2031 e per proroghe e rinnovi: regola ordinaria. */
  function aliquotaConcordato(q) {
    var F = D.fisco, R = F.regime2027;
    if (R.attivo && q.stipula2027 && q.ata && q.anno >= R.primoAnno && q.anno <= R.ultimoAnno) return q.under36 ? R.under36 : R.concordato;
    return q.cedolare10 ? F.cedolareConcordato : F.cedolareLibero;
  }

  /* Un anno di affitto. regime: 'libero' | 'concordato'. Restituisce entrambe le tassazioni. */
  function annoAffitto(q) {
    var F = D.fisco, mesi = Math.max(0, Math.min(12, 12 - (Number(q.mesiSfitto) || 0)));
    var canone = num(q.canoneMensile), contratto = canone * 12, incassato = canone * mesi;
    var conc = q.regime === 'concordato', ata = !!q.ata;
    var renditaRiv = num(q.rendita) * F.rivalutazioneRendita * mesi / 12;
    // IMU
    var aliq = num(q.aliquotaImu) / 100, baseImu = num(q.rendita) * F.rivalutazioneRendita * F.moltiplicatoreImu;
    var imu = baseImu * aliq * (conc ? F.riduzioneImuConcordato : 1);
    var costi = num(q.condominio) + num(q.manutenzione) + num(q.assicurazione);
    // cedolare
    var rateCed = conc ? aliquotaConcordato(q) : F.cedolareLibero;
    var cedolare = Math.max(incassato, renditaRiv) * rateCed;
    // IRPEF ordinaria
    var redditoIrpef = Math.max(incassato * F.forfaitIrpef * (conc && ata ? 1 - F.riduzioneAta : 1), renditaRiv);
    var irpef = redditoIrpef * (num(q.irpefMarginale) / 100);
    var baseReg = contratto * (conc && ata ? 1 - F.riduzioneAta : 1);
    var registro = (q.primoAnno ? Math.max(F.registroMinimo, baseReg * F.registro) : baseReg * F.registro) * F.quotaLocatore;
    var comune = incassato - imu - costi;
    return {
      incassato: r2(incassato), contratto: r2(contratto), imu: r2(imu), costi: r2(costi),
      cedolare: { aliquota: rateCed, imposta: r2(cedolare), netto: r2(comune - cedolare) },
      irpef: { reddito: r2(redditoIrpef), imposta: r2(irpef), registro: r2(registro), netto: r2(comune - irpef - registro) }
    };
  }

  function vendita(q) {
    var F = D.fisco, v = num(q.valore);
    var provv = v * num(q.provvigionePct) / 100, costiTx = provv + num(q.altriCosti);
    var anni = Number(q.anniPossesso);
    var esente = null;
    if (q.provenienza === 'successione') esente = 'immobile acquisito per successione';
    else if (q.abitazionePrincipale) esente = 'abitazione principale del cedente o dei familiari per la maggior parte del periodo';
    else if (anni >= 5) esente = 'possesso superiore a cinque anni';
    var plus = esente ? 0 : Math.max(0, v - num(q.costoFiscale));
    var sost = plus * F.plusvalenza, irp = plus * num(q.irpefMarginale) / 100;
    return { valore: r2(v), provvigione: r2(provv), costiTransazione: r2(costiTx), esenzione: esente,
             plusvalenza: r2(plus), sostitutiva: r2(sost), irpef: r2(irp),
             nettoSostitutiva: r2(v - costiTx - sost), nettoIrpef: r2(v - costiTx - irp) };
  }

  /* Confronto su orizzonte: primo anno con minimo del registro, anni successivi senza.
     Con il contratto stipulato nel 2027 il primo anno del confronto è il 2027. */
  function confronto(q) {
    var anni = q.anni === 10 ? 10 : 5, serie = { libero: [], concordato: [] }, tot = { libero: 0, concordato: 0 };
    ['libero', 'concordato'].forEach(function (via) {
      var p = q[via]; if (!p) return;
      for (var i = 1; i <= anni; i++) {
        var a = annoAffitto(Object.assign({}, p, { regime: via, primoAnno: i === 1, anno: D.fisco.regime2027.primoAnno + i - 1 }));
        var n = p.tassazione === 'irpef' ? a.irpef.netto : a.cedolare.netto;
        tot[via] = r2(tot[via] + n); serie[via].push(tot[via]);
      }
    });
    var pareggio = {};
    ['libero', 'concordato'].forEach(function (via) {
      var s = serie[via]; pareggio[via] = null;
      for (var i = 0; i < s.length; i++) if (s[i] >= q.nettoVendita) { pareggio[via] = i + 1; break; }
      if (pareggio[via] === null && s.length) {
        var annuo = s.length > 1 ? s[s.length - 1] - s[s.length - 2] : s[0], p = q[via];
        // oltre l'orizzonte il 5% e l'1% non valgono più: la stima usa il netto annuo a regola ordinaria
        if (via === 'concordato' && p.stipula2027 && p.tassazione !== 'irpef') annuo = annoAffitto(Object.assign({}, p, { regime: via, anno: D.fisco.regime2027.ultimoAnno + 1 })).cedolare.netto;
        pareggio[via] = annuo > 0 ? { oltre: true, stima: Math.ceil(s.length + (q.nettoVendita - s[s.length - 1]) / annuo) } : { mai: true };
      }
    });
    return { anni: anni, serie: serie, totali: tot, vendita: q.nettoVendita, pareggio: pareggio };
  }

  return { superficie: superficie, punteggio: punteggio, classeCitta: classeCitta, maggiorazione: maggiorazione,
           zonaProvincia: zonaProvincia, zonaDaIndirizzo: zonaDaIndirizzo, elencoVie: elencoVie, fascia: fascia, controlloFascia: controlloFascia, statoComune: statoComune,
           aliquotaConcordato: aliquotaConcordato, annoAffitto: annoAffitto, vendita: vendita, confronto: confronto, r2: r2 };
})();
if (typeof module !== 'undefined') module.exports = Motore;
