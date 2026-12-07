// Order confirmation page: shows the saved order once, then resets for the next order.
(function () {
  if (!initPage()) return;

  const order = getOrder();
  // No order, or this page was already shown once (the customer refreshed) -> back to Choose Your Mood
  if (!order || order.seen) {
    clearCart(); clearOrder();
    location.replace("mood.html");
    return;
  }
  order.seen = true;      // remember that the confirmation was shown
  saveOrder(order);

  $("#orderName").textContent = order.name;
  $("#orderNumber").textContent = order.number;
  $("#orderTotal").textContent = egp(order.total);
  $("#orderTime").textContent = order.time;

  // One of the friendly messages written in order.html, chosen at random
  const messages = [...document.querySelectorAll("#happyMessages li")];
  $("#happyMessage").textContent = messages[Math.floor(Math.random() * messages.length)].textContent;
  $("#orderContent").hidden = false;

  // Name stays saved; the cart and finished order are cleared
  $("#newOrder").addEventListener("click", () => {
    clearCart(); clearOrder();
    location.href = "mood.html";
  });
})();
