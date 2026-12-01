// PetroCore Energy — Shared Reusable Navbar, Theme (Dark/Light) & RTL Controller
(function () {
  const isPagesDir = window.location.pathname.replace(/\\/g, '/').includes('/pages/');
  const base = isPagesDir ? '../' : '';

  // Ensure favicon uses assets/logo.png across all pages
  let favicon = document.querySelector('link[rel="icon"]');
  if (!favicon) {
    favicon = document.createElement('link');
    favicon.rel = 'icon';
    favicon.type = 'image/png';
    document.head.appendChild(favicon);
  }
  favicon.href = `${base}assets/logo.png`;

  // Determine active route for highlighting
  const path = window.location.pathname.replace(/\\/g, '/').toLowerCase();
  const isActive = (match) => {
    if (match === 'home') return !isPagesDir || path.endsWith('/index.html');
    return path.includes(match);
  };

  // Theme initialization (System preference + localStorage)
  const savedTheme = localStorage.getItem('petrocore-theme');
  const systemPrefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
  const initialTheme = savedTheme || (systemPrefersDark ? 'dark' : 'light');
  document.documentElement.setAttribute('data-theme', initialTheme);

  // RTL initialization (localStorage)
  const savedDir = localStorage.getItem('petrocore-dir') || 'ltr';
  document.documentElement.setAttribute('dir', savedDir);

  const isHeroPage = isActive('home') || isActive('home-2.html');

  const navbarHTML = `
  <header class="site-header ${isHeroPage ? '' : 'is-solid'}" id="site-header">
    <div class="top-bar">
      <div class="container top-bar-inner">
        <div class="top-bar-toggles">
          <button type="button" class="utility-pill-btn" id="theme-toggle-btn" aria-label="Toggle Dark or Light Mode">
            <span id="theme-toggle-label">${initialTheme === 'dark' ? '☀ Light' : '☾ Dark'}</span>
          </button>
          <button type="button" class="utility-pill-btn ${savedDir === 'rtl' ? 'is-active' : ''}" id="rtl-toggle-btn" aria-label="Toggle RTL or LTR Layout">
            <span id="rtl-toggle-label">${savedDir === 'rtl' ? 'LTR' : 'RTL'}</span>
          </button>
        </div>

        <div class="top-bar-right">
          <div class="top-bar-contact">
            <a href="tel:+17135550192" class="top-bar-item">
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
              <span>+1 (713) 555-0192</span>
            </a>
            <a href="mailto:contact@petrocore-energy.com" class="top-bar-item">
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>
              <span>contact@petrocore-energy.com</span>
            </a>
          </div>
          <div class="top-bar-social" aria-label="Social Media">
            <a href="#footer-mount" aria-label="Facebook">
              <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
            </a>
            <a href="#footer-mount" aria-label="Twitter">
              <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor"><path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"/></svg>
            </a>
            <a href="#footer-mount" aria-label="Instagram">
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>
            </a>
            <a href="#footer-mount" aria-label="LinkedIn">
              <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/></svg>
            </a>
          </div>
        </div>
      </div>
    </div>

    <div class="main-nav-wrap">
      <div class="container main-nav-inner">
        <div class="nav-left">
          <a href="${base}index.html" class="brand-logo" aria-label="PetroCore Energy Home">
            <img src="${base}assets/logo.png" alt="PetroCore Energy Logo" class="brand-logo-img" />
            <span>petrocore<span class="brand-logo-dot">.</span></span>
          </a>

          <nav aria-label="Primary Navigation">
            <ul class="nav-links" id="nav-links">
              <li class="nav-item">
                <a href="${base}index.html" class="nav-link ${isActive('home') ? 'active' : ''}">HOME</a>
              </li>
              <li class="nav-item">
                <a href="${base}pages/home-2.html" class="nav-link ${isActive('home-2') ? 'active' : ''}">NICHE OPS</a>
              </li>
              <li class="nav-item">
                <a href="${base}pages/about.html" class="nav-link ${isActive('about') ? 'active' : ''}">
                  ABOUT
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="m6 9 6 6 6-6"/></svg>
                </a>
                <div class="nav-dropdown">
                  <a href="${base}pages/about.html">Company &amp; History</a>
                  <a href="${base}pages/FAQ.html">General FAQs</a>
                  <a href="${base}pages/coming-soon.html">Q3 Terminal Launch</a>
                </div>
              </li>
              <li class="nav-item">
                <a href="${base}pages/services.html" class="nav-link ${isActive('service') ? 'active' : ''}">
                  SERVICES
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="m6 9 6 6 6-6"/></svg>
                </a>
                <div class="nav-dropdown">
                  <a href="${base}pages/services.html">All Services</a>
                  <a href="${base}pages/service-details.html?id=oilfield-support">Oilfield Support</a>
                  <a href="${base}pages/service-details.html?id=fuel-distribution">Fuel Distribution</a>
                  <a href="${base}pages/service-details.html?id=pipeline-maintenance">Pipeline Maintenance</a>
                </div>
              </li>
              <li class="nav-item">
                <a href="${base}pages/pricing.html" class="nav-link ${isActive('pricing') ? 'active' : ''}">PRICING</a>
              </li>
              <li class="nav-item">
                <a href="${base}pages/blog.html" class="nav-link ${isActive('blog') ? 'active' : ''}">BLOG</a>
              </li>
              <li class="nav-item">
                <a href="${base}pages/contact.html" class="nav-link ${isActive('contact') ? 'active' : ''}">CONTACT</a>
              </li>
            </ul>
          </nav>
        </div>

        <div class="nav-actions">
          <button type="button" class="icon-btn" id="search-open-btn" aria-label="Search site">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
          </button>
          <button type="button" class="icon-btn mobile-menu-btn" id="mobile-menu-toggle" aria-label="Toggle navigation menu">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><line x1="3" x2="21" y1="6" y2="6"/><line x1="3" x2="21" y1="12" y2="12"/><line x1="3" x2="21" y1="18" y2="18"/></svg>
          </button>
        </div>
      </div>
    </div>
  </header>

  <div class="modal-backdrop" id="search-modal" role="dialog" aria-modal="true" aria-labelledby="search-modal-title">
    <div class="modal-box">
      <button type="button" class="modal-close" id="search-close-btn" aria-label="Close search">&times;</button>
      <h3 id="search-modal-title" style="font-size: 1.15rem; font-weight: 700;">Search PetroCore Energy</h3>
      <p style="font-size: 0.85rem; color: rgba(255,255,255,0.68); margin-top: 4px;">Find services, technical articles, or quotation contacts.</p>
      <form class="search-input-wrap" action="${base}pages/blog.html" method="get">
        <input type="search" id="site-search-input" name="q" class="search-input" placeholder="e.g. Pipeline maintenance, CCUS, fuel..." />
        <button type="submit" class="btn-primary">Search</button>
      </form>
    </div>
  </div>`;

  const mount = document.getElementById('navbar-mount');
  if (mount) {
    mount.innerHTML = navbarHTML;
  }

  // Wire up header interactions
  const header = document.getElementById('site-header');
  const handleScroll = () => {
    if (!header) return;
    if (window.scrollY > 40) header.classList.add('is-scrolled');
    else header.classList.remove('is-scrolled');
  };
  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();

  document.getElementById('mobile-menu-toggle')?.addEventListener('click', () => {
    document.getElementById('nav-links')?.classList.toggle('is-open');
  });

  // Theme toggle
  const themeBtn = document.getElementById('theme-toggle-btn');
  const themeLabel = document.getElementById('theme-toggle-label');
  themeBtn?.addEventListener('click', () => {
    const current = document.documentElement.getAttribute('data-theme') || 'light';
    const next = current === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    localStorage.setItem('petrocore-theme', next);
    if (themeLabel) themeLabel.textContent = next === 'dark' ? '☀ Light' : '☾ Dark';
  });

  // RTL toggle
  const rtlBtn = document.getElementById('rtl-toggle-btn');
  const rtlLabel = document.getElementById('rtl-toggle-label');
  rtlBtn?.addEventListener('click', () => {
    const current = document.documentElement.getAttribute('dir') || 'ltr';
    const next = current === 'rtl' ? 'ltr' : 'rtl';
    document.documentElement.setAttribute('dir', next);
    localStorage.setItem('petrocore-dir', next);
    rtlBtn.classList.toggle('is-active', next === 'rtl');
    if (rtlLabel) rtlLabel.textContent = next === 'rtl' ? 'LTR' : 'RTL';
  });

  // Search Modal
  const searchModal = document.getElementById('search-modal');
  const searchInput = document.getElementById('site-search-input');
  document.getElementById('search-open-btn')?.addEventListener('click', () => {
    searchModal?.classList.add('is-open');
    setTimeout(() => searchInput?.focus(), 60);
  });
  document.getElementById('search-close-btn')?.addEventListener('click', () => {
    searchModal?.classList.remove('is-open');
  });
  searchModal?.addEventListener('click', (e) => {
    if (e.target === searchModal) searchModal.classList.remove('is-open');
  });
})();
