/**
 * HORIZON TECHNOLOGIES — Supabase-linked E-commerce Body
 * ---------------------------------------------------
 * This file:
 *  1. Initialises the Supabase client
 *  2. Fetches featured products + best sellers from the DB
 *  3. Falls back to realistic demo data when no DB is available
 *  4. Renders product cards with stock badges & Add-to-Cart
 *  5. Drives the Best Sellers carousel
 */

;(function () {
  'use strict'

  /* ═══════════════════════════════════════════
     SUPABASE CONFIG  (replace with real keys)
     ═══════════════════════════════════════════ */
  const SUPABASE_URL  = 'https://ggnbxsumzqicwjlqeimm.supabase.co'
  const SUPABASE_ANON = 'sb_publishable_Fx704EQjL-lWexJHMEFSrA_MX2xmP-1'

  let supabase = null
  try {
    if (window.supabase) {
      supabase = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON)
    }
  } catch (_) { /* fallback to demo */ }

  /* ═══════════════════════════════════════════
     DEMO / FALLBACK DATA
     ═══════════════════════════════════════════ */
  const DEMO_PRODUCTS = [
    { id:1,  name:'NVIDIA RTX 4090 Founders Edition',    brand:'NVIDIA',  price:389000, stock:3,  image_url:'images/product-gpu.png',          category_id:1 },
    { id:2,  name:'AMD Ryzen 9 7950X Processor',         brand:'AMD',     price:142000, stock:12, image_url:'images/gaming-pc.png',             category_id:2 },
    { id:3,  name:'Corsair Vengeance DDR5 32GB',          brand:'Corsair', price:28500,  stock:25, image_url:'images/keyboard-headset.png',      category_id:3 },
    { id:4,  name:'Samsung 990 PRO 2TB NVMe SSD',        brand:'Samsung', price:52000,  stock:8,  image_url:'images/rtx-gpu.png',              category_id:4 },
    { id:5,  name:'ASUS ROG Strix RTX 4080 SUPER',       brand:'ASUS',    price:310000, stock:2,  image_url:'images/product-gpu.png',          category_id:1 },
    { id:6,  name:'Intel Core i9-14900K',                 brand:'Intel',   price:168000, stock:0,  image_url:'images/gaming-pc.png',             category_id:2 },
    { id:7,  name:'G.Skill Trident Z5 RGB DDR5 64GB',    brand:'G.Skill', price:54000,  stock:4,  image_url:'images/keyboard-headset.png',      category_id:3 },
    { id:8,  name:'WD Black SN850X 4TB NVMe',            brand:'WD',      price:78000,  stock:6,  image_url:'images/rtx-gpu.png',              category_id:4 },
    { id:9,  name:'MSI GeForce RTX 4070 Ti SUPER',       brand:'MSI',     price:195000, stock:10, image_url:'images/product-gpu.png',          category_id:1 },
    { id:10, name:'AMD Ryzen 7 7800X3D',                  brand:'AMD',     price:115000, stock:1,  image_url:'images/gaming-pc.png',             category_id:2 },
  ]

  const DEMO_FEATURED = {
    left:  { name:'Custom Liquid-Cooled Build', price:485000, image_url:'images/featured-gaming-pc.png' },
    right: { name:'34" Ultrawide 4K Monitor',   price:125000, image_url:'images/featured-monitor.png' },
  }

  /* ═══════════════════════════════════════════
     HELPERS
     ═══════════════════════════════════════════ */
  const fmt = (n) => 'Rs. ' + Number(n).toLocaleString('en-PK')

  function stockBadge(stock) {
    if (stock === 0) return '<span class="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-red-500 text-white text-[10px] font-bold uppercase tracking-wide">Out of Stock</span>'
    if (stock < 5)   return `<span class="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-amber-500 text-white text-[10px] font-bold uppercase tracking-wide stock-pulse">Limited Stock</span>`
    return ''
  }

  function outOfStockOverlay(stock) {
    if (stock === 0) return '<div class="absolute inset-0 bg-white/70 backdrop-blur-[2px] z-20 rounded-2xl flex items-center justify-center"><span class="text-surface-500 font-bold text-sm uppercase tracking-wider">Out of Stock</span></div>'
    return ''
  }

  /* ═══════════════════════════════════════════
     RENDER PRODUCT CARD
     ═══════════════════════════════════════════ */
  function renderCard(product) {
    const disabled = product.stock === 0
    return `
      <article class="product-card group relative flex-shrink-0 w-[260px] bg-white rounded-2xl border border-surface-200/60 overflow-hidden transition-all duration-300 hover:shadow-xl hover:border-surface-300"
               data-product-id="${product.id}" data-category-id="${product.category_id}">
        ${outOfStockOverlay(product.stock)}
        ${stockBadge(product.stock)}

        <!-- Image -->
        <div class="relative h-[200px] bg-surface-50 flex items-center justify-center p-5 overflow-hidden">
          <img src="${product.image_url}" alt="${product.name}" loading="lazy"
               class="product-img max-h-full object-contain transition-transform duration-500" />
          <!-- Add to Cart overlay on hover -->
          <div class="add-to-cart-overlay absolute inset-0 bg-surface-900/40 backdrop-blur-sm flex items-center justify-center z-10 rounded-t-2xl">
            <button class="add-to-cart-btn px-6 py-2.5 rounded-full bg-brand-500 text-white text-sm font-semibold hover:bg-brand-600 transition-all duration-200 shadow-lg shadow-brand-500/30 ${disabled ? 'opacity-50 cursor-not-allowed' : ''}"
                    data-product-id="${product.id}" ${disabled ? 'disabled' : ''}>
              ${disabled ? 'Unavailable' : 'Add to Cart'}
            </button>
          </div>
        </div>

        <!-- Info -->
        <div class="p-5">
          <span class="inline-block px-2.5 py-0.5 rounded-full bg-surface-100 text-surface-500 text-[11px] font-semibold uppercase tracking-wider mb-2">${product.brand}</span>
          <h3 class="text-sm font-semibold text-surface-800 leading-snug line-clamp-2 min-h-[40px]">${product.name}</h3>
          <p class="text-lg font-extrabold text-surface-900 mt-3 tracking-tight">${fmt(product.price)}</p>
        </div>
      </article>
    `
  }

  /* ═══════════════════════════════════════════
     DATA FETCHING
     ═══════════════════════════════════════════ */
  async function fetchBestSellers() {
    if (supabase) {
      try {
        const { data, error } = await supabase
          .from('products')
          .select('id, name, brand, price, stock, image_url, category_id')
          .order('price', { ascending: false })
          .limit(12)
        if (!error && data?.length) return data
      } catch (_) { /* fallback */ }
    }
    return DEMO_PRODUCTS
  }

  async function fetchFeatured() {
    if (supabase) {
      try {
        // Left: highest price product
        const { data: left } = await supabase
          .from('products')
          .select('name, price, image_url')
          .order('price', { ascending: false })
          .limit(1)
          .single()

        // Right: product with featured tag in specs JSONB
        const { data: right } = await supabase
          .from('products')
          .select('name, price, image_url')
          .contains('specs', { featured: true })
          .limit(1)
          .single()

        if (left && right) return { left, right }
      } catch (_) { /* fallback */ }
    }
    return DEMO_FEATURED
  }

  /* ═══════════════════════════════════════════
     RENDER SECTIONS
     ═══════════════════════════════════════════ */
  async function renderFeatured() {
    const featured = await fetchFeatured()

    // Left banner
    const leftImg  = document.querySelector('#featured-left img')
    const leftH3   = document.getElementById('featured-left-title')
    const leftP    = document.getElementById('featured-left-price')
    if (leftImg)  leftImg.src = featured.left.image_url
    if (leftH3)   leftH3.textContent = featured.left.name
    if (leftP)    leftP.textContent  = fmt(featured.left.price)

    // Right banner
    const rightImg = document.querySelector('#featured-right img')
    const rightH3  = document.getElementById('featured-right-title')
    const rightP   = document.getElementById('featured-right-price')
    if (rightImg) rightImg.src = featured.right.image_url
    if (rightH3)  rightH3.textContent = featured.right.name
    if (rightP)   rightP.textContent  = fmt(featured.right.price)
  }

  async function renderBestSellers() {
    const products = await fetchBestSellers()
    const track    = document.getElementById('carousel-track')
    const skeleton = document.getElementById('skeleton-loader')

    // Remove skeleton
    if (skeleton) skeleton.remove()

    // Render cards via products.map()
    track.innerHTML = products.map(renderCard).join('')

    // Attach add-to-cart listeners
    track.querySelectorAll('.add-to-cart-btn').forEach(btn => {
      btn.addEventListener('click', handleAddToCart)
    })
  }

  /* ═══════════════════════════════════════════
     ADD TO CART
     ═══════════════════════════════════════════ */
  let cartCount = 0
  const cartBadge = document.getElementById('cart-count')

  async function handleAddToCart(e) {
    e.preventDefault()
    e.stopPropagation()
    const btn = e.currentTarget
    if (btn.disabled) return
    const productId = btn.dataset.productId

    // Optimistic UI
    cartCount++
    if (cartBadge) {
      cartBadge.textContent = cartCount
      cartBadge.classList.add('scale-125')
      setTimeout(() => cartBadge.classList.remove('scale-125'), 250)
    }

    // Button feedback
    const orig = btn.textContent
    btn.textContent = '✓ Added'
    btn.classList.add('bg-brand-700')
    setTimeout(() => {
      btn.textContent = orig
      btn.classList.remove('bg-brand-700')
    }, 1200)

    // Insert into order_items (when Supabase is connected)
    if (supabase) {
      try {
        await supabase.from('order_items').insert({ product_id: productId, quantity: 1 })
      } catch (_) { /* silent */ }
    }
  }

  /* ═══════════════════════════════════════════
     CAROUSEL ARROWS
     ═══════════════════════════════════════════ */
  const track     = document.getElementById('carousel-track')
  const prevBtn   = document.getElementById('carousel-prev')
  const nextBtn   = document.getElementById('carousel-next')
  const scrollAmt = 280

  if (prevBtn) prevBtn.addEventListener('click', () => track.scrollBy({ left: -scrollAmt, behavior: 'smooth' }))
  if (nextBtn) nextBtn.addEventListener('click', () => track.scrollBy({ left:  scrollAmt, behavior: 'smooth' }))

  /* ═══════════════════════════════════════════
     SCROLL-TRIGGERED FADE-UP ANIMATIONS
     ═══════════════════════════════════════════ */
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible')
        observer.unobserve(entry.target)
      }
    })
  }, { threshold: 0.1 })

  document.querySelectorAll('.fade-up').forEach(el => observer.observe(el))

  /* ═══════════════════════════════════════════
     INIT
     ═══════════════════════════════════════════ */
  renderFeatured()
  renderBestSellers()

})()
