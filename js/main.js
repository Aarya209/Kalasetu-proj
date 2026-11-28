document.addEventListener("DOMContentLoaded", () => {
  let cart = [];
  try {
    const savedCart = JSON.parse(localStorage.getItem("kalasetu_cart") || "[]");
    if (Array.isArray(savedCart)) {
      cart = savedCart
        .filter((item) =>
          item &&
          typeof item.title === "string" &&
          Number.isFinite(item.price) &&
          item.price >= 0 &&
          Number.isInteger(item.qty) &&
          item.qty > 0
        )
        .map((item) => ({
          title: item.title,
          price: item.price,
          qty: item.qty,
        }));
    }
  } catch (error) {
    console.error("Could not load the saved KalaSetu cart.", error);
  }

  const cartLink = document.querySelector(".cart-link");

  const cartOverlay = document.createElement("button");
  cartOverlay.type = "button";
  cartOverlay.className = "cart-overlay";
  cartOverlay.setAttribute("aria-label", "Close cart");

  const cartDrawer = document.createElement("aside");
  cartDrawer.className = "cart-drawer";
  cartDrawer.setAttribute("role", "dialog");
  cartDrawer.setAttribute("aria-modal", "true");
  cartDrawer.setAttribute("aria-label", "Shopping cart");
  cartDrawer.innerHTML = `
    <div class="cart-drawer-header">
      <h2>Your Cart</h2>
      <button type="button" class="cart-close" aria-label="Close cart">&times;</button>
    </div>
    <div class="cart-items"></div>
    <div class="cart-drawer-footer">
      <span>Total</span>
      <span class="cart-total">₹0</span>
    </div>
  `;
  document.body.append(cartOverlay, cartDrawer);

  const cartItems = cartDrawer.querySelector(".cart-items");
  const cartTotal = cartDrawer.querySelector(".cart-total");
  const cartClose = cartDrawer.querySelector(".cart-close");

  function closeCart() {
    cartDrawer.classList.remove("is-open");
    cartOverlay.classList.remove("is-open");
    document.body.classList.remove("cart-open");
  }

  function openCart() {
    cartDrawer.classList.add("is-open");
    cartOverlay.classList.add("is-open");
    document.body.classList.add("cart-open");
    cartClose.focus();
  }

  function renderCart() {
    cartItems.replaceChildren();

    if (cart.length === 0) {
      const empty = document.createElement("p");
      empty.className = "cart-empty";
      empty.textContent = "Your cart is empty.";
      cartItems.append(empty);
    } else {
      cart.forEach((item, index) => {
        const row = document.createElement("div");
        row.className = "cart-item";

        const details = document.createElement("div");
        const title = document.createElement("h3");
        title.textContent = item.title;
        const price = document.createElement("p");
        price.textContent = `₹${item.price.toLocaleString("en-IN")} each`;
        details.append(title, price);

        const actions = document.createElement("div");
        actions.className = "cart-item-controls";

        const minus = document.createElement("button");
        minus.type = "button";
        minus.textContent = "−";
        minus.setAttribute("aria-label", `Decrease ${item.title} quantity`);
        minus.addEventListener("click", () => {
          if (item.qty > 1) {
            item.qty -= 1;
          } else {
            cart.splice(index, 1);
          }
          updateCartUI();
        });

        const quantity = document.createElement("span");
        quantity.textContent = String(item.qty);

        const plus = document.createElement("button");
        plus.type = "button";
        plus.textContent = "+";
        plus.setAttribute("aria-label", `Increase ${item.title} quantity`);
        plus.addEventListener("click", () => {
          item.qty += 1;
          updateCartUI();
        });

        const remove = document.createElement("button");
        remove.type = "button";
        remove.className = "cart-remove";
        remove.textContent = "Remove";
        remove.addEventListener("click", () => {
          cart.splice(index, 1);
          updateCartUI();
        });

        actions.append(minus, quantity, plus, remove);
        row.append(details, actions);
        cartItems.append(row);
      });
    }

    const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
    cartTotal.textContent = `₹${total.toLocaleString("en-IN")}`;
  }

  function updateCartUI() {
    const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);
    if (cartLink) {
      cartLink.textContent = `Cart (${totalItems})`;
    }
    renderCart();
    try {
      localStorage.setItem("kalasetu_cart", JSON.stringify(cart));
    } catch (error) {
      console.error("Could not save the KalaSetu cart.", error);
    }
  }

  if (cartLink) {
    cartLink.addEventListener("click", (event) => {
      event.preventDefault();
      openCart();
    });
  }
  cartClose.addEventListener("click", closeCart);
  cartOverlay.addEventListener("click", closeCart);
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closeCart();
    }
  });

  const addButtons = document.querySelectorAll(".product-card .add-to-cart");
  addButtons.forEach((btn, index) => {
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      const card = btn.closest(".product-card");
      const title = card?.querySelector("h3")?.textContent.trim() || `Handicraft #${index + 1}`;
      const priceText = card?.querySelector(".product-price")?.textContent || "0";
      const price = Number(priceText.replace(/[^\d.]/g, ""));
      const safePrice = Number.isFinite(price) && price >= 0 ? price : 0;

      const existing = cart.find((item) => item.title === title);
      if (existing) {
        existing.qty += 1;
      } else {
        cart.push({ title, price: safePrice, qty: 1 });
      }

      updateCartUI();
      const originalText = btn.textContent;
      btn.textContent = "Added!";
      setTimeout(() => (btn.textContent = originalText), 1000);
    });
  });

  const searchInput = document.querySelector("#product-search");
  let productCards = document.querySelectorAll(".product-card");
  const emptySearchMessage = document.querySelector("#search-empty");
  let activeCategory = "all";

  function applyProductSearch(query) {
    const normalizedQuery = query.trim().toLowerCase();
    let visibleProducts = 0;
    productCards = document.querySelectorAll(".product-card");

    productCards.forEach((card) => {
      const categoryLabel = card.querySelector(".product-category")?.textContent.trim().toLowerCase();
      const categoryMatches =
        activeCategory === "all" ||
        (categoryLabel && categoryLabel.includes(activeCategory));
      const matches =
        categoryMatches &&
        card.textContent.toLowerCase().includes(normalizedQuery);
      card.hidden = !matches;
      if (matches) {
        visibleProducts += 1;
      }
    });

    if (emptySearchMessage) {
      emptySearchMessage.hidden = visibleProducts > 0;
    }
  }

  if (searchInput) {
    searchInput.addEventListener("input", () => {
      applyProductSearch(searchInput.value);
    });
  }

  document.querySelectorAll(".filter-btn").forEach((filterButton) => {
    filterButton.addEventListener("click", () => {
      activeCategory = filterButton.dataset.category || "all";
      document.querySelectorAll(".filter-btn").forEach((button) => {
        button.classList.toggle("active", button === filterButton);
      });
      applyProductSearch(searchInput?.value || "");
    });
  });

  document.querySelectorAll(".category-card").forEach((categoryCard) => {
    categoryCard.addEventListener("click", (event) => {
      event.preventDefault();
      const heading = categoryCard.querySelector("h3");
      const categoryName = heading?.textContent.trim() || "";
      if (searchInput) {
        const filterCategory = categoryName.includes("Textiles")
          ? "textiles"
          : categoryName.includes("Wooden")
            ? "woodwork"
            : "pottery";
        activeCategory = filterCategory;
        document.querySelectorAll(".filter-btn").forEach((button) => {
          button.classList.toggle("active", button.dataset.category === filterCategory);
        });
        searchInput.value = "";
        applyProductSearch("");
        document.querySelector("#featured-products")?.scrollIntoView({ behavior: "smooth" });
      }
    });
  });

  const searchLink = document.querySelector(".search-link");
  if (searchLink && searchInput) {
    searchLink.addEventListener("click", () => searchInput.focus());
  }

  const artisanForm = document.querySelector("#artisan-product-form");
  const photoInput = document.querySelector("#artisan-photo");
  const photoPreview = document.querySelector("#artisan-photo-preview");
  const uploadStatus = document.querySelector("#artisan-upload-status");
  const artisanStorageKey = "kalasetu_artisan_products";
  let artisanProducts = [];
  let preparedImageDataUrl = "";

  try {
    const savedProducts = JSON.parse(localStorage.getItem(artisanStorageKey) || "[]");
    if (Array.isArray(savedProducts)) {
      artisanProducts = savedProducts.filter((product) =>
        product &&
        typeof product.title === "string" &&
        typeof product.artisan === "string" &&
        typeof product.category === "string" &&
        typeof product.image === "string" &&
        Number.isFinite(product.price) &&
        product.price > 0
      );
    }
  } catch (error) {
    console.error("Could not load published KalaSetu products.", error);
  }

  function saveArtisanProducts() {
    try {
      localStorage.setItem(artisanStorageKey, JSON.stringify(artisanProducts));
      return true;
    } catch (error) {
      console.error("Could not save published KalaSetu products.", error);
      if (uploadStatus) {
        uploadStatus.textContent =
          "The photo is too large to store in this browser. Please choose a smaller image.";
      }
      return false;
    }
  }

  function addPublishedProduct(product) {
    const productGrid = document.querySelector(".product-grid");
    if (!productGrid) {
      return;
    }

    const card = document.createElement("article");
    card.className = "product-card artisan-submitted-card";

    const image = document.createElement("img");
    image.src = product.image;
    image.alt = product.title;

    const content = document.createElement("div");
    content.className = "product-card-content";

    const category = document.createElement("span");
    category.className = "product-category";
    category.textContent = product.category;

    const title = document.createElement("h3");
    title.textContent = product.title;

    const artisan = document.createElement("p");
    artisan.className = "product-artisan";
    artisan.textContent = `By ${product.artisan}`;

    const price = document.createElement("p");
    price.className = "product-price";
    price.textContent = `₹${product.price.toLocaleString("en-IN")}`;

    const button = document.createElement("button");
    button.type = "button";
    button.className = "btn btn-secondary add-to-cart";
    button.textContent = "Add to Cart";
    button.addEventListener("click", () => {
      const existing = cart.find((item) => item.title === product.title);
      if (existing) {
        existing.qty += 1;
      } else {
        cart.push({
          title: product.title,
          price: product.price,
          qty: 1,
        });
      }
      updateCartUI();
      button.textContent = "Added!";
      setTimeout(() => (button.textContent = "Add to Cart"), 1000);
    });

    content.append(category, title, artisan, price, button);
    card.append(image, content);
    productGrid.append(card);
  }

  if (photoInput && photoPreview) {
    photoInput.addEventListener("change", () => {
      const file = photoInput.files?.[0];
      preparedImageDataUrl = "";
      if (!file) {
        photoPreview.removeAttribute("src");
        photoPreview.style.display = "none";
        return;
      }
      if (!file.type.startsWith("image/")) {
        photoPreview.removeAttribute("src");
        photoPreview.style.display = "none";
        if (uploadStatus) {
          uploadStatus.textContent = "Please select a valid image file.";
        }
        return;
      }

      const reader = new FileReader();
      reader.addEventListener("load", () => {
        const image = new Image();
        image.addEventListener("load", () => {
          const maxDimension = 900;
          const scale = Math.min(1, maxDimension / Math.max(image.width, image.height));
          const canvas = document.createElement("canvas");
          canvas.width = Math.max(1, Math.round(image.width * scale));
          canvas.height = Math.max(1, Math.round(image.height * scale));
          const context = canvas.getContext("2d");
          if (!context) {
            preparedImageDataUrl = "";
            photoPreview.removeAttribute("src");
            photoPreview.style.display = "none";
            if (uploadStatus) {
              uploadStatus.textContent = "Your browser could not process this image.";
            }
            return;
          }
          context.fillStyle = "#FFFFFF";
          context.fillRect(0, 0, canvas.width, canvas.height);
          context.drawImage(image, 0, 0, canvas.width, canvas.height);

          preparedImageDataUrl = canvas.toDataURL("image/jpeg", 0.82);
          photoPreview.src = preparedImageDataUrl;
          photoPreview.style.display = "block";
          if (uploadStatus) {
            uploadStatus.textContent = "Photo ready to publish.";
          }
        });
        image.addEventListener("error", () => {
          preparedImageDataUrl = "";
          photoPreview.removeAttribute("src");
          photoPreview.style.display = "none";
          if (uploadStatus) {
            uploadStatus.textContent = "The selected photo could not be processed.";
          }
        });
        image.src = reader.result;
      });
      reader.addEventListener("error", () => {
        photoPreview.removeAttribute("src");
        photoPreview.style.display = "none";
        if (uploadStatus) {
          uploadStatus.textContent = "The selected photo could not be read. Please choose another image.";
        }
      });
      reader.readAsDataURL(file);
    });
  }

  artisanProducts.forEach(addPublishedProduct);

  if (artisanForm) {
    ["#artisan-title", "#artisan-name", "#artisan-category"].forEach((selector) => {
      const input = artisanForm.querySelector(selector);
      input?.addEventListener("blur", () => {
        input.value = input.value.trim();
      });
    });

    artisanForm.addEventListener("reset", () => {
      preparedImageDataUrl = "";
      if (photoPreview) {
        photoPreview.removeAttribute("src");
        photoPreview.style.display = "none";
      }
    });

    artisanForm.addEventListener("submit", (event) => {
      event.preventDefault();

      const titleInput = document.querySelector("#artisan-title");
      const nameInput = document.querySelector("#artisan-name");
      const categoryInput = document.querySelector("#artisan-category");
      const priceInput = document.querySelector("#artisan-price");
      const photoFile = photoInput?.files?.[0];
      const title = titleInput?.value.trim() || "";
      const artisanName = nameInput?.value.trim() || "";
      const category = categoryInput?.value.trim() || "";
      const productPrice = Number(priceInput?.value);

      if (titleInput) titleInput.value = title;
      if (nameInput) nameInput.value = artisanName;
      if (categoryInput) categoryInput.value = category;

      if (!title) {
        uploadStatus.textContent = "Please enter the product name.";
        titleInput?.focus();
        return;
      }
      if (!artisanName) {
        uploadStatus.textContent = "Please enter the artisan name and region.";
        nameInput?.focus();
        return;
      }
      if (!category) {
        uploadStatus.textContent = "Please enter a product category.";
        categoryInput?.focus();
        return;
      }
      if (!Number.isFinite(productPrice) || productPrice <= 0) {
        uploadStatus.textContent = "Please enter a price greater than ₹0.";
        priceInput?.focus();
        return;
      }
      if (!photoFile) {
        uploadStatus.textContent = "Please select a valid image file.";
        photoInput?.focus();
        return;
      }

      if (!photoFile.type.startsWith("image/")) {
        uploadStatus.textContent = "Please select a valid image file.";
        return;
      }

      if (!preparedImageDataUrl) {
        uploadStatus.textContent = "Please wait for the photo preview to finish processing.";
        return;
      }

      const product = {
        title,
        artisan: artisanName,
        category,
        price: productPrice,
        image: preparedImageDataUrl,
      };

      artisanProducts.push(product);
      if (!saveArtisanProducts()) {
        artisanProducts.pop();
        return;
      }
      addPublishedProduct(product);
      if (searchInput?.value) {
        applyProductSearch(searchInput.value);
      }

      if (uploadStatus) {
        uploadStatus.textContent = `${titleInput.value.trim()} was published to the showcase.`;
      }
      artisanForm.reset();
      if (photoPreview) {
        photoPreview.removeAttribute("src");
        photoPreview.style.display = "none";
      }
    });
  }

  const contactForm = document.querySelector(".contact-form");
  if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const formData = new FormData(contactForm);
      const name = String(formData.get("name") || "").trim();
      const email = String(formData.get("email") || "").trim();
      const message = String(formData.get("message") || "").trim();
      const status = document.querySelector("#contact-status");
      const nameInput = contactForm.querySelector("#name");
      const emailInput = contactForm.querySelector("#email");
      const messageInput = contactForm.querySelector("#message");

      if (nameInput) nameInput.value = name;
      if (emailInput) emailInput.value = email;
      if (messageInput) messageInput.value = message;

      if (!name) {
        if (status) status.textContent = "Please enter your name.";
        nameInput?.focus();
        return;
      }
      if (!email) {
        if (status) status.textContent = "Please enter your email address.";
        emailInput?.focus();
        return;
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        if (status) status.textContent = "Please enter a valid email address.";
        emailInput?.focus();
        return;
      }
      if (!message) {
        if (status) status.textContent = "Please enter a message.";
        messageInput?.focus();
        return;
      }

      const subject = encodeURIComponent(`KalaSetu enquiry from ${name}`);
      const body = encodeURIComponent(
        `Name: ${name}\nEmail: ${email}\n\n${message}`
      );
      if (status) {
        status.textContent = "Your email app should open with this message ready to send. If it doesn't, email hello@kalasetu.com.";
      }
      try {
        window.location.href = `mailto:hello@kalasetu.com?subject=${subject}&body=${body}`;
      } catch (error) {
        console.error("Could not open the email application.", error);
        if (status) {
          status.textContent = "Could not open your email app. Please email hello@kalasetu.com directly.";
        }
      }
    });
  }

  updateCartUI();
});