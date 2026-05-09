/* ════════════════════════════════════════════
   GERALD IBEOKOYE — MAIN JS
   geraldibeokoye.com
════════════════════════════════════════════ */

// ─── MENU OPEN/CLOSE ───
const menuBtn = document.getElementById('menuBtn');
const closeBtn = document.getElementById('closeBtn');
const fullMenu = document.getElementById('fullMenu');

function openMenu() {
  fullMenu.classList.add('open');
  document.body.style.overflow = 'hidden';
}
function closeMenu() {
  fullMenu.classList.remove('open');
  document.body.style.overflow = '';
  closeAllPanels();
}

if (menuBtn) menuBtn.addEventListener('click', openMenu);
if (closeBtn) closeBtn.addEventListener('click', closeMenu);

// Close on ESC key
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && fullMenu && fullMenu.classList.contains('open')) closeMenu();
});


// ─── SIDE PANELS — hover on desktop, tap on mobile ───
const isMobile = () => window.innerWidth <= 900;

document.querySelectorAll('.menu-item[data-section]').forEach(item => {
  const section = item.dataset.section;
  const panel = document.getElementById('panel-' + section);
  if (!panel) return;

  // Ensure each panel has a back button (added once)
  if (!panel.querySelector('.panel-back-btn')) {
    const backBtn = document.createElement('button');
    backBtn.className = 'panel-back-btn';
    backBtn.innerHTML = '← Back';
    backBtn.addEventListener('click', () => {
      panel.classList.remove('visible');
    });
    panel.insertBefore(backBtn, panel.firstChild);
  }

  // Desktop — hover behaviour
  item.addEventListener('mouseenter', () => {
    if (isMobile()) return;
    document.querySelectorAll('.side-panel').forEach(p => p.classList.remove('visible'));
    panel.classList.add('visible');
  });

  item.addEventListener('mouseleave', (e) => {
    if (isMobile()) return;
    if (!panel.contains(e.relatedTarget)) {
      setTimeout(() => {
        if (!panel.matches(':hover')) panel.classList.remove('visible');
      }, 150);
    }
  });

  // Mobile — tap to open panel
  item.addEventListener('click', (e) => {
    if (!isMobile()) return;
    e.preventDefault();
    document.querySelectorAll('.side-panel').forEach(p => p.classList.remove('visible'));
    panel.classList.add('visible');
  });
});

// Close panels when menu closes
function closeAllPanels() {
  document.querySelectorAll('.side-panel').forEach(p => p.classList.remove('visible'));
}





// ─── NAVBAR SCROLL EFFECT ───
const navbar = document.getElementById('navbar');
if (navbar) {
  window.addEventListener('scroll', () => {
    if (window.scrollY > 60) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  }, { passive: true });
}

// ─── SCROLL REVEAL (Intersection Observer) ───
const reveals = document.querySelectorAll(
  '.diag-card, .step, .connect-item, .approach-left, .approach-steps'
);

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });

reveals.forEach((el, i) => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(28px)';
  el.style.transitionDelay = `${(i % 4) * 0.08}s`;
  revealObserver.observe(el);
});

// ─── SMOOTH ANCHOR SCROLL ───
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', (e) => {
    const target = document.querySelector(anchor.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      closeMenu();
    }
  });
});