// Checkout page: fills the order summary from the cart, validates the delivery form, saves the order.
(function () {
  if (!initPage()) return;

  // hh:mm (01-12 : 00-59) followed by am/pm, with an optional space
  const TIME_RE = /^(0?[1-9]|1[0-2]):[0-5]\d\s?(am|pm)$/i;

  const form = $("#checkoutForm");
  const fields = { name: $("#custName"), phone: $("#custPhone"), address: $("#custAddress"), time: $("#custTime") };
  fields.name.value = customer;

  // Summary lines come from the <template> in checkout.html; the cart decides which lines exist.
  function renderSummary() {
    const cart = getCart();
    $("#checkoutEmpty").hidden = cart.length > 0;
    $("#checkoutContent").hidden = cart.length === 0;
    if (!cart.length) return;

    const list = $("#summaryLines");
    list.textContent = "";
    cart.forEach(i => list.append(cloneTemplate("summaryLineTemplate", {
      title: i.qty + " × " + i.name,
      options: describeItem(i),
      each: egp(i.base) + " base" + (i.extras.length ? " + " + egp(i.extras.length * EXTRA_PRICE) + " extras" : "") + " each",
      lineTotal: egp(i.unit * i.qty)
    })));
    const sub = cartSubtotal(cart);
    $("#sumSubtotal").textContent = egp(sub);
    $("#sumFee").textContent = egp(DELIVERY_FEE);
    $("#sumTotal").textContent = egp(sub + DELIVERY_FEE);
  }

  form.addEventListener("submit", e => {
    e.preventDefault();
    const cart = getCart();               // read fresh, so edits made in the cart drawer are included
    if (!cart.length) return;
    const val = f => fields[f].value.trim();
    const checks = [ // [error box, is it valid?, message]
      ["#errName", val("name").length > 0, "Please enter your name."],
      ["#errPhone", /^\+?\d{10,13}$/.test(val("phone").replace(/[\s-]/g, "")), "Enter a valid phone number (10–13 digits)."],
      ["#errAddress", val("address").length >= 8, "Please enter your full delivery address (at least 8 characters)."],
      ["#errTime", TIME_RE.test(val("time")), "Enter the time as hh:mm then AM or PM, for example 07:30 PM."]];
    let ok = true;
    checks.forEach(([err, valid, msg]) => { $(err).textContent = valid ? "" : msg; if (!valid) ok = false; });
    if (!ok) return;

    const subtotal = cartSubtotal(cart);
    saveOrder({
      number: "GHW-" + Math.floor(1000 + Math.random() * 9000),
      name: val("name"), phone: val("phone"), address: val("address"),
      time: val("time").toUpperCase().replace(/\s+/g, " "),
      items: cart, subtotal, fee: DELIVERY_FEE, total: subtotal + DELIVERY_FEE,
      status: 0, tracking: false
    });
    location.href = "order.html";
  });

  watchCart(renderSummary);
})();
