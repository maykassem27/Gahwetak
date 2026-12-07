// Cart logic and price calculations only (no HTML, no DOM). The cart is an array saved in Local Storage.
// Each item: { key, id, name, base, unit, qty, sugar, milk, extras[] }
const CART_KEY = "gahwetak_cart";
const EXTRA_PRICE = 10;   // EGP per paid extra (shot, vanilla, caramel, whipped cream)
const DELIVERY_FEE = 20;  // demo fee only

function getCart() {
  try { return JSON.parse(localStorage.getItem(CART_KEY)) || []; }
  catch (e) { return []; }
}
function saveCart(cart) { localStorage.setItem(CART_KEY, JSON.stringify(cart)); }
function clearCart() { localStorage.removeItem(CART_KEY); }

// Same drink + same options = same key (quantity goes up); different options = separate line.
function cartKey(id, opts = {}) {
  return [id, opts.sugar || "", opts.milk || "", (opts.extras || []).join("+")].join("|");
}
// Companion items (pastries, sandwich) have no options, so their key is the id plus three separators.
function companionKey(id) { return cartKey(id); }

// product = { id, name, price }
function addToCart(product, opts = {}) {
  const extras = opts.extras || [];
  const key = cartKey(product.id, opts);
  const unit = product.price + extras.length * EXTRA_PRICE; // base + 10 per extra
  const cart = getCart();
  const found = cart.find(i => i.key === key);
  if (found) found.qty++;
  else cart.push({ key, id: product.id, name: product.name, base: product.price, unit, qty: 1, sugar: opts.sugar, milk: opts.milk, extras });
  saveCart(cart);
}
function changeQty(key, delta) {
  let cart = getCart();
  const item = cart.find(i => i.key === key);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) cart = cart.filter(i => i.key !== key);
  saveCart(cart);
}
function removeItem(key) { saveCart(getCart().filter(i => i.key !== key)); }
function cartCount(cart = getCart()) { return cart.reduce((n, i) => n + i.qty, 0); }
function cartSubtotal(cart = getCart()) { return cart.reduce((s, i) => s + i.unit * i.qty, 0); }
function qtyOf(key) { const i = getCart().find(x => x.key === key); return i ? i.qty : 0; }
// Text shown under an item, e.g. "Regular · Oat Milk · Vanilla (+10)"
function describeItem(i) {
  const parts = [i.sugar, i.milk, ...(i.extras || []).map(e => e + " (+" + EXTRA_PRICE + ")")];
  return parts.filter(Boolean).join(" · ");
}
