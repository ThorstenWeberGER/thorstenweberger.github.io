// Scrollspy: mark the nav link of the section currently in view.
(() => {
  const links = [...document.querySelectorAll('.nav a[data-section]')];
  const sections = links
    .map((a) => document.getElementById(a.dataset.section))
    .filter(Boolean);
  if (!sections.length) return;

  let queued = false;

  function update() {
    queued = false;
    const line = window.innerHeight * 0.4;
    let current = null; // none while the hero is in view
    for (const s of sections) {
      if (s.getBoundingClientRect().top <= line) current = s.id;
    }
    const atBottom =
      window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
    if (atBottom) current = sections[sections.length - 1].id;

    for (const a of links) {
      const on = a.dataset.section === current;
      a.classList.toggle('is-current', on);
      if (on) a.setAttribute('aria-current', 'location');
      else a.removeAttribute('aria-current');
    }
  }

  function queue() {
    if (!queued) {
      queued = true;
      requestAnimationFrame(update);
    }
  }

  window.addEventListener('scroll', queue, { passive: true });
  window.addEventListener('resize', queue);
  update();
})();

// Pictograms draw themselves: strokes trace in, then fills, then the blue part.
(() => {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) return;
  const pics = [...document.querySelectorAll('.pict')];
  if (!pics.length) return;
  for (const pic of pics) {
    let i = 0;
    for (const el of pic.querySelectorAll('svg *')) {
      const stroke = el.getAttribute('stroke') || '';
      const blue = /7aa2f7/i.test(stroke) || /7aa2f7/i.test(el.getAttribute('fill') || '');
      const delay = el.tagName === 'text' ? 0.75 : blue ? 0.95 : Math.min(0.6, i++ * 0.03);
      el.style.setProperty('--d', delay + 's');
      if (stroke && stroke !== 'none' && el.getAttribute('stroke-width') !== '0'
          && !el.hasAttribute('stroke-dasharray') && el.getTotalLength) {
        const len = el.getTotalLength() + 2; // +2 hides the 1px stub left by rounding
        if (len > 0) { el.style.strokeDasharray = len; el.style.strokeDashoffset = len; el.classList.add('dw-line'); }
      }
    }
  }
  document.documentElement.classList.add('draw-on');
  const io = new IntersectionObserver((entries) => {
    for (const e of entries) if (e.isIntersecting) { e.target.classList.add('on'); io.unobserve(e.target); }
  }, { threshold: 0.35 });
  pics.forEach((p) => io.observe(p));
})();

// Signal on the bus: a pulse follows the reading line down the left wire.
(() => {
  const frame = document.querySelector('main.frame');
  const bus = frame && frame.querySelector('.bus');
  if (!bus) return;
  const lit = document.createElement('span');
  const dot = document.createElement('span');
  lit.className = 'bus-lit'; dot.className = 'bus-pulse';
  lit.setAttribute('aria-hidden', 'true'); dot.setAttribute('aria-hidden', 'true');
  frame.append(lit, dot);
  const taps = [...frame.querySelectorAll('.tap, .tapbox')];
  let queued = false;

  function update() {
    queued = false;
    const b = bus.getBoundingClientRect();
    const y = Math.max(0, Math.min(b.height, window.innerHeight * 0.45 - b.top));
    lit.style.height = y + 'px';
    dot.style.transform = 'translateY(' + y + 'px)';
    frame.classList.toggle('grounded', y >= b.height - 1);
    for (const t of taps) {
      const r = t.getBoundingClientRect();
      const ty = t.classList.contains('tapbox') ? r.top + 38 : r.top + r.height * 0.46;
      t.classList.toggle('lit', ty - b.top <= y);
    }
  }
  function queue() { if (!queued) { queued = true; requestAnimationFrame(update); } }
  window.addEventListener('scroll', queue, { passive: true });
  window.addEventListener('resize', queue);
  update();
})();
