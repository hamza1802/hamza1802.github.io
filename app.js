(function () {
  const data = window.PORTFOLIO_DATA;
  if (!data) return;

  const { profile, featuredIds, projects } = data;

  let activeCategory = 'All';
  let searchQuery = '';

  const byId = new Map(projects.map((p) => [p.id, p]));

  function escapeHtml(value) {
    return String(value)
      .replaceAll('&', '&amp;')
      .replaceAll('<', '&lt;')
      .replaceAll('>', '&gt;')
      .replaceAll('"', '&quot;')
      .replaceAll("'", '&#39;');
  }

  function hydrateProfile() {
    document.getElementById('brand-monogram').textContent = profile.monogram;
    document.getElementById('hero-handle').textContent = `@${profile.handle}`;
    document.getElementById('hero-headline').textContent = profile.headline;
    document.getElementById('hero-bio').textContent = profile.bio;
    document.getElementById('hero-github').href = profile.github;

    document.getElementById('meta-education').textContent = profile.education;
    document.getElementById('meta-location').textContent = profile.location;
    document.getElementById('meta-count').textContent = `${projects.length} Listed (+ Private)`;
    document.getElementById('meta-focus').textContent = profile.focus;

    document.getElementById('contact-github').href = profile.github;
    const emailEl = document.getElementById('contact-email');
    emailEl.href = `mailto:${profile.email}`;
    document.getElementById('contact-email-label').textContent = `${profile.email} ↗`;
    document.getElementById('contact-linkedin').href = profile.linkedin;
    document.getElementById('contact-whatsapp').href = profile.whatsappUrl;
    document.getElementById('contact-whatsapp-label').textContent = `${profile.whatsapp} ↗`;
  }

  function renderFeatured() {
    const container = document.getElementById('featured-list');
    const items = featuredIds.map((id) => byId.get(id)).filter(Boolean);

    container.innerHTML = items
      .map((item) => {
        const previewHtml = item.image
          ? `<div class="featured-preview"><img src="${escapeHtml(item.image)}" alt="${escapeHtml(item.name)} output preview" loading="lazy" /></div>`
          : '';

        const tagsHtml = item.stack
          .map((t) => `<span class="tag">${escapeHtml(t)}</span>`)
          .join('');

        const repoBtn = item.repo
          ? `<a href="${escapeHtml(item.repo)}" target="_blank" rel="noopener noreferrer" class="link-action">Repository ↗</a>`
          : '';

        const liveBtn = item.live
          ? `<a href="${escapeHtml(item.live)}" target="_blank" rel="noopener noreferrer" class="link-action">Live Site ↗</a>`
          : '';

        return `
          <article class="featured-card">
            <div class="featured-index mono">${escapeHtml(item.index)}</div>
            <div class="featured-main">
              <h3>${escapeHtml(item.name)}</h3>
              <p class="featured-subtitle">${escapeHtml(item.subtitle)}</p>
              <span class="featured-metrics mono">${escapeHtml(item.metrics)}</span>
              <p class="featured-summary">${escapeHtml(item.summary)}</p>
              ${previewHtml}
              <div class="tag-list">${tagsHtml}</div>
            </div>
            <div class="featured-actions">
              <button type="button" class="link-action js-inspect" data-project-id="${escapeHtml(item.id)}">
                Details →
              </button>
              ${repoBtn}
              ${liveBtn}
            </div>
          </article>
        `;
      })
      .join('');
  }

  function renderArchive() {
    const listEl = document.getElementById('archive-list');
    const emptyEl = document.getElementById('archive-empty');
    const q = searchQuery.trim().toLowerCase();

    const filtered = projects.filter((p) => {
      const catMatch = activeCategory === 'All' || p.category === activeCategory;
      if (!catMatch) return false;
      if (!q) return true;
      const haystack = [p.name, p.subtitle, p.category, ...p.stack].join(' ').toLowerCase();
      return haystack.includes(q);
    });

    if (filtered.length === 0) {
      listEl.innerHTML = '';
      emptyEl.hidden = false;
      return;
    }

    emptyEl.hidden = true;
    listEl.innerHTML = filtered
      .map((p) => {
        return `
          <button type="button" class="archive-row js-inspect" data-project-id="${escapeHtml(p.id)}">
            <span class="mono">${escapeHtml(p.index)}</span>
            <span>
              <span class="archive-row-title">${escapeHtml(p.name)}</span>
              <span class="archive-row-sub">${escapeHtml(p.subtitle)}</span>
            </span>
            <span class="archive-row-cat">${escapeHtml(p.category)}</span>
            <span class="archive-row-stack">${escapeHtml(p.stack.join(' · '))}</span>
            <span class="mono align-right">INSPECT →</span>
          </button>
        `;
      })
      .join('');
  }

  function openModal(projectId) {
    const p = byId.get(projectId);
    if (!p) return;

    const modal = document.getElementById('project-modal');
    document.getElementById('modal-index').textContent = `${p.index} / ${p.year}`;
    document.getElementById('modal-category').textContent = `${p.category.toUpperCase()} — ${p.metrics}`;
    document.getElementById('modal-title').textContent = p.name;
    document.getElementById('modal-subtitle').textContent = p.subtitle;
    document.getElementById('modal-summary').textContent = p.summary;

    const imgWrap = document.getElementById('modal-image-wrap');
    const imgEl = document.getElementById('modal-image');
    if (p.image) {
      imgEl.src = p.image;
      imgEl.alt = `${p.name} render`;
      imgWrap.hidden = false;
    } else {
      imgWrap.hidden = true;
      imgEl.removeAttribute('src');
    }

    document.getElementById('modal-highlights').innerHTML = p.highlights
      .map((h) => `<li>${escapeHtml(h)}</li>`)
      .join('');

    document.getElementById('modal-stack').innerHTML = p.stack
      .map((t) => `<span class="tag">${escapeHtml(t)}</span>`)
      .join('');

    const repoEl = document.getElementById('modal-repo');
    if (p.repo) {
      repoEl.href = p.repo;
      repoEl.hidden = false;
    } else {
      repoEl.hidden = true;
    }
    const liveEl = document.getElementById('modal-live');
    if (p.live) {
      liveEl.href = p.live;
      liveEl.hidden = false;
    } else {
      liveEl.hidden = true;
    }

    modal.hidden = false;
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeModal() {
    const modal = document.getElementById('project-modal');
    if (modal.hidden) return;
    modal.hidden = true;
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  function bindEvents() {
    document.getElementById('filter-bar').addEventListener('click', (e) => {
      const btn = e.target.closest('.filter-btn');
      if (!btn) return;
      activeCategory = btn.dataset.category;
      document.querySelectorAll('.filter-btn').forEach((b) => {
        const active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-selected', String(active));
      });
      renderArchive();
    });

    document.getElementById('project-search').addEventListener('input', (e) => {
      searchQuery = e.target.value;
      renderArchive();
    });

    document.addEventListener('click', (e) => {
      const trigger = e.target.closest('.js-inspect');
      if (trigger) {
        openModal(trigger.dataset.projectId);
      }
    });

    document.getElementById('modal-close').addEventListener('click', closeModal);
    document.getElementById('project-modal').addEventListener('click', (e) => {
      if (e.target.id === 'project-modal') closeModal();
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closeModal();
    });
  }

  hydrateProfile();
  renderFeatured();
  renderArchive();
  bindEvents();
})();
