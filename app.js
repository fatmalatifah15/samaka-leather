/* ==========================================================================
   SAMAKA — Marketplace & Ottil-Inspired PDP Application Logic
   ========================================================================== */

(function () {
  "use strict";

  const FREE_SHIPPING_THRESHOLD = 1500000;
  const FLAT_SHIPPING_FEE = 35000;
  const BONUS_MIN_UNIQUE_ITEMS = 3;

  // Application State
  const state = {
    view: "marketplace", // "marketplace" | "product"
    activeProductId: "erg-weekender",
    pdpVariantIdx: 0,
    pdpColorIdx: 0,
    pdpQty: 1,

    // Marketplace Filters
    search: "",
    category: "all",
    priceRange: "all",
    color: "all",
    workshop: "all",
    onlySale: false,
    sort: "popular",

    // Cart & Wishlist
    bag: loadJSON("samaka_bag_v1", []),
    wishlist: loadJSON("samaka_wishlist_v1", []),
    lastRemoved: null,
    toastTimer: null,
    activeDrawer: null, // "bag" | "wishlist" | null
  };

  // DOM References
  const dom = {
    header: document.getElementById("site-header"),
    subnav: document.getElementById("marketplace-subnav"),
    viewMarketplace: document.getElementById("view-marketplace"),
    viewProduct: document.getElementById("view-product"),

    searchDesktop: document.getElementById("search-input-desktop"),
    searchClearDesktop: document.getElementById("search-clear-desktop"),
    searchMobile: document.getElementById("search-input-mobile"),

    wishlistCount: document.getElementById("wishlist-count"),
    bagCount: document.getElementById("bag-count"),
    headerBagLetters: document.getElementById("header-bag-letters"),

    subnavLinks: document.getElementById("subnav-category-links"),
    categoryCardsGrid: document.getElementById("category-cards-grid"),
    categoryPills: document.getElementById("category-pills"),
    pricePills: document.getElementById("price-pills"),
    saleFilterBtn: document.getElementById("sale-filter-btn"),
    colorFilterGroup: document.getElementById("color-filter-group"),
    sortSelect: document.getElementById("sort-select"),
    resultsCount: document.getElementById("results-count"),
    activeFiltersBar: document.getElementById("active-filters-bar"),
    activeFiltersSummary: document.getElementById("active-filters-summary"),
    resetFiltersBtn: document.getElementById("reset-filters-btn"),
    emptyResetBtn: document.getElementById("empty-reset-btn"),
    productGrid: document.getElementById("product-grid"),
    catalogEmpty: document.getElementById("catalog-empty"),
    workshopsGrid: document.getElementById("workshops-grid"),

    // PDP Elements
    pdpHeroImg: document.getElementById("pdp-hero-img"),
    pdpStudioDot: document.getElementById("pdp-studio-dot"),
    pdpStudioLabel: document.getElementById("pdp-studio-label"),
    pdpTitle: document.getElementById("pdp-title"),
    pdpSubtitle: document.getElementById("pdp-subtitle"),
    pdpMetaInline: document.getElementById("pdp-meta-inline"),
    pdpLead: document.getElementById("pdp-lead"),
    pdpSizes: document.getElementById("pdp-sizes"),
    pdpColorName: document.getElementById("pdp-color-name"),
    pdpColorSwatches: document.getElementById("pdp-color-swatches"),
    pdpQtyDec: document.getElementById("pdp-qty-dec"),
    pdpQtyVal: document.getElementById("pdp-qty-val"),
    pdpQtyInc: document.getElementById("pdp-qty-inc"),
    pdpAddBtn: document.getElementById("pdp-add-btn"),
    pdpAddPrice: document.getElementById("pdp-add-price"),
    pdpShipNote: document.getElementById("pdp-ship-note"),
    pdpAccCare: document.getElementById("pdp-acc-care"),
    pdpAccMaterials: document.getElementById("pdp-acc-materials"),
    pdpAccShipping: document.getElementById("pdp-acc-shipping"),
    pdpGlyphsRow: document.getElementById("pdp-glyphs-row"),

    // Drawers, Toast, Checkout
    toast: document.getElementById("toast"),
    toastText: document.getElementById("toast-text"),
    backdrop: document.getElementById("drawer-backdrop"),
    bagDrawer: document.getElementById("bag-drawer"),
    bagWordmarkBig: document.getElementById("bag-wordmark-big"),
    bagProgressText: document.getElementById("bag-progress-text"),
    bagUndoBar: document.getElementById("bag-undo-bar"),
    bagUndoText: document.getElementById("bag-undo-text"),
    bagUndoBtn: document.getElementById("bag-undo-btn"),
    bagItemsContainer: document.getElementById("bag-items-container"),
    bagSubtotal: document.getElementById("bag-subtotal"),
    bagBonusRow: document.getElementById("bag-bonus-row"),
    bagShipping: document.getElementById("bag-shipping"),
    bagShipHint: document.getElementById("bag-ship-hint"),
    bagTotal: document.getElementById("bag-total"),
    bagCheckoutBtn: document.getElementById("bag-checkout-btn"),

    wishlistDrawer: document.getElementById("wishlist-drawer"),
    wishlistItemsContainer: document.getElementById("wishlist-items-container"),

    checkoutModal: document.getElementById("checkout-modal"),
    checkoutCloseBtn: document.getElementById("checkout-close-btn"),
    checkoutForm: document.getElementById("checkout-form"),
    checkoutSuccess: document.getElementById("checkout-success"),
    coTotal: document.getElementById("co-total"),
    coOrderCode: document.getElementById("co-order-code"),
    coDoneBtn: document.getElementById("co-done-btn"),
  };

  // Helpers
  function loadJSON(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (_) {
      return fallback;
    }
  }

  function saveJSON(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (_) {}
  }

  function formatIDR(amount) {
    return "Rp " + Math.round(amount).toLocaleString("id-ID");
  }

  function getProductById(id) {
    return window.SAMAKA_DATA.products.find((p) => p.id === id) || window.SAMAKA_DATA.products[0];
  }

  function getBagSubtotal() {
    return state.bag.reduce((sum, item) => sum + item.price * item.qty, 0);
  }

  function getBagCount() {
    return state.bag.reduce((sum, item) => sum + item.qty, 0);
  }

  function getUniqueProductCountInBag() {
    return new Set(state.bag.map((i) => i.productId)).size;
  }

  // ==========================================================================
  // Navigation & Routing (Hash-Synced Marketplace <-> Ottil PDP)
  // ==========================================================================
  function showMarketplace(scrollToCatalog = false) {
    state.view = "marketplace";
    dom.viewMarketplace.hidden = false;
    dom.viewProduct.hidden = true;
    dom.subnav.hidden = false;
    if (window.location.hash.startsWith("#produk/")) {
      history.pushState(null, "", window.location.pathname);
    }
    if (scrollToCatalog) {
      const el = document.getElementById("katalog");
      if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
    } else {
      window.scrollTo({ top: 0, behavior: "instant" });
    }
  }

  function openProduct(productId, pushHash = true) {
    const product = getProductById(productId);
    state.view = "product";
    state.activeProductId = product.id;
    state.pdpVariantIdx = 0;
    state.pdpColorIdx = 0;
    state.pdpQty = 1;

    dom.viewMarketplace.hidden = true;
    dom.viewProduct.hidden = false;
    dom.subnav.hidden = true;

    renderPDP();

    if (pushHash) {
      const targetHash = "#produk/" + product.id;
      if (window.location.hash !== targetHash) {
        history.pushState(null, "", targetHash);
      }
    }

    window.scrollTo({ top: 0, behavior: "instant" });
    dom.pdpTitle.focus({ preventScroll: true });
  }

  function syncFromHash() {
    const hash = window.location.hash;
    if (hash.startsWith("#produk/")) {
      const id = hash.replace("#produk/", "");
      if (window.SAMAKA_DATA.products.some((p) => p.id === id)) {
        openProduct(id, false);
        return;
      }
    }
    showMarketplace(false);
  }

  // ==========================================================================
  // Render Marketplace Static Sections (Categories & Workshops)
  // ==========================================================================
  function renderSignatureCategories() {
    const categories = window.SAMAKA_DATA.categories;
    dom.categoryCardsGrid.innerHTML = categories
      .map((cat) => {
        const count = window.SAMAKA_DATA.products.filter((p) => p.category === cat.id).length;
        return `
          <button type="button" class="category-card" data-jump-cat="${cat.id}">
            <div class="category-card-img">
              <img src="${cat.image}" alt="${cat.label}" loading="lazy">
            </div>
            <div class="category-card-body">
              <span class="category-card-name">${cat.label}</span>
              <span class="category-card-count tabular-nums">${count} karya</span>
            </div>
          </button>
        `;
      })
      .join("");
  }

  function renderWorkshops() {
    dom.workshopsGrid.innerHTML = window.SAMAKA_DATA.workshops
      .map(
        (w) => `
        <button type="button" class="workshop-pill" data-filter-workshop="${w.name}">
          <span class="workshop-name">${w.name}</span>
          <span class="workshop-city">${w.city} • ${w.specialty}</span>
        </button>
      `
      )
      .join("");
  }

  // ==========================================================================
  // Marketplace Filtering, Sorting & Grid Rendering
  // ==========================================================================
  function getFilteredProducts() {
    const q = state.search.trim().toLowerCase();

    let list = window.SAMAKA_DATA.products.filter((p) => {
      if (state.category !== "all" && p.category !== state.category) return false;
      if (state.onlySale && !p.originalPrice) return false;
      if (state.workshop !== "all" && p.workshop !== state.workshop) return false;
      if (state.color !== "all" && !p.colors.some((c) => c.name === state.color)) return false;

      const basePrice = p.variants[0].price;
      if (state.priceRange === "under-1m" && basePrice >= 1000000) return false;
      if (state.priceRange === "1m-3m" && (basePrice < 1000000 || basePrice > 3000000)) return false;
      if (state.priceRange === "over-3m" && basePrice <= 3000000) return false;

      if (q) {
        const haystack = [
          p.name,
          p.subtitle,
          p.shortSpec,
          p.workshop,
          p.city,
          p.categoryLabel,
          ...p.colors.map((c) => c.name),
        ]
          .join(" ")
          .toLowerCase();
        if (!haystack.includes(q)) return false;
      }

      return true;
    });

    // Sorting
    if (state.sort === "price-asc") {
      list.sort((a, b) => a.variants[0].price - b.variants[0].price);
    } else if (state.sort === "price-desc") {
      list.sort((a, b) => b.variants[0].price - a.variants[0].price);
    } else if (state.sort === "bestseller") {
      list.sort((a, b) => b.sold - a.sold);
    } else if (state.sort === "rating") {
      list.sort((a, b) => b.rating - a.rating || b.sold - a.sold);
    }

    return list;
  }

  function renderMarketplaceCatalog() {
    const items = getFilteredProducts();
    dom.resultsCount.textContent = `${items.length} produk`;

    // Sync filter button UI states
    dom.categoryPills.querySelectorAll("[data-cat]").forEach((btn) => {
      btn.classList.toggle("is-active", btn.dataset.cat === state.category);
    });
    dom.subnavLinks.querySelectorAll("[data-cat]").forEach((btn) => {
      btn.classList.toggle("is-active", !state.onlySale && btn.dataset.cat === state.category);
    });
    const promoNavBtn = dom.subnavLinks.querySelector("[data-promo-nav]");
    if (promoNavBtn) promoNavBtn.classList.toggle("is-active", state.onlySale);

    dom.pricePills.querySelectorAll("[data-price]").forEach((btn) => {
      btn.classList.toggle("is-active", btn.dataset.price === state.priceRange);
    });
    dom.saleFilterBtn.classList.toggle("is-active", state.onlySale);
    dom.saleFilterBtn.setAttribute("aria-pressed", String(state.onlySale));

    dom.colorFilterGroup.querySelectorAll("[data-color]").forEach((btn) => {
      btn.classList.toggle("is-active", btn.dataset.color === state.color);
    });

    // Active filter summary strip
    const activeLabels = [];
    if (state.search.trim()) activeLabels.push(`Pencarian: "${state.search.trim()}"`);
    if (state.category !== "all") activeLabels.push(`Kategori: ${getCategoryLabel(state.category)}`);
    if (state.workshop !== "all") activeLabels.push(`Bengkel: ${state.workshop}`);
    if (state.color !== "all") activeLabels.push(`Warna: ${state.color}`);
    if (state.priceRange !== "all") activeLabels.push(`Harga terpilih`);
    if (state.onlySale) activeLabels.push(`Hanya Promo`);

    if (activeLabels.length > 0) {
      dom.activeFiltersBar.hidden = false;
      dom.activeFiltersSummary.textContent = "Filter aktif: " + activeLabels.join(" • ");
    } else {
      dom.activeFiltersBar.hidden = true;
    }

    if (items.length === 0) {
      dom.productGrid.innerHTML = "";
      dom.catalogEmpty.hidden = false;
      return;
    }

    dom.catalogEmpty.hidden = true;
    dom.productGrid.innerHTML = items
      .map((p) => {
        const basePrice = p.variants[0].price;
        const isLiked = state.wishlist.includes(p.id);
        const isSale = Boolean(p.originalPrice);
        return `
          <article class="product-card" data-card-id="${p.id}">
            <div class="product-card-media" data-act="open-product" data-product-id="${p.id}">
              <img src="${p.image}" alt="${p.name} — ${p.subtitle}" loading="lazy">
              <span class="card-badge ${isSale ? "is-sale" : ""}">${p.badge}</span>
              <button
                type="button"
                class="card-wishlist-btn ${isLiked ? "is-liked" : ""}"
                data-act="toggle-wishlist"
                data-product-id="${p.id}"
                aria-label="${isLiked ? "Hapus dari simpanan" : "Simpan produk"}"
                aria-pressed="${isLiked}"
              >
                <svg width="17" height="17" viewBox="0 0 24 24" fill="${isLiked ? "currentColor" : "none"}" stroke="currentColor" stroke-width="2" aria-hidden="true">
                  <path d="M12 20.4s-7.5-4.8-9.5-9.2C1.1 8 3 4.8 6.4 4.5c2-.2 3.8.8 5.6 2.8 1.8-2 3.6-3 5.6-2.8 3.4.3 5.3 3.5 3.9 6.7-2 4.4-9.5 9.2-9.5 9.2z"/>
                </svg>
              </button>
              <div class="card-quick-view">
                <span class="card-quick-pill">Lihat detail karya →</span>
              </div>
            </div>

            <div class="product-card-body">
              <div class="card-top-meta">
                <span class="card-workshop">${p.workshop}</span>
                <span class="card-rating">
                  <span class="star-icon" aria-hidden="true">★</span>
                  <span>${p.rating.toFixed(1)}</span>
                  <span>· ${p.sold} terjual</span>
                </span>
              </div>

              <button type="button" class="card-title-btn" data-act="open-product" data-product-id="${p.id}">
                ${p.name}
              </button>

              <p class="card-spec">${p.shortSpec}</p>

              <div class="card-swatches" aria-label="Pilihan warna kulit">
                ${p.colors
                  .map(
                    (c) => `<span class="swatch-dot" style="background:${c.hex}" title="${c.name}"></span>`
                  )
                  .join("")}
              </div>

              <div class="card-footer">
                <div class="card-price-block">
                  ${p.originalPrice ? `<span class="card-old-price tabular-nums">${formatIDR(p.originalPrice)}</span>` : ""}
                  <span class="card-price tabular-nums">${formatIDR(basePrice)}</span>
                </div>

                <button type="button" class="card-add-btn" data-act="quick-add" data-product-id="${p.id}">
                  + Tas
                </button>
              </div>
            </div>
          </article>
        `;
      })
      .join("");
  }

  function getCategoryLabel(catId) {
    const found = window.SAMAKA_DATA.categories.find((c) => c.id === catId);
    return found ? found.label : catId;
  }

  function resetFilters() {
    state.search = "";
    state.category = "all";
    state.priceRange = "all";
    state.color = "all";
    state.workshop = "all";
    state.onlySale = false;
    state.sort = "popular";
    dom.searchDesktop.value = "";
    dom.searchMobile.value = "";
    dom.searchClearDesktop.hidden = true;
    dom.sortSelect.value = "popular";
    renderMarketplaceCatalog();
  }

  // ==========================================================================
  // Render Ottil-Inspired Product Detail Page (PDP)
  // ==========================================================================
  function renderPDP() {
    const p = getProductById(state.activeProductId);
    const variant = p.variants[state.pdpVariantIdx] || p.variants[0];
    const color = p.colors[state.pdpColorIdx] || p.colors[0];

    // Left Sticky Studio Image
    dom.pdpHeroImg.src = p.image;
    dom.pdpHeroImg.alt = `${p.name} warna ${color.name} di atas alas plester hangat`;
    dom.pdpHeroImg.style.filter = color.filter || "none";
    dom.pdpStudioDot.style.backgroundColor = color.hex;
    dom.pdpStudioLabel.textContent = `${p.editionLabel} • ${p.workshop} (${p.city})`;

    // Right Editorial Header
    dom.pdpTitle.textContent = p.name;
    dom.pdpSubtitle.textContent = `${p.subtitle} • ${variant.label}`;
    dom.pdpMetaInline.innerHTML = `
      <span><strong style="color:var(--t-star)">★</strong> ${p.rating.toFixed(1)} (${p.sold} terjual)</span>
      <span class="pdp-meta-sep">•</span>
      <span>${p.benchTime} oleh ${p.maker}</span>
      <span class="pdp-meta-sep">•</span>
      <span>${p.workshop}</span>
    `;
    dom.pdpLead.textContent = p.description;

    // Ottil Underline-Tab Variant / Size Selector
    dom.pdpSizes.innerHTML = p.variants
      .map((v, idx) => {
        const pressed = idx === state.pdpVariantIdx;
        return `
          <button
            type="button"
            class="pdp-size-btn"
            data-pdp-size="${idx}"
            aria-pressed="${pressed}"
          >
            <span>${v.label}</span>
            <span class="pdp-size-price">${formatIDR(v.price)}</span>
          </button>
        `;
      })
      .join("");

    // Color Finish Picker
    dom.pdpColorName.textContent = color.name;
    dom.pdpColorSwatches.innerHTML = p.colors
      .map((c, idx) => {
        const pressed = idx === state.pdpColorIdx;
        return `
          <button
            type="button"
            class="pdp-color-btn"
            data-pdp-color="${idx}"
            aria-pressed="${pressed}"
            title="${c.name}"
            aria-label="Warna kulit ${c.name}"
          >
            <span style="background:${c.hex}"></span>
          </button>
        `;
      })
      .join("");

    // Qty & CTA Live Total
    updatePDPBuyRow();

    // Accordions (Native <details>, exact Ottil content tone)
    dom.pdpAccCare.innerHTML = `<p>${p.care}</p>`;
    dom.pdpAccMaterials.innerHTML = `
      <p>${p.materialSummary}</p>
      <ul class="pdp-spec-list">
        <li><span>Jenis Kulit</span><span>${p.specs.leather}</span></li>
        <li><span>Ketebalan</span><span>${p.specs.thickness}</span></li>
        <li><span>Jahitan</span><span>${p.specs.stitching}</span></li>
        <li><span>Hardware</span><span>${p.specs.hardware}</span></li>
        <li><span>Waktu Pengerjaan</span><span>${p.benchTime}</span></li>
        <li><span>Pengrajin</span><span>${p.maker} (${p.workshop})</span></li>
      </ul>
    `;
    dom.pdpAccShipping.innerHTML = `
      <p>Dikirim dari ${p.city} dalam 2 hari kerja dengan kantong debu katun belacu dan kartu bernomor seri. Ongkir flat Rp 35.000, atau gratis mulai Rp 1.500.000.</p>
      <p>Retur bebas repot dalam 30 hari jika belum dipakai. Garansi perbaikan jahitan dan hardware kuningan seumur hidup di bengkel asal.</p>
    `;

    // Bottom "Karya Ikonik Lainnya" Geometric Silhouette Switcher (Ottil's "The other letters")
    renderPDPGlyphSwitcher(p.id);
  }

  function updatePDPBuyRow() {
    const p = getProductById(state.activeProductId);
    const variant = p.variants[state.pdpVariantIdx] || p.variants[0];
    const lineTotal = variant.price * state.pdpQty;

    dom.pdpQtyVal.textContent = String(state.pdpQty);
    dom.pdpQtyDec.disabled = state.pdpQty <= 1;
    dom.pdpAddPrice.textContent = formatIDR(lineTotal);

    // Dynamic free-delivery message (live with current bag + selected item)
    const bagSub = getBagSubtotal();
    const remaining = Math.max(0, FREE_SHIPPING_THRESHOLD - bagSub);
    if (remaining === 0) {
      dom.pdpShipNote.textContent = "Selamat — pesanan Anda memenuhi syarat gratis ongkir seluruh Indonesia.";
      dom.pdpShipNote.classList.add("is-free");
    } else if (bagSub === 0 && lineTotal >= FREE_SHIPPING_THRESHOLD) {
      dom.pdpShipNote.textContent = "Karya ini langsung mendapatkan gratis ongkir seluruh Indonesia.";
      dom.pdpShipNote.classList.add("is-free");
    } else {
      dom.pdpShipNote.textContent = `Tambah ${formatIDR(remaining)} lagi di tas untuk gratis ongkir seluruh Indonesia.`;
      dom.pdpShipNote.classList.remove("is-free");
    }
  }

  function renderPDPGlyphSwitcher(currentId) {
    const glyphs = window.SAMAKA_DATA.signatureGlyphs;
    dom.pdpGlyphsRow.innerHTML = glyphs
      .map((g) => {
        const isCurrent = g.productId === currentId;
        return `
          <button
            type="button"
            class="pdp-glyph-btn"
            data-act="open-product"
            data-product-id="${g.productId}"
            ${isCurrent ? 'aria-current="true"' : ""}
            title="Lihat ${g.label}"
          >
            ${g.svg}
            <span class="pdp-glyph-name">${g.label}</span>
          </button>
        `;
      })
      .join("");
  }

  // ==========================================================================
  // Bag, Wishlist, Toast & Checkout Drawer Logic
  // ==========================================================================
  function addToBag(productId, variantIdx = 0, colorIdx = 0, qty = 1) {
    const p = getProductById(productId);
    const variant = p.variants[variantIdx] || p.variants[0];
    const color = p.colors[colorIdx] || p.colors[0];
    const key = `${p.id}__${variant.label}__${color.name}`;

    const existing = state.bag.find((i) => i.key === key);
    if (existing) {
      existing.qty += qty;
    } else {
      state.bag.push({
        key,
        productId: p.id,
        name: p.name,
        image: p.image,
        variant: variant.label,
        color: color.name,
        price: variant.price,
        qty,
      });
    }

    state.lastRemoved = null;
    saveJSON("samaka_bag_v1", state.bag);
    renderBagUI();
    if (state.view === "product") updatePDPBuyRow();
    showToast(`${p.name} ditambahkan ke tas`);
  }

  function updateBagItemQty(key, delta) {
    const item = state.bag.find((i) => i.key === key);
    if (!item) return;
    item.qty += delta;
    if (item.qty <= 0) {
      removeBagItem(key);
      return;
    }
    saveJSON("samaka_bag_v1", state.bag);
    renderBagUI();
    if (state.view === "product") updatePDPBuyRow();
  }

  function removeBagItem(key) {
    const idx = state.bag.findIndex((i) => i.key === key);
    if (idx === -1) return;
    const [removed] = state.bag.splice(idx, 1);
    state.lastRemoved = { item: removed, index: idx };
    saveJSON("samaka_bag_v1", state.bag);
    renderBagUI();
    if (state.view === "product") updatePDPBuyRow();
  }

  function undoRemoveBagItem() {
    if (!state.lastRemoved) return;
    const { item, index } = state.lastRemoved;
    state.bag.splice(Math.min(index, state.bag.length), 0, item);
    state.lastRemoved = null;
    saveJSON("samaka_bag_v1", state.bag);
    renderBagUI();
    if (state.view === "product") updatePDPBuyRow();
  }

  function toggleWishlist(productId) {
    const idx = state.wishlist.indexOf(productId);
    const p = getProductById(productId);
    if (idx >= 0) {
      state.wishlist.splice(idx, 1);
      showToast(`${p.name} dihapus dari simpanan`, false);
    } else {
      state.wishlist.push(productId);
      showToast(`${p.name} disimpan ke daftar favorit`, false);
    }
    saveJSON("samaka_wishlist_v1", state.wishlist);
    renderWishlistUI();
    renderMarketplaceCatalog();
  }

  function renderBagUI() {
    const count = getBagCount();
    const uniqueCount = getUniqueProductCountInBag();
    const subtotal = getBagSubtotal();
    const hasBonus = uniqueCount >= BONUS_MIN_UNIQUE_ITEMS;
    const shipping = subtotal === 0 ? 0 : subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : FLAT_SHIPPING_FEE;
    const total = subtotal + shipping;

    // Header badge + Ottil-style lit letters (lights 2 letters per unique product up to 6)
    dom.bagCount.textContent = String(count);
    dom.bagCount.classList.toggle("is-empty", count === 0);

    const litCount = Math.min(6, uniqueCount * 2);
    dom.headerBagLetters.querySelectorAll(".bag-letter").forEach((el, i) => {
      el.classList.toggle("is-lit", i < litCount);
    });
    dom.bagWordmarkBig.querySelectorAll("span").forEach((el, i) => {
      el.classList.toggle("is-lit", i < litCount);
    });

    if (hasBonus) {
      dom.bagProgressText.textContent =
        "Semua huruf menyala! Anda mendapatkan bonus Gratis Leather Balm Perawatan (Rp 185.000).";
    } else {
      const need = BONUS_MIN_UNIQUE_ITEMS - uniqueCount;
      dom.bagProgressText.textContent =
        uniqueCount === 0
          ? "Kumpulkan 3 karya berbeda untuk bonus Gratis Leather Balm Perawatan (Rp 185.000)."
          : `${uniqueCount} dari ${BONUS_MIN_UNIQUE_ITEMS} karya berbeda. Tambah ${need} lagi untuk Gratis Leather Balm.`;
    }

    // Undo bar
    if (state.lastRemoved) {
      dom.bagUndoBar.hidden = false;
      dom.bagUndoText.textContent = `${state.lastRemoved.item.name} dihapus.`;
    } else {
      dom.bagUndoBar.hidden = true;
    }

    // Bag items list
    if (state.bag.length === 0) {
      dom.bagItemsContainer.innerHTML = `
        <div class="drawer-empty">
          <p>Tas belanja Anda masih kosong.</p>
          <button type="button" class="btn-primary-pill" data-act="close-drawers">Jelajahi Karya Kulit</button>
        </div>
      `;
    } else {
      dom.bagItemsContainer.innerHTML = state.bag
        .map(
          (item) => `
          <div class="bag-item">
            <div class="bag-item-thumb">
              <img src="${item.image}" alt="${item.name}">
            </div>
            <div>
              <div class="bag-item-top">
                <span class="bag-item-name">${item.name}</span>
                <span class="bag-item-price tabular-nums">${formatIDR(item.price * item.qty)}</span>
              </div>
              <div class="bag-item-variant">${item.variant} • ${item.color}</div>
              <div class="bag-item-controls">
                <div class="bag-mini-qty">
                  <button type="button" data-bag-dec="${item.key}" aria-label="Kurangi jumlah">−</button>
                  <span class="tabular-nums">${item.qty}</span>
                  <button type="button" data-bag-inc="${item.key}" aria-label="Tambah jumlah">+</button>
                </div>
                <button type="button" class="bag-remove-btn" data-bag-rem="${item.key}">Hapus</button>
              </div>
            </div>
          </div>
        `
        )
        .join("");
    }

    // Totals
    dom.bagSubtotal.textContent = formatIDR(subtotal);
    dom.bagBonusRow.hidden = !hasBonus;
    dom.bagShipping.textContent = subtotal === 0 ? "Rp 0" : shipping === 0 ? "Gratis" : formatIDR(shipping);

    if (subtotal === 0) {
      dom.bagShipHint.textContent = "Gratis ongkir mulai belanja Rp 1.500.000.";
    } else if (shipping === 0) {
      dom.bagShipHint.textContent = "Pesanan ini mendapat gratis ongkir berasuransi.";
    } else {
      dom.bagShipHint.textContent = `Tambah ${formatIDR(FREE_SHIPPING_THRESHOLD - subtotal)} lagi untuk gratis ongkir.`;
    }

    dom.bagTotal.textContent = formatIDR(total);
    dom.bagCheckoutBtn.disabled = state.bag.length === 0;
  }

  function renderWishlistUI() {
    dom.wishlistCount.textContent = String(state.wishlist.length);
    dom.wishlistCount.classList.toggle("is-empty", state.wishlist.length === 0);

    if (state.wishlist.length === 0) {
      dom.wishlistItemsContainer.innerHTML = `
        <div class="drawer-empty">
          <p>Belum ada karya yang disimpan. Ketuk ikon hati pada produk favorit Anda.</p>
        </div>
      `;
      return;
    }

    dom.wishlistItemsContainer.innerHTML = state.wishlist
      .map((id) => {
        const p = getProductById(id);
        return `
          <div class="bag-item">
            <div class="bag-item-thumb">
              <img src="${p.image}" alt="${p.name}">
            </div>
            <div>
              <div class="bag-item-top">
                <button type="button" class="bag-item-name" data-act="open-product" data-product-id="${p.id}">${p.name}</button>
                <span class="bag-item-price tabular-nums">${formatIDR(p.variants[0].price)}</span>
              </div>
              <div class="bag-item-variant">${p.workshop} • ${p.variants[0].label}</div>
              <div class="bag-item-controls">
                <button type="button" class="card-add-btn" data-act="quick-add" data-product-id="${p.id}">+ Tambah ke tas</button>
                <button type="button" class="bag-remove-btn" data-act="toggle-wishlist" data-product-id="${p.id}">Hapus</button>
              </div>
            </div>
          </div>
        `;
      })
      .join("");
  }

  function openDrawer(type) {
    state.activeDrawer = type;
    dom.backdrop.classList.add("is-open");
    dom.bagDrawer.classList.toggle("is-open", type === "bag");
    dom.wishlistDrawer.classList.toggle("is-open", type === "wishlist");
    dom.bagDrawer.setAttribute("aria-hidden", String(type !== "bag"));
    dom.wishlistDrawer.setAttribute("aria-hidden", String(type !== "wishlist"));
    document.body.style.overflow = "hidden";
  }

  function closeDrawers() {
    state.activeDrawer = null;
    dom.backdrop.classList.remove("is-open");
    dom.bagDrawer.classList.remove("is-open");
    dom.wishlistDrawer.classList.remove("is-open");
    dom.bagDrawer.setAttribute("aria-hidden", "true");
    dom.wishlistDrawer.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  function showToast(message, showBagBtn = true) {
    dom.toastText.textContent = message;
    dom.toast.querySelector(".toast-action").hidden = !showBagBtn;
    dom.toast.classList.add("is-visible");
    clearTimeout(state.toastTimer);
    state.toastTimer = setTimeout(() => {
      dom.toast.classList.remove("is-visible");
    }, 3400);
  }

  // Checkout Modal
  function openCheckoutModal() {
    if (state.bag.length === 0) return;
    closeDrawers();
    const subtotal = getBagSubtotal();
    const shipping = subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : FLAT_SHIPPING_FEE;
    dom.coTotal.textContent = formatIDR(subtotal + shipping);
    dom.checkoutForm.hidden = false;
    dom.checkoutSuccess.hidden = true;
    dom.checkoutModal.hidden = false;
    document.body.style.overflow = "hidden";
  }

  function closeCheckoutModal() {
    dom.checkoutModal.hidden = true;
    document.body.style.overflow = "";
  }

  // ==========================================================================
  // Event Binding
  // ==========================================================================
  function bindEvents() {
    // Scroll shadow on sticky header
    window.addEventListener(
      "scroll",
      () => {
        dom.header.classList.toggle("is-scrolled", window.scrollY > 8);
      },
      { passive: true }
    );

    // Search inputs (Desktop & Mobile synced)
    const handleSearch = (val) => {
      state.search = val;
      dom.searchDesktop.value = val;
      dom.searchMobile.value = val;
      dom.searchClearDesktop.hidden = !val;
      if (state.view !== "marketplace") showMarketplace(true);
      renderMarketplaceCatalog();
    };

    dom.searchDesktop.addEventListener("input", (e) => handleSearch(e.target.value));
    dom.searchMobile.addEventListener("input", (e) => handleSearch(e.target.value));
    dom.searchClearDesktop.addEventListener("click", () => {
      handleSearch("");
      dom.searchDesktop.focus();
    });

    // Global Delegated Clicks
    document.addEventListener("click", (e) => {
      const target = e.target;

      // Wishlist toggle (stop bubbling to card open-product)
      const wishBtn = target.closest('[data-act="toggle-wishlist"]');
      if (wishBtn) {
        e.stopPropagation();
        toggleWishlist(wishBtn.dataset.productId);
        return;
      }

      // Quick add to bag from marketplace / wishlist
      const quickAddBtn = target.closest('[data-act="quick-add"]');
      if (quickAddBtn) {
        e.stopPropagation();
        addToBag(quickAddBtn.dataset.productId, 0, 0, 1);
        return;
      }

      // Open Product Detail Page (Ottil View)
      const openProdEl = target.closest('[data-act="open-product"]');
      if (openProdEl) {
        closeDrawers();
        openProduct(openProdEl.dataset.productId);
        return;
      }

      // Go Home
      if (target.closest('[data-act="go-home"]')) {
        closeDrawers();
        showMarketplace(false);
        return;
      }

      // Open / Close Drawers
      if (target.closest('[data-act="open-bag"]')) {
        dom.toast.classList.remove("is-visible");
        openDrawer("bag");
        return;
      }
      if (target.closest('[data-act="open-wishlist"]')) {
        openDrawer("wishlist");
        return;
      }
      if (target.closest('[data-act="close-drawers"]')) {
        closeDrawers();
        return;
      }

      // Jump from Signature Category Card
      const jumpCat = target.closest("[data-jump-cat]");
      if (jumpCat) {
        state.category = jumpCat.dataset.jumpCat;
        state.onlySale = false;
        renderMarketplaceCatalog();
        document.getElementById("katalog").scrollIntoView({ behavior: "smooth" });
        return;
      }

      // Filter from Workshop Pill
      const workshopPill = target.closest("[data-filter-workshop]");
      if (workshopPill) {
        const wName = workshopPill.dataset.filterWorkshop;
        state.workshop = state.workshop === wName ? "all" : wName;
        renderMarketplaceCatalog();
        document.getElementById("katalog").scrollIntoView({ behavior: "smooth" });
        return;
      }

      // PDP Size Variant Switch
      const pdpSizeBtn = target.closest("[data-pdp-size]");
      if (pdpSizeBtn) {
        state.pdpVariantIdx = Number(pdpSizeBtn.dataset.pdpSize);
        renderPDP();
        return;
      }

      // PDP Color Switch
      const pdpColorBtn = target.closest("[data-pdp-color]");
      if (pdpColorBtn) {
        state.pdpColorIdx = Number(pdpColorBtn.dataset.pdpColor);
        renderPDP();
        return;
      }

      // Bag Item Controls
      const bagInc = target.closest("[data-bag-inc]");
      if (bagInc) {
        updateBagItemQty(bagInc.dataset.bagInc, 1);
        return;
      }
      const bagDec = target.closest("[data-bag-dec]");
      if (bagDec) {
        updateBagItemQty(bagDec.dataset.bagDec, -1);
        return;
      }
      const bagRem = target.closest("[data-bag-rem]");
      if (bagRem) {
        removeBagItem(bagRem.dataset.bagRem);
        return;
      }
    });

    // Subnav Category & Promo Buttons
    dom.subnavLinks.addEventListener("click", (e) => {
      const catBtn = e.target.closest("[data-cat]");
      if (catBtn) {
        state.category = catBtn.dataset.cat;
        state.onlySale = false;
        if (state.view !== "marketplace") showMarketplace(true);
        renderMarketplaceCatalog();
        document.getElementById("katalog").scrollIntoView({ behavior: "smooth" });
        return;
      }
      if (e.target.closest("[data-promo-nav]")) {
        state.onlySale = !state.onlySale;
        state.category = "all";
        if (state.view !== "marketplace") showMarketplace(true);
        renderMarketplaceCatalog();
        document.getElementById("katalog").scrollIntoView({ behavior: "smooth" });
      }
    });

    // Toolbar Category Pills
    dom.categoryPills.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-cat]");
      if (!btn) return;
      state.category = btn.dataset.cat;
      renderMarketplaceCatalog();
    });

    // Toolbar Price Pills & Sale Toggle
    dom.pricePills.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-price]");
      if (btn) {
        state.priceRange = btn.dataset.price;
        renderMarketplaceCatalog();
        return;
      }
      if (e.target.closest("#sale-filter-btn")) {
        state.onlySale = !state.onlySale;
        renderMarketplaceCatalog();
      }
    });

    // Toolbar Color Swatches
    dom.colorFilterGroup.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-color]");
      if (!btn) return;
      state.color = btn.dataset.color;
      renderMarketplaceCatalog();
    });

    // Sort Select
    dom.sortSelect.addEventListener("change", (e) => {
      state.sort = e.target.value;
      renderMarketplaceCatalog();
    });

    // Reset Filters
    dom.resetFiltersBtn.addEventListener("click", resetFilters);
    dom.emptyResetBtn.addEventListener("click", resetFilters);

    // PDP Quantity & Add to Bag
    dom.pdpQtyDec.addEventListener("click", () => {
      if (state.pdpQty > 1) {
        state.pdpQty -= 1;
        updatePDPBuyRow();
      }
    });

    dom.pdpQtyInc.addEventListener("click", () => {
      state.pdpQty += 1;
      updatePDPBuyRow();
    });

    dom.pdpAddBtn.addEventListener("click", () => {
      addToBag(state.activeProductId, state.pdpVariantIdx, state.pdpColorIdx, state.pdpQty);
    });

    // Drawer Backdrop, Undo, Checkout
    dom.backdrop.addEventListener("click", closeDrawers);
    dom.bagUndoBtn.addEventListener("click", undoRemoveBagItem);
    dom.bagCheckoutBtn.addEventListener("click", openCheckoutModal);
    dom.checkoutCloseBtn.addEventListener("click", closeCheckoutModal);

    dom.checkoutForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const serial = "SMK-2026-" + String(Math.floor(1000 + Math.random() * 9000));
      dom.coOrderCode.textContent = serial;
      dom.checkoutForm.hidden = true;
      dom.checkoutSuccess.hidden = false;

      state.bag = [];
      state.lastRemoved = null;
      saveJSON("samaka_bag_v1", state.bag);
      renderBagUI();
      if (state.view === "product") updatePDPBuyRow();
    });

    dom.coDoneBtn.addEventListener("click", () => {
      closeCheckoutModal();
      showMarketplace(false);
    });

    // Escape key closes drawers/modal
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        if (!dom.checkoutModal.hidden) closeCheckoutModal();
        else if (state.activeDrawer) closeDrawers();
      }
    });

    // Browser Back/Forward hash routing
    window.addEventListener("popstate", syncFromHash);
  }

  // Initialize
  function init() {
    renderSignatureCategories();
    renderWorkshops();
    renderMarketplaceCatalog();
    renderBagUI();
    renderWishlistUI();
    bindEvents();
    syncFromHash();
  }

  init();
})();
