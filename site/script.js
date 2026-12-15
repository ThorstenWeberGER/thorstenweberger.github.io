// Scrollspy: highlight active nav tab, rail dot and contents-menu entry
const sections = document.querySelectorAll('.section');
const tabs = document.querySelectorAll('.tab');
const dots = document.querySelectorAll('.rail-dot');
const contentsLinks = document.querySelectorAll('.contents-menu a');

function setActive(id) {
  tabs.forEach(t => t.classList.toggle('active', t.dataset.section === id));
  dots.forEach(d => d.classList.toggle('active', d.dataset.dot === id));
  contentsLinks.forEach(l => l.classList.toggle('active', l.dataset.section === id));
}

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      setActive(entry.target.id);
    }
  });
}, { rootMargin: '-40% 0px -50% 0px', threshold: 0 });

sections.forEach(s => observer.observe(s));

// A short last section never reaches the detection band: mark it active at the page bottom
window.addEventListener('scroll', () => {
  const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
  if (atBottom && sections.length) setActive(sections[sections.length - 1].id);
}, { passive: true });

// Open/close helper for the two menus, keeps aria-expanded in sync
function bindMenu(toggle, menu, links) {
  if (!toggle || !menu) return;
  const setOpen = open => {
    menu.classList.toggle('open', open);
    toggle.setAttribute('aria-expanded', String(open));
  };
  toggle.addEventListener('click', () => setOpen(!menu.classList.contains('open')));
  links.forEach(link => link.addEventListener('click', () => setOpen(false)));
}

// Sticky "CONTENTS" pill toggle (mobile)
bindMenu(document.getElementById('contents-toggle'), document.getElementById('contents-menu'), contentsLinks);

// Mobile nav toggle
bindMenu(document.getElementById('menu-toggle'), document.getElementById('nav-tabs'), tabs);
