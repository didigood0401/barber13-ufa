/* 13 by Timati · Уфа, логика демо */
(function () {
  'use strict';
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  var qs = new URLSearchParams(location.search);
  var STATIC = qs.has('static');
  var fine = matchMedia('(hover:hover) and (pointer:fine)').matches;
  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var root = document.documentElement;
  if (STATIC) root.classList.add('static');
  root.style.scrollBehavior = 'auto';

  var BOOK = 'https://w268165.yclients.com/';
  var ARROW = '<svg viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';

  /* ---------- данные (с ufa.13bytimati.ru) ---------- */
  var SERVICES = {
    hair: [
      ['Мужская стрижка', 1700, true], ['Мужская стрижка под машинку', 1100, true],
      ['Детская стрижка (4–7 лет)', 1400], ['Укладка', 650],
      ['Окрашивание', 4000, true], ['Химическая завивка', 3500, true]
    ],
    beard: [
      ['Стрижка бороды', 1000], ['Моделирование бороды', 1400], ['Тонирование бороды', 1100, true],
      ['Королевское бритьё', 1800], ['Бритьё головы', 2200], ['Тонирование головы', 1300, true]
    ],
    care: [
      ['СПА-уход для головы', 900], ['Воск', 450], ['Чёрная маска', 650],
      ['Гидрогелевые патчи', 350], ['Тонизирующий и увлажняющий уход за кожей лица', 1300]
    ],
    ink: [
      ['Татуировка (за час работы)', 3000, true], ['Перманентный макияж', 8000, true],
      ['Консультация', 0]
    ]
  };
  var MASTERS = [
    { n: 'Сергей', g: 'barber', role: 'Барбер', img: 'img/masters_barber_serg.jpg', tag: 'Микс стилей',
      d: 'Ранее работал в сети 13 в Казахстане. Отлично разбирается в разных стилях, умеет миксовать. Если ты уже давно не можешь определиться со своим образом либо хочешь попробовать что-то новое без риска для своего имиджа, смело к этому мастеру!',
      url: 'https://n268165.yclients.com/company:260938/idx:0/master' },
    { n: 'Ильнар', g: 'barber', role: 'Барбер', img: 'img/masters_barber_ilnar.jpg', tag: 'Хим. завивка · окрашивание · текстура',
      d: 'Всем салют, меня зовут Ильнар. В стрижках уже более 5 лет, к работе подхожу с творчеством и профессионализмом. Люблю своё дело за многогранность. Химзавивки, окрашивание, удлинённые дизайны и текстурные стрижки, это всё про меня. Хочешь подобрать грамотный стиль, тогда тебе ко мне!',
      url: 'https://b268165.yclients.com/company/260938/select-services?o=m2521523' },
    { n: 'Альберт', g: 'barber', role: 'Барбер', img: 'img/masters_barber_albert.jpg', tag: 'Современная классика',
      d: 'Это Альберт! Ты точно попал по адресу, если твой стиль, современная классика!',
      url: 'https://w276708.yclients.com/' },
    { n: 'Денис', g: 'barber', role: 'Барбер', img: 'img/masters_barber_denis.jpg', tag: 'Тренды и укладки',
      d: 'Всегда следит за новыми, интересными и актуальными новостями в мире барберинга, поможет подобрать стрижку, которая лучше всего тебе подойдёт, и покажет, как сделать уникальную и трендовую укладку.',
      url: 'https://w299808.yclients.com/' },
    { n: 'Элис', g: 'pm', role: 'Перманентный макияж', img: 'img/masters_tattoo_elis.jpg', tag: 'Мастер перманентного макияжа',
      d: 'Мастер по перманентному макияжу. Запишитесь на бесплатную консультацию, подберём форму и оттенок.',
      url: 'https://b268165.yclients.com/company/260938/select-services?o=m2593949' }
  ];
  var fmt = function (n) { return n.toLocaleString('ru-RU').replace(/ /g, ' '); };

  /* ---------- прелоадер ---------- */
  var loader = $('#loader');
  function ready() {
    if (root.classList.contains('ready')) return;
    root.classList.add('ready');
    loader.classList.add('done');
    setTimeout(function () { loader.style.display = 'none'; }, STATIC ? 0 : 1400);
    revealCheck();
  }
  if (!(STATIC || reduce)) { window.addEventListener('load', function () { setTimeout(ready, 900); }); setTimeout(ready, 2600); }

  /* ---------- плавная прокрутка ---------- */
  var scrolling = null;
  function headerH() { return $('#header').offsetHeight; }
  function scrollToY(y) {
    var start = window.pageYOffset, dist = y - start;
    if (reduce || Math.abs(dist) < 2) { window.scrollTo(0, y); return; }
    var dur = Math.min(1500, Math.max(650, Math.abs(dist) * 0.35)), t0 = null;
    if (scrolling) cancelAnimationFrame(scrolling);
    function ease(t) { return t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; }
    function step(ts) {
      if (!t0) t0 = ts;
      var p = Math.min(1, (ts - t0) / dur);
      window.scrollTo(0, start + dist * ease(p));
      scrolling = p < 1 ? requestAnimationFrame(step) : null;
    }
    scrolling = requestAnimationFrame(step);
    var target = start + dist;
    clearTimeout(scrollToY.t);
    scrollToY.t = setTimeout(function () { if (scrolling) { cancelAnimationFrame(scrolling); scrolling = null; window.scrollTo(0, target); } }, dur + 400);
  }
  ['wheel', 'touchstart', 'keydown'].forEach(function (e) {
    window.addEventListener(e, function () { if (scrolling) { cancelAnimationFrame(scrolling); scrolling = null; } }, { passive: true });
  });
  function goTo(hash) {
    var el = hash === '#top' ? null : $(hash);
    var y = el ? el.getBoundingClientRect().top + window.pageYOffset - (hash === '#hero' ? 0 : headerH() - 1) : 0;
    scrollToY(Math.max(0, y));
    if (history.replaceState) history.replaceState(null, '', hash === '#top' ? location.pathname + location.search : hash);
  }
  document.addEventListener('click', function (e) {
    var a = e.target.closest('a[href^="#"]');
    if (!a) return;
    var h = a.getAttribute('href');
    if (h.length < 2) return;
    e.preventDefault();
    if (a.dataset.tabgo) { var tb = $('#svcTabs [data-tab="' + a.dataset.tabgo + '"]'); if (tb) tb.click(); }
    var wasOpen = menu.classList.contains('open');
    closeMenu();
    setTimeout(function () { goTo(h); }, wasOpen ? 380 : 0);
  });

  /* ---------- шапка, прогресс, наверх, док ---------- */
  var header = $('#header'), prog = $('#progress'), totop = $('#totop'), ringP = $('#ringP'), dock = $('#dock');
  var lastY = 0;
  function onScroll() {
    var y = window.pageYOffset, max = document.documentElement.scrollHeight - innerHeight;
    var p = max > 0 ? y / max : 0;
    header.classList.toggle('solid', y > 30);
    header.classList.toggle('hide', y > innerHeight * .9 && y > lastY + 4 && !menu.classList.contains('open'));
    if (y < lastY - 4) header.classList.remove('hide');
    lastY = y;
    prog.style.transform = 'scaleX(' + p + ')';
    totop.classList.toggle('on', y > innerHeight);
    ringP.style.strokeDashoffset = 125.7 * (1 - p);
    dock.classList.toggle('on', y > innerHeight * .55);
    revealCheck();
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  totop.addEventListener('click', function () { goTo('#top'); });

  /* активный пункт меню */
  var navLinks = $$('.nav a');
  if ('IntersectionObserver' in window) {
    var secIO = new IntersectionObserver(function (es) {
      es.forEach(function (en) {
        if (!en.isIntersecting) return;
        navLinks.forEach(function (a) { a.classList.toggle('on', a.getAttribute('href') === '#' + en.target.id); });
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    ['about', 'services', 'masters', 'tattoo', 'contacts'].forEach(function (id) { secIO.observe($('#' + id)); });
  }

  /* ---------- меню ---------- */
  var menu = $('#menu'), burger = $('#burger');
  function closeMenu() {
    if (!menu.classList.contains('open')) return;
    menu.classList.remove('open'); burger.classList.remove('on');
    burger.setAttribute('aria-expanded', 'false'); menu.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('lock');
  }
  burger.addEventListener('click', function () {
    if (menu.classList.contains('open')) return closeMenu();
    menu.classList.add('open'); burger.classList.add('on'); header.classList.remove('hide');
    burger.setAttribute('aria-expanded', 'true'); menu.setAttribute('aria-hidden', 'false');
    document.body.classList.add('lock');
  });

  /* ---------- появление при прокрутке ---------- */
  var reveals = $$('.reveal');
  function revealCheck() {
    if (!root.classList.contains('ready')) return;
    var h = innerHeight;
    reveals = reveals.filter(function (el) {
      var r = el.getBoundingClientRect();
      if (r.top < h * .9 && r.bottom > -50) {
        var sib = el.parentNode ? $$(':scope > .reveal', el.parentNode).indexOf(el) : 0;
        el.style.transitionDelay = (Math.max(0, sib) % 6) * 0.08 + 's';
        el.classList.add('in');
        countIn(el);
        return false;
      }
      return true;
    });
  }
  window.addEventListener('resize', revealCheck);

  /* счётчики */
  function countIn(el) {
    $$('[data-count]', el).concat(el.hasAttribute('data-count') ? [el] : []).forEach(function (c) {
      var to = +c.dataset.count, suf = c.dataset.suffix || '', t0 = null;
      if (STATIC || reduce || to === 0) { c.textContent = to + suf; return; }
      function st(ts) {
        if (!t0) t0 = ts;
        var p = Math.min(1, (ts - t0) / 1400), v = Math.round(to * (1 - Math.pow(1 - p, 3)));
        c.textContent = v + suf;
        if (p < 1) requestAnimationFrame(st);
      }
      requestAnimationFrame(st);
    });
  }

  /* ---------- hero: цветные искры ---------- */
  var sp = $('#sparks');
  if (sp && !reduce) {
    var cols = ['#f5c518', '#ff8a00', '#ff3d7f', '#a78bfa', '#22d3ee'], sh = '', n = innerWidth < 640 ? 14 : 28;
    for (var k = 0; k < n; k++) {
      var sz = (2 + Math.random() * 3).toFixed(1);
      sh += '<i style="left:' + (Math.random() * 100).toFixed(1) + '%;width:' + sz + 'px;height:' + sz + 'px;--c:' + cols[k % 5] +
        ';--dx:' + Math.round(Math.random() * 140 - 70) + 'px;animation-duration:' + (9 + Math.random() * 10).toFixed(1) +
        's;animation-delay:-' + (Math.random() * 16).toFixed(1) + 's"></i>';
    }
    sp.innerHTML = sh;
  }

  /* ---------- услуги ---------- */
  var tabs = $$('#svcTabs button'), ink = $('.tabs-ink'), list = $('#priceList');
  function moveInk(b) { ink.style.width = b.offsetWidth + 'px'; ink.style.transform = 'translateX(' + b.offsetLeft + 'px)'; }
  function renderPrices(key) {
    list.innerHTML = SERVICES[key].map(function (s, i) {
      var price = s[1] === 0 ? 'бесплатно' : (s[2] ? '<small>от</small>' : '') + fmt(s[1]) + ' ₽';
      return '<button class="p-row" style="animation-delay:' + (STATIC ? 0 : i * 0.05) + 's" data-book data-svc="' +
        s[0] + ': ' + price.replace(/<[^>]+>/g, '') .replace('от', 'от ') + '"><span class="p-name">' + s[0] + '</span><span class="p-dots"></span><span class="p-price">' +
        price + '</span><span class="p-go">' + ARROW + '</span></button>';
    }).join('');
  }
  tabs.forEach(function (b) {
    b.addEventListener('click', function () {
      tabs.forEach(function (x) { x.classList.toggle('on', x === b); x.setAttribute('aria-selected', x === b); });
      moveInk(b); renderPrices(b.dataset.tab);
      var tw = b.parentNode;
      if (tw.scrollWidth > tw.clientWidth) tw.scrollTo({ left: b.offsetLeft - tw.clientWidth / 2 + b.offsetWidth / 2, behavior: 'smooth' });
    });
  });
  renderPrices('hair');
  function inkInit() { moveInk($('#svcTabs button.on')); }
  window.addEventListener('resize', inkInit);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(inkInit);
  inkInit();

  /* ---------- мастера ---------- */
  var grid = $('#mGrid');
  grid.innerHTML = MASTERS.map(function (m, i) {
    return '<button class="m-card" data-i="' + i + '" data-g="' + m.g + '" aria-label="' + m.n + ', ' + m.role + '">' +
      '<img src="' + m.img + '" alt="' + m.n + '" loading="lazy">' +
      '<span class="m-more"><svg viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></svg></span>' +
      '<span class="m-info"><small>' + m.role + '</small><b>' + m.n + '</b><i>' + m.tag + '</i></span></button>';
  }).join('');
  var cards = $$('.m-card', grid);
  cards.forEach(function (c, i) { c.classList.add('reveal'); reveals.push(c); });
  $$('#mFilter button').forEach(function (b) {
    b.addEventListener('click', function () {
      $$('#mFilter button').forEach(function (x) { x.classList.toggle('on', x === b); });
      var f = b.dataset.f, k = 0;
      cards.forEach(function (c) {
        var show = f === 'all' || c.dataset.g === f;
        c.classList.toggle('hide', !show);
        c.classList.remove('pop');
        if (show) { void c.offsetWidth; c.style.animationDelay = (k++ * 0.07) + 's'; c.classList.add('pop', 'in'); }
      });
      grid.scrollLeft = 0;
    });
  });

  /* карточка мастера */
  var mModal = $('#mModal'), mBox = $('.modal-box', mModal), cur = 0;
  function fillMaster(i, anim) {
    cur = (i + MASTERS.length) % MASTERS.length;
    var m = MASTERS[cur];
    $('#mImg').src = m.img; $('#mImg').alt = m.n;
    $('#mRole').textContent = m.role; $('#mName').textContent = m.n;
    $('#mTag').textContent = m.tag; $('#mDesc').textContent = m.d; $('#mBook').href = m.url;
    if (anim) { mBox.classList.remove('swap'); void mBox.offsetWidth; mBox.classList.add('swap'); }
  }
  grid.addEventListener('click', function (e) {
    var c = e.target.closest('.m-card'); if (!c) return;
    fillMaster(+c.dataset.i); openLayer(mModal);
  });
  $('#mPrev').addEventListener('click', function () { fillMaster(cur - 1, true); });
  $('#mNext').addEventListener('click', function () { fillMaster(cur + 1, true); });

  /* ---------- окна ---------- */
  var openEl = null, lastFocus = null;
  function openLayer(el) {
    if (openEl) closeLayer(true);
    lastFocus = document.activeElement;
    el.classList.add('open'); el.setAttribute('aria-hidden', 'false');
    document.body.classList.add('lock'); openEl = el;
    setTimeout(function () { var x = $('.x', el); if (x) x.focus({ preventScroll: true }); var bx = $('.sheet-box,.modal-box', el); if (bx) bx.scrollTop = 0; }, 50);
  }
  function closeLayer(quiet) {
    if (!openEl) return;
    openEl.classList.remove('open'); openEl.setAttribute('aria-hidden', 'true');
    openEl = null;
    if (!menu.classList.contains('open')) document.body.classList.remove('lock');
    if (!quiet && lastFocus && lastFocus.focus) lastFocus.focus({ preventScroll: true });
  }
  $$('[data-close]').forEach(function (b) { b.addEventListener('click', function () { closeLayer(); }); });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') { if (openEl) closeLayer(); else closeMenu(); }
    if (openEl === mModal && e.key === 'ArrowRight') fillMaster(cur + 1, true);
    if (openEl === mModal && e.key === 'ArrowLeft') fillMaster(cur - 1, true);
  });
  /* свайп вниз закрывает окно на телефоне */
  $$('.sheet-box,.modal-box').forEach(function (box) {
    var y0 = null;
    box.addEventListener('touchstart', function (e) { y0 = box.scrollTop <= 0 ? e.touches[0].clientY : null; }, { passive: true });
    box.addEventListener('touchmove', function (e) {
      if (y0 === null) return;
      var d = e.touches[0].clientY - y0;
      if (d > 0) { box.style.transition = 'none'; box.style.transform = 'translateY(' + d + 'px)'; }
    }, { passive: true });
    box.addEventListener('touchend', function (e) {
      if (y0 === null) return;
      var d = e.changedTouches[0].clientY - y0; y0 = null;
      box.style.transition = ''; box.style.transform = '';
      if (d > 110) closeLayer();
    });
  });

  /* запись */
  var sheet = $('#sheet');
  $('#sheetMasters').innerHTML = MASTERS.map(function (m) {
    return '<a class="sm" href="' + m.url + '" target="_blank" rel="noopener"><img src="' + m.img + '" alt="" loading="lazy"><span><b>' +
      m.n + '</b><small>' + m.role + ' · ' + m.tag + '</small></span>' + ARROW + '</a>';
  }).join('');
  document.addEventListener('click', function (e) {
    var b = e.target.closest('[data-book]'); if (!b) return;
    e.preventDefault();
    closeMenu();
    $('#sheetSvc').textContent = b.dataset.svc ? 'Услуга: ' + b.dataset.svc : '';
    openLayer(sheet);
  });
  $$('#sheet a[target]').forEach(function (a) { a.addEventListener('click', function () { setTimeout(closeLayer, 300); }); });

  /* ---------- формы ---------- */
  var toastEl = $('#toast'), tt;
  function toast(t) { toastEl.textContent = t; toastEl.classList.add('on'); clearTimeout(tt); tt = setTimeout(function () { toastEl.classList.remove('on'); }, 2800); }
  function bad(input) { var f = input.closest('.field'); f.classList.remove('err'); void f.offsetWidth; f.classList.add('err'); input.focus(); }
  $$('.field input,.field textarea').forEach(function (i) { i.addEventListener('input', function () { i.closest('.field').classList.remove('err'); }); });

  $('#promoForm').addEventListener('submit', function (e) {
    e.preventDefault();
    var em = this.email;
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(em.value.trim())) { bad(em); toast('Проверьте e-mail'); return; }
    this.hidden = true; $('.promo-body .tiny').hidden = true; $('#promoOk').hidden = false;
    try { localStorage.setItem('b13promo', em.value.trim()); } catch (_) {}
  });
  try { if (localStorage.getItem('b13promo')) { $('#promoForm').hidden = true; $('.promo-body .tiny').hidden = true; $('#promoOk').hidden = false; } } catch (_) {}
  $('#promoCode').addEventListener('click', function () {
    var done = function () { toast('Код 13BS_RDN скопирован'); };
    if (navigator.clipboard) navigator.clipboard.writeText('13BS_RDN').then(done, done); else done();
  });

  var rating = 0, stars = $$('#stars button');
  function paint(v) { stars.forEach(function (s) { s.classList.toggle('on', +s.dataset.v <= v); }); }
  stars.forEach(function (s) {
    s.addEventListener('click', function () { rating = +s.dataset.v; paint(rating); });
    s.addEventListener('mouseenter', function () { paint(+s.dataset.v); });
  });
  $('#stars').addEventListener('mouseleave', function () { paint(rating); });
  $('#reviewForm').addEventListener('submit', function (e) {
    e.preventDefault();
    if (!rating) { toast('Поставьте оценку'); return; }
    if (this.text.value.trim().length < 3) { bad(this.text); toast('Напишите пару слов о визите'); return; }
    this.reset(); rating = 0; paint(0);
    toast('Спасибо! Отзыв отправлен');
  });

  /* ---------- форма обратной связи (кнопка с ножницами) ---------- */
  var fb = $('#fb'), fbForm = $('#fbForm');
  $('#fbSvc').innerHTML = '<option value="">Пока не знаю</option>' + [['hair', 'Стрижки'], ['beard', 'Борода и бритьё'], ['care', 'Уход'], ['ink', 'Тату и перманент']].map(function (g) {
    return '<optgroup label="' + g[1] + '">' + SERVICES[g[0]].map(function (s) { return '<option>' + s[0] + '</option>'; }).join('') + '</optgroup>';
  }).join('');
  $('#fbMaster').innerHTML = '<option value="">Любой мастер</option>' + MASTERS.map(function (m) { return '<option>' + m.n + ' (' + m.role.toLowerCase() + ')</option>'; }).join('');
  function openFb() {
    $('#fbMain').hidden = false; $('#fbOk').hidden = true;
    openLayer(fb);
  }
  document.addEventListener('click', function (e) {
    var b = e.target.closest('[data-fb]'); if (!b) return;
    e.preventDefault(); closeMenu(); openFb();
  });
  fbForm.addEventListener('submit', function (e) {
    e.preventDefault();
    var f = fbForm, digits = f.phone.value.replace(/\D/g, '');
    if (f.name.value.trim().length < 2) { bad(f.name); toast('Укажите имя'); return; }
    if (digits.length < 10) { bad(f.phone); toast('Проверьте номер телефона'); return; }
    var via = fbForm.querySelector('input[name="via"]:checked').value;
    $('#fbOkTxt').textContent = f.name.value.trim() + ', спасибо! Администратор свяжется с вами (' + via.toLowerCase() + ') в ближайшее время и подберёт удобное время.';
    $('#fbMain').hidden = true; $('#fbOk').hidden = false;
    f.reset();
  });
  /* кнопка: появляется после загрузки, ножницы «щёлкают» раз в несколько секунд */
  var fab = $('#fab');
  setTimeout(function () { fab.classList.add('on'); }, STATIC ? 0 : 1800);
  if (!STATIC && !reduce) setInterval(function () { fab.classList.add('snip'); setTimeout(function () { fab.classList.remove('snip'); }, 1300); }, 6000);

  /* ---------- контакты ---------- */
  (function () {
    var u = new Date(Date.now() + 5 * 3600e3), h = u.getUTCHours() + u.getUTCMinutes() / 60;
    $('#openNow').textContent = h >= 10 && h < 22 ? '● Сейчас открыто' : '● Сейчас закрыто, откроемся в 10:00';
    $('#openNow').style.color = h >= 10 && h < 22 ? '#4ade80' : '';
  })();
  var map = $('#map'), mapLoaded = false;
  function loadMap() {
    if (mapLoaded) return; mapLoaded = true;
    map.insertAdjacentHTML('beforeend', '<iframe title="Карта: Уфа, ул. Коммунистическая, 54" loading="lazy" src="https://yandex.ru/map-widget/v1/?text=' +
      encodeURIComponent('Уфа, Коммунистическая улица, 54') + '&z=16" allowfullscreen></iframe>');
    var b = $('#mapLoad'); if (b) b.remove();
  }
  $('#mapLoad').addEventListener('click', loadMap);
  if ('IntersectionObserver' in window && !STATIC) {
    var mio = new IntersectionObserver(function (es) { if (es[0].isIntersecting) { loadMap(); mio.disconnect(); } }, { rootMargin: '200px' });
    mio.observe(map);
  }

  /* города */
  var cityBtn = $('#cityBtn'), cityList = $('#cityList');
  cityBtn.addEventListener('click', function (e) {
    e.stopPropagation();
    var o = cityList.classList.toggle('open'); cityBtn.setAttribute('aria-expanded', o);
  });
  document.addEventListener('click', function (e) { if (!e.target.closest('.city')) { cityList.classList.remove('open'); cityBtn.setAttribute('aria-expanded', 'false'); } });

  /* ---------- курсор и магнитные кнопки ---------- */
  if (fine && !reduce) {

    $$('.magnetic').forEach(function (b) {
      b.addEventListener('mousemove', function (e) {
        var r = b.getBoundingClientRect();
        b.style.transform = 'translate(' + (e.clientX - r.left - r.width / 2) * .18 + 'px,' + (e.clientY - r.top - r.height / 2) * .3 + 'px)';
      });
      b.addEventListener('mouseleave', function () { b.style.transform = ''; });
    });

    /* лёгкий параллакс hero */
    var vis = $('#heroArt'), big13 = $('.hero-grid');
    window.addEventListener('mousemove', function (e) {
      if (window.pageYOffset > innerHeight) return;
      var x = e.clientX / innerWidth - .5, y = e.clientY / innerHeight - .5;
      vis.style.translate = (x * -14) + 'px ' + (y * -10) + 'px';
      big13.style.translate = (x * 24) + 'px ' + (y * 16) + 'px';
    });
  }

  onScroll();
  if (STATIC || reduce) ready();
  if (location.hash && $(location.hash)) setTimeout(function () { goTo(location.hash); }, STATIC ? 0 : 1000);
})();
