// Data untuk Nazwa & Ari
const couple = {
  boy: "Ari Rizal Ikhsyan",
  girl: "Nazwa Gizara Inesita",
  yearsTogether: 3,
};

// State untuk music
let musicPlaying = false;

// Initialize
document.addEventListener("DOMContentLoaded", function () {
  initFloatingDots();
  checkImages();
});

// Floating dots generator
function initFloatingDots() {
  const container = document.getElementById("floatingDots");
  for (let i = 0; i < 30; i++) {
    const dot = document.createElement("div");
    dot.style.position = "absolute";
    dot.style.width = Math.random() * 6 + 2 + "px";
    dot.style.height = dot.style.width;
    dot.style.background = `rgba(224, 107, 123, ${Math.random() * 0.2})`;
    dot.style.borderRadius = "50%";
    dot.style.left = Math.random() * 100 + "%";
    dot.style.top = Math.random() * 100 + "%";
    dot.style.animation = `float ${Math.random() * 15 + 15}s linear infinite`;

    // Add float animation to style
    const style = document.createElement("style");
    style.innerHTML = `
            @keyframes float {
                0% { transform: translateY(0) rotate(0deg); }
                100% { transform: translateY(-100vh) rotate(360deg); }
            }
        `;
    document.head.appendChild(style);

    container.appendChild(dot);
  }
}

// Cek apakah gambar ada atau tidak
function checkImages() {
  const images = document.querySelectorAll(".photo-card img");
  images.forEach((img) => {
    img.addEventListener("error", function () {
      // Gambar tidak ditemukan, tapi sudah ada placeholder dari HTML
      console.log("Foto belum diisi: " + img.src);
    });
  });
}

// Modal functions
window.openPhotoModal = function (imageSrc, caption) {
  const modal = document.getElementById("photoModal");
  const modalImg = document.getElementById("modalImage");
  const modalCaption = document.getElementById("modalCaption");

  modalImg.src = imageSrc;
  modalCaption.innerText = caption + ` • ${couple.boy} ❤️ ${couple.girl}`;

  modal.classList.add("active");

  // Floating hearts effect
  createHeartBurst();
};

window.closePhotoModal = function () {
  document.getElementById("photoModal").classList.remove("active");
};

// Close modal with ESC key
document.addEventListener("keydown", function (e) {
  if (e.key === "Escape") {
    closePhotoModal();
  }
});

// Music function
window.playLoveSong = function () {
  const icon = document.getElementById("musicIcon");
  const text = document.getElementById("musicText");

  if (!musicPlaying) {
    icon.innerText = "⏸️";
    text.innerText = "Pause";
    musicPlaying = true;

    // Show notification (simulasi)
    alert('🎵 "Until I Found You" - Lagu spesial buat Nazwa sayang ❤️');
  } else {
    icon.innerText = "🎵";
    text.innerText = "Play Our Song";
    musicPlaying = false;
  }
};

// Create heart burst effect
function createHeartBurst() {
  for (let i = 0; i < 10; i++) {
    setTimeout(() => {
      const heart = document.createElement("div");
      heart.innerHTML = "❤️";
      heart.style.position = "fixed";
      heart.style.left = Math.random() * 100 + "%";
      heart.style.top = Math.random() * 100 + "%";
      heart.style.fontSize = Math.random() * 30 + 20 + "px";
      heart.style.zIndex = "9999";
      heart.style.pointerEvents = "none";
      heart.style.animation = `floatUp ${
        Math.random() * 2 + 1
      }s ease-out forwards`;

      const style = document.createElement("style");
      style.innerHTML = `
                @keyframes floatUp {
                    0% { transform: translateY(0) scale(1); opacity: 1; }
                    100% { transform: translateY(-100px) scale(1.5); opacity: 0; }
                }
            `;
      document.head.appendChild(style);

      document.body.appendChild(heart);

      setTimeout(() => heart.remove(), 2000);
    }, i * 100);
  }
}

// Log pesan selamat datang
console.log(
  `✨ Selamat Valentine 2026 untuk ${couple.girl} dari ${couple.boy} ✨`
);
console.log(`💕 3 Tahun bersama • 2023 - 2026 💕`);
