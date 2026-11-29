document.addEventListener("DOMContentLoaded", () => {
  const supabaseClient = window.supabaseClient || null;
  const PRODUCTS_TABLE = "products";
  const IMAGES_BUCKET = "craft-images";
  const authScreen = document.querySelector("#auth-screen");
  const authForm = document.querySelector("#auth-form");
  const authEmail = document.querySelector("#auth-email");
  const authPassword = document.querySelector("#auth-password");
  const authSubmit = document.querySelector("#auth-submit");
  const authStatus = document.querySelector("#auth-status");
  const authSessionStatus = document.querySelector("#auth-session-status");
  const authSignOut = document.querySelector("#auth-signout");
  const artisanUploadSection = document.querySelector("#artisan-upload");
  const artisanStudioLink = document.querySelector("#artisan-studio-link");
  const authModeButtons = document.querySelectorAll(".auth-mode-button");
  const primaryNavLinks = document.querySelectorAll(".nav-links a");
  let authMode = "signin";
  let currentAuthRole = "customer";
  let currentAuthUser = null;

  function getAuthRole(user) {
    return user?.user_metadata?.role === "artisan" ? "artisan" : "customer";
  }

  function applyAuthSession(session) {
    currentAuthUser = session?.user || null;
    currentAuthRole = getAuthRole(currentAuthUser);
    const signedIn = Boolean(currentAuthUser);

    document.body.classList.toggle("auth-required", !signedIn);
    if (authScreen) {
      authScreen.hidden = signedIn;
    }
    if (artisanUploadSection) {
      artisanUploadSection.hidden = !signedIn || currentAuthRole !== "artisan";
    }
    if (artisanStudioLink) {
      artisanStudioLink.hidden = !signedIn || currentAuthRole !== "artisan";
    }
    if (authSignOut) {
      authSignOut.hidden = !signedIn;
    }
    if (authSessionStatus) {
      authSessionStatus.textContent = signedIn
        ? `${currentAuthRole === "artisan" ? "Artisan" : "Customer"} account`
        : "";
    }
  }

  function setAuthMode(mode) {
    authMode = mode === "signup" ? "signup" : "signin";
    const creatingAccount = authMode === "signup";
    const heading = document.querySelector("#auth-heading");

    if (heading) {
      heading.textContent = creatingAccount ? "Create your account" : "Sign in to your account";
    }
    if (authPassword) {
      authPassword.autocomplete = creatingAccount ? "new-password" : "current-password";
    }
    if (authSubmit) {
      authSubmit.textContent = creatingAccount ? "Create Account" : "Sign In";
    }
    authModeButtons.forEach((button) => {
      const active = button.dataset.authMode === authMode;
      button.classList.toggle("active", active);
      button.setAttribute("aria-pressed", String(active));
    });
  }

  authModeButtons.forEach((button) => {
    button.addEventListener("click", () => {
      setAuthMode(button.dataset.authMode);
      if (authStatus) {
        authStatus.textContent = "";
      }
    });
  });

  primaryNavLinks.forEach((link) => {
    link.addEventListener("click", () => {
      primaryNavLinks.forEach((navLink) => {
        navLink.classList.toggle("active", navLink === link);
      });
    });
  });

  authForm?.addEventListener("submit", async (event) => {
    event.preventDefault();
    const email = authEmail?.value.trim() || "";
    const password = authPassword?.value || "";
    const selectedRole = authForm.querySelector('input[name="auth-role"]:checked')?.value === "artisan"
      ? "artisan"
      : "customer";

    if (!supabaseClient) {
      if (authStatus) {
        authStatus.textContent = "Authentication is unavailable. Check your Supabase configuration.";
      }
      return;
    }

    if (authSubmit) {
      authSubmit.disabled = true;
      authSubmit.textContent = authMode === "signup" ? "Creating account..." : "Signing in...";
    }
    if (authStatus) {
      authStatus.textContent = "";
    }

    try {
      if (authMode === "signup") {
        const { data, error } = await supabaseClient.auth.signUp({
          email,
          password,
          options: {
            data: { role: selectedRole },
          },
        });
        if (error) {
          throw error;
        }

        if (data.session) {
          applyAuthSession(data.session);
        } else if (authStatus) {
          authStatus.textContent =
            "Account created. Check your email to confirm it, then sign in.";
          setAuthMode("signin");
        }
      } else {
        const { data, error } = await supabaseClient.auth.signInWithPassword({
          email,
          password,
        });
        if (error) {
          throw error;
        }

        if (data.session) {
          const accountRole = getAuthRole(data.user || data.session.user);
          applyAuthSession(data.session);
          if (accountRole !== selectedRole && authSessionStatus) {
            authSessionStatus.textContent =
              `${accountRole === "artisan" ? "Artisan" : "Customer"} account · role is set on the account`;
          }
        }
      }
    } catch (error) {
      console.error("Supabase authentication failed.", error);
      if (authStatus) {
        authStatus.textContent = error?.message || "Could not authenticate. Please try again.";
      }
    } finally {
      if (authSubmit) {
        authSubmit.disabled = false;
        authSubmit.textContent = authMode === "signup" ? "Create Account" : "Sign In";
      }
    }
  });

  authSignOut?.addEventListener("click", async () => {
    if (!supabaseClient) {
      return;
    }
    authSignOut.disabled = true;
    try {
      const { error } = await supabaseClient.auth.signOut();
      if (error) {
        throw error;
      }
      applyAuthSession(null);
      if (authStatus) {
        authStatus.textContent = "You have signed out.";
      }
    } catch (error) {
      console.error("Supabase sign-out failed.", error);
      if (authSessionStatus) {
        authSessionStatus.textContent = error?.message || "Could not sign out.";
      }
    } finally {
      authSignOut.disabled = false;
    }
  });

  if (supabaseClient?.auth) {
    supabaseClient.auth.onAuthStateChange((_event, session) => {
      applyAuthSession(session);
    });

    supabaseClient.auth.getSession()
      .then(({ data, error }) => {
        if (error) {
          throw error;
        }
        applyAuthSession(data.session);
      })
      .catch((error) => {
        console.error("Could not restore the Supabase session.", error);
        applyAuthSession(null);
        if (authStatus) {
          authStatus.textContent =
            error?.message || "Could not restore your session. Please sign in again.";
        }
      });
  } else {
    applyAuthSession(null);
    if (authStatus) {
      authStatus.textContent = "Authentication is unavailable. Check your Supabase configuration.";
    }
  }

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
          product_id: typeof item.product_id === "string" ? item.product_id : null,
          artisan_name: typeof item.artisan_name === "string" ? item.artisan_name : "",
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
      <div class="cart-total-row">
        <span>Total</span>
        <span class="cart-total">₹0</span>
      </div>
      <button type="button" class="btn btn-primary cart-checkout-button">Proceed to Checkout</button>
    </div>
  `;
  document.body.append(cartOverlay, cartDrawer);

  const cartItems = cartDrawer.querySelector(".cart-items");
  const cartTotal = cartDrawer.querySelector(".cart-total");
  const cartClose = cartDrawer.querySelector(".cart-close");
  const checkoutModal = document.querySelector("#checkout-modal");
  const checkoutForm = document.querySelector("#checkout-form");
  const checkoutItems = document.querySelector("#checkout-items");
  const checkoutTotal = document.querySelector("#checkout-total");
  const checkoutStatus = document.querySelector("#checkout-status");
  const checkoutSubmitButton = checkoutForm?.querySelector('button[type="submit"]');
  const checkoutOpenButton = cartDrawer.querySelector(".cart-checkout-button");
  const checkoutCloseButtons = document.querySelectorAll(".checkout-close, .checkout-cancel");
  let checkoutItemsToOrder = [];
  let checkoutIsBuyNow = false;

  function renderCheckoutSummary(items = cart) {
    if (!checkoutItems || !checkoutTotal) {
      return;
    }

    checkoutItems.replaceChildren();
    items.forEach((item) => {
      const row = document.createElement("li");
      const title = document.createElement("span");
      title.textContent = `${item.title} × ${item.qty}`;
      const amount = document.createElement("strong");
      amount.textContent = `₹${(item.price * item.qty).toLocaleString("en-IN")}`;
      row.append(title, amount);
      checkoutItems.append(row);
    });

    if (items.length === 0) {
      const empty = document.createElement("li");
      empty.className = "checkout-empty";
      empty.textContent = "Your cart is empty.";
      checkoutItems.append(empty);
    }

    const total = items.reduce((sum, item) => sum + item.price * item.qty, 0);
    checkoutTotal.textContent = `₹${total.toLocaleString("en-IN")}`;
    if (checkoutOpenButton) {
      checkoutOpenButton.disabled = cart.length === 0;
    }
  }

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
    renderCheckoutSummary();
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

  function addToCart(title, price, productId = null, artisanName = "") {
    const existing = cart.find((item) =>
      item.title === title && (item.product_id || null) === (productId || null)
    );
    if (existing) {
      existing.qty += 1;
    } else {
      cart.push({
        title,
        price,
        qty: 1,
        product_id: productId || null,
        artisan_name: artisanName,
      });
    }
    updateCartUI();
  }

  function openCheckout(items, isBuyNow) {
    if (!checkoutModal || !Array.isArray(items) || items.length === 0) {
      if (checkoutStatus) {
        checkoutStatus.textContent = "Add an item before proceeding to checkout.";
      }
      return;
    }

    checkoutItemsToOrder = items.map((item) => ({ ...item }));
    checkoutIsBuyNow = isBuyNow;
    if (checkoutStatus) {
      checkoutStatus.textContent = "";
    }
    renderCheckoutSummary(checkoutItemsToOrder);
    closeCart();
    if (detailModal?.open) {
      detailModal.close();
    }
    checkoutModal.showModal();
    document.body.classList.add("checkout-open");
  }

  async function placeOrder(checkoutData, itemsToOrder) {
    if (!supabaseClient) {
      throw new Error("Supabase is not configured. Please try again later.");
    }
    if (!Array.isArray(itemsToOrder) || itemsToOrder.length === 0) {
      throw new Error("There are no items to order.");
    }

    const totalAmount = itemsToOrder.reduce((total, item) => {
      if (!Number.isFinite(item.price) || item.price < 0 ||
          !Number.isInteger(item.qty) || item.qty < 1) {
        throw new Error("An item in this order has invalid price or quantity.");
      }
      return total + item.price * item.qty;
    }, 0);

    const orderId = window.crypto?.randomUUID?.() ||
      "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (character) => {
        const random = Math.random() * 16 | 0;
        const value = character === "x" ? random : (random & 0x3) | 0x8;
        return value.toString(16);
      });

    const { error: orderError } = await supabaseClient
      .from("orders")
      .insert({
        id: orderId,
        customer_name: checkoutData.customerName,
        customer_phone: checkoutData.customerPhone,
        customer_email: checkoutData.customerEmail || null,
        shipping_address: checkoutData.shippingAddress,
        city: checkoutData.city,
        state: checkoutData.state,
        pincode: checkoutData.pincode,
        payment_method: checkoutData.paymentMethod,
        payment_status: "pending",
        total_amount: totalAmount,
      });

    if (orderError) {
      throw orderError;
    }

    const orderItems = itemsToOrder.map((item) => ({
      order_id: orderId,
      product_id: item.product_id || null,
      product_title: item.title,
      artisan_name: item.artisan_name || null,
      unit_price: item.price,
      quantity: item.qty,
      line_total: item.price * item.qty,
    }));

    const { error: itemsError } = await supabaseClient
      .from("order_items")
      .insert(orderItems);

    if (itemsError) {
      throw new Error(`Order ${orderId} was created, but its items could not be saved: ${itemsError.message}`);
    }

    return { id: orderId, totalAmount };
  }

  if (cartLink) {
    cartLink.addEventListener("click", (event) => {
      event.preventDefault();
      openCart();
    });
  }
  cartClose.addEventListener("click", closeCart);
  cartOverlay.addEventListener("click", closeCart);
  checkoutOpenButton.addEventListener("click", () => {
    openCheckout(cart, false);
  });

  checkoutCloseButtons.forEach((button) => {
    button.addEventListener("click", () => checkoutModal?.close());
  });
  checkoutModal?.addEventListener("click", (event) => {
    if (event.target === checkoutModal) {
      checkoutModal.close();
    }
  });
  checkoutModal?.addEventListener("close", () => {
    document.body.classList.remove("checkout-open");
  });
  checkoutForm?.addEventListener("submit", async (event) => {
    event.preventDefault();
    if (!checkoutForm.reportValidity()) {
      return;
    }

    const formData = new FormData(checkoutForm);
    const checkoutData = {
      customerName: String(formData.get("name") || "").trim(),
      customerPhone: String(formData.get("phone") || "").trim(),
      customerEmail: String(formData.get("email") || "").trim(),
      shippingAddress: String(formData.get("address") || "").trim(),
      city: String(formData.get("city") || "").trim(),
      state: String(formData.get("state") || "").trim(),
      pincode: String(formData.get("postalCode") || "").trim(),
      paymentMethod: String(formData.get("paymentMethod") || "cod"),
    };

    if (checkoutSubmitButton) {
      checkoutSubmitButton.disabled = true;
      checkoutSubmitButton.textContent = "Placing Order...";
    }
    if (checkoutStatus) {
      checkoutStatus.textContent = "Saving your order...";
    }

    try {
      const order = await placeOrder(checkoutData, checkoutItemsToOrder);
      if (!checkoutIsBuyNow) {
        cart = [];
        updateCartUI();
      }
      if (checkoutStatus) {
        checkoutStatus.textContent =
          `Order ${order.id} placed successfully. Total: ₹${order.totalAmount.toLocaleString("en-IN")}.`;
      }
      checkoutForm.reset();
    } catch (error) {
      console.error("Could not place KalaSetu order.", error);
      if (checkoutStatus) {
        checkoutStatus.textContent = error?.message || "Could not place your order. Please try again.";
      }
    } finally {
      if (checkoutSubmitButton) {
        checkoutSubmitButton.disabled = false;
        checkoutSubmitButton.textContent = "Place Order";
      }
    }
  });

  function bindAddToCartButton(btn, getProductData) {
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      const product = getProductData();
      addToCart(product.title, product.price, product.id, product.artisan);
      const originalText = btn.textContent;
      btn.textContent = "Added!";
      setTimeout(() => (btn.textContent = originalText), 1000);
    });
  }

  const addButtons = document.querySelectorAll(".product-card .add-to-cart");
  addButtons.forEach((btn, index) => {
    bindAddToCartButton(btn, () => {
      const card = btn.closest(".product-card");
      if (card) {
        return productFromCard(card);
      }
      return { title: `Handicraft #${index + 1}`, price: 0 };
    });
  });

  const detailModal = document.querySelector("#product-detail-modal");
  const detailImage = document.querySelector("#product-detail-image");
  const detailTitle = document.querySelector("#product-detail-title");
  const detailCategory = document.querySelector("#product-detail-category");
  const detailArtisan = document.querySelector("#product-detail-artisan");
  const detailOrigin = document.querySelector("#product-detail-origin");
  const detailPrice = document.querySelector("#product-detail-price");
  const detailAddButton = document.querySelector("#product-detail-add");
  const detailBuyNowButton = document.querySelector("#product-detail-buy-now");
  const detailCloseButton = document.querySelector(".product-detail-close");
  const angleButtons = document.querySelectorAll(".angle-btn");
  let selectedProduct = null;
  let detailReturnFocus = null;
  const dynamicProductDetails = new WeakMap();

  function showProductAngle(angle) {
    if (!selectedProduct || !detailImage) {
      return;
    }

    const images = selectedProduct.images || {};
    detailImage.src = images[angle] || selectedProduct.image;
    detailImage.alt = `${selectedProduct.title} - ${angle} view`;
    angleButtons.forEach((button) => {
      const active = button.dataset.angle === angle;
      button.classList.toggle("active", active);
      button.setAttribute("aria-pressed", String(active));
    });
  }

  function openProductDetails(product, trigger) {
    if (!detailModal) {
      return;
    }
    selectedProduct = product;
    detailReturnFocus = trigger;
    detailTitle.textContent = product.title;
    detailCategory.textContent = product.category;
    detailArtisan.textContent = product.artisan ? `By ${product.artisan}` : "";
    detailArtisan.hidden = !product.artisan;
    detailOrigin.textContent = product.origin || "";
    detailOrigin.hidden = !product.origin;
    detailPrice.textContent = `₹${Number(product.price || 0).toLocaleString("en-IN")}`;
    showProductAngle("front");
    detailModal.showModal();
    document.body.classList.add("product-detail-open");
  }

  function productFromCard(card) {
    const savedProduct = dynamicProductDetails.get(card);
    if (savedProduct) {
      return savedProduct;
    }

    const image = card.querySelector("img");
    const imageUrl = image?.currentSrc || image?.src || "";
    const priceText = card.querySelector(".product-price")?.textContent || "0";
    const parsedPrice = Number(priceText.replace(/[^\d.]/g, ""));

    return {
      id: null,
      title: card.querySelector("h3")?.textContent.trim() || "Handcrafted product",
      category: card.querySelector(".product-category")?.textContent.trim() || "",
      artisan: card.querySelector(".product-artisan")?.textContent.replace(/^By\s*/, "").trim() || "",
      origin: card.querySelector(".product-origin")?.textContent.trim() || "",
      price: Number.isFinite(parsedPrice) ? parsedPrice : 0,
      image: imageUrl,
      images: { front: imageUrl, side: imageUrl, back: imageUrl },
    };
  }

  angleButtons.forEach((button) => {
    button.addEventListener("click", () => {
      showProductAngle(button.dataset.angle || "front");
    });
  });

  detailCloseButton?.addEventListener("click", () => detailModal.close());
  detailModal?.addEventListener("click", (event) => {
    if (event.target === detailModal) {
      detailModal.close();
    }
  });
  detailModal?.addEventListener("close", () => {
    document.body.classList.remove("product-detail-open");
    if (detailReturnFocus?.isConnected) {
      detailReturnFocus.focus();
    }
  });
  document.addEventListener("keydown", (event) => {
    if (event.key !== "Escape") {
      return;
    }
    if (detailModal?.open) {
      event.preventDefault();
      detailModal.close();
      return;
    }
    closeCart();
  });

  detailAddButton?.addEventListener("click", () => {
    if (!selectedProduct) {
      return;
    }
    addToCart(
      selectedProduct.title,
      selectedProduct.price,
      selectedProduct.id,
      selectedProduct.artisan
    );
    detailAddButton.textContent = "Added to Cart";
    window.setTimeout(() => {
      detailAddButton.textContent = "Add to Cart";
    }, 1000);
  });

  detailBuyNowButton?.addEventListener("click", () => {
    if (!selectedProduct) {
      return;
    }
    openCheckout([{
      title: selectedProduct.title,
      price: selectedProduct.price,
      qty: 1,
      product_id: selectedProduct.id || null,
      artisan_name: selectedProduct.artisan || "",
    }], true);
  });

  const productGridForDetails = document.querySelector(".product-grid");
  if (productGridForDetails) {
    productGridForDetails.addEventListener("click", (event) => {
      const target = event.target;
      if (!(target instanceof Element)) {
        return;
      }

      const buyNowButton = target.closest(".buy-now");
      if (buyNowButton) {
        const card = buyNowButton.closest(".product-card");
        if (card) {
          const product = productFromCard(card);
          openCheckout([{
            title: product.title,
            price: product.price,
            qty: 1,
            product_id: product.id || null,
            artisan_name: product.artisan || "",
          }], true);
        }
        return;
      }

      if (target.closest(".add-to-cart, .artisan-authenticity, a, input, button")) {
        return;
      }

      const card = target.closest(".product-card");
      if (card) {
        openProductDetails(productFromCard(card), card);
      }
    });

    productGridForDetails.addEventListener("keydown", (event) => {
      const card = event.target instanceof Element
        ? event.target.closest(".product-card")
        : null;
      if ((event.key !== "Enter" && event.key !== " ") || !card || event.target !== card) {
        return;
      }
      event.preventDefault();
      openProductDetails(productFromCard(card), card);
    });
  }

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
  const sidePhotoInput = document.querySelector("#artisan-side-photo");
  const backPhotoInput = document.querySelector("#artisan-back-photo");
  const photoPreview = document.querySelector("#artisan-photo-preview");
  const uploadStatus = document.querySelector("#artisan-upload-status");
  const renderedSupabaseIds = new Set();
  let preparedImages = { front: "", side: "", back: "" };
  const imageLoadVersions = { front: 0, side: 0, back: 0 };

  function mapSupabaseProduct(row) {
    const frontUrl = row.front_image_url || row.image_url || row.image || "";
    const sideUrl = row.side_image_url || frontUrl;
    const backUrl = row.back_image_url || frontUrl;
    const parsedPrice = Number(row.price);

    return {
      id: row.id,
      title: row.title || "Handcrafted product",
      artisan: row.artisan_name || row.artisan || "",
      origin: row.origin_story || row.origin || "",
      category: row.category || "",
      price: Number.isFinite(parsedPrice) && parsedPrice >= 0 ? parsedPrice : 0,
      image: frontUrl,
      images: {
        front: frontUrl,
        side: sideUrl,
        back: backUrl,
      },
    };
  }

  function resizePhoto(file) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.addEventListener("error", () => reject(new Error("Could not read the selected photo.")), { once: true });
      reader.addEventListener("load", () => {
        const image = new Image();
        image.addEventListener("error", () => reject(new Error("Could not decode the selected photo.")), { once: true });
        image.addEventListener("load", () => {
          if (!image.width || !image.height) {
            reject(new Error("The selected photo has invalid dimensions."));
            return;
          }
          const maxDimension = 1200;
          const scale = Math.min(1, maxDimension / Math.max(image.width, image.height));
          const canvas = document.createElement("canvas");
          canvas.width = Math.max(1, Math.round(image.width * scale));
          canvas.height = Math.max(1, Math.round(image.height * scale));
          const context = canvas.getContext("2d");
          if (!context) {
            reject(new Error("Your browser could not process this image."));
            return;
          }

          context.fillStyle = "#FFFFFF";
          context.fillRect(0, 0, canvas.width, canvas.height);
          context.drawImage(image, 0, 0, canvas.width, canvas.height);
          try {
            resolve(canvas.toDataURL("image/jpeg", 0.85));
          } catch (error) {
            reject(error);
          }
        }, { once: true });
        image.src = reader.result;
      }, { once: true });
      reader.readAsDataURL(file);
    });
  }

  function dataUrlToBlob(dataUrl) {
    const [header, base64] = dataUrl.split(",");
    const mimeMatch = header?.match(/data:(.*?);base64/);
    const mimeType = mimeMatch?.[1] || "image/jpeg";
    const binary = atob(base64 || "");
    const bytes = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i += 1) {
      bytes[i] = binary.charCodeAt(i);
    }
    return new Blob([bytes], { type: mimeType });
  }

  async function uploadImageToBucket(dataUrl, angle) {
    if (!dataUrl) {
      return "";
    }
    if (!supabaseClient) {
      throw new Error("Supabase client is not initialized.");
    }

    const blob = dataUrlToBlob(dataUrl);
    const safeSlug = String(angle || "photo").replace(/[^a-z0-9_-]/gi, "_");
    const filePath = `${Date.now()}-${safeSlug}-${Math.random().toString(36).slice(2, 8)}.jpg`;

    const { error: uploadError } = await supabaseClient.storage
      .from(IMAGES_BUCKET)
      .upload(filePath, blob, {
        contentType: blob.type || "image/jpeg",
        upsert: false,
      });

    if (uploadError) {
      throw uploadError;
    }

    const { data: urlData } = supabaseClient.storage
      .from(IMAGES_BUCKET)
      .getPublicUrl(filePath);

    if (!urlData?.publicUrl) {
      throw new Error(`Could not resolve public URL for ${angle} image.`);
    }

    return urlData.publicUrl;
  }

  function addPublishedProduct(product) {
    if (product.id !== undefined && product.id !== null) {
      if (renderedSupabaseIds.has(product.id)) {
        return;
      }
      renderedSupabaseIds.add(product.id);
    }

    const productGrid = document.querySelector(".product-grid");
    if (!productGrid) {
      return;
    }

    const card = document.createElement("article");
    card.className = "product-card artisan-submitted-card";
    card.tabIndex = 0;
    card.setAttribute("aria-label", `View product details: ${product.title}`);
    dynamicProductDetails.set(card, product);

    const image = document.createElement("img");
    image.src = product.images?.front || product.image;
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
    artisan.textContent = product.artisan ? `By ${product.artisan}` : "";

    if (product.origin) {
      const origin = document.createElement("p");
      origin.className = "product-origin";
      origin.textContent = product.origin;
      content.append(category, title, artisan, origin);
    } else {
      content.append(category, title, artisan);
    }

    const authenticity = document.createElement("details");
    authenticity.className = "artisan-authenticity";

    const authenticityBadge = document.createElement("summary");
    authenticityBadge.textContent = "✦ 100% Hand-Finished";

    const authenticityNote = document.createElement("p");
    authenticityNote.textContent =
      "Minor variations in glaze, weave, or grain are the mark of authentic handwork, not defects.";

    authenticity.append(authenticityBadge, authenticityNote);
    content.append(authenticity);

    const price = document.createElement("p");
    price.className = "product-price";
    price.textContent = `₹${Number(product.price || 0).toLocaleString("en-IN")}`;

    const button = document.createElement("button");
    button.type = "button";
    button.className = "btn btn-secondary add-to-cart";
    button.textContent = "Add to Cart";
    bindAddToCartButton(button, () => ({
      title: product.title,
      price: product.price,
      id: product.id,
      artisan: product.artisan,
    }));

    const buyNowButton = document.createElement("button");
    buyNowButton.type = "button";
    buyNowButton.className = "btn btn-primary buy-now";
    buyNowButton.textContent = "Buy Now";

    content.append(price, button, buyNowButton);
    card.append(image, content);
    productGrid.append(card);
  }

  async function loadProductsFromSupabase() {
    if (!supabaseClient) {
      console.warn("Supabase client is not available; skipping remote product load.");
      return;
    }

    try {
      const { data, error } = await supabaseClient
        .from(PRODUCTS_TABLE)
        .select("*")
        .order("created_at", { ascending: false });

      if (error) {
        throw error;
      }

      if (Array.isArray(data)) {
        data.map(mapSupabaseProduct).forEach(addPublishedProduct);
        applyProductSearch(searchInput?.value || "");
      }
    } catch (error) {
      console.error("Could not load KalaSetu products from Supabase.", error);
    }
  }

  const angleFileInputs = {
    front: photoInput,
    side: sidePhotoInput,
    back: backPhotoInput,
  };

  Object.entries(angleFileInputs).forEach(([angle, input]) => {
    if (!input) {
      return;
    }

    input.addEventListener("change", async () => {
      const version = ++imageLoadVersions[angle];
      const file = input.files?.[0];
      preparedImages[angle] = "";

      if (angle === "front" && photoPreview) {
        photoPreview.removeAttribute("src");
        photoPreview.style.display = "none";
      }

      if (!file) {
        return;
      }
      if (!file.type.startsWith("image/")) {
        input.value = "";
        if (uploadStatus) {
          uploadStatus.textContent = "Please select a valid image file.";
        }
        return;
      }

      try {
        const resizedImage = await resizePhoto(file);
        if (version !== imageLoadVersions[angle]) {
          return;
        }
        preparedImages[angle] = resizedImage;
        if (angle === "front" && photoPreview) {
          photoPreview.src = resizedImage;
          photoPreview.style.display = "block";
        }
        if (uploadStatus) {
          uploadStatus.textContent =
            angle === "front" ? "Photo ready to publish." : `${angle} view photo ready.`;
        }
      } catch (error) {
        if (version !== imageLoadVersions[angle]) {
          return;
        }
        console.error(`Could not process the ${angle} product photo.`, error);
        input.value = "";
        if (uploadStatus) {
          uploadStatus.textContent = "The selected photo could not be processed. Please choose another image.";
        }
      }
    });
  });

  loadProductsFromSupabase();

  if (artisanForm) {
    const submitButton = artisanForm.querySelector('button[type="submit"]');

    ["#artisan-title", "#artisan-name", "#artisan-origin", "#artisan-category"].forEach((selector) => {
      const input = artisanForm.querySelector(selector);
      input?.addEventListener("blur", () => {
        input.value = input.value.trim();
      });
    });

    artisanForm.addEventListener("reset", () => {
      preparedImages = { front: "", side: "", back: "" };
      Object.keys(imageLoadVersions).forEach((angle) => {
        imageLoadVersions[angle] += 1;
      });
      if (photoPreview) {
        photoPreview.removeAttribute("src");
        photoPreview.style.display = "none";
      }
    });

    artisanForm.addEventListener("submit", async (event) => {
      event.preventDefault();

      if (!currentAuthUser || currentAuthRole !== "artisan") {
        if (uploadStatus) {
          uploadStatus.textContent = "Sign in with an artisan account to publish products.";
        }
        return;
      }

      const titleInput = document.querySelector("#artisan-title");
      const nameInput = document.querySelector("#artisan-name");
      const originInput = document.querySelector("#artisan-origin");
      const categoryInput = document.querySelector("#artisan-category");
      const priceInput = document.querySelector("#artisan-price");
      const photoFile = photoInput?.files?.[0];
      const title = titleInput?.value.trim() || "";
      const artisanName = nameInput?.value.trim() || "";
      const origin = originInput?.value.trim() || "";
      const category = categoryInput?.value.trim() || "";
      const productPrice = Number(priceInput?.value);

      if (titleInput) titleInput.value = title;
      if (nameInput) nameInput.value = artisanName;
      if (originInput) originInput.value = origin;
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

      if (!preparedImages.front) {
        uploadStatus.textContent = "Please wait for the main photo to finish processing.";
        return;
      }

      if ((sidePhotoInput?.files?.length && !preparedImages.side) ||
          (backPhotoInput?.files?.length && !preparedImages.back)) {
        uploadStatus.textContent = "Please wait for the selected angle photos to finish processing.";
        return;
      }

      if (!supabaseClient) {
        if (uploadStatus) {
          uploadStatus.textContent = "Supabase is not configured. Check your URL and publishable key in index.html.";
        }
        return;
      }

      if (submitButton) submitButton.disabled = true;
      if (uploadStatus) {
        uploadStatus.textContent = "Uploading photos and publishing to KalaSetu...";
      }

      try {
        const frontUrl = await uploadImageToBucket(preparedImages.front, "front");
        const sideUrl = preparedImages.side
          ? await uploadImageToBucket(preparedImages.side, "side")
          : frontUrl;
        const backUrl = preparedImages.back
          ? await uploadImageToBucket(preparedImages.back, "back")
          : frontUrl;

        const { data: insertedRows, error: insertError } = await supabaseClient
          .from(PRODUCTS_TABLE)
          .insert([
            {
              title,
              category,
              price: productPrice,
              artisan_name: artisanName,
              origin_story: origin,
              front_image_url: frontUrl,
              side_image_url: sideUrl,
              back_image_url: backUrl,
            },
          ])
          .select();

        if (insertError) {
          throw insertError;
        }

        const insertedRow = Array.isArray(insertedRows) && insertedRows[0]
          ? insertedRows[0]
          : {
              title,
              category,
              price: productPrice,
              artisan_name: artisanName,
              origin_story: origin,
              front_image_url: frontUrl,
              side_image_url: sideUrl,
              back_image_url: backUrl,
            };

        const product = mapSupabaseProduct(insertedRow);
        addPublishedProduct(product);
        if (searchInput?.value) {
          applyProductSearch(searchInput.value);
        }

        if (uploadStatus) {
          uploadStatus.textContent = `${title} was published to the showcase.`;
        }
        artisanForm.reset();
        if (photoPreview) {
          photoPreview.removeAttribute("src");
          photoPreview.style.display = "none";
        }
      } catch (error) {
        console.error("Could not publish product to Supabase.", error);
        if (uploadStatus) {
          uploadStatus.textContent = error?.message || "Could not publish product. Please try again.";
        }
      } finally {
        if (submitButton) submitButton.disabled = false;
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