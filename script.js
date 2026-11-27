const nav = document.getElementById("nav");
const toggle = document.getElementById("menu-toggle");
 
toggle.addEventListener("click", () => {
  const opened = nav.classList.toggle("open");
  toggle.setAttribute("aria-expanded", String(opened));
  toggle.textContent = opened ? "✕" : "☰";
});
 
nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  nav.classList.remove("open");
  toggle.setAttribute("aria-expanded", "false");
  toggle.textContent = "☰";
}));
 
document.querySelectorAll(".filter").forEach(button => {
  button.addEventListener("click", () => {
    document.querySelector(".filter.active").classList.remove("active");
    button.classList.add("active");
    const category = button.dataset.filter;
    document.querySelectorAll(".menu-card").forEach(card => {
      card.classList.toggle("hidden", category !== "all" && card.dataset.category !== category);
    });
  });
});
 
document.querySelectorAll(".add-order").forEach(button => {
  button.addEventListener("click", () => {
    const product = button.dataset.product;
    const message = `Halo Kopi Senja, saya ingin memesan ${product}. Apakah masih tersedia?`;
    // Ganti nomor di bawah dengan nomor WhatsApp bisnis, gunakan kode negara tanpa tanda +.
    const phone = "6281234567890";
    window.open(`https://wa.me/${phone}?text=${encodeURIComponent(message)}`, "_blank", "noopener");
  });
});
 
const topButton = document.getElementById("to-top");
window.addEventListener("scroll", () => {
  topButton.classList.toggle("visible", window.scrollY > 450);
});
topButton.addEventListener("click", () => window.scrollTo({top: 0, behavior: "smooth"}));
 
document.getElementById("year").textContent = new Date().getFullYear();
