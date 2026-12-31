(function () {
  var D = DATI, M = Motore;
  var $ = function (id) { return document.getElementById(id); };
  var n = function (id) { var v = parseFloat(String($(id).value).replace(',', '.')); return isFinite(v) ? v : 0; };
  var grp = function (s) { return s.replace(/\B(?=(\d{3})+(?!\d))/g, '.'); };
  var eur = function (x) { var r = Math.round(x); return (r < 0 ? '−' : '') + grp(String(Math.abs(r))) + ' €'; };
  var eur2 = function (x) { var p = Math.abs(x).toFixed(2).split('.'); return (x < 0 ? '−' : '') + grp(p[0]) + ',' + p[1] + ' €'; };
  var pct = function (x) { return x.toLocaleString('it-IT', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + '%'; };
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var NOMI_ZONA = { AZZURRA: 'Azzurra', GIALLA: 'Gialla', ARANCIONE: 'Arancione', VERDE: 'Verde', BIANCA: 'Bianca' };

  var ACC = ['Posto auto coperto o garage interno', 'Posto auto scoperto a uso esclusivo', 'Doppi servizi', 'Soffitta o cantina',
    'Impianto di raffreddamento o condizionamento', 'Ascensore', 'Elettrodomestici classe A+ o superiore (se arredato o semi-arredato)',
    'Sistema di sicurezza o antintrusione (anche sola porta blindata)', 'Cancello o basculante elettrico',
    'Videocitofono o predisposizione internet', 'Terrazze per almeno 5 mq complessivi', 'Doppi vetri o vetrocamera'];
  $('acc').innerHTML = ACC.map(function (t, i) { return '<label class="choice"><input type="checkbox" name="acc" value="' + i + '"> ' + esc(t) + '</label>'; }).join('');

  // elenco comuni per zona
  var opt = '<option value="">Scegli il comune</option>';
  Object.keys(D.provincia.comuni).forEach(function (z) {
    var c = D.provincia.comuni[z], all = c.sotto10k.concat(c.sopra10k).sort(function (a, b) { return a.localeCompare(b, 'it'); });
    opt += '<optgroup label="Zona ' + NOMI_ZONA[z] + '">' + all.map(function (x) { return '<option>' + esc(x) + '</option>'; }).join('') + '</optgroup>';
  });
  $('comune').innerHTML = opt;

  // stradario della città (Allegato 1.b): via solo dall'elenco, nessuna zona preselezionata
  $('vie').innerHTML = M.elencoVie().map(function (v) { return '<option value="' + esc(v) + '">'; }).join('');
  var zonaElenco = null;   // esito dell'ultima ricerca via + civico
  function radioZona(z) { document.querySelectorAll('input[name=zona]').forEach(function (r) { r.checked = Number(r.value) === z; }); }
  function zonaScelta() { var r = document.querySelector('input[name=zona]:checked'); return r ? Number(r.value) : null; }
  function syncZona() {
    var via = $('via').value, civ = $('civ').value.trim(), h = '', auto = zonaElenco;
    zonaElenco = null;
    if (via) {
      var r = M.zonaDaIndirizzo(via, civ);
      if (r.esito === 'trovato') {
        zonaElenco = r.zona; var x = r.righe[0];
        h = 'Zona ' + r.zona + ' secondo l’Allegato 1.b, pagina stampata ' + x.paginaStampata + ' (PDF ' + x.paginaPdf + '): ' + x.indirizzo + ' ' + x.da + '–' + x.a + '.';
      } else if (r.esito === 'via-non-trovata') h = 'Via non presente nell’elenco dell’Allegato 1.b: scegline una dall’elenco oppure indica la zona a mano.';
      else if (r.esito === 'civico-non-valido') h = civ ? 'Civico non valido: scrivi il numero, con l’eventuale lettera (es. 85B).' : 'Inserisci il numero civico.';
      else if (r.esito === 'civico-fuori-intervallo') h = 'Il civico ' + civ + ' non compare negli intervalli dell’Allegato 1.b per ' + via + ': indica la zona a mano.';
      else if (r.esito === 'ambiguo') h = 'L’elenco assegna questo civico a più zone (' + r.zone.join(', ') + '): ' + r.righe.map(function (x) { return 'zona ' + x.zona + ', ' + x.da + '–' + x.a + ', PDF ' + x.paginaPdf; }).join('; ') + '. Indica la zona a mano.';
    }
    if (zonaElenco) radioZona(zonaElenco);
    else if (auto && zonaScelta() === auto) radioZona(null);   // la zona messa dall'elenco non resta selezionata senza riscontro
    $('h-zona').textContent = h;
    syncAvviso();
  }
  function syncAvviso() {
    var z = zonaScelta(), w = $('w-zona-man');
    if (zonaElenco && z === zonaElenco) { w.hidden = true; return; }
    w.hidden = false;
    w.textContent = zonaElenco && z ? 'Hai scelto la Zona ' + z + ', ma l’Allegato 1.b indica la Zona ' + zonaElenco + ' per questo indirizzo.'
      : 'La zona va verificata sull’elenco stradale dell’Allegato 1.b dell’Accordo (via e numero civico): qui è una tua scelta.';
  }
  $('via').addEventListener('input', syncZona); $('civ').addEventListener('input', syncZona);
  document.querySelectorAll('input[name=zona]').forEach(function (r) { r.addEventListener('change', syncAvviso); });

  function syncArea() {
    var citta = $('area').value === 'citta';
    $('w-zona').hidden = !citta; $('w-prov').hidden = citta;
    var c = $('comune').value;
    $('w-thiene').hidden = citta || c !== 'Thiene';
    var ata = !citta && D.comuniAta.indexOf(c) >= 0;
    $('w-emerg').hidden = citta || ata || !c;
    var h = '';
    if (!citta && c) {
      var zp = M.zonaProvincia(c, $('thiene').value);
      h = 'Zona ' + NOMI_ZONA[zp.zona] + (zp.sopra10k ? ', sopra 10.000 abitanti' : ', sotto 10.000 abitanti') + '.';
      if (ata) h += ' Comune ad alta tensione abitativa (' + D.ataFonte + '): cedolare concordato 10% e sconti del 30% su reddito IRPEF e base del registro.';
      if (D.provincia.avvertenzeComune[c]) h += ' ' + D.provincia.avvertenzeComune[c];
    }
    $('h-comune').textContent = h;
    $('h-emerg').textContent = 'Fonte: ' + D.emergenzaFonte + ' Attivo porta la cedolare del concordato dal 21% al 10%; non dà gli sconti del 30% su IRPEF e registro, riservati ai comuni ad alta tensione abitativa. Spegnilo per tornare al 21%.';
    if (citta) { setDef('imu-l', D.fisco.imuVicenza.libero); setDef('imu-c', D.fisco.imuVicenza.concordato); $('h-imu').textContent = 'Valori 2026 del Comune di Vicenza, modificabili. Il concordato è poi ridotto al 75% per legge.'; }
    else { clearDef('imu-l'); clearDef('imu-c'); $('h-imu').textContent = 'Inserisci le aliquote del tuo Comune. Il concordato è poi ridotto al 75% per legge.'; }
    sync2027();
  }
  // Contratto stipulato nel 2027: 5% e 1% solo nei comuni ad alta tensione abitativa
  function sync2027() {
    var citta = $('area').value === 'citta', c = $('comune').value, ata = M.statoComune(citta ? 'citta' : 'provincia', c).ata;
    document.querySelectorAll('input[name=stipula2027]').forEach(function (r) { r.disabled = !ata; if (!ata) r.checked = r.value === 'no'; });
    $('w-under36').hidden = radio('stipula2027') !== 'si';
    $('h-2027').textContent = !citta && !c ? 'Scegli prima il comune.'
      : ata ? 'Per i contratti firmati nel 2027 la cedolare scende al 5% sui canoni fino al 2031, all’1% con inquilino sotto i 36 anni. Proroghe e rinnovi di contratti firmati prima non rientrano, e nemmeno i casi di interruzione anticipata di un contratto precedente (art. 360-quinquies, comma 5): in questi casi rispondi No.'
      : 'Nel tuo comune il 5% e l’1% non valgono: spettano solo nei comuni ad alta tensione abitativa, cioè Vicenza città e Arzignano.';
  }
  function radio(nome) { return document.querySelector('input[name=' + nome + ']:checked').value; }
  document.querySelectorAll('input[name=stipula2027]').forEach(function (r) { r.addEventListener('change', sync2027); });
  function setDef(id, v) { var e = $(id); if (!e.dataset.touched) e.value = Number(v).toFixed(2); }
  function clearDef(id) { var e = $(id); if (!e.dataset.touched) e.value = ''; }
  ['imu-l', 'imu-c'].forEach(function (id) { $(id).addEventListener('input', function () { this.dataset.touched = '1'; }); });
  $('area').addEventListener('change', syncArea); $('comune').addEventListener('change', syncArea); $('thiene').addEventListener('change', syncArea);
  $('eta').addEventListener('change', function () { $('h-eta').hidden = this.value !== '16-35'; });
  $('pro').addEventListener('change', function () { var s = this.value === 'successione'; $('w-plus').hidden = s; $('w-ap').hidden = s; });

  function richiesta() {
    var citta = $('area').value === 'citta';
    var zona = (document.querySelector('input[name=zona]:checked') || {}).value;
    return {
      area: citta ? 'citta' : 'provincia', zona: Number(zona), comune: $('comune').value, thiene: $('thiene').value, baseProvincia: $('basep').value,
      superficie: { calpestabile: n('s-calp'), garage: n('s-gar'), postoAutoComune: n('s-pa'), balconiCantine: n('s-bal'), scoperta: n('s-sco'), verdeCondominiale: n('s-ver') },
      punteggio: { tipologia: $('tip').value, eta: $('eta').value, accessori: document.querySelectorAll('input[name=acc]:checked').length },
      subfasciaManuale: $('subm').value || null,
      maggiorazioni: { durata: Number($('dur').value), arredo: $('arr').value, art2: $('art2').checked }
    };
  }

  function aggiornaFascia() {
    var q = richiesta(); if (!(q.superficie.calpestabile > 0) || (q.area === 'provincia' && !q.comune)) { $('h-fascia').textContent = ''; $('h-punti').textContent = ''; return null; }
    var fx = M.fascia(q); if (fx.errore) { $('h-fascia').textContent = ''; $('h-punti').textContent = ''; return null; }
    var p = fx.punteggio;
    $('h-punti').textContent = 'Punteggio ' + p.totale + ' (tipologia ' + p.tipo + ', età ' + p.eta + ', accessori ' + p.accessori + ' su ' + p.numAccessori + ' dotazioni) → ' + p.subfascia + (fx.subfasciaManuale ? '; applicata la correzione manuale: ' + fx.subfascia : '') + '.';
    var t = 'Fascia ' + fx.baseDichiarata + ': ' + eur2(fx.base.min) + ' – ' + eur2(fx.base.max) + ' al mese';
    if (fx.osservato) t += '; con il coefficiente osservato sul calcolatore del Comune: ' + eur2(fx.osservato.min) + ' – ' + eur2(fx.osservato.max);
    $('h-fascia').textContent = t + '.';
    return fx;
  }
  $('f').addEventListener('input', function () { aggiornaFascia(); tri(); });
  $('f').addEventListener('change', function () { aggiornaFascia(); });

  function tri() {
    var mq = n('t-mq'), out = [];
    if (!(mq > 0)) { $('tri-out').innerHTML = ''; return; }
    var r = function (a, b) { return a > 0 && b > 0 ? eur(a * mq) + ' – ' + eur(b * mq) : 'non inserito'; };
    out.push('<div class="src"><b>OMI (Agenzia delle Entrate), ultimo semestre:</b> ' + r(n('t-omi1'), n('t-omi2')) + '</div>');
    out.push('<div class="src"><b>Borsino immobiliare CCIAA Vicenza:</b> ' + r(n('t-bor1'), n('t-bor2')) + '</div>');
    var a = n('t-ann'), s = n('t-sc');
    out.push('<div class="src"><b>Prezzo richiesto corretto per lo sconto dichiarato (' + pct(s) + '):</b> ' + (a > 0 ? eur(a * (1 - s / 100) * mq) + ' (richiesto ' + eur(a * mq) + ')' : 'non inserito') + '</div>');
    $('tri-out').innerHTML = out.join('');
  }

  function errore(msg, id) {
    var e = $('err'); e.textContent = msg; e.hidden = false;
    document.querySelectorAll('[aria-invalid]').forEach(function (x) { x.removeAttribute('aria-invalid'); });
    if (id) { $(id).setAttribute('aria-invalid', 'true'); $(id).focus(); }
  }

  $('f').addEventListener('submit', function (ev) {
    ev.preventDefault(); $('err').hidden = true;
    document.querySelectorAll('[aria-invalid]').forEach(function (x) { x.removeAttribute('aria-invalid'); });
    var q = richiesta();
    if (q.area === 'citta' && !q.zona) return errore('Indica la zona della città: scegli via e civico dall’elenco oppure la zona a mano.', $('via').value ? 'civ' : 'via');
    if (q.area === 'provincia' && !q.comune) return errore('Scegli il comune.', 'comune');
    if (!(q.superficie.calpestabile > 0)) return errore('Inserisci la superficie calpestabile.', 's-calp');
    if (!(n('rendita') > 0)) return errore('Inserisci la rendita catastale.', 'rendita');
    if (!(n('cl') > 0)) return errore('Inserisci il canone libero ipotizzato.', 'cl');
    if (!(n('cc') > 0)) return errore('Inserisci il canone concordato ipotizzato.', 'cc');
    if (!(n('val') > 0)) return errore('Inserisci il valore di vendita stimato.', 'val');
    if ($('irpef').value === '') return errore('Inserisci la tua aliquota IRPEF marginale.', 'irpef');
    if ($('imu-l').value === '' || $('imu-c').value === '') return errore('Inserisci le aliquote IMU del Comune.', $('imu-l').value === '' ? 'imu-l' : 'imu-c');
    if ($('pro').value !== 'successione' && !$('ap').checked && n('anni') < 5 && !(n('costo') > 0)) return errore('Per il calcolo della plusvalenza inserisci il costo fiscale.', 'costo');
    render(q);
  });

  var ultimiTotali = {};
  function render(q) {
    var fx = M.fascia(q), cc = n('cc'), chk = M.controlloFascia(cc, fx);
    var st = M.statoComune(q.area, q.comune, $('emerg').checked);
    var comuni = { mesiSfitto: n('sfitto'), rendita: n('rendita'), condominio: n('cond'), manutenzione: n('man'), assicurazione: n('ass'), irpefMarginale: n('irpef'), ata: st.ata };
    var pl = Object.assign({}, comuni, { canoneMensile: n('cl'), aliquotaImu: n('imu-l'), tassazione: $('tax-l').value });
    var pc = Object.assign({}, comuni, { canoneMensile: cc, aliquotaImu: n('imu-c'), cedolare10: st.cedolareConcordato10, tassazione: $('tax-c').value, stipula2027: radio('stipula2027') === 'si', under36: radio('stipula2027') === 'si' && radio('under36') === 'si' });
    var R27 = D.fisco.regime2027, s27 = R27.attivo && pc.stipula2027 && st.ata;
    var aL = M.annoAffitto(Object.assign({ regime: 'libero', primoAnno: false }, pl));
    var aC = M.annoAffitto(Object.assign({ regime: 'concordato', primoAnno: false, anno: R27.primoAnno }, pc));
    var aC32 = M.annoAffitto(Object.assign({ regime: 'concordato', primoAnno: false, anno: R27.ultimoAnno + 1 }, pc));
    var v = M.vendita({ valore: n('val'), provvigionePct: n('prov'), altriCosti: n('altri'), provenienza: $('pro').value, anniPossesso: n('anni'), abitazionePrincipale: $('ap').checked, costoFiscale: n('costo'), irpefMarginale: n('irpef') });
    var nettoV = $('tax-v').value === 'irpef' ? v.nettoIrpef : v.nettoSostitutiva;
    var fuori = chk.stato === 'fuori';
    var cf = M.confronto({ anni: Number(document.querySelector('input[name=oriz]:checked').value), nettoVendita: nettoV, libero: pl, concordato: fuori ? null : pc });
    var val = n('val'), h = [];

    // 1. confronto
    var N = cf.anni, max = Math.max(nettoV, cf.totali.libero, fuori ? 0 : cf.totali.concordato, 1);
    var bar = function (cls, lbl, x, id, escl) { return '<div class="bar ' + cls + '"><span>' + lbl + '</span><span class="track"><span class="fill" style="width:' + (escl ? 0 : Math.max(0, x / max * 100)).toFixed(1) + '%"></span></span><span' + (id && !escl ? ' id="' + id + '"' : '') + '>' + (escl ? '—' : eur(x)) + '</span>' + (escl ? '<span class="na">' + escl + '</span>' : '') + '</div>'; };
    h.push('<h2>Risultati</h2><p class="sheet-note">Qui trovi i netti delle tre vie, calcolati con le ipotesi che hai inserito. Il confronto mostra i numeri e le ipotesi: non indica quale via convenga, perché la scelta dipende anche da cose che un calcolo non vede.</p><h3 class="res-sub">Confronto su ' + N + ' anni</h3><p class="sheet-note">Netto incassato cumulato. Affitto libero con ' + ($('tax-l').value === 'irpef' ? 'IRPEF' : 'cedolare') + ', concordato con ' + ($('tax-c').value === 'irpef' ? 'IRPEF' : 'cedolare') + ', vendita con ' + ($('tax-v').value === 'irpef' ? 'IRPEF' : 'sostitutiva') + '.</p>');
    h.push('<div class="bars">' + bar('v', 'Vendita (oggi)', nettoV, 'tot-vendita') + bar('', 'Affitto libero', cf.totali.libero, 'tot-libero') + bar('c', 'Affitto concordato', cf.totali.concordato, 'tot-concordato', fuori ? 'Esclusa dal confronto: il canone concordato è fuori dalla fascia dell’Accordo.' : null) + '</div>');
    var pg = function (x) { if (x === null || x === undefined) return '—'; if (typeof x === 'number') return 'raggiunto al ' + x + '° anno'; if (x.mai) return 'mai, netto annuo non positivo'; return 'circa ' + x.stima + ' anni (oltre l’orizzonte)'; };
    h.push('<div class="tbl-wrap"><table><thead><tr><th>Anno</th>' + Array.from({ length: N }, function (_, i) { return '<th>' + (i + 1) + '</th>'; }).join('') + '</tr></thead><tbody>');
    h.push('<tr><td>Libero</td>' + cf.serie.libero.map(function (x) { return '<td>' + eur(x) + '</td>'; }).join('') + '</tr>');
    h.push('<tr><td>Concordato</td>' + (fuori ? Array.from({ length: N }, function () { return '—'; }) : cf.serie.concordato).map(function (x) { return '<td>' + (x === '—' ? x : eur(x)) + '</td>'; }).join('') + '</tr>');
    h.push('</tbody></table></div>');
    h.push('<p class="sheet-note">Pareggio indicativo con il netto della vendita: libero ' + pg(cf.pareggio.libero) + '; concordato ' + (fuori ? '— (esclusa, canone fuori fascia)' : pg(cf.pareggio.concordato)) + '. Il pareggio confronta solo i flussi: con l’affitto l’immobile resta di tua proprietà, e il suo valore futuro, i costi straordinari e il rendimento della somma incassata vendendo non sono stimati.</p>');

    // 1. fascia
    var badge = { dentro: '<span class="pill ok">dentro la fascia ' + esc(fx.baseDichiarata) + '</span>', 'solo-osservato': '<span class="pill mid">fuori dalla base 2019, dentro il valore osservato sul calcolatore del Comune</span>', fuori: '<span class="pill ko">fuori fascia</span>' }[chk.stato] || '';
    h.push('<h3 class="res-sub">Canone concordato: fascia dell’Accordo</h3><p class="kicker">' + (q.area === 'citta' ? 'Vicenza città, Zona ' + q.zona : esc(q.comune) + ', zona ' + NOMI_ZONA[fx.zona.zona]) + ' · subfascia ' + fx.subfascia + (fx.classe ? ' · classe ' + fx.classe : '') + '</p>');
    h.push('<span class="big">' + eur2(fx.base.min) + ' – ' + eur2(fx.base.max) + ' <small style="font-size:16px">al mese</small></span>');
    h.push('<p class="sheet-note">Valori ' + esc(fx.baseDichiarata) + ', ' + esc(fx.unita) + ', superficie convenzionale ' + fx.superficie.totale.toLocaleString('it-IT') + ' mq (coefficiente ' + fx.superficie.coeff.toLocaleString('it-IT', { minimumFractionDigits: 2 }) + '), maggiorazioni +' + fx.maggiorazione.totale + '% sommate.');
    if (fx.osservato) h.push(' Con il coefficiente 1,14256 osservato sul calcolatore del Comune di Vicenza (origine non documentata): ' + eur2(fx.osservato.min) + ' – ' + eur2(fx.osservato.max) + '.');
    h.push('</p><p class="sheet-note">Canone ipotizzato ' + eur2(cc) + ': ' + badge + '</p>');
    if (fuori) h.push('<p class="sheet-note"><strong>Il canone è fuori dalla fascia: un contratto così non è un concordato e non ha le agevolazioni. La via concordato è esclusa dal confronto finché non correggi il canone.</strong></p>');

    // 2. netti annui
    var rend = function (x) { return val > 0 ? pct(x / val * 100) : '—'; };
    var riga = function (lbl, a, b, c, d, cls) { return '<tr' + (cls ? ' class="' + cls + '"' : '') + '><td>' + lbl + '</td><td>' + a + '</td><td>' + b + '</td><td>' + c + '</td><td>' + d + '</td></tr>'; };
    h.push('<h3 class="res-sub">Affitto: netto di un anno a regime</h3><p class="sheet-note">Anno tipo, dopo il primo (il primo anno con regime IRPEF può avere il registro minimo di 67 €). Canone costante, ' + n('sfitto').toLocaleString('it-IT') + (n('sfitto') === 1 ? ' mese' : ' mesi') + ' di sfitto, imposte sui soli mesi locati, IMU sull’intero anno.</p>');
    h.push('<div class="tbl-wrap"><table><thead><tr><th></th><th>Libero · cedolare</th><th>Libero · IRPEF</th><th>Concordato · cedolare</th><th>Concordato · IRPEF</th></tr></thead><tbody>');
    h.push(riga('Canone incassato', eur(aL.incassato), eur(aL.incassato), eur(aC.incassato), eur(aC.incassato)));
    h.push(riga('Imposte sul canone', eur(aL.cedolare.imposta) + '<small>' + pct(aL.cedolare.aliquota * 100) + '</small>', eur(aL.irpef.imposta) + '<small>su ' + eur(aL.irpef.reddito) + '</small>', eur(aC.cedolare.imposta) + '<small>' + pct(aC.cedolare.aliquota * 100) + '</small>', eur(aC.irpef.imposta) + '<small>su ' + eur(aC.irpef.reddito) + (st.ata ? ', reddito −30%' : '') + '</small>'));
    h.push(riga('Registro, tua metà', '—', eur(aL.irpef.registro), '—', eur(aC.irpef.registro) + (st.ata ? '<small>base 70%</small>' : '')));
    h.push(riga('IMU', eur(aL.imu), eur(aL.imu), eur(aC.imu) + '<small>ridotta al 75%</small>', eur(aC.imu) + '<small>ridotta al 75%</small>'));
    h.push(riga('Costi ricorrenti', eur(aL.costi), eur(aL.costi), eur(aC.costi), eur(aC.costi)));
    h.push(riga('Netto annuo', eur(aL.cedolare.netto), eur(aL.irpef.netto), fuori ? '—' : eur(aC.cedolare.netto), fuori ? '—' : eur(aC.irpef.netto), 'strong'));
    h.push(riga('Rendimento netto sul valore di vendita', rend(aL.cedolare.netto), rend(aL.irpef.netto), fuori ? '—' : rend(aC.cedolare.netto), fuori ? '—' : rend(aC.irpef.netto)));
    h.push('</tbody></table></div><p class="sheet-note">Cedolare concordato: ' + esc(st.motivo) + '.' + (s27 ? ' Contratto stipulato nel 2027: aliquota del ' + pct(aC.cedolare.aliquota * 100) + ' sui canoni dovuti dal 2027 al 2031, poi del ' + pct(aC32.cedolare.aliquota * 100) + '. La tabella mostra un anno fino al 2031' + (fuori ? '' : '; dal 2032 il netto annuo con cedolare è ' + eur(aC32.cedolare.netto)) + '. Il primo anno del confronto è il 2027.' : '') + ' Con la cedolare il canone non si aggiorna all’ISTAT per la durata dell’opzione.</p>');

    // 3. vendita
    h.push('<h3 class="res-sub">Vendita: netto una tantum</h3><div class="tbl-wrap"><table><tbody>');
    h.push('<tr><td>Valore di vendita stimato (tua ipotesi)</td><td>' + eur(v.valore) + '</td></tr>');
    h.push('<tr><td>Provvigione agenzia</td><td>− ' + eur(v.provvigione) + '</td></tr><tr><td>Altri costi di vendita</td><td>− ' + eur(v.costiTransazione - v.provvigione) + '</td></tr>');
    if (v.esenzione) h.push('<tr><td>Plusvalenza</td><td>non tassata<small>' + esc(v.esenzione) + '</small></td></tr>');
    else h.push('<tr><td>Plusvalenza tassabile</td><td>' + eur(v.plusvalenza) + '</td></tr><tr><td>Imposta sostitutiva 26% / IRPEF ordinaria</td><td>− ' + eur(v.sostitutiva) + ' / − ' + eur(v.irpef) + '</td></tr>');
    h.push('<tr class="strong"><td>Netto (sostitutiva / IRPEF)</td><td>' + eur(v.nettoSostitutiva) + (v.esenzione ? '' : ' / ' + eur(v.nettoIrpef)) + '</td></tr></tbody></table></div>');

    // 5. ipotesi e fonti
    h.push('<h2>Ipotesi e fonti</h2><ul class="list">');
    [ 'Fasce: ' + (q.area === 'citta' ? D.citta.fonte : D.provincia.fonte),
      q.area === 'citta' ? D.citta.coeffOsservatoFonte : (q.baseProvincia === '2022' ? D.provincia.coeffIstat2022Fonte : 'Base 2019, senza aggiornamenti ISTAT.'),
      'Protocolli integrativi del 10/07/2024 (città e provincia): prorogano gli Accordi fino al nuovo decreto ministeriale e non modificano le fasce.',
      'Cedolare: ' + D.fisco.cedolareFonte + ' ' + (q.area === 'provincia' && !st.ata ? D.emergenzaFonte : D.ataFonte),
      'Registro: ' + D.fisco.registroFonte + ' Bollo (16 € ogni 4 facciate, per copia) a carico del conduttore salvo patto diverso: non conteggiato.',
      'IMU: base rendita × 1,05 × 160. ' + (q.area === 'citta' ? D.fisco.imuVicenza.fonte : 'Aliquote inserite dall’utente.') + ' Riduzione al 75% per il concordato (art. 1 c. 760 L. 160/2019).',
      'Subfascia: ' + D.punteggio.fonte,
      'Plusvalenza: ' + D.fisco.plusvalenzaFonte,
      'IRPEF: aliquota marginale indicata dall’utente, applicata al reddito (95% del canone, ridotto di un ulteriore 30% solo per il concordato nei comuni ad alta tensione abitativa) o alla rendita rivalutata, se maggiore.',
      R27.nota + (s27 ? '' : ' Le aliquote del 5% e dell’1% non sono applicate.'),
      'Parametri verificati il ' + D.verificatoIl + '.' ].forEach(function (t) { h.push('<li>' + esc(t) + '</li>'); });
    h.push('</ul>');
    h.push('<div class="actions"><a class="btn btn-primary" id="btn-contatto" href="https://cal.com/marco-giuliato-rhqsn0/valutazione-riservata" target="_top" rel="noopener">Chiedi una valutazione riservata</a><a class="btn btn-secondary" id="btn-whatsapp" href="https://wa.me/390444525447?text=Buongiorno%2C%20ho%20usato%20lo%20strumento%20%C2%ABVendere%20o%20affittare%C2%BB%20sul%20vostro%20sito%20e%20vorrei%20parlarne." target="_top" rel="noopener">Scrivici su WhatsApp</a></div>');

    var r = $('res'); r.innerHTML = h.join(''); r.hidden = false;
    // Totali delle tre vie: la cifra scorre dal valore precedente al nuovo (motion kit)
    var totali = { vendita: nettoV, libero: cf.totali.libero, concordato: cf.totali.concordato };
    [['tot-vendita', 'vendita'], ['tot-libero', 'libero'], ['tot-concordato', 'concordato']].forEach(function (k) {
      var el = $(k[0]); if (!el || !window.GBMotion) return;
      var to = totali[k[1]], from = typeof ultimiTotali[k[1]] === 'number' ? ultimiTotali[k[1]] : 0;
      GBMotion.animateNumber(el, to, { format: eur, from: from, duration: 650 });
      ultimiTotali[k[1]] = to;
    });
    r.classList.remove('reveal'); void r.offsetWidth; r.classList.add('reveal');
    r.focus({ preventScroll: true }); r.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' });
  }

  syncArea();

  // Altezza dinamica nell'iframe — stesso protocollo delle utility pubblicate
  (function () {
    if (window.parent === window) return;
    var last = 0;
    var send = function () {
      var height = Math.ceil(document.body.getBoundingClientRect().height);
      if (height && height !== last) { last = height; window.parent.postMessage({ source: 'gb-calcolatore', type: 'height', height: height }, '*'); }
    };
    if ('ResizeObserver' in window) new ResizeObserver(send).observe(document.body);
    window.addEventListener('load', send); send();
  })();
})();
