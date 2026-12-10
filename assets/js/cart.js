/* ============================================================
   Cart: persistence, drawer, quantity controls, WhatsApp order.
   Works on every page — the drawer markup comes from layout.js.
   ============================================================ */

(() => {
  const byId = id => PRODUCTS.find(product => product.id === Number(id));

  function loadCart() {
    try {
      const raw = localStorage.getItem(SITE.storageKey);
      const parsed = raw ? JSON.parse(raw) : {};
      if (!parsed || typeof parsed !== "object") return {};

      return Object.fromEntries(
        Object.entries(parsed).filter(([id, qty]) => byId(id) && Number(qty) > 0)
      );
    } catch {
      return {};
    }
  }

  let cart = loadCart();

  const saveCart = () => {
    try {
      localStorage.setItem(SITE.storageKey, JSON.stringify(cart));
    } catch { /* storage may be blocked */ }
  };

  const itemCount = () => Object.values(cart).reduce((sum, qty) => sum + qty, 0);

  const subtotal = () =>
    Object.entries(cart).reduce((sum, [id, qty]) => sum + byId(id).price * qty, 0);

  function addToCart(id) {
    cart[id] = (cart[id] || 0) + 1;
    updateCart(true);
    showToast("Added to cart");
  }

  function changeQty(id, delta) {
    cart[id] = (cart[id] || 0) + delta;
    if (cart[id] <= 0) delete cart[id];
    updateCart();
  }

  function updateCart(pop = false) {
    const count = itemCount();

    const badge = document.getElementById("cartCount");
    if (badge) {
      badge.textContent = count;
      if (pop) {
        badge.classList.remove("pop");
        void badge.offsetWidth;
        badge.classList.add("pop");
      }
    }

    const drawerCount = document.getElementById("drawerCount");
    if (drawerCount) drawerCount.textContent = `(${count})`;

    const total = document.getElementById("cartTotal");
    if (total) total.textContent = money(subtotal());

    const checkout = document.getElementById("checkoutBtn");
    const whatsapp = document.getElementById("whatsappOrderBtn");
    if (checkout) checkout.disabled = count === 0;
    if (whatsapp) whatsapp.disabled = count === 0;

    const box = document.getElementById("cartItems");
    if (!box) return;

    if (count === 0) {
      box.innerHTML = `<p class="empty"><span aria-hidden="true">🧺</span>Your cart is empty.<br>Discover our harvest in the shop.</p>`;
      saveCart();
      return;
    }

    box.innerHTML = Object.entries(cart).map(([id, qty]) => {
      const product = byId(id);
      return `
        <div class="cart-row">
          <div>
            <strong>${product.name}</strong>
            <small>${money(product.price)} · ${product.unit}</small>
          </div>
          <div class="qty">
            <button data-dec="${id}" aria-label="Decrease ${product.name}">−</button>
            <span>${qty}</span>
            <button data-inc="${id}" aria-label="Increase ${product.name}">+</button>
          </div>
        </div>`;
    }).join("");

    saveCart();
  }

  function openCart(open) {
    const drawer = document.getElementById("drawer");
    const overlay = document.getElementById("overlay");
    if (!drawer || !overlay) return;

    drawer.classList.toggle("open", open);
    overlay.classList.toggle("open", open);
    drawer.setAttribute("aria-hidden", String(!open));
    document.body.style.overflow = open ? "hidden" : "";

    if (open) document.getElementById("closeCart").focus({ preventScroll: true });
  }

  function orderOnWhatsApp() {
    const items = Object.entries(cart);
    if (!items.length) return;

    const lines = items.map(([id, qty]) => {
      const product = byId(id);
      return `• ${product.name} (${product.unit}) × ${qty} = ${money(product.price * qty)}`;
    });

    const message = [
      `Hello ${SITE.name}! I'd like to place an order:`,
      "",
      ...lines,
      "",
      `Subtotal: ${money(subtotal())}`,
      "",
      "Name: ",
      "Delivery address: ",
      "PIN code: ",
      "Preferred payment: UPI / COD"
    ].join("\n");

    window.open(
      `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(message)}`,
      "_blank",
      "noopener"
    );
  }

  /* One delegated handler covers every product grid and the drawer. */
  document.addEventListener("click", event => {
    const add = event.target.closest("[data-add]");
    if (add) {
      addToCart(Number(add.dataset.add));
      return;
    }

    const inc = event.target.closest("[data-inc]");
    if (inc) {
      changeQty(Number(inc.dataset.inc), 1);
      return;
    }

    const dec = event.target.closest("[data-dec]");
    if (dec) changeQty(Number(dec.dataset.dec), -1);
  });

  const cartToggle = document.getElementById("cartToggle");
  const closeCart = document.getElementById("closeCart");
  const overlay = document.getElementById("overlay");
  const checkoutBtn = document.getElementById("checkoutBtn");
  const whatsappBtn = document.getElementById("whatsappOrderBtn");

  if (cartToggle) cartToggle.addEventListener("click", () => openCart(true));
  if (closeCart) closeCart.addEventListener("click", () => openCart(false));
  if (overlay) overlay.addEventListener("click", () => openCart(false));

  if (checkoutBtn) {
    checkoutBtn.addEventListener("click", () => {
      showToast("Demo checkout — connect a payment gateway to go live.");
    });
  }

  if (whatsappBtn) whatsappBtn.addEventListener("click", orderOnWhatsApp);

  document.addEventListener("keydown", event => {
    if (event.key !== "Escape") return;
    const drawer = document.getElementById("drawer");
    if (drawer && drawer.classList.contains("open")) openCart(false);
  });

  updateCart();
})();
