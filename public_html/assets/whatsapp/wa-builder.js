/* WhatsApp message builder: a floating button that grows into five quick questions,
   then opens WhatsApp with a ready-made message. No library, nothing stored or sent elsewhere. */
(function () {
  'use strict';

  /* ================= SETTINGS: edit here ================= */
  var SETTINGS = {
    phone: '919685313355',            // country code + number, no plus sign
    company: 'Jai Shree Homes',
    button: 'WhatsApp us',
    questions: {
      need: 'What do you need?',
      size: 'How big is it?',
      start: 'When do you want to start?',
      budget: 'Budget in mind?',
      name: 'What’s your name?'
    },

    /* label  = what the visitor taps
       say    = how it reads inside the message
       line   = the sentence. lineNoSize is used when the size is "Not sure"
       sizes, budgets = which list below to offer */
    needs: [
      { label: 'Full home interiors',         icon: 'sofa',    sizes: 'home', budgets: 'standard', say: 'full home interiors',                    line: 'I’m looking for {need} for my {size}.',  lineNoSize: 'I’m looking for {need}.' },
      { label: 'Kitchen or a few rooms',      icon: 'kitchen', sizes: 'home', budgets: 'standard', say: 'interiors for a kitchen or a few rooms', line: 'I’m looking for {need} in my {size}.',   lineNoSize: 'I’m looking for {need}.' },
      { label: 'Renovation',                  icon: 'roller',  sizes: 'home', budgets: 'standard', say: 'to renovate',                            line: 'I’m looking {need} my {size}.',          lineNoSize: 'I’m looking {need} my home.' },
      { label: 'Office or shop',              icon: 'shop',    sizes: 'area', budgets: 'standard', say: 'interiors for my office or shop',        line: 'I’m looking for {need}, {size}.',        lineNoSize: 'I’m looking for {need}.' },
      { label: 'New house, design and build', icon: 'house',   sizes: 'area', budgets: 'house',    say: 'to design and build a new house',        line: 'I’m looking {need}, {size}.',            lineNoSize: 'I’m looking {need}.' },
      { label: 'Just advice',                 icon: 'chat',    sizes: 'home', budgets: 'standard', say: 'some advice',                            line: 'I’m looking for {need} on my {size}.',   lineNoSize: 'I’m looking for {need} on my home.' }
    ],

    /* say: null leaves the answer out of the message */
    sizes: {
      home: [
        { label: '1 BHK', say: '1 BHK' }, { label: '2 BHK', say: '2 BHK' }, { label: '3 BHK', say: '3 BHK' },
        { label: '4 BHK or more', say: '4 BHK or larger home' }, { label: 'Villa or bungalow', say: 'villa or bungalow' }, { label: 'Not sure', say: null }
      ],
      area: [
        { label: 'Under 1,000 sq ft', say: 'under 1,000 sq ft' }, { label: '1,000-2,000', say: 'about 1,000-2,000 sq ft' }, { label: '2,000-4,000', say: 'about 2,000-4,000 sq ft' },
        { label: 'Over 4,000', say: 'over 4,000 sq ft' }, { label: 'Not sure', say: null }
      ]
    },

    /* line = sentence with a budget, lineNoBudget = without one */
    starts: [
      { label: 'Right away',     say: 'right away',     line: 'I’d like to start {start}, with a budget of {budget}.', lineNoBudget: 'I’d like to start {start}.' },
      { label: 'In 1-3 months',  say: 'in 1-3 months',  line: 'I’d like to start {start}, with a budget of {budget}.', lineNoBudget: 'I’d like to start {start}.' },
      { label: 'In 3-6 months',  say: 'in 3-6 months',  line: 'I’d like to start {start}, with a budget of {budget}.', lineNoBudget: 'I’d like to start {start}.' },
      { label: 'Just exploring', say: 'just exploring', line: 'I’m {start} for now, with a budget of {budget} in mind.', lineNoBudget: 'I’m {start} for now.' }
    ],

    budgets: {
      standard: [
        { label: 'Under ₹5 lakh', say: 'under ₹5 lakh' }, { label: '₹5-10 lakh', say: '₹5-10 lakh' }, { label: '₹10-20 lakh', say: '₹10-20 lakh' },
        { label: 'Over ₹20 lakh', say: 'over ₹20 lakh' }, { label: 'Not decided', say: null }
      ],
      house: [
        { label: 'Under ₹30 lakh', say: 'under ₹30 lakh' }, { label: '₹30-60 lakh', say: '₹30-60 lakh' }, { label: '₹60 lakh-1 crore', say: '₹60 lakh-1 crore' },
        { label: 'Over ₹1 crore', say: 'over ₹1 crore' }, { label: 'Not decided', say: null }
      ]
    },

    greeting: 'Hello {company}, I’m {name}.',
    ending: 'Can we talk?',
    send: 'Open WhatsApp',
    sendNote: 'You press send in WhatsApp.',
    done: 'WhatsApp is open. Just press send.',
    again: 'Open again',
    restart: 'Start over'
  };
  /* ================= END OF SETTINGS ================= */

  var ICONS = {
    sofa: 'M5 11V8a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v3M3 13a2 2 0 0 1 4 0v2h10v-2a2 2 0 0 1 4 0v5H3zM6 18v2M18 18v2',
    kitchen: 'M4 10h16v10H4zM4 14h16M12 14v6M9 17v0M15 17v0M7 10V7h6v3M10 7V4M3 10h18',
    roller: 'M5 4h12v5H5zM17 6h3v6h-8v3M10.5 15h3v6h-3z',
    shop: 'M4 10v10h16V10M3 10l2-6h14l2 6zM9 20v-6h6v6',
    house: 'M3 11l9-7 9 7M5 9.500V20h14V9.500M10 20v-6h4v6',
    chat: 'M4 5h16v11H10l-4 4v-4H4zM8 9h8M8 12h5',
    back: 'M15 5l-7 7 7 7',
    close: 'M6 6l12 12M18 6L6 18',
    tick: 'M5 12.500l4.500 4.500L19 7.500'
  };
  var STEPS = ['need', 'size', 'start', 'budget', 'name'];
  var LAST = STEPS.length - 1;
  var calm = matchMedia('(prefers-reduced-motion: reduce)');
  var phone = matchMedia('(max-width: 639.98px)');

  var answers = {}, name = '', step = 0, editing = false, sent = false, open = false, timer = 0;

  /* ---------- small helpers ---------- */
  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }
  function button(cls, text) { var b = el('button', cls, text); b.type = 'button'; return b; }
  function icon(key, cls) {
    var ns = 'http://www.w3.org/2000/svg', s = document.createElementNS(ns, 'svg'), p = document.createElementNS(ns, 'path');
    s.setAttribute('viewBox', '0 0 24 24'); s.setAttribute('aria-hidden', 'true'); s.setAttribute('class', cls || 'wab-icon');
    p.setAttribute('d', ICONS[key]); s.appendChild(p);
    return s;
  }

  /* ---------- answers and message ---------- */
  function options(key) {
    if (key === 'need') return SETTINGS.needs;
    if (key === 'start') return SETTINGS.starts;
    if (!answers.need) return [];
    return key === 'size' ? SETTINGS.sizes[answers.need.sizes] : SETTINGS.budgets[answers.need.budgets];
  }
  function firstMissing() {
    for (var i = 0; i < LAST; i++) if (!answers[STEPS[i]]) return i;
    return LAST;
  }
  function cleanName() {
    // no line breaks, no half emoji, a sensible length
    return Array.from(name.replace(/\s+/g, ' ').trim()).filter(function (c) { return !/^[\uD800-\uDFFF]$/.test(c); }).slice(0, 60).join('').trim();
  }
  /* The message as lines of pieces: plain strings, or { key, text } for a tappable answer */
  function pieces() {
    var need = answers.need, size = answers.size.say, start = answers.start, budget = answers.budget.say, who = cleanName();
    var values = { need: need.say, size: size, start: start.say, budget: budget };
    var hello = SETTINGS.greeting.replace('{company}', SETTINGS.company).split('{name}');
    var tail = /\.$/.test(who) ? hello[1].replace(/^\./, '') : hello[1];
    var lines = [[hello[0] + (who || '…') + tail]];
    [size ? need.line : need.lineNoSize, budget ? start.line : start.lineNoBudget].forEach(function (t) {
      lines.push(t.split(/(\{\w+\})/).filter(Boolean).map(function (part) {
        var key = part.charAt(0) === '{' && part.slice(1, -1);
        return key ? { key: key, text: values[key] } : part;
      }));
    });
    lines.push([SETTINGS.ending]);
    return lines;
  }
  function message() {
    return pieces().map(function (l) { return l.map(function (p) { return p.text || p; }).join(''); }).join('\n');
  }
  function link() { return 'https://wa.me/' + SETTINGS.phone + '?text=' + encodeURIComponent(message()); }

  /* ---------- fixed parts ---------- */
  var scrim = el('div', 'wab-scrim');
  var root = el('div', 'wab');
  var pill = button('wab-pill');
  pill.appendChild(icon('chat')); pill.appendChild(el('span', '', SETTINGS.button));
  pill.setAttribute('aria-haspopup', 'dialog'); pill.setAttribute('aria-expanded', 'false'); pill.setAttribute('aria-controls', 'wab-panel');

  var panel = el('div', 'wab-panel');
  panel.id = 'wab-panel'; panel.setAttribute('role', 'dialog'); panel.setAttribute('aria-label', SETTINGS.button);
  var head = el('div', 'wab-head');
  var back = button('wab-round'); back.setAttribute('aria-label', 'Back'); back.appendChild(icon('back'));
  var dots = el('div', 'wab-dots'), progress = el('span', 'wab-sr');
  STEPS.forEach(function () { dots.appendChild(el('i')); }); dots.appendChild(progress);
  var shut = button('wab-round'); shut.setAttribute('aria-label', 'Close'); shut.appendChild(icon('close'));
  head.appendChild(back); head.appendChild(dots); head.appendChild(shut);
  var stage = el('div', 'wab-stage');
  panel.appendChild(head); panel.appendChild(stage);
  root.appendChild(panel); root.appendChild(pill);
  document.body.appendChild(scrim); document.body.appendChild(root);

  /* ---------- the screens ---------- */
  function questionScreen(key) {
    var view = el('div', 'wab-view'), body = el('div', 'wab-body'), h = el('h2', 'wab-q', SETTINGS.questions[key]);
    h.id = 'wab-q-' + key;
    var group = el('div', key === 'need' ? 'wab-tiles' : 'wab-chips');
    group.setAttribute('role', 'radiogroup'); group.setAttribute('aria-labelledby', h.id);
    var list = options(key), chosen = list.indexOf(answers[key]);
    var btns = list.map(function (o, i) {
      var b = button('wab-opt'), on = i === chosen;
      b.setAttribute('role', 'radio'); b.setAttribute('aria-checked', on);
      b.tabIndex = on || (chosen < 0 && i === 0) ? 0 : -1;
      if (o.icon) b.appendChild(icon(o.icon));
      b.appendChild(el('span', '', o.label)); b.appendChild(icon('tick', 'wab-tick'));
      b.addEventListener('click', function () {
        answers[key] = o;
        btns.forEach(function (x) { x.setAttribute('aria-checked', x === b); x.tabIndex = x === b ? 0 : -1; });
        clearTimeout(timer); timer = setTimeout(function () { advance(key); }, 250);
      });
      group.appendChild(b);
      return b;
    });
    // Arrow keys move between answers; Enter or Space chooses one.
    group.addEventListener('keydown', function (e) {
      var i = btns.indexOf(document.activeElement), across = key === 'need' ? 2 : 1, n = btns.length;
      var move = { ArrowRight: 1, ArrowLeft: -1, ArrowDown: across, ArrowUp: -across }[e.key];
      var to = e.key === 'Home' ? 0 : e.key === 'End' ? n - 1 : move && i > -1 ? (i + move + n) % n : -1;
      if (to < 0) return;
      e.preventDefault();
      btns.forEach(function (x, k) { x.tabIndex = k === to ? 0 : -1; });
      btns[to].focus();
    });
    body.appendChild(h); body.appendChild(group); view.appendChild(body);
    return view;
  }

  function nameScreen() {
    var view = el('div', 'wab-view'), body = el('div', 'wab-body'), foot = el('div', 'wab-foot');
    var label = el('label', 'wab-q', SETTINGS.questions.name); label.htmlFor = 'wab-name';
    var input = el('input', 'wab-input');
    input.id = 'wab-name'; input.type = 'text'; input.autocomplete = 'given-name'; input.enterKeyHint = 'send'; input.value = name;
    var bubble = el('div', 'wab-bubble');
    var go = el('a', 'wab-main', SETTINGS.send); go.target = '_blank'; go.rel = 'noopener'; go.setAttribute('role', 'link');

    pieces().forEach(function (line) {
      var p = el('p');
      line.forEach(function (part) {
        if (!part.key) { p.appendChild(document.createTextNode(part)); return; }
        var b = button('wab-edit', part.text);
        b.setAttribute('aria-label', part.text + ', change');
        b.addEventListener('click', function () { editing = true; show(STEPS.indexOf(part.key)); });
        p.appendChild(b);
      });
      bubble.appendChild(p);
    });
    function update() {
      var ready = !!cleanName();
      bubble.firstChild.textContent = pieces()[0].join('');
      if (ready) { go.href = link(); go.removeAttribute('aria-disabled'); go.removeAttribute('tabindex'); }
      else { go.removeAttribute('href'); go.setAttribute('aria-disabled', 'true'); }
    }
    input.addEventListener('input', function () { name = input.value; update(); });
    input.addEventListener('keydown', function (e) { if (e.key === 'Enter' && !e.isComposing) { e.preventDefault(); if (go.href) go.click(); } });
    // Let the link open first, then change the panel.
    go.addEventListener('click', function () { if (go.href) setTimeout(function () { sent = true; show(LAST); }, 350); });
    update();
    body.appendChild(label); body.appendChild(input); body.appendChild(bubble);
    foot.appendChild(go); foot.appendChild(el('p', 'wab-note', SETTINGS.sendNote));
    view.appendChild(body); view.appendChild(foot);
    return view;
  }

  function doneScreen() {
    var view = el('div', 'wab-view'), body = el('div', 'wab-body wab-done'), h = el('h2', 'wab-q', SETTINGS.done);
    h.tabIndex = -1; h.setAttribute('role', 'status');
    var go = el('a', 'wab-main', SETTINGS.again); go.href = link(); go.target = '_blank'; go.rel = 'noopener';
    var over = button('wab-second', SETTINGS.restart);
    over.addEventListener('click', function () { answers = {}; name = ''; sent = false; editing = false; show(0); });
    body.appendChild(h); body.appendChild(go); body.appendChild(over); view.appendChild(body);
    return view;
  }

  /* ---------- moving between screens ---------- */
  function advance(key) {
    // A different answer 1 can change the lists for size and budget: drop answers that no longer exist.
    ['size', 'budget'].forEach(function (k) {
      if (!answers[k]) return;
      var same = options(k).filter(function (o) { return o.label === answers[k].label; })[0];
      if (same) answers[k] = same; else delete answers[k];
    });
    if (editing) { var next = firstMissing(); if (next === LAST) editing = false; show(next, 1); }
    else show(STEPS.indexOf(key) + 1);
  }

  var current = null;
  function show(to, direction) {
    clearTimeout(timer);
    var dir = direction || (to < step ? -1 : 1), old = current;
    step = to;
    current = sent ? doneScreen() : to === LAST ? nameScreen() : questionScreen(STEPS[to]);
    stage.appendChild(current);
    back.classList.toggle('is-hidden', step === 0);
    Array.from(dots.children).forEach(function (d, i) { if (d.tagName === 'I') { d.className = i < step || sent ? 'is-done' : i === step ? 'is-now' : ''; } });
    progress.textContent = 'Question ' + (step + 1) + ' of ' + STEPS.length;
    if (old) {
      old.inert = true;
      var far = calm.matches ? 0 : 36, time = { duration: 220, easing: 'ease-out', fill: 'both' };
      old.animate([{ opacity: 1, transform: 'none' }, { opacity: 0, transform: 'translateX(' + -dir * far + 'px)' }], time).onfinish = function () { old.remove(); };
      current.animate([{ opacity: 0, transform: 'translateX(' + dir * far + 'px)' }, { opacity: 1, transform: 'none' }], { duration: 220, easing: 'ease-out' });
    }
    if (open) focusIn();
  }
  function focusIn() {
    var t = sent ? current.querySelector('h2')
      : step === LAST ? current.querySelector(cleanName() ? '.wab-main' : '#wab-name')
      : current.querySelector('[tabindex="0"]');
    if (t) t.focus({ preventScroll: true });
  }
  back.addEventListener('click', function () {
    if (sent) { sent = false; show(LAST, -1); } else if (step > 0) show(step - 1);
  });

  /* ---------- open and close ---------- */
  function setOpen(on, keepFocus) {
    if (on === open) return;
    open = on;
    if (on && !current) show(0);
    root.classList.toggle('is-open', on); scrim.classList.toggle('is-open', on);
    pill.setAttribute('aria-expanded', on); pill.tabIndex = on ? -1 : 0; panel.inert = !on;
    modal(); fit();
    if (on) focusIn(); else if (!keepFocus) pill.focus({ preventScroll: true });
  }
  /* On phones the sheet is modal: the page behind is dimmed, still and out of reach. */
  function modal() {
    var m = open && phone.matches;
    document.documentElement.classList.toggle('wab-lock', m);
    if (m) panel.setAttribute('aria-modal', 'true'); else panel.removeAttribute('aria-modal');
    Array.from(document.body.children).forEach(function (n) { if (n !== root && n !== scrim && n.tagName !== 'SCRIPT') n.inert = m; });
  }
  panel.inert = true;
  pill.addEventListener('click', function () { setOpen(true); });
  shut.addEventListener('click', function () { setOpen(false); });
  document.addEventListener('click', function (e) {
    if (open && e.composedPath().indexOf(root) < 0) setOpen(false, !phone.matches);
  });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && open) setOpen(false); });
  phone.addEventListener('change', function () { modal(); fit(); });

  /* ---------- keep clear of the phone keyboard ---------- */
  var vv = window.visualViewport;
  function fit() {
    var on = open && phone.matches && vv && Math.abs(vv.scale - 1) < .01;
    var gap = on ? Math.max(0, Math.round(scrim.offsetHeight - vv.height - vv.offsetTop)) : 0;
    root.style.setProperty('--wab-kb', gap + 'px');
    root.classList.toggle('has-keyboard', gap > 100);
    if (on) root.style.setProperty('--wab-vh', Math.round(vv.height) + 'px'); else root.style.removeProperty('--wab-vh');
  }
  if (vv) { vv.addEventListener('resize', fit); vv.addEventListener('scroll', fit); }

  /* ---------- closed button: its size, and staying off the scroll story's stage buttons ---------- */
  function measure() { root.style.setProperty('--wab-pw', Math.ceil(pill.getBoundingClientRect().width) + 'px'); }
  measure();
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(measure);
  var steps = document.querySelector('#story .steps'), queued = false;
  function dodge() {
    queued = false;
    var r = steps.getBoundingClientRect(), hit = r.bottom > innerHeight - 90 && r.top < innerHeight && r.right > innerWidth - root.offsetWidth - 20;
    if (!open) { root.classList.toggle('is-lifted', hit); root.style.setProperty('--wab-lift', (hit ? Math.round(innerHeight - r.top) : 0) + 'px'); }
  }
  if (steps) {
    var ask = function () { if (!queued) { queued = true; requestAnimationFrame(dodge); } };
    addEventListener('scroll', ask, { passive: true }); addEventListener('resize', ask); ask();
  }
})();
