// ---------------- CART ----------------
const CART_KEY = 'feltHorizonCart';

function getCart() {
  try {
    const raw = localStorage.getItem(CART_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch (e) {
    return [];
  }
}

function saveCart(cart) {
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
  updateCartBadge();
}

function addToCart(productName, qty = 500) {
  const cart = getCart();
  const existing = cart.find(item => item.name === productName);
  if (existing) {
    existing.qty += qty;
  } else {
    cart.push({ name: productName, qty: qty });
  }
  saveCart(cart);
}

function removeFromCart(productName) {
  const cart = getCart().filter(item => item.name !== productName);
  saveCart(cart);
}

function updateCartQty(productName, qty) {
  const cart = getCart();
  const item = cart.find(i => i.name === productName);
  if (item) {
    item.qty = Math.max(1, parseInt(qty, 10) || 1);
    saveCart(cart);
  }
}

function clearCart() {
  saveCart([]);
}

function cartItemCount() {
  return getCart().reduce((sum, item) => sum + 1, 0);
}

function updateCartBadge() {
  const badge = document.getElementById('cartBadge');
  if (badge) {
    const count = cartItemCount();
    badge.textContent = count;
    badge.style.display = count > 0 ? 'flex' : 'none';
  }
}
updateCartBadge();

// Wire up "Add to Cart" buttons (present on products.html)
document.querySelectorAll('.add-to-cart').forEach(btn => {
  btn.addEventListener('click', () => {
    const product = btn.getAttribute('data-product');
    addToCart(product, 500);
    const original = btn.innerHTML;
    btn.classList.add('added');
    btn.innerHTML = 'Added to Cart ✓';
    setTimeout(() => {
      btn.classList.remove('added');
      btn.innerHTML = original;
    }, 1500);
  });
});

// Render cart page contents (present on cart.html)
const cartListEl = document.getElementById('cartList');
if (cartListEl) {
  function renderCart() {
    const cart = getCart();
    const emptyEl = document.getElementById('cartEmpty');
    const summaryEl = document.getElementById('cartSummary');
    if (cart.length === 0) {
      cartListEl.innerHTML = '';
      if (emptyEl) emptyEl.style.display = 'block';
      if (summaryEl) summaryEl.style.display = 'none';
      return;
    }
    if (emptyEl) emptyEl.style.display = 'none';
    if (summaryEl) summaryEl.style.display = 'flex';

    cartListEl.innerHTML = cart.map(item => `
      <div class="cart-row" data-name="${item.name.replace(/"/g, '&quot;')}">
        <div class="cart-row-name">${item.name}</div>
        <div class="cart-row-qty">
          <label>Qty</label>
          <input type="number" min="1" step="1" value="${item.qty}" class="cart-qty-input">
        </div>
        <button type="button" class="cart-remove" aria-label="Remove">Remove</button>
      </div>
    `).join('');

    cartListEl.querySelectorAll('.cart-qty-input').forEach(input => {
      input.addEventListener('change', (e) => {
        const row = e.target.closest('.cart-row');
        updateCartQty(row.getAttribute('data-name'), e.target.value);
      });
    });
    cartListEl.querySelectorAll('.cart-remove').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const row = e.target.closest('.cart-row');
        removeFromCart(row.getAttribute('data-name'));
        renderCart();
      });
    });
  }
  renderCart();

  const clearBtn = document.getElementById('clearCartBtn');
  if (clearBtn) {
    clearBtn.addEventListener('click', () => {
      clearCart();
      renderCart();
    });
  }
}

// Mobile nav toggle
const burger = document.getElementById('burgerBtn');
const navLinks = document.getElementById('navLinks');
if (burger && navLinks) {
  burger.addEventListener('click', () => navLinks.classList.toggle('open'));
  navLinks.querySelectorAll('a').forEach(a => a.addEventListener('click', () => navLinks.classList.remove('open')));
}

// Scroll reveal
const revealEls = document.querySelectorAll('.reveal');
const io = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('in');
      io.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
revealEls.forEach(el => io.observe(el));

// Contact form (only present on contact.html)
const form = document.getElementById('quoteForm');
if (form) {
  const status = document.getElementById('form-status');

  // Prefill from cart, if any items were added on the Shop page
  const cart = getCart();
  const params = new URLSearchParams(window.location.search);
  const productParam = params.get('product');
  const messageEl = document.getElementById('message');
  const select = document.getElementById('product');

  if (cart.length > 0) {
    const lines = cart.map(item => `- ${item.name} — Qty: ${item.qty}`).join('\n');
    if (messageEl) messageEl.value = `I'm interested in the following items from my cart:\n${lines}\n`;
    if (select) select.value = cart.length > 1 ? 'Custom' : '';
  } else if (productParam) {
    if (messageEl) messageEl.value = `I'm interested in: ${productParam}\n`;
    if (select) {
      const lower = productParam.toLowerCase();
      if (lower.includes('rug')) select.value = 'Rugs';
      else if (lower.includes('coaster') || lower.includes('trivet') || lower.includes('mat')) select.value = 'Mats & Coasters';
      else if (lower.includes('flower') || lower.includes('bouquet') || lower.includes('spray') || lower.includes('branch')) select.value = 'Decor';
      else if (lower.includes('custom')) select.value = 'Custom';
    }
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    status.textContent = "Sending your inquiry...";
    status.classList.add('show');

    fetch(form.action, {
      method: 'POST',
      headers: { 'Accept': 'application/json' },
      body: new FormData(form)
    })
      .then(response => {
        if (response.ok) {
          status.textContent = "Thanks! Your inquiry has been sent — we'll get back to you within 1–2 business days.";
          form.reset();
          clearCart();
        } else {
          status.textContent = "Something went wrong. Please email us directly at felthorizon1@gmail.com.";
        }
      })
      .catch(() => {
        status.textContent = "Something went wrong. Please email us directly at felthorizon1@gmail.com.";
      });
  });
}
