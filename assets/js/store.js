const PRODUCTS = {
  "ps5-1to": {
    id: "ps5-1to",
    title: "PlayStation 5 · 1 To",
    subtitle: "Console avec une manette sans fil",
    price: 59990,
    detail: "Console PlayStation 5 de 1 To accompagnée d’une manette. La version exacte de la console et l’état du produit sont à confirmer par le vendeur avant l’ouverture des commandes."
  },
  "ps5-gta6": {
    id: "ps5-gta6",
    title: "Pack PlayStation 5 · 1 To + GTA VI",
    subtitle: "Console, une manette et Grand Theft Auto VI",
    price: 64990,
    detail: "Console PlayStation 5 de 1 To, une manette et GTA VI. Le format du jeu (physique ou numérique) et la version exacte de la console sont à confirmer avant l’ouverture des commandes."
  }
};

const CART_KEY = "playnova-cart-v1";
const euro = new Intl.NumberFormat("fr-FR", { style: "currency", currency: "EUR" });

function readCart() {
  try {
    const value = JSON.parse(localStorage.getItem(CART_KEY) || "{}");
    return Object.fromEntries(Object.entries(value).filter(([id, qty]) => PRODUCTS[id] && Number.isInteger(qty) && qty > 0).map(([id, qty]) => [id, Math.min(qty, 9)]));
  } catch {
    return {};
  }
}

function saveCart(cart) {
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
  updateCartCount(cart);
}

function cartCount(cart = readCart()) {
  return Object.values(cart).reduce((sum, qty) => sum + qty, 0);
}

function updateCartCount(cart = readCart()) {
  document.querySelectorAll("[data-cart-count]").forEach((node) => {
    node.textContent = String(cartCount(cart));
    node.setAttribute("aria-label", `${cartCount(cart)} article${cartCount(cart) === 1 ? "" : "s"} dans le panier`);
  });
}

function showToast(message) {
  let toast = document.querySelector(".toast");
  if (!toast) {
    toast = document.createElement("div");
    toast.className = "toast";
    toast.setAttribute("role", "status");
    toast.setAttribute("aria-live", "polite");
    document.body.append(toast);
  }
  toast.textContent = message;
  toast.classList.add("is-visible");
  window.clearTimeout(showToast.timer);
  showToast.timer = window.setTimeout(() => toast.classList.remove("is-visible"), 2400);
}

function formatMoney(cents) {
  return euro.format(cents / 100);
}

function renderCart() {
  const container = document.querySelector("[data-cart-items]");
  if (!container) return;

  const cart = readCart();
  const entries = Object.entries(cart);
  const empty = document.querySelector("[data-cart-empty]");
  const summary = document.querySelector("[data-cart-summary]");
  const subtotalNode = document.querySelector("[data-cart-subtotal]");
  const totalNode = document.querySelector("[data-cart-total]");

  if (entries.length === 0) {
    container.innerHTML = "";
    empty.hidden = false;
    summary.hidden = true;
    return;
  }

  empty.hidden = true;
  summary.hidden = false;
  container.innerHTML = entries.map(([id, qty]) => {
    const product = PRODUCTS[id];
    return `
      <article class="cart-line">
        <div class="cart-thumb" aria-hidden="true"><img src="assets/playnova-reference.jpg" alt="" /></div>
        <div class="cart-line__copy">
          <a class="cart-line__title" href="${id === "ps5-1to" ? "ps5-1to.html" : "ps5-gta6.html"}">${product.title}</a>
          <p>${product.subtitle}</p>
          <button class="text-button" type="button" data-remove="${id}">Supprimer</button>
        </div>
        <label class="quantity-control">
          <span class="sr-only">Quantité pour ${product.title}</span>
          <button type="button" data-quantity="${id}" data-change="-1" aria-label="Retirer un exemplaire">−</button>
          <output>${qty}</output>
          <button type="button" data-quantity="${id}" data-change="1" aria-label="Ajouter un exemplaire">+</button>
        </label>
        <strong class="cart-line__price">${formatMoney(product.price * qty)}</strong>
      </article>`;
  }).join("");

  const subtotal = entries.reduce((sum, [id, qty]) => sum + PRODUCTS[id].price * qty, 0);
  subtotalNode.textContent = formatMoney(subtotal);
  totalNode.textContent = formatMoney(subtotal);
}

document.addEventListener("click", (event) => {
  const addButton = event.target.closest("[data-add-to-cart]");
  if (addButton) {
    const id = addButton.dataset.addToCart;
    if (!PRODUCTS[id]) return;
    const cart = readCart();
    cart[id] = Math.min((cart[id] || 0) + 1, 9);
    saveCart(cart);
    showToast(`${PRODUCTS[id].title} ajouté au panier`);
  }

  const removeButton = event.target.closest("[data-remove]");
  if (removeButton) {
    const cart = readCart();
    delete cart[removeButton.dataset.remove];
    saveCart(cart);
    renderCart();
  }

  const quantityButton = event.target.closest("[data-quantity]");
  if (quantityButton) {
    const cart = readCart();
    const id = quantityButton.dataset.quantity;
    cart[id] = (cart[id] || 0) + Number(quantityButton.dataset.change);
    if (cart[id] <= 0) delete cart[id];
    else cart[id] = Math.min(cart[id], 9);
    saveCart(cart);
    renderCart();
  }
});

updateCartCount();
renderCart();
