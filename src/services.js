// PetroCore Energy — Services Listing & Dynamic Service Details (?id=)
document.addEventListener('DOMContentLoaded', () => {
  const data = window.PETROCORE_DATA;
  if (!data) return;

  // 1. Services Listing Page (pages/services.html)
  const servicesGrid = document.getElementById('services-grid');
  const filterBar = document.getElementById('services-filter-bar');

  if (servicesGrid && filterBar) {
    let activeCategory = 'All';

    const renderServices = () => {
      const filtered = activeCategory === 'All'
        ? data.services
        : data.services.filter((s) => s.category === activeCategory);

      servicesGrid.innerHTML = filtered.map((service) => `
        <article class="service-card flex flex-col justify-between">
          <div>
            <div class="flex items-center justify-between gap-2 mb-4">
              <div class="service-icon-box" style="margin-bottom:0;" aria-hidden="true">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2v20M5 10l7-8 7 8M4 22h16M7 16h10"/></svg>
              </div>
              <span class="badge-tag">${service.category}</span>
            </div>
            <h3>${service.title}</h3>
            <p>${service.summary}</p>
          </div>
          <div class="pt-3 border-t border-[var(--color-border)] flex items-center justify-between">
            <span style="font-size:0.75rem; font-weight:600; color:var(--color-text-muted);">${service.sla}</span>
            <a href="service-details.html?id=${encodeURIComponent(service.id)}" class="service-link">
              View Details
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
            </a>
          </div>
        </article>
      `).join('');
    };

    filterBar.addEventListener('click', (e) => {
      const btn = e.target.closest('.filter-pill');
      if (!btn) return;
      activeCategory = btn.getAttribute('data-category') || 'All';
      filterBar.querySelectorAll('.filter-pill').forEach((p) => p.classList.remove('is-active'));
      btn.classList.add('is-active');
      renderServices();
    });

    renderServices();
  }

  // 2. Dynamic Service Details Page (pages/service-details.html?id=...)
  const detailMount = document.getElementById('service-detail-mount');
  if (detailMount) {
    const params = new URLSearchParams(window.location.search);
    const idParam = params.get('id');
    const service = data.services.find((s) => s.id === idParam) || data.services[0];

    document.title = `${service.title} — PetroCore Energy Services`;

    const heroTitle = document.getElementById('sd-hero-title');
    const heroSubtitle = document.getElementById('sd-hero-subtitle');
    const heroCategory = document.getElementById('sd-hero-category');
    if (heroTitle) heroTitle.textContent = service.title;
    if (heroSubtitle) heroSubtitle.textContent = service.summary;
    if (heroCategory) heroCategory.textContent = service.category;

    const overviewEl = document.getElementById('sd-description');
    const slaEl = document.getElementById('sd-sla');
    if (overviewEl) overviewEl.textContent = service.description;
    if (slaEl) slaEl.textContent = service.sla;

    const featuresList = document.getElementById('sd-features-list');
    if (featuresList) {
      featuresList.innerHTML = service.features.map((f) => `
        <li class="flex items-start gap-3">
          <span class="circle-arrow" style="margin-top:2px;" aria-hidden="true">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><polyline points="20 6 9 17 4 12"/></svg>
          </span>
          <span style="font-size:0.94rem; color:var(--color-text-secondary); font-weight:500;">${f}</span>
        </li>
      `).join('');
    }

    const pricingGrid = document.getElementById('sd-pricing-grid');
    if (pricingGrid) {
      pricingGrid.innerHTML = service.pricingTiers.map((tier, idx) => `
        <div class="corp-card ${idx === 1 ? 'border-[var(--color-accent)]' : ''}" style="${idx === 1 ? 'border-width:2px;' : ''}">
          <span class="badge-tag mb-3">${idx === 1 ? 'Recommended' : 'Standard Tier'}</span>
          <h3>${tier.name}</h3>
          <div style="font-size:2rem; font-weight:800; color:var(--color-text); margin:10px 0 4px;">
            ${tier.price} <span style="font-size:0.85rem; font-weight:500; color:var(--color-text-muted);">${tier.unit}</span>
          </div>
          <p>${tier.desc}</p>
          <a href="contact.html" class="btn-primary w-full">Request Proposal</a>
        </div>
      `).join('');
    }

    const faqList = document.getElementById('sd-faq-list');
    if (faqList) {
      faqList.innerHTML = service.faqs.map((faq, i) => `
        <div class="faq-item ${i === 0 ? 'is-open' : ''}">
          <button type="button" class="faq-trigger">
            <span>${faq.q}</span>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m6 9 6 6 6-6"/></svg>
          </button>
          <div class="faq-body">${faq.a}</div>
        </div>
      `).join('');
    }

    const otherServicesList = document.getElementById('sd-other-services');
    if (otherServicesList) {
      otherServicesList.innerHTML = data.services
        .filter((s) => s.id !== service.id)
        .slice(0, 4)
        .map((s) => `
          <a href="service-details.html?id=${encodeURIComponent(s.id)}" class="corp-card flex items-center justify-between gap-4" style="padding:18px 22px;">
            <div>
              <span style="font-size:0.7rem; font-weight:700; text-transform:uppercase; color:var(--color-text-muted);">${s.category}</span>
              <h4 style="font-size:1rem; font-weight:700; color:var(--color-text);">${s.title}</h4>
            </div>
            <span class="circle-arrow">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><path d="m9 18 6-6-6-6"/></svg>
            </span>
          </a>
        `).join('');
    }
  }
});
