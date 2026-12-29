/* Scroll story: turns the scroll position inside #story into picture wipes and captions. No library. */
(function () {
  const story = document.getElementById('story');
  if (!story) return;
  const all = s => [...story.querySelectorAll(s)];
  const layers = all('.layer'), caps = all('.cap'), steps = all('.steps button'), edge = story.querySelector('.edge');
  const HOLD = .45;                 // share of each step spent resting on the finished picture
  const total = layers.length + .4; // the extra .4 keeps the last picture on screen before moving on
  const top = () => story.getBoundingClientRect().top + scrollY, span = () => story.offsetHeight - innerHeight;

  // opening line drawing: each line starts just after the one before
  all('.lines path').forEach((p, i) => { p.setAttribute('pathLength', 1); p.style.animationDelay = i * .05 + 's'; });
  new IntersectionObserver((e, o) => { if (e[0].isIntersecting) { story.classList.add('seen'); o.disconnect(); } }, { threshold: .35 }).observe(story.querySelector('.pin'));

  let queued = false;
  function scrub() {
    queued = false;
    const pos = Math.min(1, Math.max(0, (scrollY - top()) / span())) * total;
    let line = null;
    layers.forEach((l, i) => {
      const t = Math.min(1, Math.max(0, (pos - i) / (1 - HOLD))), e = t * t * (3 - 2 * t);
      l.style.clipPath = `inset(${(1 - e) * 100}% 0 0 0)`;
      if (t > 0 && t < 1) line = 1 - e;
    });
    edge.style.opacity = line === null ? 0 : 1; if (line !== null) edge.style.top = line * 100 + '%';
    const at = Math.min(layers.length, Math.floor(pos + 1 - (1 - HOLD) * .5));
    caps.forEach((c, i) => c.classList.toggle('on', i === at));
    steps.forEach((s, i) => s.classList.toggle('on', i === at - 1));
  }
  addEventListener('scroll', () => { if (!queued) { queued = true; requestAnimationFrame(scrub); } }, { passive: true });
  addEventListener('resize', scrub); addEventListener('load', scrub); scrub();

  const smooth = matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth';
  steps.forEach((s, i) => s.addEventListener('click', () => scrollTo({ top: top() + span() * (i + .8) / total, behavior: smooth })));
})();
