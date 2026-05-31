// ── Product data (makeup ecommerce)
const PRODUCTS = [
  {
    name: "Matte Foundation SPF15",
    brand: "Fenty Beauty",
    price: "₹2,499",
    emoji: "🧴",
    tags: ["foundation", "matte", "spf", "fenty"],
  },
  {
    name: "Velvet Lip Liner",
    brand: "Charlotte Tilbury",
    price: "₹1,899",
    emoji: "💄",
    tags: ["lip", "liner", "velvet", "charlotte"],
  },
  {
    name: "Mascara Volume XXL",
    brand: "Maybelline",
    price: "₹699",
    emoji: "🪄",
    tags: ["mascara", "volume", "eye", "maybelline"],
  },
  {
    name: "Glow Serum Vitamin C",
    brand: "The Ordinary",
    price: "₹999",
    emoji: "✨",
    tags: ["serum", "vitamin", "glow", "ordinary", "skin"],
  },
  {
    name: "Hydra Boost Moisturizer",
    brand: "Neutrogena",
    price: "₹849",
    emoji: "💧",
    tags: ["moisturizer", "hydra", "skin", "neutrogena"],
  },
  {
    name: "Brow Pencil Ultra Slim",
    brand: "NYX",
    price: "₹549",
    emoji: "✏️",
    tags: ["brow", "pencil", "eyebrow", "nyx"],
  },
  {
    name: "Setting Spray 24hr",
    brand: "Urban Decay",
    price: "₹1,299",
    emoji: "💦",
    tags: ["setting", "spray", "urban", "decay"],
  },
  {
    name: "Contour Palette Pro",
    brand: "Morphe",
    price: "₹1,799",
    emoji: "🎨",
    tags: ["contour", "palette", "morphe", "highlight"],
  },
  {
    name: "Rose Blush Duo",
    brand: "NARS",
    price: "₹2,199",
    emoji: "🌹",
    tags: ["blush", "rose", "nars", "cheek"],
  },
  {
    name: "Nude Eyeshadow Palette",
    brand: "Urban Decay",
    price: "₹3,499",
    emoji: "👁️",
    tags: ["eyeshadow", "palette", "nude", "eye"],
  },
  {
    name: "Lip Gloss Crystal",
    brand: "MAC",
    price: "₹1,450",
    emoji: "💋",
    tags: ["gloss", "lip", "mac", "crystal"],
  },
  {
    name: "BB Cream Light Coverage",
    brand: "Lakme",
    price: "₹349",
    emoji: "🫧",
    tags: ["bb", "cream", "coverage", "lakme"],
  },
  {
    name: "Retinol Night Cream",
    brand: "Olay",
    price: "₹1,299",
    emoji: "🌙",
    tags: ["retinol", "night", "cream", "olay", "skin"],
  },
  {
    name: "Sunscreen SPF50 PA+++",
    brand: "Minimalist",
    price: "₹599",
    emoji: "☀️",
    tags: ["spf", "sunscreen", "minimalist", "sun"],
  },
  {
    name: "Micellar Cleansing Water",
    brand: "Bioderma",
    price: "₹899",
    emoji: "🫗",
    tags: ["micellar", "cleanser", "bioderma", "remove"],
  },
];

const SUGGESTIONS = [
  "foundation for dry skin",
  "matte lipstick",
  "waterproof mascara",
  "vitamin c serum",
  "spf sunscreen",
  "eyeshadow palette nude",
  "setting spray",
  "brow pencil",
  "rose blush",
  "lip gloss",
  "contour kit",
  "retinol cream",
  "bb cream",
  "cleanser gentle",
  "highlighter glow",
  "mascara lengthening",
];

function initHeader() {
  const searchWrapper   = document.getElementById("searchWrapper");
  const searchToggle    = document.getElementById("searchToggle");
  const searchInput     = document.getElementById("search-input");
  const searchDropdown  = document.getElementById("searchDropdown");
  const sdResults       = document.getElementById("sdResults");
  const profileBtn      = document.getElementById("profileBtn");
  const profileDropdown = document.getElementById("profileDropdown");
  const hamburgerBtn    = document.getElementById("hamburgerBtn");
  const mobileDrawer    = document.getElementById("mobileDrawer");
  const mobileOverlay   = document.getElementById("mobileOverlay");
  const drawerClose     = document.getElementById("drawerClose");

  // If header HTML isn't in the DOM yet, bail — the event will retry
  if (!searchWrapper) return;

  // Prevent double-init when both the immediate call and the event fire
  document.removeEventListener("includes:loaded", initHeader);

  let kbdIndex = -1;
  let debounceTimer;

  // ── Search helpers ────────────────────────────────────────────────────────

  function openSearch() {
    searchWrapper.classList.add("open");
    searchInput.focus();
    if (!searchInput.value) renderDefault();
    searchDropdown.classList.add("open");
  }

  function closeSearch() {
    searchWrapper.classList.remove("open");
    searchDropdown.classList.remove("open");
    searchInput.value = "";
    searchInput.blur();
    kbdIndex = -1;
  }

  function renderDefault() {
    sdResults.innerHTML = `
      <div class="sd-section-title">Trending Searches</div>
      <ul class="sd-suggestions">
        ${SUGGESTIONS.slice(0, 6).map((s) => `
          <li onclick="fillSearch('${s}')">
            <svg xmlns="http://www.w3.org/2000/svg" width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/><polyline points="17 6 23 6 23 12"/></svg>
            ${s}
          </li>`).join("")}
      </ul>
      <div class="sd-section-title">Featured Products</div>
      <div class="sd-products">
        ${PRODUCTS.slice(0, 6).map((p) => productCard(p)).join("")}
      </div>`;
  }

  function productCard(p) {
    return `
      <div class="sd-product-card">
        <div class="sd-product-img">${p.emoji}</div>
        <div class="sd-product-info">
          <div class="sd-product-brand">${p.brand}</div>
          <div class="sd-product-name">${p.name}</div>
          <div class="sd-product-price">${p.price}</div>
        </div>
      </div>`;
  }

  function highlightMatch(text, query) {
    if (!query) return text;
    const re = new RegExp(`(${query.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")})`, "gi");
    return text.replace(re, '<span class="highlight">$1</span>');
  }

  function renderResults(query) {
    const q = query.toLowerCase().trim();
    if (!q) { renderDefault(); return; }

    const matchedSugg  = SUGGESTIONS.filter((s) => s.includes(q)).slice(0, 5);
    const matchedProds = PRODUCTS.filter((p) =>
      p.name.toLowerCase().includes(q) ||
      p.brand.toLowerCase().includes(q) ||
      p.tags.some((t) => t.includes(q))
    );

    if (!matchedSugg.length && !matchedProds.length) {
      sdResults.innerHTML = `
        <div class="sd-empty">
          No results for "<strong style="color:var(--text)">${query}</strong>" — try a different term.
        </div>`;
      return;
    }

    sdResults.innerHTML = `
      ${matchedSugg.length ? `
        <div class="sd-section-title">Suggestions</div>
        <ul class="sd-suggestions">
          ${matchedSugg.map((s) => `
            <li onclick="fillSearch('${s}')">
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
              ${highlightMatch(s, q)}
            </li>`).join("")}
        </ul>` : ""}
      ${matchedProds.length ? `
        <div class="sd-section-title">Products (${matchedProds.length})</div>
        <div class="sd-products">
          ${matchedProds.map((p) => `
            <div class="sd-product-card">
              <div class="sd-product-img">${p.emoji}</div>
              <div class="sd-product-info">
                <div class="sd-product-brand">${p.brand}</div>
                <div class="sd-product-name">${highlightMatch(p.name, q)}</div>
                <div class="sd-product-price">${p.price}</div>
              </div>
            </div>`).join("")}
        </div>` : ""}`;
    kbdIndex = -1;
  }

  window.fillSearch = function (text) {
    searchInput.value = text;
    renderResults(text);
  };

  // ── Search event listeners ────────────────────────────────────────────────

  searchToggle.addEventListener("click", (e) => {
    e.stopPropagation();
    searchWrapper.classList.contains("open") ? closeSearch() : openSearch();
  });

  searchInput.addEventListener("focus", () => {
    searchDropdown.classList.add("open");
    if (!searchInput.value) renderDefault();
  });

  searchInput.addEventListener("keyup", (e) => {
    if (e.key === "Escape") { closeSearch(); return; }
    if (e.key === "ArrowDown" || e.key === "ArrowUp") return;
    clearTimeout(debounceTimer);
    debounceTimer = setTimeout(() => renderResults(searchInput.value), 120);
  });

  searchInput.addEventListener("keydown", (e) => {
    const items = sdResults.querySelectorAll(".sd-suggestions li");
    if (!items.length) return;
    if (e.key === "ArrowDown") {
      e.preventDefault();
      kbdIndex = Math.min(kbdIndex + 1, items.length - 1);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      kbdIndex = Math.max(kbdIndex - 1, 0);
    } else { return; }
    items.forEach((el, i) => el.classList.toggle("kbd-active", i === kbdIndex));
    if (kbdIndex >= 0) searchInput.value = items[kbdIndex].textContent.trim();
  });

  document.addEventListener("click", (e) => {
    if (!searchWrapper.contains(e.target) && !searchDropdown.contains(e.target)) {
      closeSearch();
    }
  });

  // ── Profile dropdown ──────────────────────────────────────────────────────

  profileBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    const isOpen = profileDropdown.classList.toggle("open");
    profileBtn.classList.toggle("active", isOpen);
  });

  document.addEventListener("click", (e) => {
    if (!profileBtn.closest(".user_profile").contains(e.target)) {
      profileDropdown.classList.remove("open");
      profileBtn.classList.remove("active");
    }
  });

  // ── Mobile drawer ─────────────────────────────────────────────────────────

  function openDrawer()  {
    mobileDrawer.classList.add("open");
    mobileOverlay.classList.add("open");
  }
  function closeDrawer() {
    mobileDrawer.classList.remove("open");
    mobileOverlay.classList.remove("open");
  }

  hamburgerBtn.addEventListener("click", openDrawer);
  drawerClose.addEventListener("click", closeDrawer);
  mobileOverlay.addEventListener("click", closeDrawer);

  // ── Drawer category accordion ─────────────────────────────────────────────
  document.querySelectorAll(".drawer-cat-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const item = btn.closest(".drawer-cat-item");
      const isOpen = item.classList.contains("open");
      document.querySelectorAll(".drawer-cat-item").forEach((i) => i.classList.remove("open"));
      if (!isOpen) item.classList.add("open");
    });
  });

  // ── Mobile search ─────────────────────────────────────────────────────────

  const mobileSearchInput   = document.getElementById("mobileSearchInput");
  const mobileSearchResults = document.getElementById("mobileSearchResults");
  let mobileDebounce;

  function renderMobile(query) {
    const q = query.toLowerCase().trim();

    if (!q) {
      mobileSearchResults.innerHTML = "";
      return;
    }

    const matchedSugg  = SUGGESTIONS.filter((s) => s.includes(q)).slice(0, 4);
    const matchedProds = PRODUCTS.filter((p) =>
      p.name.toLowerCase().includes(q) ||
      p.brand.toLowerCase().includes(q) ||
      p.tags.some((t) => t.includes(q))
    ).slice(0, 4);

    if (!matchedSugg.length && !matchedProds.length) {
      mobileSearchResults.innerHTML = `
        <div class="sd-empty">
          No results for "<strong style="color:var(--text)">${query}</strong>"
        </div>`;
      return;
    }

    mobileSearchResults.innerHTML = `
      ${matchedSugg.length ? `
        <div class="sd-section-title">Suggestions</div>
        <ul class="sd-suggestions">
          ${matchedSugg.map((s) => `
            <li onclick="window.fillMobileSearch('${s}')">
              <svg xmlns="http://www.w3.org/2000/svg" width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
              ${highlightMatch(s, q)}
            </li>`).join("")}
        </ul>` : ""}
      ${matchedProds.length ? `
        <div class="sd-section-title">Products</div>
        <div class="sd-products">
          ${matchedProds.map((p) => `
            <div class="sd-product-card">
              <div class="sd-product-img">${p.emoji}</div>
              <div class="sd-product-info">
                <div class="sd-product-brand">${p.brand}</div>
                <div class="sd-product-name">${highlightMatch(p.name, q)}</div>
                <div class="sd-product-price">${p.price}</div>
              </div>
            </div>`).join("")}
        </div>` : ""}`;
  }

  window.fillMobileSearch = function (text) {
    mobileSearchInput.value = text;
    renderMobile(text);
  };

  mobileSearchInput.addEventListener("input", () => {
    clearTimeout(mobileDebounce);
    mobileDebounce = setTimeout(() => renderMobile(mobileSearchInput.value), 120);
  });

  mobileSearchInput.addEventListener("keyup", (e) => {
    if (e.key === "Escape") {
      mobileSearchInput.value = "";
      mobileSearchResults.innerHTML = "";
    }
  });
}

// Try immediately (header HTML already in DOM — e.g. inlined pages)
// If elements aren't found yet, the event listener below will retry
initHeader();
document.addEventListener("includes:loaded", initHeader);
