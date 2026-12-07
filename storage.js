// Local Storage for the customer's name and their placed order.
// (The cart has its own storage in cart.js.) No HTML and no DOM code here.
const NAME_KEY = "gahwetak_name";
const ORDER_KEY = "gahwetak_order";

function getCustomerName() { return localStorage.getItem(NAME_KEY); }
function saveCustomerName(name) { localStorage.setItem(NAME_KEY, name); }

// The order record: { number, name, phone, address, time, items, subtotal, fee, total,
//                     status, tracking, seen }
function getOrder() {
  try { return JSON.parse(localStorage.getItem(ORDER_KEY) || "null"); }
  catch (e) { return null; }
}
function saveOrder(order) { localStorage.setItem(ORDER_KEY, JSON.stringify(order)); }
function clearOrder() { localStorage.removeItem(ORDER_KEY); }
