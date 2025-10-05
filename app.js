(function () {
  const pages = {
    splash: document.getElementById('page-splash'),
    content: document.getElementById('page-content'),
    menu: document.getElementById('page-menu'),
    floods: document.getElementById('page-floods'),
    glaciers: document.getElementById('page-glaciers'),
    fires: document.getElementById('page-fires')
  };

  /**
   * Switch between pages with a subtle fade/slide animation.
   * Uses [hidden] attribute to remove inactive pages from layout.
   */
  function showPage(key) {
    Object.entries(pages).forEach(([k, el]) => {
      if (!el) return;
      const isTarget = k === key;
      if (isTarget) {
        el.hidden = false;
        // allow next frame to apply transition
        requestAnimationFrame(() => el.classList.add('is-active'));
      } else {
        el.classList.remove('is-active');
        // wait for CSS transition before hiding
        setTimeout(() => { el.hidden = true; }, 260);
      }
    });
    // Update location hash for basic history support
    location.hash = key;
  }

  // Delegate clicks for navigation
  document.addEventListener('click', (e) => {
    const target = e.target.closest('[data-nav]');
    if (!target) return;
    const key = target.getAttribute('data-nav');
    if (key && pages[key]) {
      e.preventDefault();
      showPage(key);
    }
  });

  // Keyboard navigation: Alt+Left to go back to menu from topic pages
  window.addEventListener('keydown', (e) => {
    if (e.altKey && e.key === 'ArrowLeft') {
      const current = (location.hash || '#splash').slice(1);
      if (current === 'floods' || current === 'glaciers' || current === 'fires') {
        showPage('menu');
      }
    }
  });

  // Hover glow follows cursor for cards
  document.querySelectorAll('.card').forEach((card) => {
    card.addEventListener('pointermove', (e) => {
      const rect = card.getBoundingClientRect();
      const mx = ((e.clientX - rect.left) / rect.width) * 100;
      const my = ((e.clientY - rect.top) / rect.height) * 100;
      card.style.setProperty('--mx', `${mx}%`);
      card.style.setProperty('--my', `${my}%`);
    });
  });

  // Initialize from hash or default to splash
  const initial = (location.hash || '#splash').slice(1);
  if (pages[initial]) {
    Object.values(pages).forEach((el) => el && (el.hidden = true));
    pages[initial].hidden = false;
    requestAnimationFrame(() => pages[initial].classList.add('is-active'));
  } else {
    showPage('splash');
  }
})();


