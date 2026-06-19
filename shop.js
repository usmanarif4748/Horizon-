/**
 * Horizon Technologies - Shop Page Logic
 */

document.addEventListener('DOMContentLoaded', () => {
  // Mobile Filter Sidebar Toggle Logic
  const mobileFilterBtn = document.getElementById('mobile-filter-btn');
  const shopSidebar = document.getElementById('shop-sidebar');
  const closeSidebarBtn = document.getElementById('close-sidebar-btn');
  const sidebarOverlay = document.getElementById('sidebar-overlay');

  function openSidebar() {
    sidebarOverlay.classList.remove('hidden');
    // Force reflow
    void sidebarOverlay.offsetWidth;
    sidebarOverlay.classList.add('opacity-100');
    shopSidebar.classList.remove('-translate-x-full');
    document.body.style.overflow = 'hidden'; // Prevent background scrolling
  }

  function closeSidebar() {
    shopSidebar.classList.add('-translate-x-full');
    sidebarOverlay.classList.remove('opacity-100');
    setTimeout(() => {
      sidebarOverlay.classList.add('hidden');
    }, 300); // Wait for transition
    document.body.style.overflow = '';
  }

  mobileFilterBtn?.addEventListener('click', openSidebar);
  closeSidebarBtn?.addEventListener('click', closeSidebar);
  sidebarOverlay?.addEventListener('click', closeSidebar);

  // Read Supabase keys from window logic or placeholders
  // We'll reuse the logic from horizon.js if we can, but we need our own fetch
  // This is a minimal stub for data fetching logic that will be populated next.
  
  const productGrid = document.getElementById('shop-grid');
  const resultsCount = document.getElementById('results-count').querySelector('span');

  // We need the same supabase URL and KEY as horizon.js
  const supabaseUrl = 'https://ggnbxsumzqicwjlqeimm.supabase.co'; // Replace with actual URL
  const supabaseKey = 'sb_publishable_Fx704EQjL-lWexJHMEFSrA_MX2xmP-1'; // Replace with actual Key
  
  let supabase = null;
  try {
    if (window.supabase) {
      supabase = window.supabase.createClient(supabaseUrl, supabaseKey);
    }
  } catch (e) {}

  const mockProducts = [
    { id: 101, name: "Intel Core i9-14900K Processor", price: 175000, category_id: 2, brand: "Intel", image_url: "https://images.unsplash.com/photo-1591799264318-7e6ef8ddb7ea?auto=format&fit=crop&q=80&w=400", stock: 15, is_best_seller: true },
    { id: 102, name: "NVIDIA RTX 4090 24GB", price: 580000, category_id: 1, brand: "NVIDIA", image_url: "https://images.unsplash.com/photo-1587202372634-32705e3bf49c?auto=format&fit=crop&q=80&w=400", stock: 3, is_best_seller: true },
    { id: 103, name: "Corsair Vengeance 64GB DDR5", price: 65000, category_id: 3, brand: "Corsair", image_url: "https://images.unsplash.com/photo-1541029071515-84cc54f84dc5?auto=format&fit=crop&q=80&w=400", stock: 25, is_best_seller: true },
    { id: 104, name: "Samsung 990 PRO 2TB NVMe", price: 48000, category_id: 4, brand: "Samsung", image_url: "https://images.unsplash.com/photo-1597848212624-a19eb35e2651?auto=format&fit=crop&q=80&w=400", stock: 50, is_best_seller: true },
    { id: 105, name: "ASUS ROG Strix Z790-E", price: 145000, category_id: 5, brand: "ASUS", image_url: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&q=80&w=400", stock: 8, is_best_seller: false },
    { id: 106, name: "AMD Ryzen 9 7950X3D", price: 195000, category_id: 2, brand: "AMD", image_url: "https://images.unsplash.com/photo-1628126235206-5260b9ea6441?auto=format&fit=crop&q=80&w=400", stock: 0, is_best_seller: false },
    { id: 107, name: "MSI GeForce RTX 4070 Ti", price: 245000, category_id: 1, brand: "MSI", image_url: "https://images.unsplash.com/photo-1591488320449-011701bb6704?auto=format&fit=crop&q=80&w=400", stock: 12, is_best_seller: false }
  ];

  function formatPrice(price) {
    return 'Rs. ' + price.toLocaleString('en-PK');
  }

  function renderProductCard(product) {
    // Generate badges based on mock data or arbitrary logic
    let badgesHtml = '';
    if (product.is_best_seller) {
      badgesHtml += `<span class="absolute top-3 left-3 px-2.5 py-1 bg-brand-500 text-white text-[10px] sm:text-xs font-bold uppercase tracking-wider rounded-md shadow-sm z-10 transition-transform hover:scale-105">Hot</span>`;
    }
    if (product.stock === 0) {
      badgesHtml += `<span class="absolute top-3 right-3 px-2 py-1 bg-surface-800 text-surface-200 text-[10px] font-bold uppercase tracking-wider rounded shadow-sm z-10">Out of Stock</span>`;
    }

    const cardHtml = `
      <article class="product-card group relative bg-white rounded-2xl overflow-hidden shadow-sm border border-surface-200 hover:shadow-xl hover:border-brand-500 transition-all duration-300 flex flex-col h-full fade-up visible">
        ${badgesHtml}
        
        <!-- Image Container -->
        <a href="#" class="block relative pt-[100%] overflow-hidden bg-surface-50 cursor-pointer">
          <img src="${product.image_url}" alt="${product.name}" class="product-img absolute inset-0 w-full h-full object-contain p-6 transition-transform duration-500" onerror="this.src='data:image/svg+xml;charset=US-ASCII,%3Csvg%20width%3D%2264%22%20height%3D%2264%22%20viewBox%3D%220%200%2024%2024%22%20fill%3D%22none%22%20stroke%3D%22%23a3a3a3%22%20stroke-width%3D%221%22%20style%3D%22position:absolute;top:50%25;left:50%25;transform:translate(-50%25,-50%25)%22%3E%3Crect%20x%3D%223%22%20y%3D%223%22%20width%3D%2218%22%20height%3D%2218%22%20rx%3D%222%22%2F%3E%3Ccircle%20cx%3D%228.5%22%20cy%3D%228.5%22%20r%3D%221.5%22%2F%3E%3Cpolyline%20points%3D%2221%2015%2016%2010%205%2021%22%2F%3E%3C%2Fsvg%3E'" />
          
          <!-- Hover Overlay Actions -->
          <div class="add-to-cart-overlay absolute inset-0 bg-surface-900/40 backdrop-blur-[2px] flex items-center justify-center gap-3">
            <button class="w-10 h-10 rounded-full bg-white text-surface-900 flex items-center justify-center hover:bg-brand-500 hover:text-white hover:scale-110 transition-all duration-200 shadow-lg" title="Quick View" aria-label="Quick View">
              <svg width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>
            </button>
            <button class="add-to-cart-btn w-10 h-10 rounded-full bg-brand-500 text-white flex items-center justify-center hover:bg-brand-600 hover:scale-110 transition-all duration-200 shadow-lg shadow-brand-500/30" title="Add to Cart" aria-label="Add to Cart">
              <svg width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>
            </button>
          </div>
        </a>

        <!-- Content -->
        <div class="p-4 sm:p-5 flex flex-col flex-1">
          <div class="flex items-center justify-between mb-2">
            <span class="text-[10px] sm:text-xs font-bold text-surface-400 uppercase tracking-widest">${product.brand}</span>
          </div>
          <h3 class="font-semibold text-surface-900 text-sm sm:text-base leading-snug mb-3 flex-1">
            <a href="#" class="hover:text-brand-600 transition-colors line-clamp-2">${product.name}</a>
          </h3>
          <div class="mt-auto flex items-end justify-between">
            <p class="font-extrabold text-brand-600 text-lg">${formatPrice(product.price)}</p>
          </div>
        </div>
      </article>
    `;
    return cardHtml;
  }

  async function fetchAndRenderProducts() {
    // Collect active filters
    const selectedCategories = Array.from(document.querySelectorAll('input[name="category"]:checked')).map(cb => parseInt(cb.value));
    const selectedBrands = Array.from(document.querySelectorAll('input[name="brand"]:checked')).map(cb => cb.value);
    const stockEl = document.querySelector('input[name="stock"][value="in-stock"]');
    const inStockOnly = stockEl ? stockEl.checked : false;
    const sortValue = document.getElementById('sort-select').value;
    
    let filtered = [...mockProducts];

    if (supabase) {
      try {
        let query = supabase.from('products').select('*');
        if (selectedCategories.length > 0) {
          query = query.in('category_id', selectedCategories);
        }
        if (selectedBrands.length > 0) {
          query = query.in('brand', selectedBrands);
        }
        if (inStockOnly) {
          query = query.gt('stock', 0);
        }

        // Sorting
        if (sortValue === 'price-asc') {
          query = query.order('price', { ascending: true });
        } else if (sortValue === 'price-desc') {
          query = query.order('price', { ascending: false });
        } else if (sortValue === 'name-asc') {
          query = query.order('name', { ascending: true });
        }

        const { data, error } = await query;
        if (!error && data) {
          filtered = data;
        }
      } catch (e) {
        console.error("Supabase fetch failed", e);
      }
    } else {
      // Mock data filtering
      if (selectedCategories.length > 0) {
        filtered = filtered.filter(p => selectedCategories.includes(p.category_id));
      }
      if (selectedBrands.length > 0) {
        filtered = filtered.filter(p => selectedBrands.includes(p.brand));
      }
      if (inStockOnly) {
        filtered = filtered.filter(p => p.stock > 0);
      }
      
      // Sorting
      if (sortValue === 'price-asc') {
        filtered.sort((a,b) => a.price - b.price);
      } else if (sortValue === 'price-desc') {
        filtered.sort((a,b) => b.price - a.price);
      } else if (sortValue === 'name-asc') {
        filtered.sort((a,b) => a.name.localeCompare(b.name));
      }
    }

    // Render
    productGrid.innerHTML = '';
    
    if (filtered.length === 0) {
      productGrid.innerHTML = `<div class="col-span-full py-16 text-center text-surface-500">
        <svg class="w-16 h-16 mx-auto text-surface-300 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"/></svg>
        <p class="text-lg font-medium text-surface-900">No products found</p>
        <p class="mt-2">Try adjusting your filters to see more results.</p>
        <button type="button" onclick="document.getElementById('reset-filters').click()" class="mt-4 px-6 py-2 bg-brand-50 text-brand-600 rounded-lg font-medium hover:bg-brand-100 transition-colors">Clear Filters</button>
      </div>`;
      resultsCount.innerText = '0';
      return;
    }

    filtered.forEach(product => {
      productGrid.innerHTML += renderProductCard(product);
    });
    
    resultsCount.innerText = filtered.length.toString();
  }

  // Attach event listeners for filtering
  const filterForm = document.getElementById('filter-form');
  filterForm.addEventListener('change', fetchAndRenderProducts);
  
  const sortSelect = document.getElementById('sort-select');
  sortSelect.addEventListener('change', fetchAndRenderProducts);

  const resetBtn = document.getElementById('reset-filters');
  resetBtn.addEventListener('click', () => {
    // Reset happens natively on form next tick, so we defer fetch
    setTimeout(fetchAndRenderProducts, 10);
  });

  // Initial load
  fetchAndRenderProducts();

});
