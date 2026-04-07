// ==============================
//  SHOPIFY — MAIN JS
// ==============================

document.addEventListener('DOMContentLoaded', () => {

  // ---- LOADER ----
  const loader = document.getElementById('loader');
  setTimeout(() => loader && loader.classList.add('hidden'), 2000);

  // ---- CUSTOM CURSOR ----
  const cursor = document.getElementById('cursor');
  const dot = document.getElementById('cursorDot');
  let mouseX = 0, mouseY = 0;
  let curX = 0, curY = 0;
  document.addEventListener('mousemove', e => { mouseX = e.clientX; mouseY = e.clientY; });
  function animateCursor() {
    curX += (mouseX - curX) * 0.15;
    curY += (mouseY - curY) * 0.15;
    if (cursor) cursor.style.cssText = `left:${curX}px;top:${curY}px`;
    if (dot)    dot.style.cssText   = `left:${mouseX}px;top:${mouseY}px`;
    requestAnimationFrame(animateCursor);
  }
  animateCursor();
  document.querySelectorAll('a,button,.product-card,.cat-card,.btn-cart').forEach(el => {
    el.addEventListener('mouseenter', () => cursor && cursor.classList.add('hover'));
    el.addEventListener('mouseleave', () => cursor && cursor.classList.remove('hover'));
  });

  // ---- NAVBAR SCROLL ----
  const navbar = document.getElementById('navbar');
  window.addEventListener('scroll', () => {
    if (navbar) navbar.classList.toggle('scrolled', window.scrollY > 50);
    const btt = document.getElementById('backToTop');
    if (btt) btt.classList.toggle('show', window.scrollY > 400);
    // Hide topbar on scroll
    const topbar = document.getElementById('topbar');
    if (topbar) topbar.style.transform = window.scrollY > 60 ? 'translateY(-100%)' : 'translateY(0)';
  });

  // ---- BACK TO TOP ----
  const backToTop = document.getElementById('backToTop');
  if (backToTop) backToTop.addEventListener('click', () => window.scrollTo({ top:0, behavior:'smooth' }));

  // ---- MOBILE MENU ----
  const menuToggle = document.getElementById('menuToggle');
  const navLinks = document.getElementById('navLinks');
  if (menuToggle && navLinks) {
    menuToggle.addEventListener('click', () => {
      navLinks.classList.toggle('open');
      menuToggle.innerHTML = navLinks.classList.contains('open')
        ? '<i class="fas fa-times"></i>'
        : '<i class="fas fa-bars"></i>';
    });
    // Mobile dropdowns
    navLinks.querySelectorAll('.dropdown > a').forEach(a => {
      a.addEventListener('click', e => {
        if (window.innerWidth <= 900) {
          e.preventDefault();
          a.parentElement.classList.toggle('open');
        }
      });
    });
  }

  // ---- SEARCH OVERLAY ----
  const searchBtn = document.getElementById('searchBtn');
  const searchOverlay = document.getElementById('searchOverlay');
  const searchClose = document.getElementById('searchClose');
  const searchInput = document.getElementById('searchInput');
  searchBtn && searchBtn.addEventListener('click', () => {
    searchOverlay.classList.add('open');
    setTimeout(() => searchInput && searchInput.focus(), 300);
  });
  searchClose && searchClose.addEventListener('click', () => searchOverlay.classList.remove('open'));
  searchOverlay && searchOverlay.addEventListener('click', e => {
    if (e.target === searchOverlay) searchOverlay.classList.remove('open');
  });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') searchOverlay && searchOverlay.classList.remove('open');
  });

  // ---- HERO SLIDER ----
  const slides = document.querySelectorAll('.hero-slide');
  const dots   = document.querySelectorAll('.hero-dots .dot');
  let current = 0, autoSlide;
  function goTo(n) {
    slides[current].classList.remove('active');
    dots[current].classList.remove('active');
    current = (n + slides.length) % slides.length;
    slides[current].classList.add('active');
    dots[current].classList.add('active');
    const num = document.getElementById('slideNum');
    if (num) num.textContent = String(current + 1).padStart(2, '0');
  }
  function startAuto() { autoSlide = setInterval(() => goTo(current + 1), 5000); }
  function stopAuto()  { clearInterval(autoSlide); }
  document.getElementById('heroNext') && document.getElementById('heroNext').addEventListener('click', () => { stopAuto(); goTo(current + 1); startAuto(); });
  document.getElementById('heroPrev') && document.getElementById('heroPrev').addEventListener('click', () => { stopAuto(); goTo(current - 1); startAuto(); });
  dots.forEach((d, i) => d.addEventListener('click', () => { stopAuto(); goTo(i); startAuto(); }));
  if (slides.length) startAuto();

  // ---- RENDER TRENDING PRODUCTS ----
  const trendingGrid = document.getElementById('trendingGrid');
  if (trendingGrid) {
    renderProductsToGrid(PRODUCTS.slice(0, 8), trendingGrid);
    // Filter tabs
    document.querySelectorAll('.tab').forEach(tab => {
      tab.addEventListener('click', () => {
        document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
        tab.classList.add('active');
        const filter = tab.dataset.filter;
        const filtered = filter === 'all' ? PRODUCTS.slice(0,8) : PRODUCTS.filter(p => p.category === filter);
        renderProductsToGrid(filtered, trendingGrid);
        triggerReveal();
      });
    });
  }

  // ---- RENDER NEW ARRIVALS ----
  const newArrivalsGrid = document.getElementById('newArrivalsGrid');
  if (newArrivalsGrid) {
    renderProductsToGrid(NEW_ARRIVALS.slice(0, 8), newArrivalsGrid);
  }

  // ---- SCROLL ANIMATIONS ----
  function triggerReveal() {
    const els = document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .stagger');
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); } });
    }, { threshold: 0.1 });
    els.forEach(el => observer.observe(el));
  }
  triggerReveal();

  // ---- USER MENU ----
  const userBtn = document.getElementById('userBtn');
  if (userBtn) {
    userBtn.addEventListener('click', () => {
      const user = JSON.parse(localStorage.getItem('shopify_user') || 'null');
      window.location.href = user ? 'pages/account.html' : 'pages/login.html';
    });
  }

  // ---- NEWSLETTER FORM ----
  const nlBtn = document.querySelector('.nl-form button');
  const nlInput = document.querySelector('.nl-form input');
  if (nlBtn && nlInput) {
    nlBtn.addEventListener('click', () => {
      if (!nlInput.value || !nlInput.value.includes('@')) {
        nlInput.style.borderColor = '#ef4444';
        return;
      }
      nlInput.style.borderColor = '';
      nlBtn.textContent = 'Subscribed! ✓';
      nlBtn.style.background = '#10b981';
      nlInput.value = '';
      setTimeout(() => {
        nlBtn.textContent = 'Subscribe';
        nlBtn.style.background = '';
      }, 3000);
    });
  }

  // ---- CHECK USER LOGIN (update nav) ----
  const user = JSON.parse(localStorage.getItem('shopify_user') || 'null');
  if (user && userBtn) {
    userBtn.innerHTML = `<i class="fas fa-user-check"></i>`;
    userBtn.title = `Hi, ${user.name || user.email}`;
  }
});

// ---- Helper to render products ----
function renderProductsToGrid(products, container) {
  if (!container) return;
  container.innerHTML = products.length
    ? products.map(p => renderProductCard(p)).join('')
    : '<p style="text-align:center;color:var(--text-light);grid-column:1/-1;padding:40px">No products found.</p>';
  setTimeout(triggerRevealAll, 50);
}

function triggerRevealAll() {
  const els = document.querySelectorAll('.reveal:not(.visible)');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); });
  }, { threshold: 0.05 });
  els.forEach(el => observer.observe(el));
}

// Quick view modal styles (injected once)
const qvStyles = document.createElement('style');
qvStyles.textContent = `
.quick-view-modal { position:fixed; inset:0; z-index:99999; display:flex; align-items:center; justify-content:center; }
.qv-overlay { position:absolute; inset:0; background:rgba(13,10,30,0.7); backdrop-filter:blur(6px); }
.qv-content {
  position:relative; z-index:1;
  background:white; border-radius:20px; overflow:hidden;
  display:flex; max-width:820px; width:90vw; max-height:88vh;
  transform:scale(0.9); opacity:0; transition:all 0.35s ease;
}
.qv-content.open { transform:scale(1); opacity:1; }
.qv-close {
  position:absolute; top:16px; right:16px; z-index:10;
  width:36px; height:36px; border-radius:50%;
  background:rgba(0,0,0,0.08); font-size:0.9rem;
  display:flex; align-items:center; justify-content:center;
  transition:all 0.3s; cursor:pointer;
}
.qv-close:hover { background:var(--primary); color:white; }
.qv-img { width:45%; flex-shrink:0; }
.qv-img img { width:100%; height:100%; object-fit:cover; }
.qv-info { padding:36px; overflow-y:auto; flex:1; }
.qv-info h2 { font-family:var(--font-display); font-size:1.5rem; margin:8px 0 12px; }
.qv-sizes p { font-size:0.85rem; font-weight:600; margin-bottom:10px; color:var(--text-light); }
.size-btns { display:flex; gap:8px; flex-wrap:wrap; margin-bottom:20px; }
.size-btn {
  width:44px; height:44px; border-radius:8px;
  border:2px solid var(--border); font-weight:600; font-size:0.88rem;
  cursor:pointer; transition:all 0.2s;
}
.size-btn:hover, .size-btn.active { border-color:var(--primary); color:var(--primary); background:var(--primary-light); }
@media(max-width:600px){.qv-content{flex-direction:column} .qv-img{width:100%;height:220px}}
`;
document.head.appendChild(qvStyles);