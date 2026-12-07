// Hot and iced menu pages: the "Customize & Add" window (sugar, milk, extras), its live price, and adding to the cart.
// The drinks, prices and options are written in the page's HTML; this file reads them and does the maths.
(function () {
  if (!initPage()) return;

  const modal = $("#modal");
  const form = $("#customizeForm");
  const milkGroup = $("#milkGroup");
  const extrasGroup = $("#extrasGroup");
  const extraOptions = [...form.querySelectorAll(".extra-option")];
  let current = null; // the drink being customized

  document.querySelectorAll("[data-extra-price]").forEach(el => el.textContent = EXTRA_PRICE);

  // Read one drink card from the page: <article class="card" data-id data-price data-milk data-extras>
  function readProduct(card) {
    return {
      id: card.dataset.id,
      name: card.querySelector("h3").textContent,
      desc: card.querySelector("p").textContent,
      price: Number(card.dataset.price),
      milk: card.dataset.milk === "true",                                  // drink contains milk -> show milk choice
      extras: card.dataset.extras ? card.dataset.extras.split("|") : []    // paid extras this drink supports
    };
  }
  const pickedExtras = () => [...form.querySelectorAll("[name=extra]:checked")].map(x => x.value);
  const pickedValue = name => (form.querySelector(`[name=${name}]:checked`) || {}).value;

  function updatePrice() {
    const extrasCost = pickedExtras().length * EXTRA_PRICE;
    $("#modalBase").textContent = egp(current.price);
    $("#modalExtras").textContent = egp(extrasCost);
    $("#modalFinal").textContent = egp(current.price + extrasCost);
  }
  function openModal(card) {
    current = readProduct(card);
    form.reset();                                   // back to the defaults written in the HTML
    $("#modalTitle").textContent = current.name;
    $("#modalDesc").textContent = current.desc;
    milkGroup.hidden = !current.milk;
    extraOptions.forEach(label => label.hidden = !current.extras.includes(label.querySelector("input").value));
    extrasGroup.hidden = current.extras.length === 0;
    updatePrice();
    modal.classList.add("open");
  }
  const closeModal = () => modal.classList.remove("open");

  document.querySelectorAll("[data-action=customize]").forEach(btn =>
    btn.addEventListener("click", () => openModal(btn.closest(".card"))));
  form.addEventListener("change", updatePrice);
  form.addEventListener("submit", e => e.preventDefault());
  $("#modalClose").addEventListener("click", closeModal);
  modal.addEventListener("click", e => { if (e.target === modal) closeModal(); });
  $("#modalAdd").addEventListener("click", () => {
    addToCart(current, { sugar: pickedValue("sugar"), milk: current.milk ? pickedValue("milk") : "", extras: pickedExtras() });
    closeModal(); refreshCart(); toast(current.name + " added to cart ✓");
  });
})();
