// Behaviour shared by every page except the welcome page: access guard, greeting, toast message,
// photo fallback and the cart drawer. The markup (header, drawer, templates) is written in each
// page's HTML; this file only fills it in and wires up the buttons.
const $ = s => document.querySelector(s);
const egp = n => n + " EGP";
const customer = getCustomerName();

// ---------- toast ----------
function toast(msg) {
  const t = $("#toast"); t.textContent = msg; t.classList.add("show");
  clearTimeout(toast.t); toast.t = setTimeout(() => t.classList.remove("show"), 1800);
}

// ---------- small DOM helpers ----------
// Clone a <template> from the page's HTML and fill its [data-field] elements with plain text.
function cloneTemplate(id, fields) {
  const node = document.getElementById(id).content.firstElementChild.cloneNode(true);
  for (const [name, text] of Object.entries(fields)) node.querySelector(`[data-field="${name}"]`).textContent = text;
  return node;
}
// A missing photo is simply removed, so the name placed behind it shows on the gradient instead.
function setupImageFallbacks() {
  document.querySelectorAll(".img img").forEach(img => {
    img.addEventListener("error", () => img.remove());
    if (img.complete && img.naturalWidth === 0) img.remove();
  });
}

// ---------- cart changes ----------
// Pages call watchCart(fn): fn runs now and again after every cart change (drawer, menu, extras).
const cartWatchers = [];
function watchCart(fn) { cartWatchers.push(fn); fn(); }
function refreshCart() { renderDrawer(); cartWatchers.forEach(fn => fn()); }

// ---------- cart drawer ----------
function renderDrawer() {
  const cart = getCart();
  $("#cnt").textContent = cartCount(cart);
  const list = $("#drawerLines");
  list.textContent = "";
  cart.forEach(i => {
    const line = cloneTemplate("cartLineTemplate", { name: i.name, options: describeItem(i), unit: egp(i.unit) + " each", qty: i.qty });
    line.dataset.key = i.key;
    list.append(line);
  });
  $("#drawerSubtotal").textContent = egp(cartSubtotal(cart));
  document.querySelectorAll("#drawer [data-when=filled]").forEach(el => el.hidden = !cart.length);
  document.querySelectorAll("#drawer [data-when=empty]").forEach(el => el.hidden = !!cart.length);
}
function wireDrawer() {
  const open = v => { $("#drawer").classList.toggle("open", v); $("#scrim").classList.toggle("open", v); };
  $("#cartBtn").addEventListener("click", () => open(true));
  $("#scrim").addEventListener("click", () => open(false));
  $("#drawer").addEventListener("click", e => {
    const btn = e.target.closest("button");
    if (!btn) return;
    if (btn.id === "closeCart") { open(false); return; }
    const line = btn.closest(".line");
    if (!line) return;
    const key = line.dataset.key;
    if (btn.dataset.action === "dec") { changeQty(key, -1); refreshCart(); }
    if (btn.dataset.action === "inc") { changeQty(key, 1); refreshCart(); }
    if (btn.dataset.action === "remove") { removeItem(key); refreshCart(); toast("Item removed"); }
  });
  refreshCart();
}

// ---------- page start-up ----------
// Every page script begins with: if (!initPage()) return;
// No saved name -> send the visitor to the welcome page. Otherwise greet them and set up the shared parts.
function initPage() {
  if (!customer) { location.replace("index.html"); return false; }
  document.querySelectorAll("[data-customer-name]").forEach(el => el.textContent = customer);
  setupImageFallbacks();
  wireDrawer();
  return true;
}
