// Shows one language at a time. Without JavaScript both stay visible.
// Order of choice: ?lang=id|en in the URL, the last choice made on this
// site, then the browser's language (Indonesian, else English).
// Also builds the "On this page" list and opens the menu on phones.
(function () {
  var root = document.documentElement;
  root.classList.add('js');

  function saved() {
    try { return localStorage.getItem('lang'); } catch (e) { return null; }
  }

  function pick() {
    var q = new URLSearchParams(location.search).get('lang');
    if (q === 'id' || q === 'en') return q;
    var s = saved();
    if (s === 'id' || s === 'en') return s;
    var nav = (navigator.language || '').toLowerCase();
    return nav.indexOf('id') === 0 || nav.indexOf('in') === 0 ? 'id' : 'en';
  }

  //========== ON THIS PAGE ==========
  var spy = null;

  function buildToc(section) {
    var box = document.querySelector('.toc');
    if (!box) return;
    var list = box.querySelector('.nav');
    list.textContent = '';
    if (spy) { spy.disconnect(); spy = null; }
    var heads = section ? section.querySelectorAll('h2') : [];
    box.hidden = heads.length < 3;
    if (box.hidden) return;

    var links = [];
    heads.forEach(function (h, i) {
      if (!h.id) h.id = section.lang + '-' + (i + 1);
      var li = document.createElement('li');
      var a = document.createElement('a');
      a.className = 'nav-link';
      a.href = '#' + h.id;
      a.textContent = h.textContent;
      a.addEventListener('click', closeMenu);
      li.appendChild(a);
      list.appendChild(li);
      links.push(a);
    });

    // Marks the heading being read: the last one above the top third.
    if (!('IntersectionObserver' in window)) return;
    spy = new IntersectionObserver(function () {
      var at = -1;
      heads.forEach(function (h, i) {
        if (h.getBoundingClientRect().top < window.innerHeight / 3) at = i;
      });
      links.forEach(function (a, i) {
        a.classList.toggle('current', i === at);
        if (i === at) a.setAttribute('aria-current', 'location'); else a.removeAttribute('aria-current');
      });
    }, { rootMargin: '0px 0px -66% 0px' });
    heads.forEach(function (h) { spy.observe(h); });
  }

  //========== LANGUAGE ==========
  function show(lang) {
    root.lang = lang;
    var current = null;
    document.querySelectorAll('main > section[lang]').forEach(function (s) {
      s.hidden = s.lang !== lang;
      if (!s.hidden) current = s;
    });
    document.querySelectorAll('.langs button').forEach(function (b) {
      b.setAttribute('aria-pressed', String(b.dataset.lang === lang));
    });
    // Links to the other pages open them in the same language.
    document.querySelectorAll('a[data-page]').forEach(function (a) {
      a.href = a.dataset.page + '?lang=' + lang;
    });
    if (current && current.dataset.title) document.title = current.dataset.title;
    buildToc(current);
  }

  function choose(lang) {
    try { localStorage.setItem('lang', lang); } catch (e) {}
    // Keeps the address in step, so a reload or a shared link shows this language.
    var url = new URL(location.href);
    if (url.searchParams.has('lang')) {
      url.searchParams.set('lang', lang);
      history.replaceState(null, '', url);
    }
    show(lang);
  }

  //========== PHONE MENU ==========
  function openMenu() {
    root.classList.add('nav-open');
    var btn = document.querySelector('.menu-btn');
    if (btn) btn.setAttribute('aria-expanded', 'true');
    var close = document.querySelector('.close-btn');
    if (close) close.focus();
  }

  function closeMenu() {
    if (!root.classList.contains('nav-open')) return;
    root.classList.remove('nav-open');
    var btn = document.querySelector('.menu-btn');
    if (btn) { btn.setAttribute('aria-expanded', 'false'); btn.focus(); }
  }

  document.addEventListener('DOMContentLoaded', function () {
    document.querySelectorAll('.langs button').forEach(function (b) {
      b.addEventListener('click', function () { choose(b.dataset.lang); });
    });
    var menu = document.querySelector('.menu-btn');
    if (menu) menu.addEventListener('click', openMenu);
    document.querySelectorAll('.close-btn, .backdrop').forEach(function (el) {
      el.addEventListener('click', closeMenu);
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') closeMenu();
    });
    window.matchMedia('(min-width: 992px)').addEventListener('change', function (m) {
      if (m.matches) closeMenu();
    });
    show(pick());
  });
})();
