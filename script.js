document.addEventListener("DOMContentLoaded", () => {
  const menuButton = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".main-nav");
  if (menuButton && nav) {
    menuButton.addEventListener("click", () => {
      const isOpen = nav.classList.toggle("open");
      menuButton.setAttribute("aria-expanded", String(isOpen));
      menuButton.textContent = isOpen ? "KAPAT" : "MENÜ";
    });
  }

  document.querySelectorAll(".year").forEach((el) => {
    el.textContent = new Date().getFullYear();
  });

  const form = document.querySelector("#contact-form");
  if (form) {
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const data = new FormData(form);
      const message = [
        "Merhaba, UMUT TELSİZ üzerinden iletişime geçiyorum.",
        "Adım: " + data.get("name"),
        "İlgilendiğim hizmet: " + data.get("service"),
        "Mesajım: " + data.get("message")
      ].join("\n");
      window.open("https://wa.me/905449538815?text=" + encodeURIComponent(message), "_blank", "noopener");
    });
  }
});