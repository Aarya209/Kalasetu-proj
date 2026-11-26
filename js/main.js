document.addEventListener("DOMContentLoaded", () => {
  let cart = [];
  try {
    const savedCart = JSON.parse(localStorage.getItem("kalasetu_cart") || "[]");
    if (Array.isArray(savedCart)) {
      cart = savedCart;
    }
  } catch (error) {
    console.error("Could not load the saved KalaSetu cart.", error);
  }

  const cartLink = document.querySelector(".cart-link");

  function updateCartUI() {
    const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);
    if (cartLink) {
      cartLink.textContent = `Cart (${totalItems})`;
    }
    localStorage.setItem("kalasetu_cart", JSON.stringify(cart));
  }

  const addButtons = document.querySelectorAll(".product-card .add-to-cart");
  addButtons.forEach((btn, index) => {
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      const card = btn.closest(".product-card");
      const title = card?.querySelector("h3")?.textContent.trim() || `Handicraft #${index + 1}`;
      const priceText = card?.querySelector(".product-price")?.textContent.replace(/[^0-9.]/g, "") || "0";
      const price = parseFloat(priceText);

      const existing = cart.find((item) => item.title === title);
      if (existing) {
        existing.qty += 1;
      } else {
        cart.push({ title, price, qty: 1 });
      }

      updateCartUI();
      const originalText = btn.textContent;
      btn.textContent = "Added!";
      setTimeout(() => (btn.textContent = originalText), 1000);
    });
  });

  const searchInput = document.querySelector("#product-search");
  const productCards = document.querySelectorAll(".product-card");
  const emptySearchMessage = document.querySelector("#search-empty");
  if (searchInput) {
    searchInput.addEventListener("input", () => {
      const query = searchInput.value.trim().toLowerCase();
      let visibleProducts = 0;

      productCards.forEach((card) => {
        const matches = card.textContent.toLowerCase().includes(query);
        card.hidden = !matches;
        if (matches) {
          visibleProducts += 1;
        }
      });

      if (emptySearchMessage) {
        emptySearchMessage.hidden = visibleProducts > 0;
      }
    });
  }

  const searchLink = document.querySelector(".search-link");
  if (searchLink && searchInput) {
    searchLink.addEventListener("click", () => searchInput.focus());
  }

  const contactForm = document.querySelector(".contact-form");
  if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const formData = new FormData(contactForm);
      const subject = encodeURIComponent(`KalaSetu enquiry from ${formData.get("name")}`);
      const body = encodeURIComponent(
        `Name: ${formData.get("name")}\nEmail: ${formData.get("email")}\n\n${formData.get("message")}`
      );
      const status = document.querySelector("#contact-status");
      if (status) {
        status.textContent = "Your email app should open with this message ready to send. If it doesn't, email hello@kalasetu.com.";
      }
      window.location.href = `mailto:hello@kalasetu.com?subject=${subject}&body=${body}`;
    });
  }

  updateCartUI();
});