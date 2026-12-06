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
  var TECNICAS = ['Quero uma indicação', 'Massagem desportiva', 'Liberação miofascial', 'Massagem terapêutica', 'Massagem relaxante', 'Quiropraxia japonesa (Seitai)', 'Acupuntura', 'Ventosaterapia', 'Shiatsu', 'Pedras quentes', 'Velas quentes', 'Reflexologia', 'Drenagem linfática', 'Massagem modeladora', 'Lipo HD manual', 'Massagem capilar', 'Massagem facial', 'Head spa premium', 'Bota de compressão', 'Voucher presente: 2 técnicas', 'Voucher presente: 3 técnicas', 'Voucher presente: 4 técnicas'];
  /* pontos em pixels da ilustração anatômica; OFF recorta cada vista (720 x 1285) */
  var OFF = { f: [25, 30], b: [830, 30] }, LW = 720, LH = 1285;
  var R = {
    f: [
      { id: 'cabeca', nome: 'Cabeça e rosto', pts: [[387, 125]], r: [55, 70], txt: 'Para desacelerar a cabeça e o rosto.', s: ['Massagem capilar', 'Massagem facial'] },
      { id: 'pescoco', nome: 'Pescoço', pts: [[387, 238]], r: [38, 30], txt: 'Tensão de telas e de rotina.', s: ['Massagem terapêutica', 'Liberação miofascial'] },
      { id: 'ombros', nome: 'Ombros', pts: [[262, 305], [512, 305]], r: [55, 42], txt: 'Peso que o dia ou o treino deixam.', s: ['Liberação miofascial', 'Ventosaterapia'] },
      { id: 'peito', nome: 'Peito', pts: [[387, 345]], r: [90, 50], txt: 'Postura fechada e respiração presa.', s: ['Massagem terapêutica', 'Shiatsu'] },
      { id: 'bracos', nome: 'Braços', pts: [[200, 450], [575, 450]], r: [34, 80], txt: 'Para quem treina ou usa muito as mãos.', s: ['Massagem desportiva', 'Liberação miofascial'] },
      { id: 'abdomen', nome: 'Abdômen', pts: [[387, 515]], r: [62, 75], txt: 'Contorno e conforto na região.', s: ['Massagem modeladora', 'Lipo HD manual', 'Desconforto abdominal', 'Gases e inchaço', 'Gordura localizada', 'Retenção de líquidos'] },
      { id: 'quadril', nome: 'Quadril', pts: [[387, 650]], r: [100, 42], txt: 'Quadril travado pede ajuste e alívio.', s: ['Quiropraxia japonesa (Seitai)', 'Massagem terapêutica'] },
      { id: 'coxas', nome: 'Coxas', pts: [[318, 770], [458, 770]], r: [45, 100], txt: 'Cuidado para quem corre, treina ou fica em pé.', s: ['Massagem desportiva', 'Drenagem linfática'] },
      { id: 'joelhos', nome: 'Joelhos', pts: [[335, 928], [440, 928]], r: [36, 34], txt: 'Apoio para quem se movimenta muito.', s: ['Liberação miofascial', 'Acupuntura'] },
      { id: 'pernas', nome: 'Pernas', pts: [[322, 1035], [452, 1035]], r: [34, 65], txt: 'Pernas cansadas no fim do dia.', s: ['Drenagem linfática', 'Massagem relaxante'] },
      { id: 'pes', nome: 'Pés', pts: [[330, 1250], [445, 1250]], r: [38, 28], txt: 'Pés que carregam o dia inteiro.', s: ['Reflexologia', 'Massagem relaxante', 'Escalda-pés'] }
    ],
    b: [
      { id: 'cervical', nome: 'Cervical', pts: [[1190, 225]], r: [42, 42], txt: 'Nuca rígida depois de horas na mesma posição.', s: ['Massagem terapêutica', 'Ventosaterapia'] },
      { id: 'ombros-b', nome: 'Ombros', pts: [[1085, 335], [1295, 335]], r: [55, 45], txt: 'Peso que o dia ou o treino deixam.', s: ['Liberação miofascial', 'Ventosaterapia'] },
      { id: 'costas', nome: 'Costas altas', pts: [[1190, 430]], r: [95, 60], txt: 'Costas carregadas pelo trabalho ou treino.', s: ['Massagem desportiva', 'Ventosaterapia'] },
      { id: 'bracos-b', nome: 'Braços', pts: [[1030, 480], [1350, 480]], r: [34, 80], txt: 'Para quem treina ou usa muito as mãos.', s: ['Massagem desportiva', 'Liberação miofascial'] },
      { id: 'lombar', nome: 'Lombar', pts: [[1190, 585]], r: [75, 42], txt: 'Para quem passa horas sentado ou em pé.', s: ['Quiropraxia japonesa (Seitai)', 'Massagem terapêutica', 'Acupuntura'] },
      { id: 'gluteos', nome: 'Glúteos', pts: [[1130, 650], [1250, 650]], r: [52, 45], txt: 'Contorno e alívio na base da coluna.', s: ['Massagem modeladora', 'Lipo HD manual'] },
      { id: 'coxas-b', nome: 'Parte de trás das coxas', pts: [[1135, 800], [1245, 800]], r: [34, 85], txt: 'Parte de trás pesada depois do treino.', s: ['Massagem desportiva', 'Liberação miofascial'] },
      { id: 'panturrilhas', nome: 'Panturrilhas', pts: [[1130, 1015], [1245, 1015]], r: [34, 60], txt: 'Cansaço e peso nas pernas.', s: ['Drenagem linfática', 'Massagem desportiva'] },
      { id: 'pes-b', nome: 'Pés', pts: [[1155, 1255], [1228, 1255]], r: [34, 28], txt: 'Pés que carregam o dia inteiro.', s: ['Reflexologia', 'Massagem relaxante', 'Escalda-pés'] }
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
    var im = new Image(); im.alt = ''; im.decoding = 'async'; im.src = 'img/anatomia.svg';
    im.style.width = (1538 / LW * 100) + '%'; im.style.left = (-OFF[v][0] / LW * 100) + '%'; im.style.top = (-OFF[v][1] / LH * 100) + '%';
    anat.appendChild(im); box.appendChild(anat);
    var svg = el('svg', { viewBox: '0 0 ' + LW + ' ' + LH, 'aria-hidden': 'true', focusable: 'false' });
    brilhos(svg, v);
    box.appendChild(svg);
    R[v].forEach(function (reg) {
      reg.pts.forEach(function (p) {
        var b = document.createElement('button');
        b.type = 'button'; b.className = 'ponto'; b.setAttribute('data-r', reg.id); b.setAttribute('aria-pressed', 'false');
        b.setAttribute('aria-label', reg.nome + (v === 'b' ? ', costas' : ''));
        b.style.left = ((p[0] - OFF[v][0]) / LW * 100) + '%'; b.style.top = ((p[1] - OFF[v][1]) / LH * 100) + '%';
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
