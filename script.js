(() => {
  const config = window.AA_SITE_CONFIG || {};
  const destinations = {
    monthly: config.monthlyPayPalUrl,
    lifetime: config.lifetimePayPalUrl
  };
  document.querySelectorAll(".payment-link").forEach((el) => {
    const url = destinations[el.dataset.plan];
    if (url) {
      el.href = url;
      if (el.tagName === "A") { el.target = "_blank"; el.rel = "noopener noreferrer"; }
      el.classList.add("configured");
    } else {
      if (el.tagName === "A") el.removeAttribute("href");
      el.setAttribute("aria-disabled", "true");
      el.addEventListener("click", (event) => event.preventDefault());
    }
  });
  document.querySelectorAll(".checkout-note").forEach((note) => {
    const plan = note.dataset.note;
    const paypalReady = Boolean(destinations[plan]);
    note.textContent = paypalReady ? "PayPal checkout configured" : "PayPal checkout setup pending";
  });
  document.getElementById("year").textContent = new Date().getFullYear();
})();
