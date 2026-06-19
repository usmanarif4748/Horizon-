const fs = require('fs');
const indexContent = fs.readFileSync('index.html', 'utf8');

const headMatch = indexContent.match(/([\s\S]*?)<\/head>/);
const headerNavMatch = indexContent.match(/(<body[^>]*>[\s\S]*?<!-- ======== HERO SECTION ======== -->)/);
const footerNewsletterMatch = indexContent.match(/(<!-- ══════════════════════════════════════════════[\s\S]*NEWSLETTER SECTION[\s\S]*?)(<script src="script\.js"><\/script>)/);

let newShopMain = `
  <main class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12 flex-1 w-full relative z-0 flex flex-col">
    <!-- Breadcrumbs -->
    <nav class="flex text-sm text-surface-500 mb-6" aria-label="Breadcrumb">
      <ol class="inline-flex items-center space-x-1 md:space-x-3">
        <li class="inline-flex items-center">
          <a href="index.html" class="inline-flex items-center hover:text-brand-600 transition-colors">Home</a>
        </li>
        <li>
          <div class="flex items-center">
            <svg class="w-3 h-3 mx-1" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 6 10"><path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="m1 9 4-4-4-4"/></svg>
            <span class="ml-1 md:ml-2 text-surface-900 font-medium">Shop</span>
          </div>
        </li>
      </ol>
    </nav>

    <div class="flex flex-col lg:flex-row gap-8 items-start relative">
      
      <!-- Mobile Filter Toggle Button (visible below lg) -->
      <div class="w-full flex lg:hidden mb-4">
        <button id="mobile-filter-btn" class="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-xl border border-surface-200 bg-white font-medium text-surface-900 shadow-sm hover:border-brand-500 transition-colors">
          <svg width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"></polygon></svg>
          Filters
        </button>
      </div>

      <!-- LEFT SIDEBAR (Filters) -->
      <aside id="shop-sidebar" class="fixed inset-y-0 left-0 z-[60] w-72 bg-white shadow-xl transform -translate-x-full lg:relative lg:translate-x-0 lg:w-64 xl:w-72 lg:bg-transparent lg:shadow-none transition-transform duration-300 ease-in-out h-full lg:h-auto overflow-y-auto lg:overflow-visible flex-shrink-0">
        <div class="p-6 lg:p-0">
          <div class="flex items-center justify-between lg:hidden mb-6">
            <h2 class="text-xl font-bold">Filters</h2>
            <button id="close-sidebar-btn" class="p-2 text-surface-500 hover:text-surface-900"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg></button>
          </div>

          <form id="filter-form" class="space-y-6">
            <!-- Categories Filter -->
            <div class="border-b border-surface-200 pb-6">
              <h3 class="font-semibold text-surface-900 mb-4 flex justify-between items-center cursor-pointer">
                Categories
                <svg width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><polyline points="6 9 12 15 18 9"/></svg>
              </h3>
              <div class="space-y-3" id="filter-categories">
                <label class="flex items-center gap-3 cursor-pointer group"><input type="checkbox" name="category" value="1" class="w-4 h-4 rounded border-surface-300 text-brand-600 focus:ring-brand-500" /><span class="text-sm text-surface-600 group-hover:text-surface-900">Graphics Cards</span></label>
                <label class="flex items-center gap-3 cursor-pointer group"><input type="checkbox" name="category" value="2" class="w-4 h-4 rounded border-surface-300 text-brand-600 focus:ring-brand-500" /><span class="text-sm text-surface-600 group-hover:text-surface-900">Processors</span></label>
                <label class="flex items-center gap-3 cursor-pointer group"><input type="checkbox" name="category" value="3" class="w-4 h-4 rounded border-surface-300 text-brand-600 focus:ring-brand-500" /><span class="text-sm text-surface-600 group-hover:text-surface-900">Memory (RAM)</span></label>
                <label class="flex items-center gap-3 cursor-pointer group"><input type="checkbox" name="category" value="4" class="w-4 h-4 rounded border-surface-300 text-brand-600 focus:ring-brand-500" /><span class="text-sm text-surface-600 group-hover:text-surface-900">Storage (SSD)</span></label>
              </div>
            </div>

            <!-- Brands Filter -->
            <div class="border-b border-surface-200 pb-6">
              <h3 class="font-semibold text-surface-900 mb-4 flex justify-between items-center cursor-pointer">
                Brands
                <svg width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><polyline points="6 9 12 15 18 9"/></svg>
              </h3>
              <div class="space-y-3" id="filter-brands">
                <!-- Populated dynamically -->
                <label class="flex items-center gap-3 cursor-pointer group"><input type="checkbox" name="brand" value="NVIDIA" class="w-4 h-4 rounded border-surface-300 text-brand-600 focus:ring-brand-500" /><span class="text-sm text-surface-600 group-hover:text-surface-900">NVIDIA</span></label>
                <label class="flex items-center gap-3 cursor-pointer group"><input type="checkbox" name="brand" value="AMD" class="w-4 h-4 rounded border-surface-300 text-brand-600 focus:ring-brand-500" /><span class="text-sm text-surface-600 group-hover:text-surface-900">AMD</span></label>
                <label class="flex items-center gap-3 cursor-pointer group"><input type="checkbox" name="brand" value="ASUS" class="w-4 h-4 rounded border-surface-300 text-brand-600 focus:ring-brand-500" /><span class="text-sm text-surface-600 group-hover:text-surface-900">ASUS</span></label>
                <label class="flex items-center gap-3 cursor-pointer group"><input type="checkbox" name="brand" value="Corsair" class="w-4 h-4 rounded border-surface-300 text-brand-600 focus:ring-brand-500" /><span class="text-sm text-surface-600 group-hover:text-surface-900">Corsair</span></label>
                <label class="flex items-center gap-3 cursor-pointer group"><input type="checkbox" name="brand" value="Samsung" class="w-4 h-4 rounded border-surface-300 text-brand-600 focus:ring-brand-500" /><span class="text-sm text-surface-600 group-hover:text-surface-900">Samsung</span></label>
              </div>
            </div>

            <!-- Price Range Filter -->
            <div class="border-b border-surface-200 pb-6">
              <h3 class="font-semibold text-surface-900 mb-4 flex justify-between items-center cursor-pointer">
                Price Range
                <svg width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><polyline points="6 9 12 15 18 9"/></svg>
              </h3>
              <div class="flex items-center gap-2">
                <input type="number" id="price-min" placeholder="Min" class="w-full h-10 px-3 rounded-lg border border-surface-200 text-sm focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20 outline-none" min="0" />
                <span class="text-surface-400">-</span>
                <input type="number" id="price-max" placeholder="Max" class="w-full h-10 px-3 rounded-lg border border-surface-200 text-sm focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20 outline-none" min="0" />
              </div>
              <button type="button" id="apply-price-filter" class="w-full mt-3 h-10 rounded-lg bg-surface-100 text-surface-900 font-medium hover:bg-surface-200 transition-colors text-sm">Apply</button>
            </div>

            <!-- Availability Filter -->
            <div class="border-b border-surface-200 pb-6">
              <h3 class="font-semibold text-surface-900 mb-4 flex justify-between items-center cursor-pointer">
                Availability
                <svg width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><polyline points="6 9 12 15 18 9"/></svg>
              </h3>
              <div class="space-y-3">
                <label class="flex items-center gap-3 cursor-pointer group"><input type="checkbox" name="stock" value="in-stock" class="w-4 h-4 rounded border-surface-300 text-brand-600 focus:ring-brand-500" /><span class="text-sm text-surface-600 group-hover:text-surface-900">In Stock</span></label>
                <label class="flex items-center gap-3 cursor-pointer group"><input type="checkbox" name="stock" value="out-of-stock" class="w-4 h-4 rounded border-surface-300 text-brand-600 focus:ring-brand-500" /><span class="text-sm text-surface-600 group-hover:text-surface-900">Out of Stock</span></label>
              </div>
            </div>
            
            <button type="reset" id="reset-filters" class="w-full h-11 rounded-lg border border-surface-200 text-surface-600 font-medium hover:bg-surface-50 hover:text-surface-900 transition-colors">Clear All Filters</button>
          </form>
        </div>
      </aside>

      <!-- Overlay for mobile sidebar -->
      <div id="sidebar-overlay" class="fixed inset-0 bg-surface-900/50 z-40 hidden lg:hidden backdrop-blur-sm transition-opacity opacity-0"></div>

      <!-- MAIN CONTENT AREA -->
      <div class="flex-1 w-full flex flex-col min-w-0">
        
        <!-- Top Bar Options -->
        <div class="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6 pb-6 border-b border-surface-200">
          <h1 class="text-2xl font-extrabold text-surface-900 tracking-tight" id="shop-title">All Products</h1>
          
          <div class="flex flex-wrap items-center gap-4 sm:gap-6 sm:ml-auto w-full sm:w-auto">
            <!-- Sale Toggle -->
            <label class="flex items-center gap-2 cursor-pointer">
              <span class="text-sm font-medium text-surface-700">On Sale</span>
              <div class="relative">
                <input type="checkbox" id="toggle-sale" class="sr-only peer" />
                <div class="w-11 h-6 bg-surface-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-brand-500/20 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-surface-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-brand-500"></div>
              </div>
            </label>
            
            <!-- Sort Dropdown -->
            <div class="flex items-center gap-2 flex-1 sm:flex-none justify-end">
              <span class="text-sm text-surface-500 hidden sm:inline">Sort by:</span>
              <select id="sort-select" class="h-10 pl-3 pr-8 rounded-lg border border-surface-200 bg-white text-sm focus:border-brand-500 outline-none appearance-none bg-[url('data:image/svg+xml;charset=US-ASCII,%3Csvg%20width%3D%2220%22%20height%3D%2220%22%20viewBox%3D%220%200%2024%2024%22%20fill%3D%22none%22%20stroke%3D%22%23737373%22%20stroke-width%3D%222%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%3Cpolyline%20points%3D%226%209%2012%2015%2018%209%22%2F%3E%3C%2Fsvg%3E')] bg-[length:20px_20px] bg-[position:right_8px_center] bg-no-repeat cursor-pointer">
                <option value="latest">Latest</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="name-asc">Name: A to Z</option>
              </select>
            </div>
          </div>
        </div>
        
        <!-- Results meta -->
        <p class="text-sm text-surface-500 mb-6" id="results-count">Showing <span class="font-medium text-surface-900">0</span> results</p>

        <!-- Product Grid -->
        <div id="shop-grid" class="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6 mb-10 w-full min-h-[400px]">
          <!-- Populated by JS -->
          <div class="w-full h-[380px] rounded-2xl bg-surface-100 animate-pulse"></div>
          <div class="w-full h-[380px] rounded-2xl bg-surface-100 animate-pulse"></div>
          <div class="w-full h-[380px] rounded-2xl bg-surface-100 animate-pulse"></div>
          <div class="w-full h-[380px] rounded-2xl bg-surface-100 animate-pulse"></div>
        </div>
        
        <!-- Load More -->
        <div class="flex justify-center mt-auto pb-8 hidden" id="load-more-container">
          <button id="load-more-btn" class="px-8 py-3 rounded-xl border-2 border-surface-200 text-surface-700 font-semibold hover:border-brand-500 hover:text-brand-600 transition-colors flex items-center gap-2 bg-white">
            Load More
            <svg width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><polyline points="6 9 12 15 18 9"/></svg>
          </button>
        </div>
      
      </div>
    </div>
  </main>
`;

let bodyTag = headerNavMatch[1];
// Swap active class from home to shop in navbar
bodyTag = bodyTag.replace('class="navbar__link active" id="nav-home"', 'class="navbar__link" id="nav-home"');
bodyTag = bodyTag.replace('class="navbar__link" id="nav-shop"', 'class="navbar__link active" id="nav-shop"');
bodyTag = bodyTag.replace('<body class="bg-white overflow-x-hidden">', '<body class="bg-white overflow-x-hidden flex flex-col min-h-screen">');

let fullHtml = headMatch[0] + "\n" + bodyTag + newShopMain + "\n" + footerNewsletterMatch[1] + "\n  <script src=\"script.js\"></script>\n  <script src=\"shop.js\"></script>\n</body>\n</html>";

fs.writeFileSync('shop.html', fullHtml);
console.log('shop.html written successfully.');
