document.addEventListener('DOMContentLoaded', () => {

  // ── Mobile navigation toggle ──────────────────────────
  const toggle = document.querySelector('.menu-toggle');
  const nav    = document.querySelector('.nav-links');
  if (toggle && nav) {
    toggle.addEventListener('click', () => {
      const expanded = toggle.getAttribute('aria-expanded') === 'true';
      toggle.setAttribute('aria-expanded', String(!expanded));
      nav.classList.toggle('open');
    });
    // Close on outside click
    document.addEventListener('click', (e) => {
      if (!toggle.contains(e.target) && !nav.contains(e.target)) {
        nav.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
      }
    });
  }

  // ── Scroll-reveal (IntersectionObserver) ─────────────
  const reveals = document.querySelectorAll('.reveal');
  if (reveals.length) {
    const revealObs = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          revealObs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.07, rootMargin: '0px 0px -50px 0px' });
    reveals.forEach(el => revealObs.observe(el));
  }

  // ── Active ToC link on scroll ─────────────────────────
  const sections  = document.querySelectorAll('main [id], .reading-main [id]');
  const tocLinks  = document.querySelectorAll('.toc-list a');
  if (sections.length && tocLinks.length) {
    const tocObs = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const id = entry.target.id;
          tocLinks.forEach(a => {
            a.classList.toggle('active', a.getAttribute('href') === `#${id}`);
          });
        }
      });
    }, { rootMargin: '-15% 0px -75% 0px' });
    sections.forEach(s => tocObs.observe(s));
  }

  // ── Smooth reading progress bar ───────────────────────
  const reading = document.querySelector('.reading-main');
  if (reading) {
    const bar = document.createElement('div');
    bar.style.cssText = [
      'position:fixed', 'top:0', 'left:0', 'height:2px',
      'background:var(--oxblood)', 'z-index:999',
      'width:0%', 'transition:width 0.1s linear',
      'pointer-events:none'
    ].join(';');
    document.body.appendChild(bar);
    window.addEventListener('scroll', () => {
      const scrollTop  = window.scrollY;
      const docHeight  = document.documentElement.scrollHeight - window.innerHeight;
      bar.style.width  = docHeight > 0 ? `${(scrollTop / docHeight) * 100}%` : '0%';
    }, { passive: true });
  }

});
