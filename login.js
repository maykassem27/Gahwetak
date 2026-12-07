// Welcome page (index.html): ask for the customer's name, validate it, save it, go to the mood page.
//IIFE – Immediately Invoked Function Expression بتتنفذ علطول
(function () {
  const form = document.getElementById("loginForm");
  const input = document.getElementById("nameInput");
  const error = document.getElementById("nameError");

  input.value = getCustomerName() || "";   

  form.addEventListener("submit", e => {
    e.preventDefault();
    const name = input.value.trim();
    if (!name) { error.textContent = "Please tell us your name."; return; }
    saveCustomerName(name);
    location.href = "mood.html";
  });
})();
