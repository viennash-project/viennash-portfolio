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
fetch('https://api.counterapi.dev/v1/viennash-portfolio/visits/up')
  .then(response => response.json())
  .then(data => {
    const jumlah = data.count ?? data.value ?? data.up ?? 1;
    document.getElementById('visitor-count').innerText = jumlah;
  })
  .catch(error => {
    console.error('Gagal memuat jumlah pengunjung:', error);
    document.getElementById('visitor-count').innerText = '-';
  });
