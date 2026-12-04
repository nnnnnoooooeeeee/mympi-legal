// Shows one language at a time. Without JavaScript both stay visible.
// Order of choice: ?lang=id|en in the URL, the last choice made on this
// site, then the browser's language (Indonesian, else English).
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

  function show(lang) {
    root.lang = lang;
    document.querySelectorAll('main > section[lang]').forEach(function (s) {
      s.hidden = s.lang !== lang;
    });
    document.querySelectorAll('.langs button').forEach(function (b) {
      b.setAttribute('aria-pressed', String(b.dataset.lang === lang));
    });
    var title = document.querySelector('main > section[lang="' + lang + '"]');
    if (title && title.dataset.title) document.title = title.dataset.title;
  }

  document.addEventListener('DOMContentLoaded', function () {
    document.querySelectorAll('.langs button').forEach(function (b) {
      b.addEventListener('click', function () {
        try { localStorage.setItem('lang', b.dataset.lang); } catch (e) {}
        show(b.dataset.lang);
      });
    });
    show(pick());
  });
})();
