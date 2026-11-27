const PRODUCTS = {
  "ps5-1to": { id: "ps5-1to", title: "PlayStation 5 · 1 To", subtitle: "Console avec une manette sans fil", price: 59990, image: "assets/playnova-reference.jpg", kind: "console", badge: "CONSOLE + MANETTE", detail: "Console PlayStation 5 de 1 To accompagnée d’une manette. Version, état et disponibilité à confirmer avant l’ouverture des commandes.", href: "ps5-1to.html" },
  "ps5-gta6": { id: "ps5-gta6", title: "Pack PlayStation 5 · 1 To + GTA VI", subtitle: "Console, une manette et Grand Theft Auto VI", price: 64990, image: "assets/playnova-reference.jpg", kind: "console", badge: "PACK GTA VI", detail: "Console PlayStation 5 de 1 To, une manette et GTA VI. Format du jeu, version, état et disponibilité à confirmer.", href: "ps5-gta6.html" },
  "dualsense": { id: "dualsense", title: "Manette sans fil DualSense", subtitle: "Retour haptique · gâchettes adaptatives", price: 5490, image: "assets/products/controller.jpg", kind: "accessory", badge: "ACCESSOIRE", detail: "Manette sans fil DualSense pour PlayStation 5. Coloris et disponibilité à confirmer.", href: "produit.html?article=dualsense" },
  "charging-station": { id: "charging-station", title: "Station de rechargement DualSense", subtitle: "Rechargez deux manettes simultanément", price: 2490, image: "assets/products/charging-station.jpg", kind: "accessory", badge: "ACCESSOIRE", detail: "Station de recharge pour manettes DualSense. Disponibilité à confirmer.", href: "produit.html?article=charging-station" },
  "vertical-stand": { id: "vertical-stand", title: "Socle vertical PS5", subtitle: "Pour installer la console à la verticale", price: 2490, image: "assets/products/vertical-stand.jpg", kind: "accessory", badge: "ACCESSOIRE", detail: "Socle vertical pour console PlayStation 5. Compatibilité et disponibilité à confirmer.", href: "produit.html?article=vertical-stand" },
  "pulse-elite": { id: "pulse-elite", title: "Casque sans fil PULSE Elite", subtitle: "Audio sans fil pour votre espace de jeu", price: 9990, image: "assets/products/pulse-elite.jpg", kind: "accessory", badge: "AUDIO PS5", detail: "Casque sans fil PULSE Elite pour PlayStation 5. Disponibilité à confirmer.", href: "produit.html?article=pulse-elite" },
  "game-gta6": { id: "game-gta6", title: "Grand Theft Auto VI", subtitle: "Action · aventure en monde ouvert", price: 7490, image: "assets/products/gta-vi.jpg", kind: "game", badge: "NOUVEAUTÉ", detail: "Grand Theft Auto VI sur PlayStation 5. Format physique ou numérique et disponibilité à confirmer.", href: "produit.html?article=game-gta6", genre: "Action & aventure" },
  "game-cod-mw4": { id: "game-cod-mw4", title: "Call of Duty: Modern Warfare 4", subtitle: "Action · tir · multijoueur", price: 6490, image: "assets/products/call-of-duty-mw4.jpg", kind: "game", badge: "RÉCENT", detail: "Call of Duty: Modern Warfare 4 sur PlayStation 5. Format et disponibilité à confirmer.", href: "produit.html?article=game-cod-mw4", genre: "Action & tir" },
  "game-phantom-blade": { id: "game-phantom-blade", title: "Phantom Blade Zero", subtitle: "Action · aventure · combat", price: 6490, image: "assets/products/phantom-blade-zero.jpg", kind: "game", badge: "NOUVEAUTÉ", detail: "Phantom Blade Zero sur PlayStation 5. Format et disponibilité à confirmer.", href: "produit.html?article=game-phantom-blade", genre: "Action & aventure" },
  "game-requiem": { id: "game-requiem", title: "Resident Evil Requiem", subtitle: "Survie · horreur", price: 6490, image: "assets/products/resident-evil-requiem.jpg", kind: "game", badge: "NOUVEAUTÉ", detail: "Resident Evil Requiem sur PlayStation 5. Format et disponibilité à confirmer.", href: "produit.html?article=game-requiem", genre: "Survie & frissons" },
  "game-football-manager": { id: "game-football-manager", title: "Football Manager 27 Console", subtitle: "Gestion · football", price: 5490, image: "assets/products/football-manager-27.jpg", kind: "game", badge: "RÉCENT", detail: "Football Manager 27 Console sur PlayStation 5. Format et disponibilité à confirmer.", href: "produit.html?article=game-football-manager", genre: "Sport & gestion" }
};

const GAME_IDS = ["game-gta6", "game-cod-mw4", "game-phantom-blade", "game-requiem", "game-football-manager"];
const DISCOUNTS = { 2: 0.08, 3: 0.12 };
const RECOMMENDED_PACKS = [
  { title: "Action & aventures", ids: ["game-gta6", "game-phantom-blade"], description: "Deux mondes à explorer, deux styles de combat." },
  { title: "Tirs & grand spectacle", ids: ["game-gta6", "game-cod-mw4"], description: "Un monde ouvert et un FPS pour varier les sessions." },
  { title: "Le trio intense", ids: ["game-gta6", "game-cod-mw4", "game-phantom-blade"], description: "Trois aventures d’action, avec 12 % de remise sur les jeux." }
];
const CART_KEY = "playnova-cart-v1";
const euro = new Intl.NumberFormat("fr-FR", { style: "currency", currency: "EUR" });

function formatMoney(cents) { return euro.format(cents / 100); }
function resolveProduct(id) {
  if (PRODUCTS[id]) return PRODUCTS[id];
  const match = /^pack-(2|3):([a-z0-9,-]+)$/.exec(id);
  if (!match) return null;
  const size = Number(match[1]);
  const gameIds = match[2].split(",");
  if (gameIds.length !== size || new Set(gameIds).size !== size || gameIds.some((gameId) => !GAME_IDS.includes(gameId))) return null;
  const games = gameIds.map((gameId) => PRODUCTS[gameId]);
  const originalPrice = games.reduce((sum, game) => sum + game.price, 0);
  const price = Math.round(originalPrice * (1 - DISCOUNTS[size]) / 10) * 10;
  return { id, title: `Pack ${size} jeux PS5`, subtitle: games.map((game) => game.title).join(" · "), price, originalPrice, savings: originalPrice - price, kind: "bundle", image: games[0].image, games, href: "boutique.html#packs-jeux" };
}
function readCart() {
  try {
    const value = JSON.parse(localStorage.getItem(CART_KEY) || "{}");
    return Object.fromEntries(Object.entries(value).filter(([id, qty]) => resolveProduct(id) && Number.isInteger(qty) && qty > 0).map(([id, qty]) => [id, Math.min(qty, 9)]));
  } catch { return {}; }
}
function saveCart(cart) { localStorage.setItem(CART_KEY, JSON.stringify(cart)); updateCartCount(cart); }
function cartCount(cart = readCart()) { return Object.values(cart).reduce((sum, qty) => sum + qty, 0); }
function updateCartCount(cart = readCart()) {
  document.querySelectorAll("[data-cart-count]").forEach((node) => {
    const count = cartCount(cart);
    node.textContent = String(count);
    node.setAttribute("aria-label", `${count} article${count === 1 ? "" : "s"} dans le panier`);
  });
}
function showToast(message) {
  let toast = document.querySelector(".toast");
  if (!toast) { toast = document.createElement("div"); toast.className = "toast"; toast.setAttribute("role", "status"); toast.setAttribute("aria-live", "polite"); document.body.append(toast); }
  toast.textContent = message;
  toast.classList.add("is-visible");
  window.clearTimeout(showToast.timer);
  showToast.timer = window.setTimeout(() => toast.classList.remove("is-visible"), 2400);
}
function productCard(product) {
  const components = product.kind === "console" ? `<div class="product-component-strip"><span><img src="assets/playnova-reference.jpg" alt="" /><small>PS5 · 1 To</small></span><span><img src="assets/products/controller.jpg" alt="" /><small>Manette</small></span>${product.id === "ps5-gta6" ? `<span><img src="assets/products/gta-vi.jpg" alt="" /><small>GTA VI</small></span>` : ""}</div>` : "";
  return `<article class="product-card"><a class="product-art product-art--${product.kind}" href="${product.href}"><img src="${product.image}" alt="" loading="lazy" /><span class="product-badge">${product.badge}</span></a>${components}<div class="product-card__body"><h3>${product.title}</h3><p>${product.subtitle}</p><div class="product-card__bottom"><div><span class="price">${formatMoney(product.price)}</span><span class="price-note">Prix PlayNova proposé · livraison offerte</span></div><div class="product-card__actions"><a class="button button--small button--secondary" href="${product.href}">Détails</a><button class="button button--small" type="button" data-add-to-cart="${product.id}">Ajouter</button></div></div></div></article>`;
}
function renderProductGrids() {
  document.querySelectorAll("[data-products-grid]").forEach((grid) => {
    const kind = grid.dataset.productsGrid;
    grid.innerHTML = Object.values(PRODUCTS).filter((product) => product.kind === kind).map(productCard).join("");
  });
  document.querySelectorAll("[data-home-products]").forEach((grid) => {
    const ids = grid.dataset.homeProducts.split(",");
    grid.innerHTML = ids.map((id) => PRODUCTS[id]).filter(Boolean).map(productCard).join("");
  });
}
function renderPackRecommendations() {
  const container = document.querySelector("[data-pack-recommendations]");
  if (!container) return;
  container.innerHTML = RECOMMENDED_PACKS.map((recommendation) => {
    const pricing = bundlePrice(recommendation.ids);
    const size = recommendation.ids.length;
    return `<article class="recommendation-card"><div class="recommendation-card__art">${recommendation.ids.map((id) => `<img src="${PRODUCTS[id].image}" alt="" loading="lazy" />`).join("")}</div><div class="recommendation-card__body"><p class="eyebrow">Pack ${size} jeux · −${Math.round(pricing.rate * 100)} %</p><h3>${recommendation.title}</h3><p>${recommendation.description}</p><div class="recommendation-prices"><strong>${formatMoney(pricing.price)}</strong><del>${formatMoney(pricing.original)}</del><span>−${formatMoney(pricing.savings)}</span></div><button class="button button--small button--secondary" type="button" data-pack-preset="${recommendation.ids.join(",")}">Choisir cette sélection</button></div></article>`;
  }).join("");
}
function bundlePrice(gameIds) {
  const original = gameIds.reduce((sum, id) => sum + PRODUCTS[id].price, 0);
  const rate = DISCOUNTS[gameIds.length] || 0;
  const discounted = rate ? Math.round(original * (1 - rate) / 10) * 10 : 0;
  return { original, price: discounted, savings: original - discounted, rate };
}
function renderPackBuilder() {
  const builder = document.querySelector("[data-pack-builder]");
  if (!builder) return;
  const options = builder.querySelector("[data-pack-options]");
  options.innerHTML = GAME_IDS.map((id) => {
    const game = PRODUCTS[id];
    return `<label class="game-choice"><input type="checkbox" value="${id}" /><span class="game-choice__cover"><img src="${game.image}" alt="" loading="lazy" /></span><span class="game-choice__copy"><strong>${game.title}</strong><small>${game.genre} · ${formatMoney(game.price)}</small></span><span class="game-choice__check" aria-hidden="true">✓</span></label>`;
  }).join("");
  updatePackBuilder(builder);
}
function updatePackBuilder(builder, message = "") {
  const size = Number(builder.querySelector('input[name="pack-size"]:checked')?.value || 2);
  const selected = [...builder.querySelectorAll("[data-pack-options] input:checked")].map((input) => input.value);
  builder.querySelectorAll("[data-pack-count]").forEach((node) => { node.textContent = `${selected.length} / ${size} jeux sélectionnés`; });
  const prompt = builder.querySelector("[data-pack-prompt]");
  if (prompt) prompt.textContent = message || (selected.length === size ? "Votre sélection est prête : le prix réduit est calculé ci-dessous." : `Cochez ${size} jeux pour composer votre pack.`);
  const preview = builder.querySelector("[data-pack-preview]");
  if (preview) preview.innerHTML = selected.length ? selected.map((id) => `<div class="pack-preview-item"><img src="${PRODUCTS[id].image}" alt="" /><span>${PRODUCTS[id].title}</span></div>`).join("") : `<p class="pack-preview-empty">Vos jeux choisis apparaîtront ici.</p>`;
  const pricing = selected.length === size ? bundlePrice(selected) : null;
  builder.querySelector("[data-pack-price]").textContent = pricing ? formatMoney(pricing.price) : "— €";
  builder.querySelector("[data-pack-original]").textContent = pricing ? formatMoney(pricing.original) : "— €";
  builder.querySelector("[data-pack-savings]").textContent = pricing ? `Économisez ${formatMoney(pricing.savings)} (${Math.round(pricing.rate * 100)} %)` : `Remise de ${Math.round(DISCOUNTS[size] * 100)} % lorsque le pack est complet`;
  builder.querySelector("[data-pack-add]").disabled = !pricing;
}
function addToCart(id) {
  const product = resolveProduct(id);
  if (!product) return;
  const cart = readCart();
  cart[id] = Math.min((cart[id] || 0) + 1, 9);
  saveCart(cart);
  showToast(`${product.title} ajouté au panier`);
  renderCart();
}
function cartThumb(product) {
  if (product.kind === "bundle") return `<div class="cart-thumb cart-thumb--games" aria-hidden="true">${product.games.map((game) => `<img src="${game.image}" alt="" />`).join("")}</div>`;
  if (product.id === "ps5-gta6") return `<div class="cart-thumb cart-thumb--games" aria-hidden="true"><img src="assets/playnova-reference.jpg" alt="" /><img src="assets/products/gta-vi.jpg" alt="" /></div>`;
  return `<div class="cart-thumb" aria-hidden="true"><img src="${product.image}" alt="" /></div>`;
}
function renderCart() {
  const container = document.querySelector("[data-cart-items]");
  if (!container) return;
  const cart = readCart();
  const entries = Object.entries(cart);
  const empty = document.querySelector("[data-cart-empty]");
  const summary = document.querySelector("[data-cart-summary]");
  if (!entries.length) { container.innerHTML = ""; empty.hidden = false; summary.hidden = true; return; }
  empty.hidden = true;
  summary.hidden = false;
  container.innerHTML = entries.map(([id, qty]) => {
    const product = resolveProduct(id);
    const details = product.kind === "bundle" ? `<p class="cart-bundle-games">${product.games.map((game) => `<span><img src="${game.image}" alt="" />${game.title}</span>`).join("")}</p><p class="cart-saving">Économie du pack : ${formatMoney(product.savings)} sur les prix affichés</p>` : `<p>${product.subtitle}</p>`;
    return `<article class="cart-line">${cartThumb(product)}<div class="cart-line__copy"><a class="cart-line__title" href="${product.href}">${product.title}</a>${details}<button class="text-button" type="button" data-remove="${id}">Supprimer</button></div><label class="quantity-control"><span class="sr-only">Quantité pour ${product.title}</span><button type="button" data-quantity="${id}" data-change="-1" aria-label="Retirer un exemplaire">−</button><output>${qty}</output><button type="button" data-quantity="${id}" data-change="1" aria-label="Ajouter un exemplaire">+</button></label><strong class="cart-line__price">${formatMoney(product.price * qty)}</strong></article>`;
  }).join("");
  const total = entries.reduce((sum, [id, qty]) => sum + resolveProduct(id).price * qty, 0);
  document.querySelector("[data-cart-subtotal]").textContent = formatMoney(total);
  document.querySelector("[data-cart-total]").textContent = formatMoney(total);
}
function renderProductPage() {
  const detail = document.querySelector("[data-product-detail]");
  if (!detail) return;
  const product = PRODUCTS[new URLSearchParams(window.location.search).get("article")];
  if (!product) { detail.innerHTML = `<div class="empty-state"><h1>Article introuvable</h1><a class="button" href="boutique.html">Retour à la boutique</a></div>`; return; }
  detail.innerHTML = `<div class="detail-visual detail-visual--product"><img src="${product.image}" alt="${product.title}" /></div><div class="detail-panel"><p class="eyebrow">PlayNova · ${product.kind === "game" ? "jeu PS5" : "accessoire PS5"}</p><h1>${product.title}</h1><p>${product.detail}</p><div class="detail-price">${formatMoney(product.price)}</div><p>Livraison annoncée gratuite · délai estimé : 7 à 8 jours.</p><button class="button button--wide" type="button" data-add-to-cart="${product.id}">Ajouter au panier</button><p class="small-print">Prix PlayNova proposé. Format, compatibilité, disponibilité et modalités de vente à confirmer avant toute ouverture de commande. Le panier est une prévisualisation locale : aucun paiement n’est activé.</p></div>`;
  document.title = `${product.title} — PlayNova`;
}
document.addEventListener("change", (event) => {
  const builder = event.target.closest("[data-pack-builder]");
  if (!builder) return;
  if (event.target.matches('input[name="pack-size"]')) {
    const size = Number(event.target.value);
    const checked = [...builder.querySelectorAll("[data-pack-options] input:checked")];
    checked.slice(size).forEach((input) => { input.checked = false; });
    updatePackBuilder(builder);
    return;
  }
  if (event.target.matches("[data-pack-options] input")) {
    const size = Number(builder.querySelector('input[name="pack-size"]:checked')?.value || 2);
    const checked = [...builder.querySelectorAll("[data-pack-options] input:checked")];
    if (checked.length > size) { event.target.checked = false; updatePackBuilder(builder, `Le pack contient ${size} jeux : décochez un titre avant d’en choisir un autre.`); return; }
    updatePackBuilder(builder);
  }
});
document.addEventListener("click", (event) => {
  const preset = event.target.closest("[data-pack-preset]");
  if (preset) {
    const builder = document.querySelector("[data-pack-builder]");
    const ids = preset.dataset.packPreset.split(",");
    const sizeChoice = builder.querySelector(`input[name="pack-size"][value="${ids.length}"]`);
    if (sizeChoice) sizeChoice.checked = true;
    builder.querySelectorAll("[data-pack-options] input").forEach((input) => { input.checked = ids.includes(input.value); });
    updatePackBuilder(builder);
    builder.scrollIntoView({ behavior: "smooth", block: "start" });
    builder.querySelector("[data-pack-add]").focus({ preventScroll: true });
    return;
  }
  const addPack = event.target.closest("[data-pack-add]");
  if (addPack) {
    const builder = addPack.closest("[data-pack-builder]");
    const ids = [...builder.querySelectorAll("[data-pack-options] input:checked")].map((input) => input.value).sort();
    const size = Number(builder.querySelector('input[name="pack-size"]:checked')?.value || 2);
    if (ids.length !== size) return;
    addToCart(`pack-${size}:${ids.join(",")}`);
    return;
  }
  const addButton = event.target.closest("[data-add-to-cart]");
  if (addButton) { addToCart(addButton.dataset.addToCart); return; }
  const removeButton = event.target.closest("[data-remove]");
  if (removeButton) { const cart = readCart(); delete cart[removeButton.dataset.remove]; saveCart(cart); renderCart(); return; }
  const quantityButton = event.target.closest("[data-quantity]");
  if (quantityButton) {
    const cart = readCart();
    const id = quantityButton.dataset.quantity;
    cart[id] = (cart[id] || 0) + Number(quantityButton.dataset.change);
    if (cart[id] <= 0) delete cart[id]; else cart[id] = Math.min(cart[id], 9);
    saveCart(cart); renderCart();
  }
});
renderProductGrids();
renderPackRecommendations();
renderPackBuilder();
renderProductPage();
updateCartCount();
renderCart();
