// =============================================
//  SHOPIFY — PAGE-COMMON.JS
//  Used by all category & inner pages
// =============================================

// ---- Render products grid ----
function renderProductsToGrid(products, container) {
  if (!container) return;
  if (!products || products.length === 0) {
    container.innerHTML = `
      <div style="grid-column:1/-1;text-align:center;padding:60px 20px;color:var(--text-light)">
        <i class="fas fa-box-open" style="font-size:3rem;color:#ddd;margin-bottom:16px;display:block"></i>
        <h3 style="font-size:1.4rem;margin-bottom:8px">No products found</h3>
        <p>Try changing your filters</p>
      </div>`;
    return;
  }
  container.innerHTML = products.map(p => renderProductCard(p)).join('');
  setTimeout(triggerRevealAll, 80);
}

// ---- Scroll reveal ----
function triggerRevealAll() {
  const els = document.querySelectorAll('.reveal:not(.visible)');
  if (!els.length) return;
  const observer = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); });
  }, { threshold: 0.05 });
  els.forEach(el => observer.observe(el));
}

// ---- Sort products ----
function sortProductsBy(products, sortVal) {
  const arr = [...products];
  if (sortVal === 'Price: Low to High') return arr.sort((a,b) => a.price - b.price);
  if (sortVal === 'Price: High to Low') return arr.sort((a,b) => b.price - a.price);
  if (sortVal === 'Rating') return arr.sort((a,b) => b.rating - a.rating);
  if (sortVal === 'Newest First') return arr.sort((a,b) => (b.id - a.id));
  if (sortVal === 'Most Popular') return arr.sort((a,b) => b.reviews - a.reviews);
  return arr; // Recommended
}

// ---- Filter by price ----
function filterByPrice(products, maxPrice) {
  return products.filter(p => p.price <= maxPrice);
}

// ---- Filter by discount ----
function filterByDiscount(products, minDiscount) {
  return products.filter(p => (p.discount || 0) >= minDiscount);
}

// ---- Category page init helper ----
function initCategoryPage(categoryName, gridId, countId) {
  const allProducts = [...(window.PRODUCTS || []), ...(window.NEW_ARRIVALS || [])];
  let baseProducts = categoryName === 'all'
    ? allProducts
    : allProducts.filter(p => p.category === categoryName);

  const grid = document.getElementById(gridId);
  const countEl = document.getElementById(countId);

  function refresh() {
    let filtered = [...baseProducts];

    // Price filter
    const priceRange = document.getElementById('priceRange');
    if (priceRange) filtered = filterByPrice(filtered, parseInt(priceRange.value));

    // Discount filter
    const discChecks = document.querySelectorAll('.disc-check:checked');
    if (discChecks.length) {
      const minDisc = Math.max(...[...discChecks].map(c => parseInt(c.value)));
      filtered = filterByDiscount(filtered, minDisc);
    }

    // Rating filter
    const ratingChecks = document.querySelectorAll('.rating-check:checked');
    if (ratingChecks.length) {
      const minRating = Math.min(...[...ratingChecks].map(c => parseFloat(c.value)));
      filtered = filtered.filter(p => p.rating >= minRating);
    }

    // Sort
    const sortEl = document.getElementById('sortBy');
    if (sortEl) filtered = sortProductsBy(filtered, sortEl.value);

    renderProductsToGrid(filtered, grid);
    if (countEl) countEl.textContent = `Showing ${filtered.length} product${filtered.length !== 1 ? 's' : ''}`;
  }

  // Wire up all filter inputs
  document.querySelectorAll('.filter-sidebar input, #sortBy, #priceRange').forEach(el => {
    el.addEventListener('change', refresh);
    el.addEventListener('input', refresh);
  });
  document.querySelectorAll('.sf').forEach(btn => {
    btn.addEventListener('click', () => {
      btn.classList.toggle('active');
      refresh();
    });
  });

  // Initial render
  refresh();

  // Badges & back-to-top
  if (typeof updateCartBadge === 'function') updateCartBadge();
  if (typeof updateWishlistBadge === 'function') updateWishlistBadge();
  const btt = document.getElementById('backToTop');
  if (btt) {
    window.addEventListener('scroll', () => btt.classList.toggle('show', window.scrollY > 300));
    btt.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
  }

  return { refresh, baseProducts };
}

// ---- Clear filters ----
function clearFilters() {
  document.querySelectorAll('.filter-sidebar input[type=checkbox]').forEach(c => c.checked = false);
  document.querySelectorAll('.sf').forEach(s => s.classList.remove('active'));
  const pr = document.getElementById('priceRange');
  if (pr) { pr.value = pr.max || 10000; }
  const pv = document.getElementById('priceVal');
  if (pv) pv.textContent = '₹' + (pr ? pr.value : '10000');
  // re-trigger
  const ev = new Event('change');
  document.querySelectorAll('.filter-sidebar input').forEach(el => el.dispatchEvent(ev));
}