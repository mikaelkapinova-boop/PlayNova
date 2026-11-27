const PRODUCTS = {
  "ps5-1to": { id: "ps5-1to", title: "PlayStation 5 · 1 To", subtitle: "Console avec une manette sans fil", price: 59990, image: "assets/playnova-reference.jpg", kind: "console", badge: "CONSOLE + MANETTE", detail: "Console PlayStation 5 de 1 To accompagnée d’une manette. Version, état et disponibilité à confirmer avant l’ouverture des commandes.", href: "ps5-1to.html" },
  "ps5-gta6": { id: "ps5-gta6", title: "Pack PlayStation 5 · 1 To + GTA VI", subtitle: "Console, une manette et Grand Theft Auto VI", price: 64990, image: "assets/playnova-reference.jpg", kind: "console", badge: "PACK GTA VI", detail: "Console PlayStation 5 de 1 To, une manette et GTA VI. Format du jeu, version, état et disponibilité à confirmer.", href: "ps5-gta6.html" },
  "dualsense": { id: "dualsense", title: "Manette sans fil DualSense", subtitle: "Retour haptique · gâchettes adaptatives", price: 5490, image: "assets/products/controller-full.jpg", kind: "accessory", badge: "À L’UNITÉ", detail: "Une manette sans fil DualSense pour PlayStation 5. Coloris et disponibilité à confirmer.", href: "produit.html?article=dualsense" },
  "dualsense-2pack": { id: "dualsense-2pack", title: "Pack de 2 manettes DualSense", subtitle: "Deux manettes sans fil pour jouer à plusieurs", price: 9990, image: "assets/products/controller-full.jpg", kind: "accessory", badge: "PACK · 2 MANETTES", detail: "Deux manettes sans fil DualSense pour PlayStation 5. Le pack coûte 9,90 € de moins que deux manettes vendues à l’unité. Coloris et disponibilité à confirmer.", href: "produit.html?article=dualsense-2pack" },
  "charging-station": { id: "charging-station", title: "Station de rechargement DualSense", subtitle: "Rechargez deux manettes simultanément", price: 2490, image: "assets/products/charging-station.jpg", kind: "accessory", badge: "ACCESSOIRE", detail: "Station de recharge pour manettes DualSense. Disponibilité à confirmer.", href: "produit.html?article=charging-station" },
  "vertical-stand": { id: "vertical-stand", title: "Socle vertical PS5", subtitle: "Pour installer la console à la verticale", price: 2490, image: "assets/products/vertical-stand.jpg", kind: "accessory", badge: "ACCESSOIRE", detail: "Socle vertical pour console PlayStation 5. Compatibilité et disponibilité à confirmer.", href: "produit.html?article=vertical-stand" },
  "pulse-elite": { id: "pulse-elite", title: "Casque sans fil PULSE Elite", subtitle: "Audio sans fil pour votre espace de jeu", price: 9990, image: "assets/products/pulse-elite.jpg", kind: "accessory", badge: "AUDIO PS5", detail: "Casque sans fil PULSE Elite pour PlayStation 5. Disponibilité à confirmer.", href: "produit.html?article=pulse-elite" },
  "game-gta6": { id: "game-gta6", title: "Grand Theft Auto VI", subtitle: "Action · aventure en monde ouvert", price: 7490, image: "assets/products/gta-vi.jpg", kind: "game", badge: "NOUVEAUTÉ", detail: "Grand Theft Auto VI sur PlayStation 5. Format physique ou numérique et disponibilité à confirmer.", href: "produit.html?article=game-gta6", genre: "Action & aventure" },
  "game-cod-mw4": { id: "game-cod-mw4", title: "Call of Duty: Modern Warfare 4", subtitle: "Action · tir · multijoueur", price: 6490, image: "assets/products/call-of-duty-mw4.jpg", kind: "game", badge: "RÉCENT", detail: "Call of Duty: Modern Warfare 4 sur PlayStation 5. Format et disponibilité à confirmer.", href: "produit.html?article=game-cod-mw4", genre: "Action & tir" },
  "game-phantom-blade": { id: "game-phantom-blade", title: "Phantom Blade Zero", subtitle: "Action · aventure · combat", price: 6490, image: "assets/products/phantom-blade-zero.jpg", kind: "game", badge: "NOUVEAUTÉ", detail: "Phantom Blade Zero sur PlayStation 5. Format et disponibilité à confirmer.", href: "produit.html?article=game-phantom-blade", genre: "Action & aventure" },
  "game-requiem": { id: "game-requiem", title: "Resident Evil Requiem", subtitle: "Survie · horreur", price: 6490, image: "assets/products/resident-evil-requiem.jpg", kind: "game", badge: "NOUVEAUTÉ", detail: "Resident Evil Requiem sur PlayStation 5. Format et disponibilité à confirmer.", href: "produit.html?article=game-requiem", genre: "Survie & frissons" },
  "game-football-manager": { id: "game-football-manager", title: "Football Manager 27 Console", subtitle: "Gestion · football", price: 5490, image: "assets/products/football-manager-27.jpg", kind: "game", badge: "RÉCENT", detail: "Football Manager 27 Console sur PlayStation 5. Format et disponibilité à confirmer.", href: "produit.html?article=game-football-manager", genre: "Sport & gestion" },
  "game-ea-fc27": { id: "game-ea-fc27", title: "EA SPORTS FC 27", subtitle: "Football · matchs et carrière", price: 5990, image: "assets/products/ea-sports-fc-27.jpg", kind: "game", badge: "FOOTBALL", detail: "EA SPORTS FC 27 sur PlayStation 5. Format et disponibilité à confirmer.", href: "produit.html?article=game-ea-fc27", genre: "Sport & football" },
  "game-wolverine": { id: "game-wolverine", title: "Marvel's Wolverine", subtitle: "Action · aventure · super-héros", price: 6990, image: "assets/products/marvel-wolverine.jpg", kind: "game", badge: "ACTION", detail: "Marvel's Wolverine sur PlayStation 5. Format et disponibilité à confirmer.", href: "produit.html?article=game-wolverine", genre: "Action & aventure" },
  "game-007-first-light": { id: "game-007-first-light", title: "007 First Light", subtitle: "Action · espionnage", price: 5990, image: "assets/products/007-first-light.jpg", kind: "game", badge: "ESPIONNAGE", detail: "007 First Light sur PlayStation 5. Format et disponibilité à confirmer.", href: "produit.html?article=game-007-first-light", genre: "Action & aventure" },
  "game-ghost-yotei": { id: "game-ghost-yotei", title: "Ghost of Yōtei", subtitle: "Action · aventure au Japon", price: 6990, image: "assets/products/ghost-of-yotei.jpg", kind: "game", badge: "AVENTURE", detail: "Ghost of Yōtei sur PlayStation 5. Format et disponibilité à confirmer.", href: "produit.html?article=game-ghost-yotei", genre: "Action & aventure" },
  "game-nba-2k27": { id: "game-nba-2k27", title: "NBA 2K27", subtitle: "Basket · Ma CARRIÈRE · MyTEAM", price: 5990, image: "assets/products/nba-2k27.jpg", kind: "game", badge: "SPORT", detail: "NBA 2K27 sur PlayStation 5. Format et disponibilité à confirmer.", href: "produit.html?article=game-nba-2k27", genre: "Sport & basket" }
};

const GAME_IDS = ["game-gta6", "game-cod-mw4", "game-phantom-blade", "game-requiem", "game-football-manager", "game-ea-fc27", "game-wolverine", "game-007-first-light", "game-ghost-yotei", "game-nba-2k27"];
const PACK_PRICES = { 2: 10990, 3: 15990 };
const PACK_GAME_EXAMPLES = { 2: ["game-gta6", "game-phantom-blade"], 3: ["game-gta6", "game-wolverine", "game-ea-fc27"] };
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
  const price = PACK_PRICES[size];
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
  const consoleArt = `<a class="product-art product-art--bundle ${product.id === "ps5-gta6" ? "product-art--bundle-gta" : "product-art--bundle-console"}" href="${product.href}"><span class="product-badge">${product.badge}</span><div class="bundle-cover__items"><figure class="bundle-cover__item bundle-cover__item--console"><img src="assets/products/ps5-console-crop.svg" alt="" loading="lazy" /><figcaption>PS5 · 1 To</figcaption></figure><span class="bundle-cover__plus">+</span><figure class="bundle-cover__item bundle-cover__item--controller"><img src="assets/products/controller-full.jpg" alt="" loading="lazy" /><figcaption>Manette DualSense</figcaption></figure>${product.id === "ps5-gta6" ? `<span class="bundle-cover__plus bundle-cover__plus--second">+</span><figure class="bundle-cover__item bundle-cover__item--game"><img src="assets/products/gta-vi.jpg" alt="" loading="lazy" /><figcaption>GTA VI</figcaption></figure>` : ""}</div><span class="bundle-cover__caption">${product.id === "ps5-gta6" ? "LE PACK COMPLET POUR JOUER" : "LE PACK POUR BIEN DÉMARRER"}</span></a>`;
  const controllerPackArt = `<a class="product-art product-art--controller-bundle" href="${product.href}"><span class="product-badge">${product.badge}</span><div class="controller-pair-cover"><figure><img src="assets/products/controller-full.jpg" alt="" loading="lazy" /><figcaption>Manette 1</figcaption></figure><span class="bundle-cover__plus">+</span><figure><img src="assets/products/controller-full.jpg" alt="" loading="lazy" /><figcaption>Manette 2</figcaption></figure></div><span class="bundle-cover__caption">DEUX MANETTES · PLUS DE PARTIES À DEUX</span></a>`;
  const art = product.kind === "console" ? consoleArt : product.id === "dualsense-2pack" ? controllerPackArt : `<a class="product-art product-art--${product.kind}" href="${product.href}"><img src="${product.image}" alt="" loading="lazy" /><span class="product-badge">${product.badge}</span></a>`;
  const priceNote = product.id === "dualsense-2pack" ? "Deux manettes · économisez 9,90 €" : "Prix PlayNova proposé · livraison offerte";
  return `<article class="product-card">${art}<div class="product-card__body"><h3>${product.title}</h3><p>${product.subtitle}</p><div class="product-card__bottom"><div><span class="price">${formatMoney(product.price)}</span><span class="price-note">${priceNote}</span></div><div class="product-card__actions"><a class="button button--small button--secondary" href="${product.href}">Détails</a><button class="button button--small" type="button" data-add-to-cart="${product.id}">Ajouter</button></div></div></div></article>`;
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
function renderPackOffers() {
  const container = document.querySelector("[data-pack-offers]");
  if (!container) return;
  container.innerHTML = [2, 3].map((size) => `<article class="game-pack-offer game-pack-offer--${size}"><div class="game-pack-cover game-pack-cover--${size}" aria-label="Exemples de jaquettes pour votre pack personnalisable de ${size} jeux"><div class="game-pack-cover__art">${PACK_GAME_EXAMPLES[size].map((id) => `<figure><img src="${PRODUCTS[id].image}" alt="" loading="lazy" /></figure>`).join("")}</div><div class="game-pack-cover__caption"><strong>${size} JEUX</strong><span>VOTRE CHOIX</span></div></div><div class="game-pack-offer__body"><p class="eyebrow">OFFRE PACK · ${size} JEUX</p><h3>Pack ${size} jeux PS5</h3><p>Choisissez librement ${size} titres parmi la sélection. Le prix du pack reste fixe.</p><strong class="game-pack-offer__price">${formatMoney(PACK_PRICES[size])}</strong><button class="button button--small" type="button" data-pack-select-size="${size}">Choisir mes ${size} jeux <span aria-hidden="true">→</span></button></div></article>`).join("");
}
function bundlePrice(gameIds) {
  const original = gameIds.reduce((sum, id) => sum + PRODUCTS[id].price, 0);
  const price = PACK_PRICES[gameIds.length];
  return { original, price, savings: original - price };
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
  builder.querySelector("[data-pack-price]").textContent = formatMoney(PACK_PRICES[size]);
  builder.querySelector("[data-pack-original]").textContent = pricing ? formatMoney(pricing.original) : "— €";
  builder.querySelector("[data-pack-savings]").textContent = pricing ? `Votre économie : ${formatMoney(pricing.savings)} sur les prix à l’unité` : `Prix fixe du pack : ${formatMoney(PACK_PRICES[size])}`;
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
  if (product.kind === "console") return `<div class="cart-thumb cart-thumb--components" aria-hidden="true"><img src="assets/products/ps5-console-crop.svg" alt="" /><img src="assets/products/controller-full.jpg" alt="" />${product.id === "ps5-gta6" ? `<img src="assets/products/gta-vi.jpg" alt="" />` : ""}</div>`;
  if (product.id === "dualsense-2pack") return `<div class="cart-thumb cart-thumb--controllers" aria-hidden="true"><img src="assets/products/controller-full.jpg" alt="" /><img src="assets/products/controller-full.jpg" alt="" /></div>`;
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
    const details = product.kind === "bundle" ? `<p class="cart-bundle-games">${product.games.map((game) => `<span><img src="${game.image}" alt="" />${game.title}</span>`).join("")}</p><p class="cart-saving">Économie du pack : ${formatMoney(product.savings)} sur les prix affichés</p>` : product.id === "dualsense-2pack" ? `<p>${product.subtitle}</p><p class="cart-saving">Économie du pack : ${formatMoney(PRODUCTS.dualsense.price * 2 - product.price)}</p>` : `<p>${product.subtitle}</p>`;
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
  const productVisual = product.id === "dualsense-2pack" ? `<div class="detail-visual detail-visual--product"><div class="controller-pair-cover controller-pair-cover--detail"><figure><img src="assets/products/controller-full.jpg" alt="Première manette sans fil DualSense" /><figcaption>Manette 1</figcaption></figure><span class="bundle-cover__plus">+</span><figure><img src="assets/products/controller-full.jpg" alt="Deuxième manette sans fil DualSense" /><figcaption>Manette 2</figcaption></figure></div></div>` : `<div class="detail-visual detail-visual--product"><img src="${product.image}" alt="${product.title}" /></div>`;
  detail.innerHTML = `${productVisual}<div class="detail-panel"><p class="eyebrow">PlayNova · ${product.kind === "game" ? "jeu PS5" : "accessoire PS5"}</p><h1>${product.title}</h1><p>${product.detail}</p><div class="detail-price">${formatMoney(product.price)}</div><p>Livraison annoncée gratuite · délai estimé : 7 à 8 jours.</p><button class="button button--wide" type="button" data-add-to-cart="${product.id}">Ajouter au panier</button><p class="small-print">Prix PlayNova proposé. Format, compatibilité, disponibilité et modalités de vente à confirmer avant toute ouverture de commande. Le panier est une prévisualisation locale : aucun paiement n’est activé.</p></div>`;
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
  const packChoice = event.target.closest("[data-pack-select-size]");
  if (packChoice) {
    const builder = document.querySelector("[data-pack-builder]");
    const size = Number(packChoice.dataset.packSelectSize);
    const sizeChoice = builder.querySelector(`input[name="pack-size"][value="${size}"]`);
    if (sizeChoice) sizeChoice.checked = true;
    const selected = [...builder.querySelectorAll("[data-pack-options] input:checked")];
    selected.slice(size).forEach((input) => { input.checked = false; });
    updatePackBuilder(builder);
    builder.scrollIntoView({ behavior: "smooth", block: "start" });
    builder.querySelector("[data-pack-options] input").focus({ preventScroll: true });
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
renderPackOffers();
renderPackBuilder();
renderProductPage();
updateCartCount();
renderCart();
