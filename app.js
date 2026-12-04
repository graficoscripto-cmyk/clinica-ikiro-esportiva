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
  var TECNICAS = ['Quero uma indicação', 'Massagem desportiva', 'Liberação miofascial', 'Massagem terapêutica', 'Massagem relaxante', 'Quiropraxia japonesa (Seitai)', 'Acupuntura', 'Ventosaterapia', 'Shiatsu', 'Pedras quentes', 'Velas quentes', 'Reflexologia', 'Drenagem linfática', 'Massagem modeladora', 'Lipo HD manual', 'Massagem capilar', 'Massagem facial'];
  var R = {
    f: [
      { id: 'cabeca', nome: 'Cabeça e rosto', pts: [[110, 30]], r: [26, 30], txt: 'Para desacelerar a cabeça e o rosto.', s: ['Massagem capilar', 'Massagem facial'] },
      { id: 'pescoco', nome: 'Pescoço', pts: [[110, 76]], r: [16, 14], txt: 'Tensão de telas e de rotina.', s: ['Massagem terapêutica', 'Liberação miofascial'] },
      { id: 'ombros', nome: 'Ombros', pts: [[70, 98], [150, 98]], r: [22, 16], txt: 'Peso que o dia ou o treino deixam.', s: ['Liberação miofascial', 'Ventosaterapia'] },
      { id: 'peito', nome: 'Peito', pts: [[110, 122]], r: [30, 20], txt: 'Postura fechada e respiração presa.', s: ['Massagem terapêutica', 'Shiatsu'] },
      { id: 'bracos', nome: 'Braços', pts: [[54, 152], [166, 152]], r: [14, 34], txt: 'Para quem treina ou usa muito as mãos.', s: ['Massagem desportiva', 'Liberação miofascial'] },
      { id: 'abdomen', nome: 'Abdômen', pts: [[110, 170]], r: [26, 24], txt: 'Contorno e conforto na região.', s: ['Massagem modeladora', 'Lipo HD manual'] },
      { id: 'quadril', nome: 'Quadril', pts: [[110, 238]], r: [34, 20], txt: 'Quadril travado pede ajuste e alívio.', s: ['Quiropraxia japonesa (Seitai)', 'Massagem terapêutica'] },
      { id: 'coxas', nome: 'Coxas', pts: [[88, 316], [132, 316]], r: [18, 40], txt: 'Cuidado para quem corre, treina ou fica em pé.', s: ['Massagem desportiva', 'Drenagem linfática'] },
      { id: 'joelhos', nome: 'Joelhos', pts: [[88, 364], [132, 364]], r: [16, 14], txt: 'Apoio para quem se movimenta muito.', s: ['Liberação miofascial', 'Acupuntura'] },
      { id: 'pernas', nome: 'Pernas', pts: [[90, 412], [130, 412]], r: [14, 30], txt: 'Pernas cansadas no fim do dia.', s: ['Drenagem linfática', 'Massagem relaxante'] },
      { id: 'pes', nome: 'Pés', pts: [[88, 472], [132, 472]], r: [16, 10], txt: 'Pés que carregam o dia inteiro.', s: ['Reflexologia', 'Massagem relaxante'] }
    ],
    b: [
      { id: 'cervical', nome: 'Cervical', pts: [[110, 76]], r: [16, 16], txt: 'Nuca rígida depois de horas na mesma posição.', s: ['Massagem terapêutica', 'Ventosaterapia'] },
      { id: 'ombros-b', nome: 'Ombros', pts: [[70, 100], [150, 100]], r: [22, 16], txt: 'Peso que o dia ou o treino deixam.', s: ['Liberação miofascial', 'Ventosaterapia'] },
      { id: 'costas', nome: 'Costas altas', pts: [[110, 130]], r: [34, 24], txt: 'Costas carregadas pelo trabalho ou treino.', s: ['Massagem desportiva', 'Ventosaterapia'] },
      { id: 'bracos-b', nome: 'Braços', pts: [[54, 152], [166, 152]], r: [14, 34], txt: 'Para quem treina ou usa muito as mãos.', s: ['Massagem desportiva', 'Liberação miofascial'] },
      { id: 'lombar', nome: 'Lombar', pts: [[110, 188]], r: [30, 20], txt: 'Para quem passa horas sentado ou em pé.', s: ['Quiropraxia japonesa (Seitai)', 'Massagem terapêutica', 'Acupuntura'] },
      { id: 'gluteos', nome: 'Glúteos', pts: [[88, 246], [132, 246]], r: [20, 18], txt: 'Contorno e alívio na base da coluna.', s: ['Massagem modeladora', 'Lipo HD manual'] },
      { id: 'coxas-b', nome: 'Parte de trás das coxas', pts: [[88, 322], [132, 322]], r: [18, 38], txt: 'Parte de trás pesada depois do treino.', s: ['Massagem desportiva', 'Liberação miofascial'] },
      { id: 'panturrilhas', nome: 'Panturrilhas', pts: [[90, 410], [130, 410]], r: [14, 34], txt: 'Cansaço e peso nas pernas.', s: ['Drenagem linfática', 'Massagem desportiva'] },
      { id: 'pes-b', nome: 'Pés', pts: [[88, 472], [132, 472]], r: [16, 10], txt: 'Pés que carregam o dia inteiro.', s: ['Reflexologia', 'Massagem relaxante'] }
    ]
  };

  /* ---------- desenho do corpo (SVG próprio) ---------- */
  function el(tag, attrs, parent) {
    var n = document.createElementNS(NS, tag);
    for (var k in attrs) n.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(n);
    return n;
  }
  function limb(g, d, w) {
    el('path', { d: d, 'class': 'limb-o', 'stroke-width': w + 2.4 }, g);
    el('path', { d: d, 'class': 'limb-f', 'stroke-width': w }, g);
  }
  function mirror(d) {
    return d.replace(/(-?\d+(?:\.\d+)?)\s+(-?\d+(?:\.\d+)?)/g, function (m, x, y) { return (220 - parseFloat(x)) + ' ' + y; });
  }
  function silhueta(svg, vista) {
    var defs = el('defs', {}, svg);
    var g1 = el('linearGradient', { id: 'ouroG' + vista, x1: 0, y1: 0, x2: 1, y2: 1 }, defs);
    el('stop', { offset: 0, 'stop-color': '#f6df8e' }, g1); el('stop', { offset: 1, 'stop-color': '#c9951a' }, g1);
    var g2 = el('radialGradient', { id: 'brilho' + vista }, defs);
    el('stop', { offset: 0, 'stop-color': '#f0cd6a', 'stop-opacity': .75 }, g2); el('stop', { offset: 1, 'stop-color': '#f0cd6a', 'stop-opacity': 0 }, g2);
    var g = el('g', {}, svg);
    /* braços e pernas (fundo), depois tronco, pescoço e cabeça */
    limb(g, 'M70 96 L54 168 L44 238', 19); limb(g, mirror('M70 96 L54 168 L44 238'), 19);
    el('ellipse', { cx: 42, cy: 258, rx: 9, ry: 15, 'class': 'sil' }, g); el('ellipse', { cx: 178, cy: 258, rx: 9, ry: 15, 'class': 'sil' }, g);
    limb(g, 'M90 262 L88 362', 34); limb(g, mirror('M90 262 L88 362'), 34);
    limb(g, 'M88 366 L90 452', 25); limb(g, mirror('M88 366 L90 452'), 25);
    el('ellipse', { cx: 88, cy: 474, rx: 17, ry: 9, 'class': 'sil' }, g); el('ellipse', { cx: 132, cy: 474, rx: 17, ry: 9, 'class': 'sil' }, g);
    limb(g, 'M110 60 L110 82', 24);
    el('path', { 'class': 'sil', d: 'M72 90 Q110 76 148 90 Q147 130 141 160 Q135 188 136 208 Q150 228 147 264 L73 264 Q70 228 84 208 Q85 188 79 160 Q73 130 72 90 Z' }, g);
    el('ellipse', { cx: 110, cy: 36, rx: 21, ry: 26, 'class': 'sil' }, g);
    var d = [];
    if (vista === 'f') {
      d = ['M88 98 Q100 103 110 100 Q120 103 132 98', 'M110 104 L110 156', 'M95 124 Q110 136 125 124', 'M96 158 H124', 'M97 176 H123', 'M98 194 H122', 'M84 134 Q110 148 136 134'];
      d.forEach(function (p) { el('path', { d: p, 'class': 'det' }, g); });
      el('circle', { cx: 110, cy: 208, r: 2.4, 'class': 'det' }, g);
    } else {
      d = ['M84 106 Q96 102 104 120 Q98 142 84 134 Z', mirror('M84 106 Q96 102 104 120 Q98 142 84 134 Z'), 'M96 230 L110 262 L124 230 Z'];
      d.forEach(function (p) { el('path', { d: p, 'class': 'det' }, g); });
      for (var i = 0; i < 19; i++) {
        var w = 9 + Math.sin(i / 18 * Math.PI) * 7;
        el('rect', { x: 110 - w / 2, y: 80 + i * 8.6, width: w, height: 5.2, rx: 2.6, 'class': 'vert', style: 'animation-delay:' + (i * 90) + 'ms', fill: 'url(#ouroG' + vista + ')' }, g);
      }
    }
    var hl = el('g', {}, svg);
    R[vista].forEach(function (reg) {
      reg.pts.forEach(function (p) {
        el('ellipse', { cx: p[0], cy: p[1], rx: reg.r[0] * 1.3, ry: reg.r[1] * 1.3, 'class': 'hl', 'data-r': reg.id, fill: 'url(#brilho' + vista + ')' }, hl);
      });
    });
  }

  var figura = $('#figura'), painel = $('#painel-in'), folha = $('#painel'), vistaAtual = 'f', selecionada = null, corpoVisivel = false, alto = false;
  var celular = matchMedia('(max-width: 899px)');
  ['f', 'b'].forEach(function (v) {
    var box = document.createElement('div');
    box.className = 'vista' + (v === 'f' ? '' : ' off');
    box.setAttribute('data-v', v);
    var svg = el('svg', { viewBox: '0 0 220 500', 'aria-hidden': 'true', focusable: 'false' });
    silhueta(svg, v);
    box.appendChild(svg);
    R[v].forEach(function (reg) {
      reg.pts.forEach(function (p) {
        var b = document.createElement('button');
        b.type = 'button'; b.className = 'ponto'; b.setAttribute('data-r', reg.id); b.setAttribute('aria-pressed', 'false');
        b.setAttribute('aria-label', reg.nome + (v === 'b' ? ', costas' : ''));
        b.style.left = (p[0] / 220 * 100) + '%'; b.style.top = (p[1] / 500 * 100) + '%';
        b.appendChild(document.createElement('i'));
        b.addEventListener('click', function () { escolher(v, reg.id, true); });
        box.appendChild(b);
      });
    });
    figura.appendChild(box);
  });

  function limpar() {
    selecionada = null; $$('.hl').forEach(function (h) { h.classList.remove('on'); }); $$('.ponto').forEach(function (p) { p.setAttribute('aria-pressed', 'false'); });
    painel.innerHTML = '<p class="p-tag">Seu corpo</p><h3>Escolha um ponto</h3><p class="p-txt">Toque em um ponto dourado.</p>';
    painel.classList.remove('troca'); void painel.offsetWidth; painel.classList.add('troca');
    acomodar();
  }
  /* no celular a folha só aparece com uma região escolhida e vai para o lado oposto ao ponto, para não cobri-lo */
  function acomodar(novo) {
    folha.classList.toggle('ativo', !!selecionada && corpoVisivel);
    if (novo && celular.matches) {
      var b = $('.ponto[aria-pressed=true]', figura.querySelector('.vista:not(.off)'));
      if (b) { var r = b.getBoundingClientRect(), c = r.top + r.height / 2; if (c > innerHeight * 0.42 || c < 70) scrollBy({ top: c - innerHeight * 0.26, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }); }
    }
  }
  function achar(v, id) { return R[v].filter(function (r) { return r.id === id; })[0]; }
  function escolher(v, id) {
    var reg = achar(v, id); if (!reg) return;
    selecionada = { v: v, id: id };
    $$('.ponto').forEach(function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-r') === id && b.closest('.vista').getAttribute('data-v') === v)); });
    $$('.hl').forEach(function (h) { h.classList.toggle('on', h.getAttribute('data-r') === id); });
    var lado = v === 'b' ? ' (costas)' : '';
    var msg = 'Olá! Vim pelo site da IKIRO. Sinto desconforto em: ' + reg.nome + lado + '. Quero saber sobre: ' + reg.s.join(', ') + '. Podemos agendar?';
    painel.innerHTML = '<p class="p-tag">Região escolhida</p><h3></h3><p class="p-txt"></p><ul class="ind"></ul>' +
      '<button type="button" class="p-fechar" aria-label="Fechar">×</button><a class="btn btn-ouro" target="_blank" rel="noopener">Agendar para esta região</a><a class="p-link" href="#monte">Montar sessão completa</a>' +
      '<p class="p-nota">A indicação final é feita na avaliação com a equipe.</p>';
    $('h3', painel).textContent = reg.nome;
    $('.p-txt', painel).textContent = reg.txt;
    reg.s.forEach(function (s) { var li = document.createElement('li'); li.textContent = s; $('.ind', painel).appendChild(li); });
    $('.btn', painel).href = wa(msg);
    $('.p-link', painel).onclick = function () { $('#tec').value = reg.s[0]; $('#zona').value = reg.nome; };
    $('.p-fechar', painel).onclick = limpar;
    painel.classList.remove('troca'); void painel.offsetWidth; painel.classList.add('troca');
    acomodar(true);
  }

  $$('.seg button').forEach(function (b) {
    b.addEventListener('click', function () {
      var v = b.getAttribute('data-vista'); if (v === vistaAtual) return;
      vistaAtual = v;
      $$('.seg button').forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); });
      $$('.vista').forEach(function (s) { s.classList.toggle('off', s.getAttribute('data-v') !== v); });
      /* a escolha acompanha o lado; se a região não existe no outro lado, o painel volta ao início */
      var igual = selecionada && R[v].filter(function (r) { return r.nome === achar(selecionada.v, selecionada.id).nome; })[0];
      if (igual) escolher(v, igual.id);
      else limpar();
    });
  });

  /* ---------- formulário ---------- */
  var tec = $('#tec'), zona = $('#zona');
  TECNICAS.forEach(function (t) { var o = document.createElement('option'); o.textContent = t; tec.appendChild(o); });
  var zonas = ['Corpo todo']; ['f', 'b'].forEach(function (v) { R[v].forEach(function (r) { if (zonas.indexOf(r.nome) < 0) zonas.push(r.nome); }); });
  zonas.forEach(function (z) { var o = document.createElement('option'); o.textContent = z; zona.appendChild(o); });
  var d = new Date(); $('#data').min = new Date(d - d.getTimezoneOffset() * 6e4).toISOString().slice(0, 10);
  $('#form').addEventListener('submit', function (e) {
    e.preventDefault();
    var f = new FormData(e.target), dt = f.get('data');
    var m = 'Olá! Montei minha sessão pelo site:\n• Técnica: ' + f.get('tec') + '\n• Região em foco: ' + f.get('zona') + '\n• Quem vem: ' + f.get('quem') + '\n• Período: ' + f.get('per') + (dt ? '\n• Data: ' + dt.split('-').reverse().join('/') : '') + '\nPodemos agendar?';
    location.href = wa(m);
  });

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
    new IntersectionObserver(function (l) { corpoVisivel = l[0].intersectionRatio > 0.04; botao.classList.toggle('off', corpoVisivel); acomodar(); }, { threshold: [0, 0.2] }).observe($('#corpo'));
    addEventListener('scroll', function () { if (selecionada && corpoVisivel) requestAnimationFrame(function () { acomodar(); }); }, { passive: true });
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
