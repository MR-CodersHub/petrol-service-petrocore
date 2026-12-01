// PetroCore Energy — Shared Reusable Footer + Newsletter Controller
(function () {
  const isPagesDir = window.location.pathname.replace(/\\/g, '/').includes('/pages/');
  const base = isPagesDir ? '../' : '';

  const footerHTML = `
  <footer class="site-footer" id="footer">
    <div class="container">
      <div class="footer-grid">
        <div>
          <a href="${base}index.html" class="brand-logo">
            <img src="${base}assets/logo.png" alt="PetroCore Energy Logo" class="brand-logo-img" />
            <span>petrocore<span class="brand-logo-dot">.</span></span>
          </a>
          <p class="footer-brand-desc">
            Delivering dependable oilfield support, bulk fuel distribution, and pipeline maintenance across global energy markets.
          </p>

          <form class="footer-newsletter" id="newsletter-form" novalidate>
            <label for="newsletter-email" style="display:block; font-size:0.75rem; font-weight:700; text-transform:uppercase; letter-spacing:0.06em; color:#fff; margin-bottom:8px;">
              Energy Dispatch Newsletter
            </label>
            <div class="footer-newsletter-row">
              <input type="email" id="newsletter-email" class="footer-newsletter-input" placeholder="Enter work email..." required />
              <button type="submit" class="btn-primary" style="padding:10px 16px;">Join</button>
            </div>
            <p class="form-error-msg" id="newsletter-error">Please enter a valid corporate email address.</p>
            <div class="form-success-banner" id="newsletter-success" style="color:#fff; padding:10px 12px; font-size:0.8rem; margin-top:10px;">
              Subscribed! You will receive our monthly energy &amp; operations briefing.
            </div>
          </form>
        </div>

        <div>
          <h4 class="footer-heading">Company</h4>
          <ul class="footer-links">
            <li><a href="${base}index.html">Home</a></li>
            <li><a href="${base}pages/home-2.html">Niche Operations</a></li>
            <li><a href="${base}pages/about.html">About Us</a></li>
            <li><a href="${base}pages/blog.html">Insights &amp; Blog</a></li>
            <li><a href="${base}pages/contact.html">Contact &amp; Quotes</a></li>
          </ul>
        </div>

        <div>
          <h4 class="footer-heading">Services &amp; Legal</h4>
          <ul class="footer-links">
            <li><a href="${base}pages/service-details.html?id=oilfield-support">Oilfield Support</a></li>
            <li><a href="${base}pages/service-details.html?id=fuel-distribution">Fuel Distribution</a></li>
            <li><a href="${base}pages/service-details.html?id=pipeline-maintenance">Pipeline Maintenance</a></li>
            <li><a href="${base}pages/pricing.html">Pricing &amp; Retainers</a></li>
            <li><a href="${base}pages/FAQ.html">General FAQs</a></li>
          </ul>
        </div>

        <div>
          <h4 class="footer-heading">Headquarters</h4>
          <div class="footer-contact-list">
            <div class="footer-contact-item">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>
              <span>1200 Energy Corridor Blvd, Suite 400, Houston, TX</span>
            </div>
            <div class="footer-contact-item">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
              <span>+1 (713) 555-0192</span>
            </div>
            <div class="footer-contact-item">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>
              <span>contact@petrocore-energy.com</span>
            </div>
          </div>
        </div>
      </div>

      <div class="footer-bottom">
        <span>&copy; 2026 PetroCore Energy Services. All rights reserved.</span>
        <div style="display:flex; gap:18px; flex-wrap:wrap;">
          <a href="${base}pages/Privacy-policy.html">Privacy Policy</a>
          <a href="${base}pages/Terms-of-service.html">Terms of Service</a>
          <a href="${base}pages/coming-soon.html">Terminal Launch</a>
          <a href="${base}pages/404.html">404</a>
        </div>
      </div>
    </div>
  </footer>`;

  const mount = document.getElementById('footer-mount');
  if (mount) {
    mount.innerHTML = footerHTML;
  }
})();
