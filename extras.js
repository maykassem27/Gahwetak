// Coffee Companions page: add a pastry/sandwich (no customization) and change its quantity.
// Each card in the HTML holds both an "Add" button and a quantity stepper; this file shows the right one.
(function () {
  if (!initPage()) return;

  const grid = $("#companionGrid");
  const cards = [...grid.querySelectorAll(".card")];

  function syncCards() {
    $("#cartCount").textContent = cartCount();
    cards.forEach(card => {
      const q = qtyOf(companionKey(card.dataset.id));
      card.querySelector("[data-action=add]").hidden = q > 0;
      card.querySelector(".qty").hidden = q === 0;
      card.querySelector("[data-field=qty]").textContent = q;
    });
  }

  grid.addEventListener("click", e => {
    const btn = e.target.closest("button");
    if (!btn) return;
    const card = btn.closest(".card");
    const key = companionKey(card.dataset.id);
    if (btn.dataset.action === "add") {
      addToCart({ id: card.dataset.id, name: card.querySelector("h3").textContent, price: Number(card.dataset.price) });
      refreshCart(); toast("Added to cart ✓");
    }
    if (btn.dataset.action === "inc") { changeQty(key, 1); refreshCart(); }
    if (btn.dataset.action === "dec") { changeQty(key, -1); refreshCart(); }
  });

  watchCart(syncCards);
})();
