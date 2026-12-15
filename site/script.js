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
