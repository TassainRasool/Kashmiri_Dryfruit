/* ============================================================
   Collection rendering: product cards + category filters.
   Used by the home page (featured grid) and the shop page.
   ============================================================ */

(() => {
  const grids = Array.from(document.querySelectorAll("[data-product-grid]"));
  if (!grids.length) return;

  let activeFilter = "all";

  const cardHTML = product => {
    const art = product.img
      ? `<img class="card-photo" src="${product.img}" alt="${product.name}" width="150" height="300"
             loading="lazy" decoding="async"
             onerror="this.hidden = true; this.nextElementSibling.hidden = false;">
           <span class="art" aria-hidden="true" hidden>${product.icon}</span>`
      : `<span class="art" aria-hidden="true">${product.icon}</span>`;

    return `
      <article class="card" style="--t1:${product.t1};--t2:${product.t2}">
        <div class="card-art${product.img ? "" : " card-art--craft"}">
          <span class="badge">${product.badge}</span>
          ${art}
        </div>
        <div class="card-body">
          <h3>${product.name}</h3>
          <div class="origin">${product.origin}</div>
          <p>${product.desc}</p>
          <div class="card-foot">
            <div class="price">${money(product.price)}<small>per ${product.unit}</small></div>
            <button class="add-btn" data-add="${product.id}" aria-label="Add ${product.name} to cart">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"
                aria-hidden="true">
                <path d="M12 5v14" />
                <path d="M5 12h14" />
              </svg>
              Add
            </button>
          </div>
        </div>
      </article>`;
  };

  const keyframes = document.createElement("style");
  keyframes.textContent = "@keyframes fadeUp { from { opacity: 0; transform: translateY(14px); } to { opacity: 1; transform: none; } }";
  document.head.appendChild(keyframes);

  function listFor(grid) {
    const ids = grid.dataset.ids ? grid.dataset.ids.split(",").map(Number) : null;
    let list = ids ? PRODUCTS.filter(product => ids.includes(product.id)) : PRODUCTS;

    if (grid.hasAttribute("data-filterable") && activeFilter !== "all") {
      list = list.filter(product => product.category === activeFilter);
    }

    return list;
  }

  function updateCount() {
    const label = document.querySelector("[data-result-count]");
    if (!label) return;

    const filtered = activeFilter === "all"
      ? PRODUCTS
      : PRODUCTS.filter(product => product.category === activeFilter);

    label.textContent = `${filtered.length} ${filtered.length === 1 ? "product" : "products"}`;
  }

  function render() {
    grids.forEach(grid => {
      const list = listFor(grid);
      grid.innerHTML = list.map(cardHTML).join("");

      grid.querySelectorAll(".card").forEach((card, index) => {
        card.style.animation = `fadeUp .5s ${index * 40}ms var(--ease) backwards`;
      });
    });

    updateCount();
  }

  /* Filter chips are generated from the shared category list. */
  const filters = document.getElementById("filters");
  if (filters && !filters.children.length) {
    filters.innerHTML = CATEGORIES.map((category, index) => `
      <button class="chip${index === 0 ? " active" : ""}" data-filter="${category.key}"
        aria-pressed="${index === 0}">${category.label.replace(/&/g, "&amp;")}</button>`).join("");
  }

  if (filters) {
    filters.addEventListener("click", event => {
      const chip = event.target.closest(".chip");
      if (!chip) return;

      filters.querySelectorAll(".chip").forEach(button => {
        button.classList.remove("active");
        button.setAttribute("aria-pressed", "false");
      });

      chip.classList.add("active");
      chip.setAttribute("aria-pressed", "true");
      activeFilter = chip.dataset.filter;
      render();
    });
  }

  render();
})();
