/* SIP — interações da vitrine (sem dependências) */
(function () {
  'use strict';

  var SPR = window.SIP_SPRITES;
  var FLAVORS = window.SIP_FLAVORS.FLAVORS;
  var FOCUS = window.SIP_FLAVORS.FOCUS;
  var N = FLAVORS.length, SW = 1920, SH = 1072;
  var PARALLAX = 1;          // intensidade do movimento com o mouse (0 desliga)
  var AUTOPLAY_MS = 0;       // ex.: 6000 para trocar de sabor sozinho a cada 6 s

  var $ = function (sel, root) { return (root || document).querySelector(sel); };
  var $$ = function (sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); };
  var pct = function (v) { return (Math.round(v * 1000) / 1000) + '%'; };
  var seed = function (n) { var x = Math.sin(n * 91.7) * 43758.5453; return x - Math.floor(x); };
  var rel = function (k, a) { var r = ((k - a) % N + N) % N; return r > N / 2 ? r - N : r; };
  var esc = function (t) { return String(t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };

  // Posição de um elemento dentro do atlas (imagem com todos os recortes do sabor)
  function atlasStyle(at, b) {
    var w = b[2], h = b[3], ax = b[5], ay = b[6];
    return 'background-size:' + pct(at.aw / w * 100) + ' ' + pct(at.ah / h * 100) + ';' +
      'background-position:' + pct(w >= at.aw ? 0 : ax / (at.aw - w) * 100) + ' ' + pct(h >= at.ah ? 0 : ay / (at.ah - h) * 100) + ';';
  }
  function floatVars(s, ampMin, ampRange, durMin, durRange) {
    return '--a:' + (ampMin + s * ampRange).toFixed(1) + 'px;--r:' + (3 + s * 5).toFixed(1) + 'deg;' +
      '--dur:' + (durMin + s * durRange).toFixed(2) + 's;--delay:' + (-s * 7).toFixed(2) + 's;';
  }

  /* ---------------- Destaque ---------------- */
  var hero = $('#topo');
  var backdrops = [], slides = [], copies = [], thumbs = [];
  var current = 0;

  FLAVORS.forEach(function (fl, k) {
    var bd = document.createElement('div');
    bd.className = 'hero-backdrop st-' + fl.key;
    $('#heroBackdrops').appendChild(bd);
    backdrops.push(bd);

    var at = SPR[fl.key];
    var spritesHtml = at.s.filter(function (b) { return b[7]; }).map(function (b, j) {
      var x = b[0], y = b[1], w = b[2], h = b[3], ice = !!b[8];
      var d = Math.min(1.7, 0.35 + h / 170);
      var s = seed(k * 50 + j), s2 = seed(k * 50 + j + 17.3), s3 = seed(k * 50 + j + 41.9);
      // Itens maiores (mais "perto") se deslocam mais e são mais lentos; o gelo gira mais que frutas e grãos.
      var ax = (3 + d * 7 * s2).toFixed(1), ay = (5 + d * 9 + s * 5).toFixed(1);
      var rot = (ice ? 5 + s3 * 8 : 1.5 + s3 * 4.5).toFixed(1), sc = (0.008 + d * 0.008).toFixed(3);
      var dy = (4.4 + d * 1.8 + s * 2.6).toFixed(2), dx = (6.3 + d * 2.2 + s2 * 3.4).toFixed(2), dr = (7.1 + s3 * 5.3 + (ice ? 0 : d * 2)).toFixed(2);
      return '<div class="hero-sprite" style="left:' + pct(x / SW * 100) + ';top:' + pct(y / SH * 100) +
        ';width:' + pct(w / SW * 100) + ';height:' + pct(h / SH * 100) + ';z-index:' + (d > 1.2 ? 3 : 1) +
        ';--px:' + (-72 * d * PARALLAX).toFixed(1) + 'px;--py:' + (-52 * d * PARALLAX).toFixed(1) + 'px;--lag:' + (0.6 + d * 0.45).toFixed(2) + 's">' +
        '<div class="drift-x" style="--ax:' + ax + 'px;animation-duration:' + dx + 's;animation-delay:' + (-s2 * 11).toFixed(2) + 's">' +
        '<div class="drift-y" style="--ay:' + ay + 'px;animation-duration:' + dy + 's;animation-delay:' + (-s * 9).toFixed(2) + 's">' +
        '<div class="drift-r sp-' + fl.key + '" style="' + atlasStyle(at, b) + '--r:' + rot + 'deg;--s:' + sc + ';animation-duration:' + dr + 's;animation-delay:' + (-s3 * 13).toFixed(2) + 's"></div>' +
        '</div></div></div>';
    }).join('');

    var sl = document.createElement('div');
    sl.className = 'slide';
    sl.innerHTML = '<div class="stage"><div class="stage-img st-' + fl.key + '"></div>' + spritesHtml + '</div>';
    $('#heroSlides').appendChild(sl);
    slides.push(sl);

    var cp = document.createElement('div');
    cp.className = 'copy-item';
    cp.innerHTML =
      '<p class="copy-tag" style="color:' + fl.accent + '">' + String(k + 1).padStart(2, '0') + ' — ' + esc(fl.tag) + '</p>' +
      '<h2 class="copy-name display">' + (fl.n1 ? esc(fl.n1) + '<br>' : '') + '<em style="color:' + fl.accent + '">' + esc(fl.n2) + '</em></h2>' +
      '<p class="copy-desc">' + esc(fl.desc) + '</p>' +
      '<div class="chips">' + fl.ing.map(function (g) { return '<span class="chip">' + esc(g) + '</span>'; }).join('') + '</div>';
    $('#heroCopy').appendChild(cp);
    copies.push(cp);

    var th = document.createElement('button');
    th.type = 'button';
    th.className = 'thumb th-' + fl.key;
    th.setAttribute('aria-label', 'Ver ' + fl.full);
    th.addEventListener('click', function () { go(k); });
    $('#thumbs').appendChild(th);
    thumbs.push(th);
  });
  $('#totalNum').textContent = String(N).padStart(2, '0');

  function render(prev, animate) {
    var f = FLAVORS[current];
    document.documentElement.style.setProperty('--accent', f.accent);
    hero.style.backgroundColor = f.bg;
    slides.forEach(function (sl, k) {
      var r = rel(k, current), r0 = rel(k, prev);
      var anim = animate && Math.abs(r - r0) <= 2 && !(Math.abs(r) >= 2 && Math.abs(r0) >= 2);
      sl.style.transition = anim ? 'transform .95s var(--ease-slide)' : 'none';
      sl.style.transform = 'translate3d(' + (r * 100) + '%,0,0)';
      sl.setAttribute('aria-hidden', r === 0 ? 'false' : 'true');
      backdrops[k].classList.toggle('is-active', r === 0);
      copies[k].classList.toggle('is-active', r === 0);
      copies[k].classList.toggle('is-left', r < 0);
      copies[k].setAttribute('aria-hidden', r === 0 ? 'false' : 'true');
      thumbs[k].classList.toggle('is-active', r === 0);
      thumbs[k].setAttribute('aria-current', r === 0 ? 'true' : 'false');
    });
    $('#curNum').textContent = String(current + 1).padStart(2, '0');
    $('#progressBar').style.width = ((current + 1) / N * 100) + '%';
  }

  function go(n) {
    var i = ((n % N) + N) % N;
    if (i === current) return;
    var prev = current;
    current = i;
    render(prev, true);
  }

  $('#prevBtn').addEventListener('click', function () { go(current - 1); });
  $('#nextBtn').addEventListener('click', function () { go(current + 1); });

  // Arrastar / deslizar para trocar de sabor
  var downX = null;
  hero.addEventListener('pointerdown', function (e) { downX = e.clientX; });
  hero.addEventListener('pointerup', function (e) {
    if (downX == null) return;
    var dx = e.clientX - downX; downX = null;
    if (Math.abs(dx) > 60) go(current + (dx < 0 ? 1 : -1));
  });

  // Movimento com o mouse (parallax)
  var raf = 0;
  hero.addEventListener('mousemove', function (e) {
    var rc = hero.getBoundingClientRect();
    var mx = (e.clientX - rc.left) / rc.width * 2 - 1, my = (e.clientY - rc.top) / rc.height * 2 - 1;
    if (raf) return;
    raf = requestAnimationFrame(function () { raf = 0; hero.style.setProperty('--mx', mx.toFixed(3)); hero.style.setProperty('--my', my.toFixed(3)); });
  });

  if (AUTOPLAY_MS > 0) setInterval(function () { go(current + 1); }, AUTOPLAY_MS);
  render(0, false);

  function showFlavor(k) { go(k); window.scrollTo({ top: 0, behavior: 'smooth' }); }

  /* ---------------- Cardápio ---------------- */
  var grid = $('#menuGrid');
  function renderMenu(cat) {
    grid.innerHTML = '';
    FLAVORS.forEach(function (fl, k) {
      if (cat !== 'todos' && fl.cat !== cat) return;
      var at = SPR[fl.key], fp = (FOCUS[fl.key] || { pick: [] }).pick;
      var els = [[at.s[fp[0]], '5%', '10%'], [at.s[fp[1]], '72%', '54%']].filter(function (p) { return p[0]; }).map(function (p, j) {
        var b = p[0], sc = 0.46;
        return '<div class="card-el sprite sp-' + fl.key + '" aria-hidden="true" style="left:' + p[1] + ';top:' + p[2] +
          ';width:' + Math.round(b[2] * sc) + 'px;height:' + Math.round(b[3] * sc) + 'px;' + atlasStyle(at, b) + floatVars(seed(k * 7 + j), 5, 6, 4, 3) + '"></div>';
      }).join('');
      var card = document.createElement('article');
      card.className = 'card';
      card.style.background = 'linear-gradient(180deg,' + fl.cardBg + ' 0%,' + fl.cardBg + ' 52%,color-mix(in srgb,' + fl.cardBg + ' 45%,#0B0707) 100%)';
      card.innerHTML =
        '<div class="card-media"><div class="card-word display" aria-hidden="true">' + esc(fl.word) + '</div>' +
        '<div class="card-cup st-' + fl.key + '"></div>' + els + '</div>' +
        '<div class="card-body">' +
          '<div class="card-meta"><span class="card-label">' + esc(fl.label) + '</span><span class="card-price display">' + esc(fl.price) + '</span></div>' +
          '<h3 class="card-name display" style="color:' + fl.accent + '">' + esc(fl.full) + '</h3>' +
          '<p class="card-desc">' + esc(fl.desc) + '</p>' +
          '<div class="card-actions">' +
            '<button class="btn-outline pill" type="button">Ver em destaque</button>' +
            '<button class="btn-add pill" type="button" style="background-color:' + fl.accent + '" aria-label="Adicionar ' + esc(fl.full) + '">Adicionar' +
            '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg></button>' +
          '</div></div>';
      $('.btn-outline', card).addEventListener('click', function () { showFlavor(k); });
      grid.appendChild(card);
    });
  }
  $$('.tab').forEach(function (t) {
    t.addEventListener('click', function () {
      $$('.tab').forEach(function (o) { o.setAttribute('aria-selected', o === t ? 'true' : 'false'); });
      renderMenu(t.dataset.cat);
    });
  });
  renderMenu('todos');

  /* ---------------- Ingredientes ---------------- */
  var spots = [['30%', '40%'], ['68%', '34%'], ['52%', '70%']];
  $('#focusGrid').innerHTML = FLAVORS.map(function (fl, k) {
    var fc = FOCUS[fl.key], at = SPR[fl.key], num = String(k + 1).padStart(2, '0');
    var els = fc.pick.map(function (idx, j) {
      var b = at.s[idx]; if (!b) return '';
      var sc = Math.min(1.4, 150 / b[3]);
      return '<div class="focus-el" aria-hidden="true" style="left:' + spots[j][0] + ';top:' + spots[j][1] + ';width:' + Math.round(b[2] * sc) + 'px;height:' + Math.round(b[3] * sc) + 'px">' +
        '<div class="sprite sp-' + fl.key + '" style="' + atlasStyle(at, b) + floatVars(seed(k * 11 + j), 6, 8, 4.5, 3) + '"></div></div>';
    }).join('');
    return '<article class="focus-item">' +
      '<div class="focus-art" style="background:radial-gradient(ellipse 70% 70% at 50% 55%,color-mix(in srgb,' + fl.accent + ' 55%,' + fl.cardBg + ') 0%,' + fl.cardBg + ' 55%,#050404 100%)">' +
        '<div class="focus-num display" aria-hidden="true">' + num + '</div>' + els + '</div>' +
      '<div class="focus-copy">' +
        '<p class="focus-tag" style="color:' + fl.accent + '">' + num + ' — ' + esc(fl.full) + '</p>' +
        '<h3 class="focus-title display">' + esc(fc.title) + '</h3>' +
        '<p class="focus-text">' + esc(fc.text) + '</p>' +
        '<div class="notes">' + fc.notes.map(function (n) { return '<span class="note">' + esc(n) + '</span>'; }).join('') + '</div>' +
      '</div></article>';
  }).join('');

  /* ---------------- Faixa infinita ---------------- */
  var star = '<svg width="56" height="56" viewBox="0 0 24 24" aria-hidden="true" style="flex:none;color:{c}"><path d="M12 1.5c.6 4.9 2.6 8.3 10.5 10.5-7.9 2.2-9.9 5.6-10.5 10.5-.6-4.9-2.6-8.3-10.5-10.5C9.4 9.8 11.4 6.4 12 1.5z" fill="currentColor"/></svg>';
  $('#marquee').innerHTML = FLAVORS.concat(FLAVORS).map(function (fl, k) {
    return '<div class="mq-item"><span class="mq-word display' + (k % 2 ? ' is-outline' : '') + '"' + (k % 2 ? '' : ' style="color:' + fl.accent + '"') + '>' + esc(fl.full) + '</span>' + star.replace('{c}', fl.accent) + '</div>';
  }).join('');

  /* ---------------- Rodapé ---------------- */
  var ff = $('#footFlavors');
  FLAVORS.forEach(function (fl, k) {
    var li = document.createElement('li');
    li.innerHTML = '<button class="foot-btn foot-link" type="button">' + esc(fl.full) + '</button>';
    li.firstChild.addEventListener('click', function () { showFlavor(k); });
    ff.appendChild(li);
  });
  $('#year').textContent = new Date().getFullYear();

  /* ---------------- Barra de seções ---------------- */
  var bar = $('#sectionBar');
  var barLinks = $$('a', bar);
  function onScroll() {
    var show = hero.getBoundingClientRect().bottom < 80;
    bar.classList.toggle('is-visible', show);
    bar.setAttribute('aria-hidden', show ? 'false' : 'true');
    var sec = 'topo';
    ['cardapio', 'ingredientes', 'contato'].forEach(function (id) {
      var n = document.getElementById(id);
      if (n && n.getBoundingClientRect().top < window.innerHeight * 0.4) sec = id;
    });
    barLinks.forEach(function (a) { a.classList.toggle('is-active', a.dataset.sec === sec); });
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll);
  onScroll();
})();
