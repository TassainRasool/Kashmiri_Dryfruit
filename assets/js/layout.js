/* ============================================================
   Shared site chrome: skip link, announcement, header, footer,
   cart drawer, toast + small UI behaviours.
   Injected into every page so navigation stays in one place.
   ============================================================ */

function showToast(message) {
  const toast = document.getElementById("toast");
  if (!toast) return;

  toast.innerHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m5 13 4 4L19 7"/></svg><span></span>`;
  toast.querySelector("span").textContent = message;
  toast.classList.add("show");
  clearTimeout(showToast.timer);
  showToast.timer = setTimeout(() => toast.classList.remove("show"), 2200);
}

(() => {
  const page = document.body.dataset.page || "";
  const current = key => (key === page ? ' aria-current="page"' : "");

  const navLinks = [
    { key: "home", label: "Home", href: "index.html" },
    { key: "shop", label: "Shop", href: "shop.html" },
    { key: "story", label: "Our Story", href: "story.html" },
    { key: "reviews", label: "Reviews", href: "index.html#reviews" },
    { key: "contact", label: "Contact", href: "contact.html" }
  ].map(item => `<a href="${item.href}"${current(item.key)}>${item.label}</a>`).join("");

  const top = `
  <a class="skip" href="#main">Skip to content</a>
  <div class="announce">Harvest 2026 now shipping &nbsp;·&nbsp; Free delivery over <span>₹999</span></div>

  <header class="site-header" id="siteHeader">
    <div class="container">
      <nav class="nav" aria-label="Main">
        <a class="brand" href="index.html" aria-label="${SITE.name} — home">
          <span class="brand-mark" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"
              stroke-linejoin="round">
              <path d="M12 21c4.5 0 7-3.6 7-8 0-5-3-10-7-10S5 8 5 13c0 4.4 2.5 8 7 8Z" />
              <path d="M12 21c0-4 0-7 2.5-10" />
            </svg>
          </span>
          <span class="brand-name">Kāshur<em> </em> Dukan</span>
        </a>

        <div class="nav-links" id="navLinks">${navLinks}</div>

        <div class="nav-actions">
          <button class="cart-btn" id="cartToggle" aria-label="Open cart">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"
              stroke-linejoin="round" aria-hidden="true">
              <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z" />
              <path d="M3 6h18" />
              <path d="M16 10a4 4 0 0 1-8 0" />
            </svg>
            <span>Cart</span>
            <b class="count" id="cartCount">0</b>
          </button>

          <button class="nav-toggle" id="navToggle" aria-label="Open menu" aria-expanded="false"
            aria-controls="navLinks">
            <svg class="menu-ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"
              stroke-linecap="round" aria-hidden="true">
              <path d="M4 7h16" />
              <path d="M4 12h16" />
              <path d="M4 17h16" />
            </svg>
            <svg class="close-ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"
              stroke-linecap="round" aria-hidden="true">
              <path d="m6 6 12 12" />
              <path d="m18 6-12 12" />
            </svg>
          </button>
        </div>
      </nav>
    </div>
  </header>`;

  const bottom = `
  <footer>
    <div class="container">
      <div class="footer-grid">
        <div class="footer-brand">
          <span class="brand-name">Kāshur<em> </em> Dukan</span>
          <p>Premium, naturally grown dry fruits, saffron and handcrafted treasures from the valleys of Kashmir.</p>
        </div>

        <div>
          <h4>Explore</h4>
          <ul>
            <li><a href="shop.html">Shop all</a></li>
            <li><a href="story.html">Our story</a></li>
            <li><a href="index.html#reviews">Reviews</a></li>
            <li><a href="contact.html#newsletter">Newsletter</a></li>
          </ul>
        </div>

        <div>
          <h4>Care</h4>
          <ul>
            <li><a href="contact.html">Shipping &amp; returns</a></li>
            <li><a href="contact.html">Storage guide</a></li>
            <li><a href="contact.html">Wholesale</a></li>
            <li><a href="contact.html">FAQs</a></li>
          </ul>
        </div>

        <div class="footer-contact">
          <h4>Get in touch</h4>
          <p>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"
              stroke-linejoin="round" aria-hidden="true">
              <rect x="2" y="4" width="20" height="16" rx="2" />
              <path d="m2 7 10 7 10-7" />
            </svg>
            <a href="mailto:${SITE.email}">${SITE.email}</a>
          </p>
          <p>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"
              stroke-linejoin="round" aria-hidden="true">
              <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 2 .7 2.9a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.2-1.2a2 2 0 0 1 2.1-.5c.9.3 1.9.6 2.9.7a2 2 0 0 1 1.7 2Z" />
            </svg>
            <a href="https://wa.me/${SITE.whatsapp}" target="_blank" rel="noopener">${SITE.phoneDisplay}</a>
          </p>
          <p class="footer-hours">${SITE.hours}</p>
        </div>
      </div>

      <div class="footer-bottom">
        <span>© <span id="year">2026</span> ${SITE.name}. All rights reserved.</span>
        <span class="pay">Visa · UPI · Mastercard · COD</span>
      </div>
    </div>
  </footer>

  <div class="overlay" id="overlay"></div>

  <aside class="drawer" id="drawer" aria-label="Shopping cart" aria-hidden="true">
    <div class="drawer-head">
      <h3>Your cart <span id="drawerCount">(0)</span></h3>
      <button class="close" id="closeCart" aria-label="Close cart">✕</button>
    </div>
    <div class="cart-items" id="cartItems"></div>
    <div class="drawer-foot">
      <div class="total"><span>Subtotal</span><span id="cartTotal">₹0</span></div>
      <button class="checkout" id="checkoutBtn" disabled>Proceed to checkout</button>
      <button class="whatsapp-btn" id="whatsappOrderBtn" disabled aria-label="Send your order on WhatsApp">
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.25-.46-2.39-1.47-.88-.79-1.48-1.76-1.65-2.06-.17-.3-.02-.46.13-.61.14-.14.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.61-.92-2.2-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.01-1.04 2.47 0 1.46 1.06 2.87 1.21 3.07.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.63.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35Z" />
          <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38a9.86 9.86 0 0 0 4.79 1.22h.01c5.46 0 9.9-4.45 9.9-9.91C21.95 6.45 17.5 2 12.04 2Zm0 18.15h-.01a8.2 8.2 0 0 1-4.18-1.14l-.3-.18-3.11.82.83-3.04-.2-.31a8.19 8.19 0 0 1-1.26-4.39c0-4.54 3.7-8.23 8.24-8.23 2.2 0 4.27.86 5.82 2.42a8.18 8.18 0 0 1 2.41 5.82c0 4.54-3.7 8.23-8.24 8.23Z" />
        </svg>
        Order on WhatsApp
      </button>
      <p class="drawer-note">Free delivery on orders above ₹999 · Secure checkout</p>
    </div>
  </aside>

  <div class="toast" id="toast" role="status" aria-live="polite"></div>`;

  document.body.insertAdjacentHTML("afterbegin", top);
  document.body.insertAdjacentHTML("beforeend", bottom);

  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();

  /* Header shadow on scroll */
  const header = document.getElementById("siteHeader");
  const onScroll = () => header.classList.toggle("scrolled", window.scrollY > 8);
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* Mobile menu */
  const toggle = document.getElementById("navToggle");
  const closeMenu = () => {
    header.classList.remove("nav-open");
    toggle.setAttribute("aria-expanded", "false");
    toggle.setAttribute("aria-label", "Open menu");
  };

  toggle.addEventListener("click", () => {
    const open = header.classList.toggle("nav-open");
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  });

  document.addEventListener("click", event => {
    if (!header.classList.contains("nav-open")) return;
    if (event.target.closest("#navLinks") || event.target.closest("#navToggle")) return;
    closeMenu();
  });

  document.addEventListener("keydown", event => {
    if (event.key === "Escape") closeMenu();
  });

  /* Scroll reveals */
  const io = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("in");
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });

  document.querySelectorAll("[data-reveal]").forEach(el => io.observe(el));
})();
