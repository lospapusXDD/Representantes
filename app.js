(function () {
  'use strict';
  var M = window.MEMBERS || [];
  var stage = document.getElementById('stage');
  var jump = document.getElementById('jump');
  var dots = document.getElementById('dots');
  var prevBtn = document.getElementById('prev');
  var nextBtn = document.getElementById('next');
  var progress = document.getElementById('progress');
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
  var root = document.documentElement;

  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function themeVars(m) { return '--rgb:' + m.rgb + ';--rgb2:' + hexToRgb(m.accent2) + ';--accent:' + m.accent + ';--accent2:' + m.accent2 + ';'; }
  function hexToRgb(h) { var n = parseInt(h.slice(1), 16); return (n >> 16) + ',' + ((n >> 8) & 255) + ',' + (n & 255); }
  function avatar(m, cls) {
    var inner = m.avatar ? '<img src="' + esc(m.avatar) + '" alt="" width="96" height="96" loading="lazy" decoding="async">' : esc(m.initial);
    return '<span class="av ' + (cls || '') + '" style="' + themeVars(m) + '">' + inner + '</span>';
  }

  /* ── Construcción (una sola vez, sin canvas) ── */
  var introPanel = document.getElementById('intro');
  var closePanel = document.getElementById('cierre');
  var bgBox = document.querySelector('.bg');
  var driftEl = document.querySelector('.bg-drift');

  var panels = [introPanel];
  M.forEach(function (m, i) {
    var sec = document.createElement('section');
    sec.className = 'panel' + (m.rainbow ? ' is-rainbow' : '');
    sec.id = m.id; sec.dataset.theme = m.id; sec.dataset.name = m.name;
    sec.setAttribute('aria-label', m.name + ' — ' + m.hud);
    sec.style.cssText = themeVars(m);
    var portrait = m.avatar
      ? '<img src="' + esc(m.avatar) + '" alt="Avatar de Roblox de ' + esc(m.name) + '" width="420" height="420" decoding="async">'
      : '<div class="mono" aria-hidden="true">' + esc(m.initial) + '</div>';
    var term = m.terminal ? '<div class="rv term" style="--i:5">' + m.terminal.map(esc).join('<br>') + '<i></i></div>' : '';
    sec.innerHTML =
      '<div class="panel-inner"><article class="member">' +
        '<div class="portrait rv" style="--i:0">' + portrait +
          '<span class="portrait-tag">' + String(i + 1).padStart(2, '0') + ' · ' + esc(m.hud) + '</span>' +
          '<span class="portrait-emoji" aria-hidden="true">' + m.emoji + '</span></div>' +
        '<div class="info">' +
          '<p class="kicker rv" style="--i:1">' + esc(m.kicker) + '</p>' +
          '<h2 class="name' + (m.name.length > 9 ? ' long' : '') + ' rv" style="--i:2">' + esc(m.name.toUpperCase()) + '</h2>' +
          '<span class="badge rv" style="--i:3">' + esc(m.badge) + '</span>' +
          '<p class="bio rv" style="--i:4">' + esc(m.bio) + '</p>' + term +
          '<div class="m-stats rv" style="--i:6">' + m.stats.map(function (s) { return '<div class="m-stat"><b>' + esc(s[0]) + '</b><span>' + esc(s[1]) + '</span></div>'; }).join('') + '</div>' +
          '<p class="motto rv" style="--i:7">' + esc(m.motto) + '</p>' +
        '</div></article></div>';
    closePanel.parentNode.insertBefore(sec, closePanel);
    panels.push(sec);

    var layer = document.createElement('div');
    layer.className = 'bg-layer'; layer.dataset.bg = m.id; layer.style.cssText = themeVars(m);
    bgBox.insertBefore(layer, driftEl);
  });
  panels.push(closePanel);

  var N = panels.length;
  var names = panels.map(function (p) { return p.dataset.name; });
  var curColors = ['#00d4ff'].concat(M.map(function (m) { return m.accent; }), ['#00d4ff']);
  var introLayer = document.querySelector('[data-bg="intro"]');
  var closeLayer = document.querySelector('[data-bg="close"]');
  introLayer.style.cssText = '--rgb:0,212,255;--rgb2:255,210,74;';
  closeLayer.style.cssText = '--rgb:122,92,255;--rgb2:0,212,255;';
  var layers = {}; [].forEach.call(document.querySelectorAll('.bg-layer'), function (l) { layers[l.dataset.bg] = l; });

  /* quick-jump + dots + caras + plantel */
  var jumpHtml = '<button class="jump-btn no-av" type="button" data-go="0" style="--rgb:0,212,255">Inicio</button>';
  jumpHtml += M.map(function (m, i) {
    return '<button class="jump-btn" type="button" data-go="' + (i + 1) + '" style="--rgb:' + m.rgb + '">' + avatar(m) + '<span>' + esc(m.name) + '</span></button>';
  }).join('');
  jumpHtml += '<button class="jump-btn no-av" type="button" data-go="' + (N - 1) + '" style="--rgb:122,92,255">Cierre</button>';
  jump.innerHTML = jumpHtml;

  dots.innerHTML = panels.map(function (p, i) {
    return '<button class="dot" type="button" role="tab" data-go="' + i + '" aria-label="' + esc(names[i]) + '" aria-selected="false"></button>';
  }).join('');

  document.getElementById('intro-faces').innerHTML = M.map(function (m, i) {
    return '<button class="face" type="button" data-go="' + (i + 1) + '" style="--rgb:' + m.rgb + '" aria-label="Ver a ' + esc(m.name) + '">' + avatar(m) + '<span class="nm">' + esc(m.name.split(' ')[0]) + '</span></button>';
  }).join('');
  document.getElementById('roster').innerHTML = M.map(function (m, i) {
    return '<button class="rcard" type="button" data-go="' + (i + 1) + '" style="--rgb:' + m.rgb + '">' + avatar(m) + '<div><b>' + esc(m.name) + '</b><small>' + esc(m.hud.split(' · ')[0]) + '</small></div></button>';
  }).join('');

  /* ── Navegación ── */
  var current = -1;
  function goTo(i, instant) {
    i = Math.max(0, Math.min(N - 1, i));
    stage.scrollTo({ left: i * stage.clientWidth, behavior: (instant || reduce.matches) ? 'auto' : 'smooth' });
  }
  function setActive(i) {
    if (i === current) return;
    current = i;
    panels.forEach(function (p, k) { p.classList.toggle('is-active', k === i); });
    var id = panels[i].dataset.theme;
    Object.keys(layers).forEach(function (k) { layers[k].classList.toggle('on', k === id); });
    var col = curColors[i], rgb = panels[i].style.getPropertyValue('--rgb');
    root.style.setProperty('--cur', col);
    [].forEach.call(jump.children, function (b, k) {
      var on = k === i; b.setAttribute('aria-current', on ? 'true' : 'false');
      if (on) {
        var left = b.offsetLeft - (jump.clientWidth - b.offsetWidth) / 2;
        jump.scrollTo({ left: left, behavior: reduce.matches ? 'auto' : 'smooth' });
      }
    });
    [].forEach.call(dots.children, function (d, k) { d.setAttribute('aria-selected', k === i ? 'true' : 'false'); });
    prevBtn.hidden = i === 0; nextBtn.hidden = i === N - 1;
    progress.style.transform = 'scaleX(' + (i / (N - 1)) + ')';
    document.title = (i === 0 || i === N - 1 ? 'Los Papus · Representantes' : names[i] + ' · Los Papus');
    var hash = '#' + panels[i].id;
    if (location.hash !== hash) history.replaceState(null, '', hash);
    panels[i].scrollTop = 0;
  }

  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) { if (e.isIntersecting) setActive(panels.indexOf(e.target)); });
  }, { root: stage, threshold: 0.6 });
  panels.forEach(function (p) { io.observe(p); });

  document.addEventListener('click', function (e) {
    var t = e.target.closest('[data-go]');
    if (!t) return;
    e.preventDefault();
    goTo(parseInt(t.getAttribute('data-go'), 10));
  });
  prevBtn.addEventListener('click', function () { goTo(current - 1); });
  nextBtn.addEventListener('click', function () { goTo(current + 1); });

  document.addEventListener('keydown', function (e) {
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    var k = e.key;
    if (k === 'ArrowRight' || k === 'PageDown') { e.preventDefault(); goTo(current + 1); }
    else if (k === 'ArrowLeft' || k === 'PageUp') { e.preventDefault(); goTo(current - 1); }
    else if (k === 'Home') { e.preventDefault(); goTo(0); }
    else if (k === 'End') { e.preventDefault(); goTo(N - 1); }
    else if (/^[1-9]$/.test(k) && +k <= N) { goTo(+k - 1); }
  });

  /* rueda del mouse: pasa de diapositiva (si el panel no tiene scroll vertical propio) */
  var wheelLock = false;
  stage.addEventListener('wheel', function (e) {
    var p = panels[current]; if (!p) return;
    var vertical = Math.abs(e.deltaY) > Math.abs(e.deltaX);
    if (vertical && p.scrollHeight > p.clientHeight + 4) return;
    var d = vertical ? e.deltaY : e.deltaX;
    if (Math.abs(d) < 12 || wheelLock) { if (vertical) e.preventDefault(); return; }
    wheelLock = true; setTimeout(function () { wheelLock = false; }, 650);
    if (vertical) e.preventDefault();
    goTo(current + (d > 0 ? 1 : -1));
  }, { passive: false });

  window.addEventListener('resize', function () { stage.scrollTo({ left: current * stage.clientWidth, behavior: 'auto' }); });

  /* pausar animaciones con la pestaña oculta */
  document.addEventListener('visibilitychange', function () { root.classList.toggle('is-paused', document.hidden); });

  /* arranque: sin loader falso */
  var start = Math.max(0, panels.findIndex(function (p) { return '#' + p.id === location.hash; }));
  stage.scrollLeft = start * stage.clientWidth;
  setActive(start);
  panels[0].classList.toggle('is-active', start === 0);
})();
