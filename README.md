# Kāshur Dukan — static storefront

A four-page static website for Kashmiri dry fruits and handicrafts. No build step, no
dependencies — open `index.html` or serve the folder with any static server.

## Pages

| File | Purpose |
| --- | --- |
| `index.html` | Home: hero, trust bar, featured products, story teaser, reviews, newsletter |
| `shop.html` | Full collection with category filters and product cards |
| `story.html` | Brand story, promises and the grove-to-doorstep process |
| `contact.html` | Contact methods, WhatsApp enquiry form and newsletter |

## Structure

```
.
├─ index.html, shop.html, story.html, contact.html
├─ favicon.svg
├─ images/                 product photos + hero image
├─ archive/                the original single-file version (reference only)
└─ assets/
   ├─ css/styles.css       all design tokens, components and page styles
   └─ js/
      ├─ config.js         products, categories and store settings (edit here)
      ├─ layout.js         shared header, footer, cart drawer, toast, mobile nav
      ├─ cart.js           cart state, drawer, quantity controls, WhatsApp order
      ├─ shop.js           product cards + filter chips (home and shop)
      └─ forms.js          newsletter + contact form (hands off to WhatsApp)
```

Every page loads the scripts with `defer`, in this order: `config` → `layout` →
`cart` → `shop` (collection pages only) → `forms`.

## Editing

- **Products, prices, copy:** `assets/js/config.js` (`PRODUCTS` array).
  Add `img: "images/your-photo.png"` to use a photo; otherwise the card shows the
  emoji artwork.
- **Categories / filters:** `CATEGORIES` in the same file — the chips on the shop
  page are generated from it.
- **WhatsApp number, email, hours:** the `SITE` object at the top of `config.js`.
  The footer, cart button and contact links all read from it.
- **Colours, type, spacing:** CSS custom properties at the top of
  `assets/css/styles.css`.
- **Navigation / footer:** `assets/js/layout.js` (shared by every page).

## Running locally

```powershell
# from this folder
C:\Python315\python.exe -m http.server 5173 --bind 127.0.0.1
```

Then open <http://127.0.0.1:5173/>.

Opening the HTML files directly also works, but a local server is recommended so
that relative asset paths and `localStorage` behave normally.

## Notes

- The cart is stored in `localStorage` under `kdf-cart-v1` and survives reloads.
- "Order on WhatsApp" builds an itemised message with blanks for name, address,
  PIN code and preferred payment.
- The contact form composes a WhatsApp message in the same way — no backend.
- Checkout is a demo placeholder; connect a payment gateway to take payments.
