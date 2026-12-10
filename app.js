(function () {
  'use strict';
  var NUM = '5511975750186';
  var NS = 'http://www.w3.org/2000/svg';
  var calmo = matchMedia('(prefers-reduced-motion: reduce)').matches;
  document.documentElement.classList.add('js');
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return [].slice.call((r || document).querySelectorAll(s)); };
  var wa = function (msg) { return 'https://wa.me/' + NUM + '?text=' + encodeURIComponent(msg); };

  /* ---------- regiões do corpo: onde dói, o que indicamos ---------- */
  /* pontos em pixels das artes de anatomia da IKIRO (img/anatomia-frente|costas.webp), recortadas a partir de OFF */
  var OFF = { f: [20, 195], b: [20, 195] }, LW = 550, LH = 865;
  var R = {
    f: [
      { id: 'cabeca', nome: 'Cabeça e rosto', pts: [[292, 338]], r: [34, 42], txt: 'Para desacelerar a cabeça e o rosto.', s: ['Massagem capilar', 'Massagem facial'] },
      { id: 'pescoco', nome: 'Pescoço', pts: [[292, 405]], r: [26, 20], txt: 'Tensão de telas e de rotina.', s: ['Massagem terapêutica', 'Liberação miofascial'] },
      { id: 'ombros', nome: 'Ombros', pts: [[211, 441], [375, 441]], r: [30, 26], txt: 'Peso que o dia ou o treino deixam.', s: ['Liberação miofascial', 'Ventosaterapia'], art: 1 },
      { id: 'peito', nome: 'Peito', pts: [[292, 478]], r: [62, 36], txt: 'Postura fechada e respiração presa.', s: ['Massagem terapêutica', 'Shiatsu'] },
      { id: 'bracos', nome: 'Braços', pts: [[196, 503], [390, 503]], r: [22, 42], txt: 'Para quem treina ou usa muito as mãos.', s: ['Massagem desportiva', 'Liberação miofascial'] },
      { id: 'cotovelo', nome: 'Cotovelos', pts: [[184, 561], [401, 561]], r: [26, 26], txt: 'Esforço repetido e treino pesado.', s: ['Liberação miofascial', 'Acupuntura'], art: 1 },
      { id: 'abdomen', nome: 'Abdômen', pts: [[292, 560]], r: [42, 48], txt: 'Contorno e conforto na região.', s: ['Massagem modeladora', 'Lipo HD manual', 'Desconforto abdominal', 'Gases e inchaço', 'Gordura localizada', 'Retenção de líquidos'] },
      { id: 'mao', nome: 'Pulsos e mãos', pts: [[161, 649], [153, 678], [424, 649], [431, 678]], r: [26, 30], txt: 'Para quem digita, dirige ou trabalha com as mãos.', s: ['Massagem terapêutica', 'Acupuntura'], art: 1 },
      { id: 'quadril', nome: 'Quadril', pts: [[250, 649], [338, 649]], r: [30, 28], txt: 'Quadril travado pede ajuste e alívio.', s: ['Quiropraxia japonesa (Seitai)', 'Massagem terapêutica'], art: 1 },
      { id: 'coxas', nome: 'Coxas', pts: [[254, 718], [334, 718]], r: [26, 52], txt: 'Cuidado para quem corre, treina ou fica em pé.', s: ['Massagem desportiva', 'Drenagem linfática'] },
      { id: 'joelhos', nome: 'Joelhos', pts: [[246, 787], [345, 787]], r: [30, 30], txt: 'Apoio para quem se movimenta muito.', s: ['Liberação miofascial', 'Acupuntura'], art: 1 },
      { id: 'pernas', nome: 'Pernas', pts: [[236, 862], [354, 862]], r: [24, 48], txt: 'Pernas cansadas no fim do dia.', s: ['Drenagem linfática', 'Massagem relaxante'] },
      { id: 'pes', nome: 'Tornozelos e pés', pts: [[229, 934], [217, 968], [358, 934], [371, 968]], r: [26, 26], txt: 'Pés que carregam o dia inteiro.', s: ['Reflexologia', 'Massagem relaxante', 'Escalda-pés'], art: 1 }
    ],
    b: [
      { id: 'cervical', nome: 'Cervical', pts: [[280, 387]], r: [28, 30], txt: 'Nuca rígida depois de horas na mesma posição.', s: ['Massagem terapêutica', 'Ventosaterapia'] },
      { id: 'ombros-b', nome: 'Ombros', pts: [[192, 427], [367, 427]], r: [30, 26], txt: 'Peso que o dia ou o treino deixam.', s: ['Liberação miofascial', 'Ventosaterapia'], art: 1 },
      { id: 'costas', nome: 'Costas altas', pts: [[280, 470]], r: [66, 44], txt: 'Costas carregadas pelo trabalho ou treino.', s: ['Massagem desportiva', 'Ventosaterapia'] },
      { id: 'bracos-b', nome: 'Braços', pts: [[173, 490], [386, 490]], r: [22, 42], txt: 'Para quem treina ou usa muito as mãos.', s: ['Massagem desportiva', 'Liberação miofascial'] },
      { id: 'cotovelo-b', nome: 'Cotovelos', pts: [[157, 549], [395, 549]], r: [26, 26], txt: 'Esforço repetido e treino pesado.', s: ['Liberação miofascial', 'Acupuntura'], art: 1 },
      { id: 'lombar', nome: 'Lombar', pts: [[278, 600]], r: [48, 34], txt: 'Para quem passa horas sentado ou em pé.', s: ['Quiropraxia japonesa (Seitai)', 'Massagem terapêutica', 'Acupuntura'] },
      { id: 'mao-b', nome: 'Pulsos e mãos', pts: [[133, 643], [127, 670], [418, 643], [423, 670]], r: [26, 30], txt: 'Para quem digita, dirige ou trabalha com as mãos.', s: ['Massagem terapêutica', 'Acupuntura'], art: 1 },
      { id: 'quadril-b', nome: 'Quadril', pts: [[236, 647], [320, 647]], r: [30, 28], txt: 'Quadril travado pede ajuste e alívio.', s: ['Quiropraxia japonesa (Seitai)', 'Massagem terapêutica'], art: 1 },
      { id: 'gluteos', nome: 'Glúteos', pts: [[278, 688]], r: [58, 30], txt: 'Contorno e alívio na base da coluna.', s: ['Massagem modeladora', 'Lipo HD manual'] },
      { id: 'coxas-b', nome: 'Parte de trás das coxas', pts: [[234, 737], [320, 737]], r: [24, 44], txt: 'Parte de trás pesada depois do treino.', s: ['Massagem desportiva', 'Liberação miofascial'] },
      { id: 'joelhos-b', nome: 'Joelhos', pts: [[207, 797], [345, 797]], r: [30, 30], txt: 'Apoio para quem se movimenta muito.', s: ['Liberação miofascial', 'Acupuntura'], art: 1 },
      { id: 'panturrilhas', nome: 'Panturrilhas', pts: [[212, 872], [342, 872]], r: [24, 44], txt: 'Cansaço e peso nas pernas.', s: ['Drenagem linfática', 'Massagem desportiva'] },
      { id: 'pes-b', nome: 'Tornozelos e pés', pts: [[203, 954], [190, 990], [346, 954], [359, 990]], r: [26, 26], txt: 'Pés que carregam o dia inteiro.', s: ['Reflexologia', 'Massagem relaxante', 'Escalda-pés'], art: 1 }
    ]
  };
  function el(tag, attrs, parent) {
    var n = document.createElementNS(NS, tag);
    for (var k in attrs) n.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(n);
    return n;
  }
  /* a anatomia é uma ilustração real (img); aqui só entram os brilhos das regiões */
  function brilhos(svg, vista) {
    var defs = el('defs', {}, svg);
    var g2 = el('radialGradient', { id: 'brilho' + vista }, defs);
    el('stop', { offset: 0, 'stop-color': '#ffe9a0', 'stop-opacity': .9 }, g2); el('stop', { offset: 1, 'stop-color': '#f0cd6a', 'stop-opacity': 0 }, g2);
    var hl = el('g', {}, svg);
    R[vista].forEach(function (reg) {
      reg.pts.forEach(function (p) {
        el('ellipse', { cx: p[0] - OFF[vista][0], cy: p[1] - OFF[vista][1], rx: reg.r[0] * 1.35, ry: reg.r[1] * 1.35, 'class': 'hl', 'data-r': reg.id, fill: 'url(#brilho' + vista + ')' }, hl);
      });
    });
  }
  var figura = $('#figura'), painel = $('#painel-in'), folha = $('#painel'), vistaAtual = 'f', selecionada = null, corpoVisivel = false, alto = false;
  var celular = matchMedia('(max-width: 899px)');
  ['f', 'b'].forEach(function (v) {
    var box = document.createElement('div');
    box.className = 'vista' + (v === 'f' ? '' : ' off');
    box.setAttribute('data-v', v);
    var anat = document.createElement('div'); anat.className = 'anat';
    var im = new Image(); im.decoding = 'async'; im.width = 1100; im.height = 1730; im.src = 'img/anatomia-' + (v === 'f' ? 'frente' : 'costas') + '.webp';
    im.alt = 'Anatomia IKIRO, vista de ' + (v === 'f' ? 'frente' : 'costas');
    anat.appendChild(im); box.appendChild(anat);
    var svg = el('svg', { viewBox: '0 0 ' + LW + ' ' + LH, 'aria-hidden': 'true', focusable: 'false' });
    brilhos(svg, v);
    box.appendChild(svg);
    R[v].forEach(function (reg) {
      reg.pts.forEach(function (p) {
        var b = document.createElement('button');
        b.type = 'button'; b.className = 'ponto' + (reg.art ? ' art' : ''); b.setAttribute('data-r', reg.id); b.setAttribute('aria-pressed', 'false');
        b.setAttribute('aria-label', reg.nome + (v === 'b' ? ', costas' : ''));
        b.style.left = ((p[0] - OFF[v][0]) / LW * 100) + '%'; b.style.top = ((p[1] - OFF[v][1]) / LH * 100) + '%';
        b.appendChild(document.createElement('i'));
        b.addEventListener('click', function () { alternar(v, reg.id); });
        box.appendChild(b);
      });
    });
    figura.appendChild(box);
  });

  /* ---------- seleção de várias regiões, benefício e ênfase ---------- */
  var API = 'https://n8n.187.53.124.11.sslip.io/webhook/ikiro-quiz-evento';
  var CONTA = true, TESTE = false, vistos = {};
  try { if (localStorage.getItem('ikiro_noc')) CONTA = false; if (localStorage.getItem('ikiro_teste')) TESTE = true; } catch (e) {}
  function contar(chave, unico) {
    if (!CONTA) return;
    if (unico) { if (vistos[chave]) return; vistos[chave] = 1; }
    try { fetch(API + '?q=' + (TESTE ? 'teste' : 'site') + '&k=' + encodeURIComponent(chave), { mode: 'no-cors', keepalive: true }).catch(function () {}); } catch (e) {}
  }
  var QUEIXAS = [['dor', 'Dor'], ['tensao', 'Tensão'], ['rigidez', 'Rigidez'], ['inchaco', 'Inchaço'], ['formigamento', 'Formigamento'], ['cansaco', 'Peso e cansaço'], ['relaxar', 'Quero relaxar']];
  var sel = [], ultima = null, queixas = [], aberto = false;
  function achar(v, id) { return R[v].filter(function (r) { return r.id === id; })[0]; }
  function indice(v, id) { for (var i = 0; i < sel.length; i++) if (sel[i].v === v && sel[i].id === id) return i; return -1; }

  painel.innerHTML =
    '<div class="pn-topo"><div><p class="p-tag">Sua seleção</p><h3 id="sel-titulo">Escolha um ponto</h3></div><button type="button" class="p-fechar" aria-label="Fechar">×</button></div>' +
    '<p class="p-txt" id="sel-sub">Toque em quantos pontos quiser. Toque de novo para tirar.</p>' +
    '<ul class="sel-lista" id="sel-lista"></ul>' +
    '<div class="enfase" id="enfase" hidden><h4>Qual é a ênfase?</h4><p class="enf-s">Conte o que mais incomoda. Isso ajuda a equipe a indicar a técnica certa.</p><div class="q-chips" role="group" aria-label="Queixas"></div>' +
    '<label class="q-rot" for="queixa">Com as suas palavras (opcional)</label><textarea id="queixa" maxlength="240" rows="3" placeholder="Ex.: dor que piora ao levantar da cadeira"></textarea>' +
    '<button type="button" class="mic" id="mic" hidden aria-pressed="false"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 15a3 3 0 0 0 3-3V6a3 3 0 0 0-6 0v6a3 3 0 0 0 3 3zm5-3a5 5 0 0 1-10 0H5a7 7 0 0 0 6 6.9V22h2v-3.1A7 7 0 0 0 19 12z"/></svg><span>Falar em vez de digitar</span></button><p class="mic-st" id="mic-st" aria-live="polite"></p></div>' +
    '<a class="btn btn-ouro" id="sel-wa" target="_blank" rel="noopener" hidden>Agendar com estas regiões</a>' +
    '<a class="p-link" id="sel-monte" href="#monte" hidden>Montar sessão completa</a>' +
    '<button type="button" class="p-link" id="sel-limpar" hidden>Limpar seleção</button>' +
    '<p class="p-nota">A indicação final é feita na avaliação com a equipe.</p>';
  var elLista = $('#sel-lista'), elTit = $('#sel-titulo'), elSub = $('#sel-sub'), elEnf = $('#enfase'), elWa = $('#sel-wa'), elMonte = $('#sel-monte'), elLimpar = $('#sel-limpar'), ta = $('#queixa');
  var chips = $('.q-chips', painel);
  QUEIXAS.forEach(function (q) {
    var b = document.createElement('button'); b.type = 'button'; b.className = 'q-chip'; b.textContent = q[1]; b.setAttribute('aria-pressed', 'false'); b.setAttribute('data-q', q[0]);
    b.onclick = function () {
      var i = queixas.indexOf(q[0]); if (i > -1) queixas.splice(i, 1); else { queixas.push(q[0]); contar('q_' + q[0], true); }
      b.setAttribute('aria-pressed', String(i < 0)); atualizarLinks();
    };
    chips.appendChild(b);
  });
  ta.addEventListener('input', atualizarLinks);

  /* barra compacta e fundo da folha, só no celular */
  var barraSel = document.createElement('div'); barraSel.className = 'sel-barra'; barraSel.id = 'sel-barra';
  barraSel.innerHTML = '<div class="sb-txt"><b></b><span></span></div><button type="button" class="btn btn-ouro sb-abrir">Ver tudo</button>';
  var fundo = document.createElement('div'); fundo.className = 'painel-fundo';
  document.body.appendChild(barraSel); document.body.appendChild(fundo);

  function abrir() { aberto = true; folha.classList.add('aberto'); fundo.classList.add('on'); var f = $('.p-fechar', painel); if (f) f.focus({ preventScroll: true }); }
  function fechar() { aberto = false; folha.classList.remove('aberto'); fundo.classList.remove('on'); var b = $('.sb-abrir', barraSel); if (b && celular.matches && sel.length) b.focus({ preventScroll: true }); }
  $('.sb-abrir', barraSel).onclick = abrir;
  $('.p-fechar', painel).onclick = fechar;
  fundo.onclick = fechar;
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && aberto) fechar(); });
  celular.addEventListener && celular.addEventListener('change', function () { if (!celular.matches) fechar(); });

  function nomeCompleto(s) { return s.reg.nome + (s.v === 'b' ? ' (costas)' : ''); }
  function mensagem() {
    var l = ['Olá! Vim pelo site da IKIRO e marquei no corpo:'];
    sel.forEach(function (s) { l.push('• ' + nomeCompleto(s) + ': ' + s.reg.s.join(', ')); });
    if (queixas.length) l.push('Ênfase: ' + queixas.map(function (k) { return QUEIXAS.filter(function (q) { return q[0] === k; })[0][1].toLowerCase(); }).join(', '));
    var t = ta.value.trim(); if (t) l.push('Em minhas palavras: ' + t);
    l.push('Podemos agendar?');
    return l.join('\n');
  }
  function atualizarLinks() {
    elWa.href = wa(mensagem());
  }

  function pintar(novaChave) {
    $$('.ponto').forEach(function (b) { b.setAttribute('aria-pressed', String(indice(b.closest('.vista').getAttribute('data-v'), b.getAttribute('data-r')) > -1)); });
    $$('.hl').forEach(function (h) { h.classList.toggle('on', indice(h.closest('.vista').getAttribute('data-v'), h.getAttribute('data-r')) > -1); });
    elLista.innerHTML = '';
    sel.forEach(function (s) {
      var li = document.createElement('li'); li.className = 'sel-it' + (s.v + ':' + s.id === novaChave ? ' nova' : '');
      li.innerHTML = '<b></b><p class="ben"></p><ul class="ind"></ul><button type="button" class="tirar"><span aria-hidden="true">×</span></button>';
      $('b', li).textContent = nomeCompleto(s); $('.ben', li).textContent = s.reg.txt;
      s.reg.s.forEach(function (n) { var c = document.createElement('li'); c.textContent = n; $('.ind', li).appendChild(c); });
      var t = $('.tirar', li); t.setAttribute('aria-label', 'Tirar ' + nomeCompleto(s)); t.onclick = function () { alternar(s.v, s.id); };
      elLista.appendChild(li);
    });
    var n = sel.length, tem = n > 0;
    elTit.textContent = tem ? (n === 1 ? '1 região escolhida' : n + ' regiões escolhidas') : 'Escolha um ponto';
    elSub.hidden = tem;
    elEnf.hidden = !tem; elWa.hidden = !tem; elMonte.hidden = !tem; elLimpar.hidden = !tem;
    atualizarLinks();
    /* barra compacta: mostra na hora o benefício da última região tocada */
    var ult = sel[sel.length - 1];
    barraSel.classList.toggle('on', tem && corpoVisivel);
    if (ult) { $('b', barraSel).textContent = elTit.textContent; $('span', barraSel).textContent = sel.slice().reverse().map(nomeCompleto).join(', '); }
    $$('input[name="regiao"]').forEach(function (c) { var p = c.value.split(':'); c.checked = indice(p[0], p[1]) > -1; });
    if (form) somar();
    if (!tem && aberto) fechar();
  }
  function alternar(v, id) {
    var reg = achar(v, id); if (!reg) return;
    var i = indice(v, id);
    if (i > -1) { sel.splice(i, 1); pintar(); }
    else { sel.push({ v: v, id: id, reg: reg }); contar('r_' + id, true); pintar(v + ':' + id); }
  }
  elLimpar.onclick = function () { sel = []; queixas = []; $$('.q-chip').forEach(function (c) { c.setAttribute('aria-pressed', 'false'); }); ta.value = ''; pintar(); };
  elWa.addEventListener('click', function () { contar('cta_corpo'); });
  elMonte.onclick = function () {
    if (!sel.length) return;
    sel.forEach(function (s) {
      var c = $('#form input[value="' + s.reg.s[0] + '"]');
      if (c) { c.checked = true; if (c.name === 'outra') $('#outras').open = true; }
    });
    somar();
    fechar();
  };

  /* ditado por voz, quando o navegador permite */
  var SR = window.SpeechRecognition || window.webkitSpeechRecognition, mic = $('#mic'), micSt = $('#mic-st');
  if (SR) {
    mic.hidden = false;
    var rec = null, ouvindo = false;
    mic.onclick = function () {
      if (ouvindo && rec) { rec.stop(); return; }
      try { rec = new SR(); } catch (e) { return; }
      rec.lang = 'pt-BR'; rec.interimResults = true; rec.continuous = false;
      var base = ta.value.trim();
      rec.onresult = function (e) { var t = ''; for (var i = 0; i < e.results.length; i++) t += e.results[i][0].transcript; ta.value = ((base ? base + ' ' : '') + t).slice(0, 240); atualizarLinks(); };
      rec.onstart = function () { ouvindo = true; mic.setAttribute('aria-pressed', 'true'); micSt.textContent = 'Ouvindo. Toque de novo para parar.'; };
      rec.onend = function () { ouvindo = false; mic.setAttribute('aria-pressed', 'false'); if (/^Ouvindo/.test(micSt.textContent)) micSt.textContent = ''; };
      rec.onerror = function () { micSt.textContent = 'Não consegui ouvir agora. Você pode digitar.'; };
      try { rec.start(); } catch (e) { micSt.textContent = 'Não consegui ouvir agora. Você pode digitar.'; }
    };
  }
  pintar();

  $$('.seg button').forEach(function (b) {
    b.addEventListener('click', function () {
      var v = b.getAttribute('data-vista'); if (v === vistaAtual) return;
      vistaAtual = v;
      $$('.seg button').forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); });
      $$('.vista').forEach(function (s) { s.classList.toggle('off', s.getAttribute('data-v') !== v); });
    });
  });
  /* ---------- formulário: combo por pilares, total e confirmação ---------- */
  /* preço por quantidade de técnicas dos pilares (informado pela clínica) */
  var PRECOS = { 2: 200, 3: 230, 4: 250 };
  var VOUCHER = { 2: 'Day Spa Simples', 3: 'Day Spa Premium', 4: 'Day Spa Ultra Premium' };
  /* valor agregado por item: preencha em reais para somar ao total; sem valor, aparece "a confirmar" */
  var VALOR_ITEM = { 'Pedras quentes': null, 'Velas quentes': null, 'Chá quente no final': null };
  var form = $('#form'), conf = $('#conf');
  /* regiões do formulário: a mesma seleção do mapa do corpo */
  ['f', 'b'].forEach(function (v) {
    R[v].forEach(function (r) {
      var l = document.createElement('label'), c = document.createElement('input'), s = document.createElement('span');
      c.type = 'checkbox'; c.name = 'regiao'; c.value = v + ':' + r.id; c.autocomplete = 'off'; c.checked = indice(v, r.id) > -1;
      c.setAttribute('aria-label', r.nome + (v === 'b' ? ' (costas)' : ''));
      c.addEventListener('change', function () { alternar(v, r.id); });
      s.textContent = r.nome; l.appendChild(c); l.appendChild(s); $('#reg-' + v).appendChild(l);
    });
  });
  function contagem() { var n = sel.length; return n === 0 ? 'Nenhuma região escolhida' : n === 1 ? '1 região escolhida' : n + ' regiões escolhidas'; }
  var d = new Date(); $('#data').min = new Date(d - d.getTimezoneOffset() * 6e4).toISOString().slice(0, 10);
  function marcados(nome) { return $$('input[name="' + nome + '"]:checked', form).map(function (i) { return i.value; }); }
  function combo() {
    var tec = marcados('tec'), outros = marcados('extra').concat(marcados('outra')), n = tec.length;
    var soma = 0, pendente = [];
    outros.forEach(function (x) { if (typeof VALOR_ITEM[x] === 'number') soma += VALOR_ITEM[x]; else pendente.push(x); });
    var base = PRECOS[n] || null, total;
    if (!n && !outros.length) total = 'Escolha acima';
    else if (base) total = 'R$ ' + (base + soma) + (pendente.length ? ' + itens a confirmar' : '');
    else total = 'Valor a confirmar';
    var qtd = n === 0 ? (outros.length ? 'Itens escolhidos: ' + outros.length : 'Nenhuma técnica escolhida') : n === 1 ? '1 técnica: escolha mais 1 para o combo' : n + ' técnicas' + (n > 4 ? ' (acima do combo)' : '');
    return { tec: tec, outros: outros, n: n, total: total, qtd: qtd, voucher: marcados('voucher').length > 0 };
  }
  function somar() {
    var c = combo();
    $('#total-n').textContent = c.qtd; $('#total-v').textContent = c.total;
    $('#total-r').textContent = $('#reg-n').textContent = contagem();
    $$('#precos li').forEach(function (li) { li.classList.toggle('on', +li.getAttribute('data-n') === c.n); });
    $$('.marcar', form).forEach(function (b) {
      var todos = $$('input', b.parentNode).every(function (i) { return i.checked; });
      b.textContent = todos ? 'Desmarcar a combinação' : 'Marcar a combinação';
    });
  }
  $$('.marcar', form).forEach(function (b) {
    b.addEventListener('click', function () {
      var l = $$('input', b.parentNode), todos = l.every(function (i) { return i.checked; });
      l.forEach(function (i) { i.checked = !todos; }); somar();
    });
  });
  form.addEventListener('change', somar);
  somar();
  var mensagemSessao = '';
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var f = new FormData(form), dt = f.get('data'), c = combo(), quem = f.get('quem');
    var linhas = [
      ['Técnicas', c.tec.length ? c.tec.join(', ') : 'Quero uma indicação'],
      c.outros.length ? ['Também quero', c.outros.join(', ')] : null,
      c.voucher ? ['Voucher presente', VOUCHER[c.n] || 'personalizado'] : null,
      sel.length ? ['Regiões (' + sel.length + ')', sel.map(nomeCompleto).join(', ')] : ['Região em foco', 'Corpo todo'], ['Quem vem', quem], ['Período', f.get('per')],
      dt ? ['Data', dt.split('-').reverse().join('/')] : null
    ].filter(Boolean);
    var total = c.total === 'Escolha acima' ? 'Valor a confirmar' : c.total;
    var obs = quem === 'Só eu' ? '' : 'Valor para 1 pessoa. Para mais pessoas, a equipe confirma o total.';
    mensagemSessao = 'Olá! Montei minha sessão pelo site:\n' + linhas.map(function (l) { return '• ' + l[0] + ': ' + l[1]; }).join('\n') +
      '\n• Total mostrado no site: ' + total + (obs ? ' (por pessoa)' : '') + '\nPodemos agendar?';
    var ul = $('#conf-l'); ul.innerHTML = '';
    linhas.forEach(function (l) { var li = document.createElement('li'), b = document.createElement('b'); b.textContent = l[0]; li.appendChild(b); li.appendChild(document.createTextNode(l[1])); ul.appendChild(li); });
    $('#conf-v').textContent = 'Total: ' + total; $('#conf-o').textContent = obs;
    if (conf.showModal) conf.showModal(); else if (confirm('Total: ' + total + '. Enviar no WhatsApp?')) location.href = wa(mensagemSessao);
  });
  $('#conf-ok').addEventListener('click', function () { conf.close(); location.href = wa(mensagemSessao); });
  $('#conf-volta').addEventListener('click', function () { conf.close(); });
  /* Agendar no fim da página: abre o resumo do combo antes do WhatsApp */
  $('#agendar-fim').addEventListener('click', function () { if (form.requestSubmit) form.requestSubmit(); else $('#form [type=submit]').click(); });
  /* o botão flutuante não cobre o total nem o botão do formulário */
  if ('IntersectionObserver' in window) new IntersectionObserver(function (l) { $('#wa').classList.toggle('off', l[0].isIntersecting); }, { rootMargin: '-30% 0px -10% 0px' }).observe(form);

  /* ---------- vértebras da marca, antes de cada título ---------- */
  $$('.vertebras').forEach(function (v) {
    [22, 28, 34, 28, 22].forEach(function (w, i) { var s = document.createElement('span'); s.style.width = w + 'px'; s.style.transitionDelay = (i * 90) + 'ms'; v.appendChild(s); });
  });

  /* ---------- barra do topo, progresso, entrada dos elementos ---------- */
  var barra = $('#topo-barra'), prog = $('#progresso'), ultimo = scrollY, ticking = false;
  function aoRolar() {
    var y = scrollY, max = document.documentElement.scrollHeight - innerHeight;
    prog.style.transform = 'scaleX(' + (max > 0 ? Math.min(1, y / max) : 0) + ')';
    if (Math.abs(y - ultimo) > 6) { barra.classList.toggle('off', y > ultimo && y > 90); ultimo = y; }
    ticking = false;
  }
  addEventListener('scroll', function () { if (!ticking) { ticking = true; requestAnimationFrame(aoRolar); } }, { passive: true });
  barra.addEventListener('focusin', function () { barra.classList.remove('off'); });
  aoRolar();

  /* escalonamento dentro de listas */
  ['.grupos', '.chips', '.titulo'].forEach(function (s) { $$(s).forEach(function (box) { $$(':scope > .rv, :scope > li', box).forEach(function (n, i) { n.style.setProperty('--d', (i * 0.09) + 's'); }); }); });
  $$('.grupo .chips li, .galeria figure, .cartas blockquote').forEach(function (n, i, all) { n.classList.add('rv'); n.style.setProperty('--d', ((i % 6) * 0.08) + 's'); });

  if ('IntersectionObserver' in window && !calmo) {
    var io = new IntersectionObserver(function (list) {
      list.forEach(function (e) { if (e.isIntersecting) { var t = e.target; t.classList.add('in'); io.unobserve(t); setTimeout(function () { t.style.removeProperty('--d'); }, 1500); } });
    }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
    $$('.rv').forEach(function (n) { io.observe(n); });
  } else {
    $$('.rv').forEach(function (n) { n.classList.add('in'); });
  }

  /* o botão de WhatsApp some enquanto o painel do corpo já traz o próprio botão */
  var botao = $('#wa');
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(function (l) { corpoVisivel = l[0].intersectionRatio > 0.04; botao.classList.toggle('off', corpoVisivel); barraSel.classList.toggle('on', sel.length > 0 && corpoVisivel); if (!corpoVisivel && aberto) fechar(); }, { threshold: [0, 0.2] }).observe($('#corpo'));
  }

  /* ---------- carrossel de vídeos: um toca por vez, pausa ao sair da tela ---------- */
  var cards = $$('.vid'), trilho = $('#carrossel'), bolas = $('#pontos-v'), vendoVideos = false;
  cards.forEach(function (card, i) {
    var v = $('video', card);
    $('.vid-play', card).addEventListener('click', function () {
      card.classList.add('tocou'); v.controls = true;
      var p = v.play(); if (p && p.catch) p.catch(function () { card.classList.remove('tocou'); v.controls = false; });
    });
    v.addEventListener('play', function () { cards.forEach(function (o) { if (o !== card) $('video', o).pause(); }); });
    v.addEventListener('ended', function () { card.classList.remove('tocou'); v.controls = false; v.load(); });
    var b = document.createElement('button'); b.type = 'button'; b.setAttribute('aria-label', 'Ver vídeo ' + (i + 1));
    b.setAttribute('aria-current', String(i === 0));
    b.onclick = function () { trilho.scrollTo({ left: card.offsetLeft - cards[0].offsetLeft, behavior: calmo ? 'auto' : 'smooth' }); };
    bolas.appendChild(b);
  });
  if ('IntersectionObserver' in window) {
    var vio = new IntersectionObserver(function (l) {
      l.forEach(function (e) {
        var i = cards.indexOf(e.target);
        if (e.intersectionRatio < 0.5) $('video', e.target).pause();
        else if (bolas.children[i]) [].forEach.call(bolas.children, function (x, n) { x.setAttribute('aria-current', String(n === i)); });
      });
    }, { threshold: [0, 0.5, 0.9] });
    cards.forEach(function (c) { vio.observe(c); });
    /* o botão flutuante não cobre os controles do vídeo */
    new IntersectionObserver(function (l) { vendoVideos = l[0].isIntersecting; $('#wa').classList.toggle('off', vendoVideos); }, { rootMargin: '-35% 0px -35% 0px' }).observe(trilho);
  }

  /* leve movimento da foto de abertura (só transform) */
  var foto = $('.hero-foto img');
  if (!calmo && foto) {
    var rolando = false;
    addEventListener('scroll', function () {
      if (rolando || scrollY > innerHeight) return; rolando = true;
      requestAnimationFrame(function () { foto.style.transform = 'translate3d(0,' + (scrollY * 0.12) + 'px,0) scale(' + (1 + scrollY * 0.0002) + ')'; rolando = false; });
    }, { passive: true });
  }
})();
