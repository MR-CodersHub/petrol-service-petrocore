// PetroCore Energy — Blog Search/Filter & Dynamic Article Details (?id=)
document.addEventListener('DOMContentLoaded', () => {
  const data = window.PETROCORE_DATA;
  if (!data) return;

  // 1. Blog Listing Page (pages/blog.html)
  const blogGrid = document.getElementById('blog-grid');
  const searchInput = document.getElementById('blog-search-input');
  const filterBar = document.getElementById('blog-filter-bar');
  const emptyState = document.getElementById('blog-empty-state');

  if (blogGrid && filterBar) {
    const urlQuery = new URLSearchParams(window.location.search).get('q') || '';
    if (searchInput && urlQuery) {
      searchInput.value = urlQuery;
    }

    let activeCategory = 'All';

    const renderArticles = () => {
      const query = (searchInput?.value || '').trim().toLowerCase();
      const filtered = data.articles.filter((art) => {
        const matchesCat = activeCategory === 'All' || art.category === activeCategory;
        const matchesQuery = !query ||
          art.title.toLowerCase().includes(query) ||
          art.excerpt.toLowerCase().includes(query) ||
          art.tags.some((t) => t.toLowerCase().includes(query));
        return matchesCat && matchesQuery;
      });

      if (filtered.length === 0) {
        blogGrid.innerHTML = '';
        if (emptyState) emptyState.style.display = 'block';
        return;
      }

      if (emptyState) emptyState.style.display = 'none';
      blogGrid.innerHTML = filtered.map((art) => `
        <article class="corp-card flex flex-col justify-between">
          <div>
            <div class="flex items-center justify-between gap-2 mb-3">
              <span class="badge-tag">${art.category}</span>
              <span style="font-size:0.75rem; color:var(--color-text-muted);">${art.readTime}</span>
            </div>
            <h3>${art.title}</h3>
            <p>${art.excerpt}</p>
          </div>
          <div class="pt-3 border-t border-[var(--color-border)] flex items-center justify-between">
            <span style="font-size:0.76rem; color:var(--color-text-muted);">${art.date}</span>
            <a href="blog-details.html?id=${encodeURIComponent(art.id)}" class="service-link">
              Read Article
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
            </a>
          </div>
        </article>
      `).join('');
    };

    searchInput?.addEventListener('input', renderArticles);
    filterBar.addEventListener('click', (e) => {
      const btn = e.target.closest('.filter-pill');
      if (!btn) return;
      activeCategory = btn.getAttribute('data-category') || 'All';
      filterBar.querySelectorAll('.filter-pill').forEach((p) => p.classList.remove('is-active'));
      btn.classList.add('is-active');
      renderArticles();
    });

    renderArticles();
  }

  // 2. Dynamic Blog Details Page (pages/blog-details.html?id=...)
  const articleMount = document.getElementById('blog-detail-mount');
  if (articleMount) {
    const params = new URLSearchParams(window.location.search);
    const idParam = params.get('id');
    const article = data.articles.find((a) => a.id === idParam) || data.articles[0];

    document.title = `${article.title} — PetroCore Energy Insights`;

    const setEl = (id, text) => {
      const el = document.getElementById(id);
      if (el) el.textContent = text;
    };

    setEl('bd-category', article.category);
    setEl('bd-title', article.title);
    setEl('bd-meta', `${article.author} • ${article.date} • ${article.readTime}`);

    const bodyEl = document.getElementById('bd-body');
    if (bodyEl) {
      bodyEl.innerHTML = article.content.map((p) => `<p style="margin-bottom:18px; color:var(--color-text-secondary); line-height:1.75; font-size:0.98rem;">${p}</p>`).join('');
    }

    const tagsEl = document.getElementById('bd-tags');
    if (tagsEl) {
      tagsEl.innerHTML = article.tags.map((t) => `<span class="badge-tag">${t}</span>`).join('');
    }

    const relatedEl = document.getElementById('bd-related-list');
    if (relatedEl) {
      relatedEl.innerHTML = data.articles
        .filter((a) => a.id !== article.id)
        .slice(0, 4)
        .map((a) => `
          <a href="blog-details.html?id=${encodeURIComponent(a.id)}" class="block py-3 border-b border-[var(--color-border)] hover:text-[var(--color-accent-hover)] transition">
            <span style="display:block; font-size:0.7rem; font-weight:700; text-transform:uppercase; color:var(--color-text-muted);">${a.category}</span>
            <span style="font-size:0.88rem; font-weight:700; color:var(--color-text);">${a.title}</span>
          </a>
        `).join('');
    }
  }
});
