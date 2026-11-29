// Inisialisasi ikon Lucide
lucide.createIcons();

// Logika Hamburger Menu Mobile
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
  menuToggle.classList.toggle("active");
  navLinks.classList.toggle("active");
});

// Tutup menu otomatis saat salah satu link diklik di HP
document.querySelectorAll(".nav-links a").forEach((link) => {
  link.addEventListener("click", () => {
    menuToggle.classList.remove("active");
    navLinks.classList.remove("active");
  });
});

// Pengunjung Website
fetch("https://api.countapi.xyz/hit/viennash-portfolio.netlify.app/visits")
  .then((response) => response.json())
  .then((data) => {
    document.getElementById("visitor-count").innerText = data.value;
  })
  .catch((error) => {
    console.error("Gagal memuat jumlah pengunjung:", error);
    document.getElementById("visitor-count").innerText = "-";
  });
