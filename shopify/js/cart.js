// ==============================
//  SHOPIFY — CART & WISHLIST
// ==============================

// ---- CART ----
function getCart() {
  return JSON.parse(localStorage.getItem('shopify_cart') || '[]');
}
function saveCart(cart) {
  localStorage.setItem('shopify_cart', JSON.stringify(cart));
  updateCartBadge();
}
function addToCart(product, qty = 1, size = '', color = '') {
  const cart = getCart();
  const idx = cart.findIndex(i => i.id === product.id && i.size === size && i.color === color);
  if (idx > -1) {
    cart[idx].qty += qty;
  } else {
    cart.push({ ...product, qty, size, color, addedAt: Date.now() });
  }
  saveCart(cart);
  showToast(`"${product.name}" added to cart!`);
  animateCartIcon();
}
function removeFromCart(id, size = '', color = '') {
  let cart = getCart();
  cart = cart.filter(i => !(i.id === id && i.size === size && i.color === color));
  saveCart(cart);
}
function updateQty(id, qty, size = '', color = '') {
  const cart = getCart();
  const idx = cart.findIndex(i => i.id === id && i.size === size && i.color === color);
  if (idx > -1) {
    if (qty <= 0) { cart.splice(idx, 1); }
    else { cart[idx].qty = qty; }
  }
  saveCart(cart);
}
function clearCart() {
  localStorage.removeItem('shopify_cart');
  updateCartBadge();
}
function getCartTotal() {
  return getCart().reduce((sum, i) => sum + i.price * i.qty, 0);
}
function getCartCount() {
  return getCart().reduce((sum, i) => sum + i.qty, 0);
}

// ---- WISHLIST ----
function getWishlist() {
  return JSON.parse(localStorage.getItem('shopify_wishlist') || '[]');
}
function saveWishlist(list) {
  localStorage.setItem('shopify_wishlist', JSON.stringify(list));
  updateWishlistBadge();
}
function toggleWishlist(product) {
  let list = getWishlist();
  const idx = list.findIndex(i => i.id === product.id);
  if (idx > -1) {
    list.splice(idx, 1);
    showToast(`Removed from wishlist`);
    return false;
  } else {
    list.push({ ...product, addedAt: Date.now() });
    showToast(`Added to wishlist! ❤️`);
    return true;
  }
  saveWishlist(list);
}
function isWishlisted(id) {
  return getWishlist().some(i => i.id === id);
}

// Fix: save after toggle
const _toggleWishlist = toggleWishlist;
window.toggleWishlist = function(product) {
  let list = getWishlist();
  const idx = list.findIndex(i => i.id === product.id);
  let added;
  if (idx > -1) {
    list.splice(idx, 1);
    showToast(`Removed from wishlist`);
    added = false;
  } else {
    list.push({ ...product, addedAt: Date.now() });
    showToast(`Added to wishlist! ❤️`);
    added = true;
  }
  saveWishlist(list);
  return added;
};

// ---- BADGES ----
function updateCartBadge() {
  const count = getCartCount();
  document.querySelectorAll('#cartCount').forEach(el => {
    el.textContent = count;
    el.setAttribute('data-count', count);
    el.style.transform = count > 0 ? 'scale(1)' : 'scale(0)';
  });
}
function updateWishlistBadge() {
  const count = getWishlist().length;
  document.querySelectorAll('#wishlistCount').forEach(el => {
    el.textContent = count;
    el.setAttribute('data-count', count);
    el.style.transform = count > 0 ? 'scale(1)' : 'scale(0)';
  });
}

// ---- TOAST ----
function showToast(msg) {
  const toast = document.getElementById('cartToast');
  const msgEl = document.getElementById('toastMsg');
  if (!toast) return;
  if (msgEl) msgEl.textContent = msg;
  toast.classList.add('show');
  clearTimeout(toast._timer);
  toast._timer = setTimeout(() => toast.classList.remove('show'), 3000);
}

// ---- CART ICON ANIMATION ----
function animateCartIcon() {
  const icon = document.querySelector('.cart-btn');
  if (icon) {
    icon.classList.add('bounce');
    setTimeout(() => icon.classList.remove('bounce'), 600);
  }
}

// ---- RENDER PRODUCT CARD ----
function renderProductCard(product, showQuickBuy = true) {
  const wishlisted = isWishlisted(product.id);
  const badgeHTML = product.badge
    ? `<span class="badge-tag badge-${product.badge}">${product.badge.toUpperCase()}</span>`
    : '';
  return `
    <div class="product-card reveal" data-id="${product.id}" data-category="${product.category}">
      <div class="product-img-wrap">
        <img src="${(window.IMG_BASE||'')+product.img}" alt="${product.name}" loading="lazy"
          onerror="this.src='${(window.IMG_BASE||'')}images/placeholder.jpg'"/>
        <div class="product-badges">${badgeHTML}</div>
        <div class="product-actions">
          <button class="action-btn wishlist-btn ${wishlisted ? 'wishlisted' : ''}"
            onclick="handleWishlist(${product.id})" title="Wishlist">
            <i class="fa${wishlisted ? 's' : 'r'} fa-heart"></i>
          </button>
          <button class="action-btn" onclick="quickView(${product.id})" title="Quick View">
            <i class="fas fa-eye"></i>
          </button>
          <button class="action-btn" title="Compare">
            <i class="fas fa-exchange-alt"></i>
          </button>
        </div>
      </div>
      <div class="product-info">
        <p class="product-brand">${product.brand}</p>
        <h3 class="product-name">${product.name}</h3>
        <div class="product-rating">
          <span class="stars-small">${'★'.repeat(Math.floor(product.rating))}${'☆'.repeat(5-Math.floor(product.rating))}</span>
          <span class="rating-count">${product.rating} (${product.reviews})</span>
        </div>
        <div class="product-price">
          <span class="price-new">₹${product.price.toLocaleString()}</span>
          ${product.oldPrice ? `<span class="price-old">₹${product.oldPrice.toLocaleString()}</span>` : ''}
          ${product.discount ? `<span class="price-discount">${product.discount}% off</span>` : ''}
        </div>
        ${showQuickBuy ? `
        <button class="btn-cart ripple" onclick="addToCart(${JSON.stringify(product).replace(/"/g,"'")})">
          <i class="fas fa-shopping-bag"></i> Add to Cart
        </button>` : ''}
      </div>
    </div>
  `;
}

// Expose addToCart globally
window.addToCart = addToCart;

// ---- WISHLIST HANDLER ----
window.handleWishlist = function(id) {
  const product = [...PRODUCTS, ...NEW_ARRIVALS].find(p => p.id === id);
  if (!product) return;
  const added = window.toggleWishlist(product);
  // update icon
  document.querySelectorAll(`[data-id="${id}"] .wishlist-btn`).forEach(btn => {
    btn.classList.toggle('wishlisted', added);
    btn.innerHTML = `<i class="fa${added ? 's' : 'r'} fa-heart"></i>`;
    if (added) btn.querySelector('i').classList.add('heart-animate');
  });
};

// ---- QUICK VIEW ----
window.quickView = function(id) {
  const product = [...PRODUCTS, ...NEW_ARRIVALS].find(p => p.id === id);
  if (!product) return;
  const modal = document.createElement('div');
  modal.className = 'quick-view-modal';
  modal.innerHTML = `
    <div class="qv-overlay" onclick="this.parentElement.remove()"></div>
    <div class="qv-content">
      <button class="qv-close" onclick="this.closest('.quick-view-modal').remove()"><i class="fas fa-times"></i></button>
      <div class="qv-img"><img src="${(window.IMG_BASE||'')+product.img}" alt="${product.name}" onerror="this.src='${(window.IMG_BASE||'')}images/placeholder.jpg'"/></div>
      <div class="qv-info">
        <p class="product-brand">${product.brand}</p>
        <h2>${product.name}</h2>
        <div class="product-rating">
          <span class="stars-small">${'★'.repeat(Math.floor(product.rating))}</span>
          <span class="rating-count">${product.rating} (${product.reviews} reviews)</span>
        </div>
        <div class="product-price">
          <span class="price-new">₹${product.price.toLocaleString()}</span>
          ${product.oldPrice ? `<span class="price-old">₹${product.oldPrice.toLocaleString()}</span>` : ''}
          ${product.discount ? `<span class="price-discount">${product.discount}% off</span>` : ''}
        </div>
        <div class="qv-sizes">
          <p>Select Size:</p>
          <div class="size-btns">
            ${['XS','S','M','L','XL','XXL'].map(s=>`<button class="size-btn" onclick="this.closest('.size-btns').querySelectorAll('.size-btn').forEach(b=>b.classList.remove('active'));this.classList.add('active')">${s}</button>`).join('')}
          </div>
        </div>
        <button class="btn-cart ripple" style="width:100%" onclick="addToCart(${JSON.stringify(product).replace(/"/g,"'")});this.closest('.quick-view-modal').remove()">
          <i class="fas fa-shopping-bag"></i> Add to Cart
        </button>
        <a href="pages/product.html?id=${product.id}" class="btn-outline-dark" style="width:100%;margin-top:10px;display:flex;align-items:center;justify-content:center">View Full Details</a>
      </div>
    </div>
  `;
  document.body.appendChild(modal);
  setTimeout(() => modal.querySelector('.qv-content').classList.add('open'), 10);
};

// Init badges on page load
document.addEventListener('DOMContentLoaded', () => {
  updateCartBadge();
  updateWishlistBadge();
});