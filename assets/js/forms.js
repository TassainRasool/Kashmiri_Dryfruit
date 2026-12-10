/* ============================================================
   Forms: newsletter signup + contact (hands off to WhatsApp).
   ============================================================ */

(() => {
  const newsletter = document.getElementById("newsletterForm");
  if (newsletter) {
    newsletter.addEventListener("submit", event => {
      event.preventDefault();
      newsletter.reset();
      showToast("Thank you for subscribing!");
    });
  }

  const contact = document.getElementById("contactForm");
  if (!contact) return;

  contact.addEventListener("submit", event => {
    event.preventDefault();

    const data = new FormData(contact);
    const name = String(data.get("name") || "").trim();
    const email = String(data.get("email") || "").trim();
    const topic = String(data.get("topic") || "General enquiry");
    const body = String(data.get("message") || "").trim();

    if (!name || !email || !body) {
      showToast("Please fill in your name, email and message.");
      return;
    }

    const message = [
      `Hello ${SITE.name}! I'd like to get in touch.`,
      "",
      `Name: ${name}`,
      `Email: ${email}`,
      `Topic: ${topic}`,
      "",
      body
    ].join("\n");

    window.open(
      `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(message)}`,
      "_blank",
      "noopener"
    );

    showToast("Opening WhatsApp with your message…");
    contact.reset();
  });
})();
