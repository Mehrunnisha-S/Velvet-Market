import './style.css'

const CART_KEY = 'velvet-market-cart'
const SESSION_KEY = 'velvet-market-session'

const categories = [
  {
    id: 'stationery',
    name: 'Stationery',
    eyebrow: 'Write it down',
    description: 'Thoughtful tools for ideas, lists and everyday notes.',
    accent: 'aubergine',
    icon: 'note',
  },
  {
    id: 'gym',
    name: 'Gym products',
    eyebrow: 'Move well',
    description: 'Simple, durable gear for a stronger daily rhythm.',
    accent: 'navy',
    icon: 'dumbbell',
  },
  {
    id: 'home',
    name: 'Home decor',
    eyebrow: 'Make space',
    description: 'Quiet details that make your favourite rooms feel yours.',
    accent: 'sage',
    icon: 'lamp',
  },
  {
    id: 'fashion',
    name: 'Dress & fashion',
    eyebrow: 'Wear your mood',
    description: 'Easy layers and polished accents for every plan.',
    accent: 'violet',
    icon: 'shirt',
  },
]

const products = [
  { id: 1, category: 'stationery', name: 'A5 Dotted Notebook', detail: '120 pages, soft-touch cover', price: 240, icon: 'note', tone: 'lavender' },
  { id: 2, category: 'stationery', name: 'Inkline Pen Set', detail: 'Set of 5 smooth-ink pens', price: 180, icon: 'pen', tone: 'ice' },
  { id: 3, category: 'stationery', name: 'Weekly Focus Planner', detail: 'Hardcover planner with tabs', price: 420, icon: 'calendar', tone: 'gold' },
  { id: 4, category: 'stationery', name: 'Aesthetic Journal', detail: 'Share your feelings as a pictorial happening world in a paper', price: 249, icon: 'journal', tone: 'violet' },
  { id: 5, category: 'stationery', name: 'Desk Organizer', detail: 'Organize your working Area with your desk organizer help', price: 399, icon: 'drawer system', tone: 'coral' },
  { id: 6, category: 'gym', name: 'CoreFlex Resistance Bands', detail: 'Three strengths with carry pouch', price: 680, icon: 'bands', tone: 'sage' },
  { id: 7, category: 'gym', name: 'AeroLift Water Bottle', detail: '750ml insulated steel bottle', price: 820, icon: 'bottle', tone: 'blue' },
  { id: 8, category: 'gym', name: 'Daily Training Towel', detail: 'Quick-dry cotton, 90cm', price: 260, icon: 'towel', tone: 'coral' },
  { id: 9, category: 'gym', name: 'Gym Gloves', detail: 'Find grip on your every moves', price: 249, icon: 'gloves', tone: 'navy' },
  { id: 10, category: 'gym', name: 'Workout Duffle Bag', detail: 'Boost Your Gym Spirit with all your Gym pickups in one Bag', price: 899, icon: 'duffle Bag', tone: 'aubergine' },
  { id: 11, category: 'home', name: 'Halo Table Lamp', detail: 'Warm LED light with dimmer', price: 1450, icon: 'lamp', tone: 'gold' },
  { id: 12, category: 'home', name: 'Linen Throw Cushion', detail: 'Textured cover with feather fill', price: 890, icon: 'cushion', tone: 'sage' },
  { id: 13, category: 'home', name: 'Cedar Scent Candle', detail: 'Hand-poured, 35 hour burn', price: 560, icon: 'candle', tone: 'aubergine' },
  { id: 14, category: 'home', name: 'Minimalist Wall Clock', detail: 'Make Every Seconds of your Time Valueable', price: 699, icon: 'clock', tone: 'coral' },
  { id: 15, category: 'home', name: 'Ceramic Flower Vase', detail: 'Enhance Your living Area with Natures care', price: 499, icon: 'flower vase', tone: 'navy' },
  { id: 16, category: 'fashion', name: 'Everyday Overshirt', detail: 'Relaxed cotton twill layer', price: 1280, icon: 'shirt', tone: 'navy' },
  { id: 17, category: 'fashion', name: 'Sculpt Hoop Earrings', detail: 'Lightweight recycled brass', price: 740, icon: 'earrings', tone: 'gold' },
  { id: 18, category: 'fashion', name: 'City Crossbody Bag', detail: 'Structured vegan leather finish', price: 1680, icon: 'bag', tone: 'violet' },
  { id: 19, category: 'fashion', name: 'Casual Sneakers', detail: 'Make Your Each Steps Find a Unique Style of its Perimum presence ', price: 1199, icon: 'Sneakers', tone: 'coral' },
  { id: 20, category: 'fashion', name: 'Classic Wrist Watch', detail: 'Find Your Perfect Moment of the Day', price: 799, icon: 'watch', tone: 'aubergine' },
  { id: 21, category: 'fashion', name: 'Oversized T-shirt', detail: 'Make your Perfect Size among the Oversize', price: 399, icon: 'T-shirt', tone: 'navy'},
]

const app = document.querySelector('#app')
let cart = readCart()
let currentRoute = 'login'
let currentCategory = ''
let searchQuery = ''
let toastTimer

function escapeHtml(value) {
  return String(value).replace(/[&<>'"]/g, (character) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#039;', '"': '&quot;' }[character]))
}

function readCart() {
  try {
    const saved = JSON.parse(localStorage.getItem(CART_KEY) || '{}')
    if (!saved || typeof saved !== 'object') return {}
    return Object.fromEntries(Object.entries(saved).filter(([id, quantity]) => products.some((product) => product.id === Number(id)) && Number.isInteger(quantity) && quantity > 0))
  } catch {
    return {}
  }
}

function getSession() {
  try {
    const saved = JSON.parse(localStorage.getItem(SESSION_KEY) || 'null')
    return saved && typeof saved.name === 'string' ? saved : null
  } catch {
    return null
  }
}

function formatMoney(amount) {
  return amount.toLocaleString('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 })
}

function getCartItems() {
  return Object.entries(cart)
    .map(([id, quantity]) => ({ product: products.find((product) => product.id === Number(id)), quantity }))
    .filter((item) => item.product)
}

function getTotals() {
  const subtotal = getCartItems().reduce((sum, item) => sum + item.product.price * item.quantity, 0)
  const delivery = subtotal === 0 || subtotal >= 1000 ? 0 : 60
  return { subtotal, delivery, total: subtotal + delivery }
}

function getCartCount() {
  return getCartItems().reduce((sum, item) => sum + item.quantity, 0)
}

function saveCart() {
  localStorage.setItem(CART_KEY, JSON.stringify(cart))
  render()
}

function updateLocation(route, category = '', replace = false) {
  currentRoute = route
  currentCategory = category
  const location = category ? `#${route}/${category}` : `#${route}`
  if (replace) history.replaceState({}, '', location)
  else history.pushState({}, '', location)
}

function navigate(route, category = '') {
  if (route !== 'login' && !getSession()) {
    updateLocation('login', '', true)
    currentRoute = 'login'
    currentCategory = ''
  } else {
    updateLocation(route, category)
  }
  searchQuery = ''
  render()
  window.scrollTo({ top: 0, behavior: 'smooth' })
}

function readLocation() {
  const [route, category] = window.location.hash.slice(1).split('/')
  const allowedRoutes = ['login', 'dashboard', 'products', 'checkout']
  if (!allowedRoutes.includes(route)) return { route: getSession() ? 'dashboard' : 'login', category: '' }
  if (route === 'products' && !categories.some((item) => item.id === category)) return { route: 'dashboard', category: '' }
  return { route, category: category || '' }
}

function icon(name, size = 24) {
  const paths = {
    arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    bag: '<path d="M6 8h12l1 12H5L6 8Z"/><path d="M9 8a3 3 0 0 1 6 0"/>',
    search: '<circle cx="11" cy="11" r="6.5"/><path d="m16 16 4 4"/>',
    note: '<rect x="6" y="3" width="12" height="18" rx="2"/><path d="M9 7h6M9 11h6M9 15h4"/>',
    dumbbell: '<path d="M6 8v8M18 8v8M3 10v4M21 10v4M6 12h12"/>',
    lamp: '<path d="m8 11 4-7 4 7M6 12h12M12 12v6M8 20h8"/>',
    shirt: '<path d="m9 4 3 2 3-2 5 3-2 5-3-2v10H9V10l-3 2-2-5 5-3Z"/>',
    pen: '<path d="m5 19 2.5-6.5L15.5 4 19 7.5l-8.5 8L5 19Z"/><path d="m13 6.5 3.5 3.5"/>',
    calendar: '<rect x="4" y="5" width="16" height="15" rx="2"/><path d="M8 3v4M16 3v4M4 10h16M8 14h3M8 17h5"/>',
    bands: '<path d="M5 6c4 0 4 12 8 12s4-12 8-12M5 12c4 0 4 0 8 0s4 0 8 0"/>',
    bottle: '<path d="M10 4h4M10 4v3l-2 3v8a2 2 0 0 0 2 2h4a2 2 0 0 0 2-2v-8l-2-3V4"/><path d="M8 12h8"/>',
    towel: '<path d="M6 5h12v14H6z"/><path d="M9 5v14M12 5v14M15 5v14"/>',
    cushion: '<rect x="5" y="5" width="14" height="14" rx="4"/><path d="m8 8 8 8M16 8l-8 8"/>',
    candle: '<path d="M8 9h8v10H8zM10 6c0-2 2-2 2-4 0 2 2 2 2 4"/>',
    earrings: '<circle cx="9" cy="8" r="3"/><circle cx="15" cy="16" r="3"/><path d="M9 11v4M15 13v-4"/>',
    close: '<path d="m6 6 12 12M18 6 6 18"/>',
    check: '<path d="m5 12 4 4L19 6"/>',
    lock: '<rect x="5" y="10" width="14" height="10" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/>',
    logout: '<path d="M10 5H5v14h5M14 8l4 4-4 4M18 12H9"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    minus: '<path d="M5 12h14"/>',
  }
  return `<svg class="icon" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths[name] || paths.bag}</svg>`
}

function brandMark(light = false) {
  return `<span class="brand-mark ${light ? 'brand-mark--light' : ''}">${icon('bag', 22)}</span>`
}

function renderLogin() {
  return `
    <main class="login-page">
      <section class="login-showcase">
        <div class="showcase-topline">
          <div class="brand brand--light">${brandMark(true)}<span>Velvet Market</span></div>
          <span class="showcase-label">CURATED DAILY GOODS</span>
        </div>
        <div class="showcase-copy">
          <p class="eyebrow eyebrow--light">A softer way to shop</p>
          <h1>Choose well.<br><em>Live beautifully.</em></h1>
          <p class="showcase-description">A thoughtful edit of things that make your everyday feel more considered — from your desk to your wardrobe.</p>
        </div>
        <div class="showcase-grid" aria-hidden="true">
          <div class="showcase-tile tile--tall"><span>${icon('note', 42)}</span><small>THE DAILY EDIT</small></div>
          <div class="showcase-tile tile--bright"><span>${icon('lamp', 42)}</span><small>WARM DETAILS</small></div>
          <div class="showcase-tile tile--wide"><span>${icon('shirt', 42)}</span><small>WEAR YOUR MOOD</small></div>
        </div>
        <div class="showcase-footer"><span>01</span><span class="footer-rule"></span><span>SHOP WITH INTENTION</span></div>
      </section>
      <section class="login-panel">
        <div class="login-card">
          <div class="login-card-heading">
            <p class="eyebrow">WELCOME IN</p>
            <h2>Sign in to begin.</h2>
            <p>Your private shopping space, ready for a fresh start.</p>
          </div>
          <form class="login-form" id="login-form">
            <label for="email">Email address</label>
            <input id="email" name="email" type="email" autocomplete="email" placeholder="you@example.com" required />
            <label for="password">Password</label>
            <div class="password-field">
              <input id="password" name="password" type="password" minlength="6" autocomplete="current-password" placeholder="At least 6 characters" required />
              <button class="password-toggle" type="button" aria-label="Show password">SHOW</button>
            </div>
            <div class="form-meta"><label class="check-label"><input type="checkbox" checked /> <span>Remember me</span></label><span class="muted-link">Demo access</span></div>
            <button class="button button--primary button--full" type="submit">Enter Velvet Market ${icon('arrow', 20)}</button>
          </form>
          <div class="login-note">${icon('lock', 18)} <span>This is a local demo. No real account or payment details are collected.</span></div>
        </div>
      </section>
    </main>
  `
}

function renderHeader() {
  const session = getSession()
  const count = getCartCount()
  return `
    <header class="site-header">
      <button class="brand brand-button" type="button" data-route="dashboard" aria-label="Go to dashboard">${brandMark()}<span>Velvet Market</span></button>
      <nav class="main-nav" aria-label="Main navigation">
        <button class="nav-link ${currentRoute === 'dashboard' ? 'is-active' : ''}" type="button" data-route="dashboard">Discover</button>
        <button class="nav-link ${currentRoute === 'products' ? 'is-active' : ''}" type="button" data-route="products" data-category="stationery">The edit</button>
      </nav>
      <div class="header-actions">
        <span class="welcome-text">Hi, ${escapeHtml(session?.name || 'Guest')}</span>
        <button class="cart-button ${currentRoute === 'checkout' ? 'is-active' : ''}" type="button" data-route="checkout" aria-label="Open cart">
          ${icon('bag', 19)} <span>Cart</span><b>${count}</b>
        </button>
        <button class="icon-button logout-button" type="button" data-action="logout" aria-label="Log out">${icon('logout', 19)}</button>
      </div>
    </header>
  `
}

function renderDashboard() {
  const session = getSession()
  return `
    <main class="app-shell">
      ${renderHeader()}
      <div class="dashboard-content page-content">
        <section class="dashboard-intro">
          <div>
            <p class="eyebrow">THE VELVET EDIT / 2027</p>
            <h1>Make room for<br><em>good things.</em></h1>
            <p class="intro-copy">Hello ${escapeHtml(session?.name || 'there')}. Start with a category and find pieces that bring a little more ease to your everyday.</p>
          </div>
          <div class="intro-note"><span class="note-number">04</span><span>COLLECTIONS<br>TO EXPLORE</span></div>
        </section>
        <section class="category-section" aria-labelledby="category-heading">
          <div class="section-heading"><div><p class="eyebrow">SHOP BY MOOD</p><h2 id="category-heading">Find your next favourite.</h2></div><span class="section-count">4 curated collections</span></div>
          <div class="category-grid">${categories.map(renderCategoryCard).join('')}</div>
        </section>
        <section class="dashboard-quote"><span class="quote-mark">“</span><p>Buy less, choose better, and make it yours.</p><span class="quote-caption">VELVET MARKET MANIFESTO</span></section>
      </div>
      ${renderFooter()}
    </main>
  `
}

function renderCategoryCard(category) {
  const count = products.filter((product) => product.category === category.id).length
  return `<button class="category-card category-card--${category.accent}" type="button" data-route="products" data-category="${category.id}">
    <span class="category-art">${icon(category.icon, 52)}<i></i></span>
    <span class="category-card-copy"><small>${category.eyebrow}</small><strong>${category.name}</strong><span>${category.description}</span></span>
    <span class="category-card-footer"><span>${String(count).padStart(2, '0')} pieces</span>${icon('arrow', 20)}</span>
  </button>`
}

function renderProducts() {
  const category = categories.find((item) => item.id === currentCategory) || categories[0]
  const visibleProducts = products.filter((product) => product.category === category.id && `${product.name} ${product.detail}`.toLowerCase().includes(searchQuery.toLowerCase()))
  return `
    <main class="app-shell">
      ${renderHeader()}
      <div class="products-page page-content">
        <div class="breadcrumb"><button type="button" data-route="dashboard">Discover</button><span>/</span><span>${category.name}</span></div>
        <section class="products-heading">
          <div><p class="eyebrow">THE ${category.name.toUpperCase()} EDIT</p><h1>${category.name}<em>, considered.</em></h1><p>${category.description}</p></div>
          <div class="category-switcher">${categories.map((item) => `<button class="switcher-pill ${item.id === category.id ? 'is-selected' : ''}" type="button" data-route="products" data-category="${item.id}">${item.name}</button>`).join('')}</div>
        </section>
        <div class="product-toolbar"><span>${visibleProducts.length} pieces in this collection</span><label class="search-box">${icon('search', 18)}<input type="search" id="product-search" value="${escapeHtml(searchQuery)}" placeholder="Search this collection" aria-label="Search this collection" /></label></div>
        <section class="product-grid" aria-live="polite">${visibleProducts.length ? visibleProducts.map(renderProductCard).join('') : renderNoResults()}</section>
      </div>
      ${renderFooter()}
    </main>
  `
}

function renderProductCard(product) {
  const quantity = cart[product.id] || 0
  return `<article class="product-card">
    <div class="product-art product-art--${product.tone}"><span>${icon(product.icon, 58)}</span>${quantity ? `<b class="product-quantity">${quantity} in cart</b>` : ''}</div>
    <div class="product-card-body"><small>${categories.find((category) => category.id === product.category)?.name}</small><h2>${product.name}</h2><p>${product.detail}</p><div class="product-card-footer"><strong>${formatMoney(product.price)}</strong><button class="button button--small" type="button" data-action="add" data-id="${product.id}">${quantity ? 'Add one more' : 'Add to cart'} ${icon('plus', 16)}</button></div></div>
  </article>`
}

function renderNoResults() {
  return `<div class="empty-state empty-state--wide"><span>${icon('search', 30)}</span><h2>No pieces found</h2><p>Try a different word or clear your search to see the full collection.</p><button class="button button--outline" type="button" data-action="clear-search">Clear search</button></div>`
}

function renderCheckout() {
  const items = getCartItems()
  const totals = getTotals()
  return `
    <main class="app-shell">
      ${renderHeader()}
      <div class="checkout-page page-content">
        <div class="breadcrumb"><button type="button" data-route="dashboard">Discover</button><span>/</span><span>Cart & checkout</span></div>
        <section class="checkout-heading"><div><p class="eyebrow">YOUR PRIVATE CHECKOUT</p><h1>Almost <em>yours.</em></h1><p>Review your edit below. This is a demo checkout — no payment is taken.</p></div><div class="checkout-step"><span class="is-current">01</span><i></i><span>02</span><i></i><span>03</span></div></section>
        <div class="checkout-layout">
          <section class="order-panel"><div class="panel-heading"><div><p class="eyebrow">ORDER SUMMARY</p><h2>${items.length ? `${getCartCount()} items selected` : 'Your cart is clear'}</h2></div>${items.length ? `<span class="ready-label">READY TO REVIEW</span>` : ''}</div>${items.length ? `<div class="order-list">${items.map(renderOrderItem).join('')}</div>` : renderCheckoutEmpty()}</section>
          <aside class="summary-panel"><p class="eyebrow">PAYMENT PREVIEW</p><h2>Simple, clear, ready.</h2><div class="summary-lines"><div><span>Subtotal</span><strong>${formatMoney(totals.subtotal)}</strong></div><div><span>Delivery</span><strong>${totals.delivery ? formatMoney(totals.delivery) : 'Free'}</strong></div></div><div class="summary-total"><span>Total</span><strong>${formatMoney(totals.total)}</strong></div><p class="summary-note">Your items are held in this browser only. A real payment is never requested.</p><button class="button button--primary button--full" type="button" data-action="confirm-order" ${items.length ? '' : 'disabled'}>${items.length ? 'Confirm demo order' : 'Add items to continue'} ${icon('arrow', 19)}</button></aside>
        </div>
      </div>
      ${renderFooter()}
    </main>
  `
}

function renderOrderItem(item) {
  const product = item.product
  return `<article class="order-item"><div class="order-item-art product-art--${product.tone}">${icon(product.icon, 30)}</div><div class="order-item-copy"><h3>${product.name}</h3><p>${formatMoney(product.price)} each</p><div class="quantity-control"><button type="button" data-action="quantity" data-id="${product.id}" data-delta="-1" aria-label="Decrease quantity">${icon('minus', 14)}</button><span>${item.quantity}</span><button type="button" data-action="quantity" data-id="${product.id}" data-delta="1" aria-label="Increase quantity">${icon('plus', 14)}</button></div></div><strong>${formatMoney(product.price * item.quantity)}</strong><button class="remove-button" type="button" data-action="remove" data-id="${product.id}">Remove</button></article>`
}

function renderCheckoutEmpty() {
  return `<div class="empty-state"><span class="empty-bag">${icon('bag', 36)}</span><h2>A clear cart is a fresh start.</h2><p>Choose a collection and add something you love. Your order will appear here.</p><button class="button button--outline" type="button" data-route="dashboard">Browse collections ${icon('arrow', 17)}</button></div>`
}

function renderFooter() {
  return `<footer class="site-footer"><span>VELVET MARKET / 2027</span><span>Thoughtful goods for everyday rituals.</span><span>LOCAL DEMO STORE</span></footer>`
}

function render() {
  if (currentRoute !== 'login' && !getSession()) {
    currentRoute = 'login'
    currentCategory = ''
  }
  app.innerHTML = currentRoute === 'login' ? renderLogin() : currentRoute === 'dashboard' ? renderDashboard() : currentRoute === 'products' ? renderProducts() : renderCheckout()
  bindEvents()
}

function showToast(message) {
  document.querySelector('.toast')?.remove()
  const toast = document.createElement('div')
  toast.className = 'toast'
  toast.textContent = message
  document.body.append(toast)
  window.clearTimeout(toastTimer)
  toastTimer = window.setTimeout(() => toast.remove(), 2400)
}

function bindEvents() {
  document.querySelectorAll('[data-route]').forEach((button) => {
    button.addEventListener('click', () => navigate(button.dataset.route, button.dataset.category || ''))
  })
  document.querySelector('[data-action="logout"]')?.addEventListener('click', () => {
    localStorage.removeItem(SESSION_KEY)
    localStorage.removeItem(CART_KEY)
    cart = {}
    navigate('login')
  })
  document.querySelector('#login-form')?.addEventListener('submit', (event) => {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    const email = String(form.get('email') || '').trim()
    const name = email.split('@')[0].replace(/[._-]+/g, ' ').replace(/\b\w/g, (letter) => letter.toUpperCase()) || 'Guest'
    localStorage.setItem(SESSION_KEY, JSON.stringify({ name, email }))
    localStorage.removeItem(CART_KEY)
    cart = {}
    navigate('dashboard')
  })
  document.querySelector('.password-toggle')?.addEventListener('click', (event) => {
    const input = document.querySelector('#password')
    const isPassword = input.type === 'password'
    input.type = isPassword ? 'text' : 'password'
    event.currentTarget.textContent = isPassword ? 'HIDE' : 'SHOW'
  })
  document.querySelectorAll('[data-action="add"]').forEach((button) => {
    button.addEventListener('click', () => {
      const id = Number(button.dataset.id)
      cart[id] = (cart[id] || 0) + 1
      saveCart()
      showToast('Added to your Velvet edit')
    })
  })
  document.querySelectorAll('[data-action="quantity"]').forEach((button) => {
    button.addEventListener('click', () => {
      const id = Number(button.dataset.id)
      const delta = Number(button.dataset.delta)
      cart[id] = (cart[id] || 0) + delta
      if (cart[id] <= 0) delete cart[id]
      saveCart()
    })
  })
  document.querySelectorAll('[data-action="remove"]').forEach((button) => {
    button.addEventListener('click', () => {
      delete cart[Number(button.dataset.id)]
      saveCart()
      showToast('Item removed from your cart')
    })
  })
  document.querySelector('#product-search')?.addEventListener('input', (event) => {
    searchQuery = event.currentTarget.value
    const productGrid = document.querySelector('.product-grid')
    const category = categories.find((item) => item.id === currentCategory) || categories[0]
    const visibleProducts = products.filter((product) => product.category === category.id && `${product.name} ${product.detail}`.toLowerCase().includes(searchQuery.toLowerCase()))
    document.querySelector('.product-toolbar > span').textContent = `${visibleProducts.length} pieces in this collection`
    productGrid.innerHTML = visibleProducts.length ? visibleProducts.map(renderProductCard).join('') : renderNoResults()
    bindProductActions()
  })
  document.querySelector('[data-action="clear-search"]')?.addEventListener('click', () => {
    searchQuery = ''
    render()
  })
  document.querySelector('[data-action="confirm-order"]')?.addEventListener('click', () => {
    const orderNumber = `VM-${Math.floor(100000 + Math.random() * 900000)}`
    const summaryPanel = document.querySelector('.summary-panel')
    summaryPanel.innerHTML = `<div class="confirmation-icon">${icon('check', 30)}</div><p class="eyebrow">ORDER CONFIRMED</p><h2>It’s on its way to being yours.</h2><p class="confirmation-copy">Demo order ${orderNumber} is confirmed. No payment was taken, but your selection is saved for this session.</p><button class="button button--outline button--full" type="button" data-route="dashboard">Keep browsing ${icon('arrow', 18)}</button>`
    summaryPanel.querySelector('[data-route]')?.addEventListener('click', () => navigate('dashboard'))
    showToast('Demo order confirmed')
  })
}

function bindProductActions() {
  document.querySelectorAll('[data-action="add"]').forEach((button) => {
    button.addEventListener('click', () => {
      const id = Number(button.dataset.id)
      cart[id] = (cart[id] || 0) + 1
      saveCart()
      showToast('Added to your Velvet edit')
    })
  })
}

window.addEventListener('popstate', () => {
  const location = readLocation()
  currentRoute = location.route
  currentCategory = location.category
  render()
})

const initialLocation = readLocation()
currentRoute = initialLocation.route
currentCategory = initialLocation.category
updateLocation(currentRoute, currentCategory, true)
render()
