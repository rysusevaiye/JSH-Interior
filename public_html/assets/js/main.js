(function () {
  'use strict';
  var root = document.documentElement;
  var calm = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* Reveal on scroll */
  var items = document.querySelectorAll('.anim, .anim-line');
  if (calm || !('IntersectionObserver' in window)) {
    items.forEach(function (el) { el.classList.add('is-in'); });
  } else {
    var seen = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('is-in'); seen.unobserve(en.target); }
      });
    }, { rootMargin: '0px 0px -8% 0px' });
    items.forEach(function (el) { seen.observe(el); });
  }

  /* Header: scrolls away, then returns in short form when scrolling up */
  var header = document.querySelector('[data-header]');
  var last = window.scrollY;
  function onScroll() {
    var y = window.scrollY;
    if (root.classList.contains('menu-open')) return;
    if (y < 10) header.classList.remove('is-stuck', 'is-shown', 'is-ready');
    else if (y > 300) {
      if (!header.classList.contains('is-stuck')) {
        header.classList.add('is-stuck');
        requestAnimationFrame(function () { header.classList.add('is-ready'); });
      }
      if (Math.abs(y - last) > 4) header.classList.toggle('is-shown', y < last);
    }
    last = y;
  }
  addEventListener('scroll', onScroll, { passive: true });

  /* Mobile menu and submenu */
  var toggle = document.querySelector('[data-toggle]');
  var sub = document.querySelector('[data-submenu]');
  function setMenu(open) {
    root.classList.toggle('menu-open', open);
    toggle.setAttribute('aria-expanded', open);
  }
  toggle.addEventListener('click', function () { setMenu(!root.classList.contains('menu-open')); });
  sub.addEventListener('click', function () { sub.setAttribute('aria-expanded', sub.getAttribute('aria-expanded') !== 'true'); });
  document.querySelectorAll('#menu a').forEach(function (a) { a.addEventListener('click', function () { setMenu(false); }); });
  document.addEventListener('click', function (e) { if (!e.target.closest('.menu__item--parent')) sub.setAttribute('aria-expanded', 'false'); });
  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape') return;
    if (root.classList.contains('menu-open')) { setMenu(false); toggle.focus(); }
    sub.setAttribute('aria-expanded', 'false');
  });
  matchMedia('(min-width: 769px)').addEventListener('change', function () { setMenu(false); });

  /* Gallery */
  document.querySelectorAll('[data-gallery]').forEach(function (g) {
    var track = g.querySelector('[data-track]'), slides = Array.from(track.children);
    var prev = g.querySelector('[data-prev]'), next = g.querySelector('[data-next]');
    var at = 0, startX = null, moved = false;
    function go(i) {
      at = Math.max(0, Math.min(slides.length - 1, i));
      track.style.transform = 'translateX(' + -slides[at].offsetLeft + 'px)';
      slides.forEach(function (s, n) {
        s.classList.toggle('is-active', n === at);
        if (n === at) s.removeAttribute('aria-hidden'); else s.setAttribute('aria-hidden', 'true');
        if (Math.abs(n - at) < 2) s.querySelector('img').loading = 'eager';
      });
      g.querySelector('[data-count]').textContent = (at + 1) + ' / ' + slides.length;
      g.querySelector('[data-caption-out]').textContent = slides[at].dataset.caption;
      prev.disabled = at === 0; next.disabled = at === slides.length - 1;
    }
    prev.addEventListener('click', function () { go(at - 1); });
    next.addEventListener('click', function () { go(at + 1); });
    g.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowLeft') go(at - 1);
      if (e.key === 'ArrowRight') go(at + 1);
    });
    track.addEventListener('pointerdown', function (e) { startX = e.clientX; moved = false; });
    addEventListener('pointerup', function (e) {
      if (startX === null) return;
      var d = e.clientX - startX; startX = null;
      if (Math.abs(d) > 40) { moved = true; go(at + (d < 0 ? 1 : -1)); }
    });
    addEventListener('pointercancel', function () { startX = null; });
    track.addEventListener('dragstart', function (e) { e.preventDefault(); });
    slides.forEach(function (s, n) { s.addEventListener('click', function () { if (!moved && n !== at) go(n); }); });
    addEventListener('resize', function () { go(at); });
  });

  /* Side-menu panels. Links also work as plain anchors and from other pages. */
  document.querySelectorAll('[data-tabs]').forEach(function (t) {
    var links = Array.from(t.querySelectorAll('.tabs__list a'));
    function show(id) {
      if (!links.some(function (a) { return a.hash === '#' + id; })) return false;
      links.forEach(function (a) {
        var on = a.hash === '#' + id;
        a.classList.toggle('is-active', on);
        if (on) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current');
        document.getElementById(a.hash.slice(1)).classList.toggle('is-active', on);
      });
      return true;
    }
    links.forEach(function (a) {
      a.addEventListener('click', function (e) { e.preventDefault(); show(a.hash.slice(1)); history.replaceState(null, '', a.hash); });
    });
    if (location.hash && show(location.hash.slice(1))) t.scrollIntoView();
  });

  /* Slow drift of the portfolio photographs */
  var drift = Array.from(document.querySelectorAll('[data-parallax]'));
  if (drift.length && !calm) {
    var queued = false;
    var move = function () {
      queued = false;
      drift.forEach(function (el) {
        var r = el.getBoundingClientRect();
        if (r.bottom < -100 || r.top > innerHeight + 100) return;
        var spare = Math.max(0, (el.firstElementChild.offsetHeight - r.height) / 2);
        var p = ((r.top + r.height / 2) / innerHeight - 0.5) * 2;
        el.style.setProperty('--shift', (-Math.max(-1, Math.min(1, p)) * Math.min(spare, 70)).toFixed(1) + 'px');
      });
    };
    addEventListener('scroll', function () { if (!queued) { queued = true; requestAnimationFrame(move); } }, { passive: true });
    move();
  }
})();
