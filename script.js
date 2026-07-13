const BUSINESS_WHATSAPP_NUMBER = "27727474360";

const serviceCart = [];
const productCart = loadProductCart();
const products = [
  {
    id: "lashes",
    name: "Luxury lashes",
    category: "Eyes",
    price: 120,
    tone: "black",
    description: "Reusable glam lashes for soft glam or full beat finishes.",
  },
  {
    id: "lip-gloss",
    name: "Glossy lip oil",
    category: "Lips",
    price: 85,
    tone: "pink",
    description: "High-shine pink gloss for a soft, polished makeup finish.",
  },
  {
    id: "setting-spray",
    name: "Setting spray",
    category: "Finish",
    price: 150,
    tone: "champagne",
    description: "A final mist to keep your look fresh for longer wear.",
  },
  {
    id: "foundation",
    name: "Foundation match",
    category: "Complexion",
    price: 0,
    tone: "black",
    description: "Request a shade match and availability for your preferred foundation finish.",
  },
  {
    id: "sponge",
    name: "Beauty sponge",
    category: "Tools",
    price: 65,
    tone: "pink",
    description: "Soft blending sponge for seamless foundation, concealer, and contour.",
  },
  {
    id: "brush-set",
    name: "Brush set",
    category: "Tools",
    price: 220,
    tone: "champagne",
    description: "Essential face and eye brushes for everyday glam application.",
  },
  {
    id: "eyeshadow-palette",
    name: "Eyeshadow palette",
    category: "Eyes",
    price: 260,
    tone: "pink",
    description: "A versatile mix of mattes and shimmers for soft glam to full beat looks.",
  },
  {
    id: "eyeliner",
    name: "Precision eyeliner",
    category: "Eyes",
    price: 95,
    tone: "black",
    description: "Long-wear liquid liner for a sharp, defined wing every time.",
  },
  {
    id: "mascara",
    name: "Volume mascara",
    category: "Eyes",
    price: 110,
    tone: "champagne",
    description: "Buildable formula for fuller, lifted lashes without clumping.",
  },
  {
    id: "lip-liner",
    name: "Lip liner duo",
    category: "Lips",
    price: 75,
    tone: "pink",
    description: "Matching liner shades to sharpen and hold any lip look in place.",
  },
  {
    id: "matte-lipstick",
    name: "Matte lipstick",
    category: "Lips",
    price: 130,
    tone: "black",
    description: "Rich, fade-resistant colour with a soft-touch matte finish.",
  },
  {
    id: "lip-balm",
    name: "Tinted lip balm",
    category: "Lips",
    price: 60,
    tone: "champagne",
    description: "Lightweight daily colour with a hydrating, glossy finish.",
  },
  {
    id: "contour-kit",
    name: "Contour kit",
    category: "Complexion",
    price: 240,
    tone: "pink",
    description: "Cream contour, highlight, and blush trio for a sculpted finish.",
  },
  {
    id: "concealer",
    name: "Full coverage concealer",
    category: "Complexion",
    price: 140,
    tone: "black",
    description: "Brightening, crease-resistant coverage for under-eyes and blemishes.",
  },
  {
    id: "highlighter",
    name: "Glow highlighter",
    category: "Complexion",
    price: 165,
    tone: "champagne",
    description: "Fine-milled shimmer for a lit-from-within finish on any tone.",
  },
  {
    id: "brow-kit",
    name: "Brow definer kit",
    category: "Finish",
    price: 150,
    tone: "pink",
    description: "Wax and powder duo for full, natural-looking brows that hold.",
  },
  {
    id: "makeup-remover",
    name: "Makeup remover wipes",
    category: "Finish",
    price: 55,
    tone: "black",
    description: "Gentle, quick-clean wipes to break down full glam at the end of the day.",
  },
  {
    id: "travel-brush-set",
    name: "Travel brush set",
    category: "Tools",
    price: 180,
    tone: "champagne",
    description: "Compact essential brushes for touch-ups and on-the-go application.",
  },
];

const typewriterWords = ["soft glam", "full facebeat", "beauty delivery"];
const formatter = new Intl.NumberFormat("en-ZA", {
  style: "currency",
  currency: "ZAR",
  maximumFractionDigits: 0,
});

const header = document.querySelector(".site-header");
const navToggle = document.querySelector(".nav-toggle");
const cartList = document.querySelector("#cartList");
const totalAmount = document.querySelector("#totalAmount");
const productRequest = document.querySelector("#productRequest");
const checkoutForm = document.querySelector("#checkoutForm");
const typewriter = document.querySelector("#typewriter");
const storeGrid = document.querySelector("#storeGrid");
const productModal = document.querySelector("#productModal");
const productModalCard = document.querySelector(".product-modal");
const modalVisual = document.querySelector("#modalVisual");
const modalCategory = document.querySelector("#modalCategory");
const modalTitle = document.querySelector("#modalTitle");
const modalDescription = document.querySelector("#modalDescription");
const modalPrice = document.querySelector("#modalPrice");
const modalQty = document.querySelector("#modalQty");
const modalAdd = document.querySelector("#modalAdd");
const modalBuy = document.querySelector("#modalBuy");
const modalClose = document.querySelector(".modal-close");
const productCartButton = document.querySelector("#productCartButton");
const productCartCount = document.querySelector("#productCartCount");
const cartBackdrop = document.querySelector("#cartBackdrop");
const cartDrawer = document.querySelector("#cartDrawer");
const cartClose = document.querySelector("#cartClose");
const drawerCartList = document.querySelector("#drawerCartList");
const drawerCartTotal = document.querySelector("#drawerCartTotal");
const drawerCheckout = document.querySelector("#drawerCheckout");
const isCatalogPage = document.body.classList.contains("catalog-page");

let activeProduct = null;
let activeQty = 1;

function loadProductCart() {
  try {
    const saved = JSON.parse(localStorage.getItem("birthofbeauty-product-cart") || "[]");
    return Array.isArray(saved) ? saved.filter((item) => item && item.id && item.name) : [];
  } catch {
    return [];
  }
}

function saveProductCart() {
  localStorage.setItem("birthofbeauty-product-cart", JSON.stringify(productCart));
}

function escapeHTML(value) {
  return String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function formatPrice(value) {
  return value ? formatter.format(value).replace("ZAR", "R") : "Quote";
}

function formatTotal(value) {
  return formatter.format(value).replace("ZAR", "R");
}

function renderCart() {
  if (!cartList || !totalAmount) return;

  const items = isCatalogPage
    ? productCart.map((item) => ({
        name: `${item.name} x${item.qty}`,
        price: item.price * item.qty,
        note: item.note || `Unit price ${formatPrice(item.price)}`,
      }))
    : serviceCart;

  if (!items.length) {
    cartList.innerHTML = '<div class="cart-empty">Your beauty checkout is waiting.</div>';
  } else {
    cartList.innerHTML = items
      .map(
        (item, index) => `
          <div class="cart-row">
            <div>
              <strong>${escapeHTML(item.name)}</strong>
              <small>${escapeHTML(item.note || "Ready to confirm on WhatsApp")}</small>
            </div>
            <span>${formatPrice(item.price)}</span>
            <button class="remove-button" type="button" aria-label="Remove ${item.name}" data-remove="${index}">x</button>
          </div>
        `,
      )
      .join("");
  }

  const total = items.reduce((sum, item) => sum + item.price, 0);
  totalAmount.textContent = formatTotal(total);
}

function renderProductCart() {
  const quantity = productCart.reduce((sum, item) => sum + item.qty, 0);
  const total = productCart.reduce((sum, item) => sum + item.price * item.qty, 0);

  if (productCartCount) productCartCount.textContent = quantity;
  if (drawerCartTotal) drawerCartTotal.textContent = formatTotal(total);

  if (drawerCartList) {
    drawerCartList.innerHTML = productCart.length
      ? productCart
          .map(
            (item, index) => `
              <div class="drawer-cart-row">
                <div>
                  <strong>${escapeHTML(item.name)}</strong>
                  <small>${item.price ? `${formatPrice(item.price)} each` : "Price to confirm"}</small>
                </div>
                <div class="drawer-quantity" aria-label="Quantity for ${escapeHTML(item.name)}">
                  <button type="button" aria-label="Decrease ${escapeHTML(item.name)} quantity" data-cart-step="${index}" data-step="down">-</button>
                  <strong>${item.qty}</strong>
                  <button type="button" aria-label="Increase ${escapeHTML(item.name)} quantity" data-cart-step="${index}" data-step="up">+</button>
                </div>
                <button class="drawer-remove" type="button" aria-label="Remove ${escapeHTML(item.name)}" data-cart-remove="${index}">x</button>
              </div>
            `,
          )
          .join("")
      : '<div class="drawer-empty">Your product cart is empty.</div>';
  }

  renderCart();
}

function renderStore() {
  if (!storeGrid) return;

  const list = isCatalogPage ? products : products.slice(0, 6);

  storeGrid.innerHTML = list
    .map(
      (product) => `
        <button class="product-card" type="button" data-product="${product.id}">
          <div class="product-visual" aria-hidden="true"></div>
          <div class="product-info">
            <strong>${product.name}</strong>
            <small>${product.category}</small>
            <span>${formatPrice(product.price)}</span>
          </div>
        </button>
      `,
    )
    .join("");
}

function addServiceItem(item, shouldScroll = true) {
  serviceCart.push(item);
  renderCart();
  const checkoutSection = document.querySelector("#checkout");
  if (shouldScroll && checkoutSection) {
    checkoutSection.scrollIntoView({ behavior: "smooth", block: "start" });
  }
}

function addProductToCart(product, quantity = 1, note = "") {
  const existing = productCart.find((item) => item.id === product.id && !product.id.startsWith("custom-"));

  if (existing) {
    existing.qty += quantity;
  } else {
    productCart.push({
      id: product.id,
      name: product.name,
      category: product.category || "Beauty",
      price: product.price || 0,
      tone: product.tone || "pink",
      qty: quantity,
      note,
    });
  }

  saveProductCart();
  renderProductCart();
}

function updateProductQuantity(index, change) {
  const item = productCart[index];
  if (!item) return;

  item.qty = Math.max(0, Math.min(20, item.qty + change));
  if (!item.qty) productCart.splice(index, 1);
  saveProductCart();
  renderProductCart();
}

function openProductCart() {
  if (!cartDrawer) return;
  header?.classList.remove("open");
  document.body.classList.remove("menu-open");
  navToggle?.setAttribute("aria-expanded", "false");
  cartDrawer.classList.add("open");
  cartBackdrop?.classList.add("open");
  cartDrawer.setAttribute("aria-hidden", "false");
  productCartButton?.setAttribute("aria-expanded", "true");
  document.body.classList.add("cart-open");
  cartClose?.focus();
}

function closeProductCart() {
  if (!cartDrawer) return;
  cartDrawer.classList.remove("open");
  cartBackdrop?.classList.remove("open");
  cartDrawer.setAttribute("aria-hidden", "true");
  productCartButton?.setAttribute("aria-expanded", "false");
  document.body.classList.remove("cart-open");
}

function productLine(product, qty) {
  return {
    name: `${product.name} x${qty}`,
    price: product.price * qty,
    note: product.price ? `Unit price ${formatPrice(product.price)}` : "Quote required",
  };
}

function openProductModal(product) {
  if (!productModal) return;

  activeProduct = product;
  activeQty = 1;
  productModalCard.dataset.tone = product.tone;
  modalVisual.dataset.tone = product.tone;
  modalCategory.textContent = product.category;
  modalTitle.textContent = product.name;
  modalDescription.textContent = product.description;
  modalPrice.textContent = formatPrice(product.price);
  modalQty.textContent = activeQty;
  productModal.classList.add("open");
  productModal.setAttribute("aria-hidden", "false");
  document.body.classList.add("modal-open");
  modalClose.focus();
}

function closeProductModal() {
  if (!productModal) return;

  productModal.classList.remove("open");
  productModal.setAttribute("aria-hidden", "true");
  document.body.classList.remove("modal-open");
  activeProduct = null;
}

function updateModalQty(nextQty) {
  activeQty = Math.max(1, Math.min(20, nextQty));
  modalQty.textContent = activeQty;
}

function buildWhatsAppMessage() {
  const name = document.querySelector("#clientName")?.value.trim() || "";
  const location = document.querySelector("#clientLocation")?.value.trim() || "";
  const date = document.querySelector("#clientDate")?.value || "";
  const time = document.querySelector("#clientTime")?.value || "";
  const notes = document.querySelector("#clientNotes")?.value.trim() || "";
  const selectedItems = isCatalogPage
    ? productCart.map((item) => ({
        name: `${item.name} x${item.qty}`,
        price: item.price * item.qty,
        note: item.note || `Unit price ${formatPrice(item.price)}`,
      }))
    : serviceCart;
  const total = selectedItems.reduce((sum, item) => sum + item.price, 0);
  const lines = [
    isCatalogPage
      ? "Hello The BirthOfBeauty, I would like to order beauty products."
      : "Hello The BirthOfBeauty, I would like to book a makeup service.",
    "",
    "Selected:",
    ...(selectedItems.length
      ? selectedItems.map((item) => `- ${item.name}: ${formatPrice(item.price)}${item.note ? ` (${item.note})` : ""}`)
      : [isCatalogPage ? "- I would like assistance choosing products." : "- I would like assistance choosing a makeup service."]),
    "",
    `Estimated total: ${formatTotal(total)}`,
    name ? `Name: ${name}` : "",
    location ? `Location: ${location}` : "",
    date ? `Preferred date: ${date}` : "",
    time ? `Preferred time: ${time}` : "",
    notes ? `Notes: ${notes}` : "",
  ].filter(Boolean);

  return lines.join("\n");
}

function openWhatsApp(message) {
  const encoded = encodeURIComponent(message);
  window.open(`https://wa.me/${BUSINESS_WHATSAPP_NUMBER}?text=${encoded}`, "_blank", "noopener,noreferrer");
}

function runTypewriter() {
  if (!typewriter) return;

  let wordIndex = 0;
  let charIndex = 0;
  let deleting = false;

  window.setInterval(() => {
    const word = typewriterWords[wordIndex];
    charIndex += deleting ? -1 : 1;
    typewriter.textContent = word.slice(0, charIndex);

    if (!deleting && charIndex === word.length) {
      deleting = true;
      return;
    }

    if (deleting && charIndex === 0) {
      deleting = false;
      wordIndex = (wordIndex + 1) % typewriterWords.length;
    }
  }, deleting ? 72 : 92);
}

function setupMotion() {
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.18 },
  );

  document.querySelectorAll(".reveal").forEach((item) => revealObserver.observe(item));

  let ticking = false;
  const parallaxItems = [...document.querySelectorAll("[data-parallax]")];
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function updateParallax() {
    if (reduceMotion) {
      parallaxItems.forEach((item) => item.style.setProperty("--parallax-y", "0px"));
      ticking = false;
      return;
    }

    const viewportMid = window.innerHeight / 2;
    parallaxItems.forEach((item) => {
      const speed = Number(item.dataset.parallax || 0);
      const max = item.dataset.parallaxMax ? Number(item.dataset.parallaxMax) : Infinity;
      const rect = item.getBoundingClientRect();
      const distance = viewportMid - (rect.top + rect.height / 2);
      const offset = Math.max(-max, Math.min(max, distance * speed));
      item.style.setProperty("--parallax-y", `${Math.round(offset)}px`);
    });
    ticking = false;
  }

  window.addEventListener(
    "scroll",
    () => {
      if (!ticking) {
        window.requestAnimationFrame(updateParallax);
        ticking = true;
      }
    },
    { passive: true },
  );

  updateParallax();
}

if (navToggle && header) {
  navToggle.addEventListener("click", () => {
    const isOpen = header.classList.toggle("open");
    document.body.classList.toggle("menu-open", isOpen);
    navToggle.setAttribute("aria-expanded", String(isOpen));
  });
}

document.querySelectorAll(".site-nav a").forEach((link) => {
  link.addEventListener("click", () => {
    header?.classList.remove("open");
    document.body.classList.remove("menu-open");
    navToggle?.setAttribute("aria-expanded", "false");
  });
});

document.querySelectorAll(".service-card").forEach((card) => {
  card.querySelector(".add-button").addEventListener("click", () => {
    addServiceItem({
      name: card.dataset.item,
      price: Number(card.dataset.price),
    });
  });
});

document.querySelector("#addProduct")?.addEventListener("click", () => {
  const value = productRequest?.value.trim();
  addProductToCart({
    id: `custom-${Date.now()}`,
    name: "Custom product request",
    price: 0,
    category: "Request",
  }, 1, value || "Nationwide delivery inquiry");
  if (productRequest) productRequest.value = "";
  openProductCart();
});

cartList?.addEventListener("click", (event) => {
  const removeButton = event.target.closest("[data-remove]");
  if (!removeButton) return;
  if (isCatalogPage) {
    productCart.splice(Number(removeButton.dataset.remove), 1);
    saveProductCart();
    renderProductCart();
    return;
  }
  serviceCart.splice(Number(removeButton.dataset.remove), 1);
  renderCart();
});

checkoutForm?.addEventListener("submit", (event) => {
  event.preventDefault();
  openWhatsApp(buildWhatsAppMessage());
});

storeGrid?.addEventListener("click", (event) => {
  const card = event.target.closest("[data-product]");
  if (!card) return;
  const product = products.find((item) => item.id === card.dataset.product);
  if (product) openProductModal(product);
});

productModal?.addEventListener("click", (event) => {
  if (event.target === productModal) {
    closeProductModal();
  }
});

modalClose?.addEventListener("click", closeProductModal);

document.querySelectorAll("[data-qty]").forEach((button) => {
  button.addEventListener("click", () => {
    updateModalQty(activeQty + (button.dataset.qty === "up" ? 1 : -1));
  });
});

modalAdd?.addEventListener("click", () => {
  if (!activeProduct) return;
  addProductToCart(activeProduct, activeQty);
  closeProductModal();
  openProductCart();
});

modalBuy?.addEventListener("click", () => {
  if (!activeProduct) return;
  const item = productLine(activeProduct, activeQty);
  openWhatsApp(
    [
      "Hello The BirthOfBeauty, I would like to order this product.",
      "",
      `Product: ${item.name}`,
      `Price: ${formatPrice(item.price)}`,
      `Note: ${item.note}`,
      "",
      "Please confirm availability and nationwide delivery.",
    ].join("\n"),
  );
});

window.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && productModal?.classList.contains("open")) {
    closeProductModal();
  }
  if (event.key === "Escape" && cartDrawer?.classList.contains("open")) {
    closeProductCart();
  }
});

productCartButton?.addEventListener("click", openProductCart);
cartClose?.addEventListener("click", closeProductCart);
cartBackdrop?.addEventListener("click", closeProductCart);

drawerCartList?.addEventListener("click", (event) => {
  const stepButton = event.target.closest("[data-cart-step]");
  const removeButton = event.target.closest("[data-cart-remove]");

  if (stepButton) {
    updateProductQuantity(
      Number(stepButton.dataset.cartStep),
      stepButton.dataset.step === "up" ? 1 : -1,
    );
  }

  if (removeButton) {
    productCart.splice(Number(removeButton.dataset.cartRemove), 1);
    saveProductCart();
    renderProductCart();
  }
});

drawerCheckout?.addEventListener("click", closeProductCart);

renderStore();
renderProductCart();
runTypewriter();
setupMotion();
