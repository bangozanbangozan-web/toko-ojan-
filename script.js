// Fitur pencarian dan filter pada halaman produk.
const searchInput = document.getElementById("searchInput");
const categoryFilter = document.getElementById("categoryFilter");
const productGrid = document.getElementById("productGrid");
const emptyMessage = document.getElementById("emptyMessage");

function filterProducts() {
  if (!productGrid) return;

  const keyword = searchInput.value.toLowerCase().trim();
  const category = categoryFilter.value;
  const cards = productGrid.querySelectorAll(".product-card");
  let visibleCount = 0;

  cards.forEach((card) => {
    const name = card.dataset.name;
    const itemCategory = card.dataset.category;
    const matchName = name.includes(keyword);
    const matchCategory = category === "semua" || itemCategory === category;
    const isVisible = matchName && matchCategory;

    card.hidden = !isVisible;
    if (isVisible) visibleCount++;
  });

  emptyMessage.hidden = visibleCount !== 0;
}

if (searchInput && categoryFilter) {
  searchInput.addEventListener("input", filterProducts);
  categoryFilter.addEventListener("change", filterProducts);
}

// Tombol pesan membuka aplikasi email dengan nama produk yang dipilih.
document.querySelectorAll("[data-product]").forEach((button) => {
  button.addEventListener("click", () => {
    const productName = button.dataset.product;
    const subject = encodeURIComponent("Pemesanan " + productName);
    const body = encodeURIComponent("Halo VIL Store, saya ingin memesan " + productName + ".");
    window.location.href = `mailto:vilstore@email.com?subject=${subject}&body=${body}`;
  });
});

// Validasi sederhana pada formulir kontak.
const contactForm = document.getElementById("contactForm");
if (contactForm) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const name = document.getElementById("nama").value.trim();
    const message = document.getElementById("pesan").value.trim();
    const formMessage = document.getElementById("formMessage");

    if (!name || !message) {
      formMessage.textContent = "Mohon lengkapi semua data.";
      return;
    }

    formMessage.textContent = "Terima kasih, " + name + "! Formulir berhasil diperiksa. Hubungkan ke layanan email/server agar pesan benar-benar terkirim.";
    contactForm.reset();
  });
}
