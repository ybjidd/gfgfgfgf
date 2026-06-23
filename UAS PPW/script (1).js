// ===========================
// FITLIFE - script.js
// ===========================

// --- Mobile Nav Toggle ---
function toggleMenu() {
  const navLinks = document.querySelector('.nav-links');
  navLinks.classList.toggle('open');
}

// Tutup menu saat link diklik (mobile)
document.querySelectorAll('.nav-links a').forEach(link => {
  link.addEventListener('click', () => {
    document.querySelector('.nav-links').classList.remove('open');
  });
});

// Tutup menu saat klik di luar navbar
document.addEventListener('click', (e) => {
  const navbar = document.querySelector('.navbar');
  const navLinks = document.querySelector('.nav-links');
  if (!navbar.contains(e.target)) {
    navLinks.classList.remove('open');
  }
});

// --- Filter Program (program.html) ---
function filterProgram(level, btn) {
  // Update tombol aktif
  document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');

  // Tampilkan / sembunyikan kartu
  document.querySelectorAll('.program-card').forEach(card => {
    const match = level === 'semua' || card.dataset.level === level;
    card.classList.toggle('hidden', !match);
  });
}

// --- Scroll Fade-in Animation ---
const fadeEls = document.querySelectorAll(
  '.card, .feature-item, .stat-card, .hero-content, .section-title, .section-sub, .program-card'
);

fadeEls.forEach(el => el.classList.add('fade-in'));

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);

fadeEls.forEach(el => observer.observe(el));

// --- Navbar Scroll Style ---
const navbar = document.querySelector('.navbar');

window.addEventListener('scroll', () => {
  if (window.scrollY > 20) {
    navbar.style.borderBottomColor = 'rgba(34, 197, 94, 0.25)';
  } else {
    navbar.style.borderBottomColor = 'rgba(34, 197, 94, 0.15)';
  }
});

// --- Aktifkan link navbar sesuai halaman ---
const currentPage = window.location.pathname.split('/').pop() || 'index.html';
document.querySelectorAll('.nav-links a').forEach(link => {
  link.classList.remove('active');
  if (link.getAttribute('href') === currentPage) {
    link.classList.add('active');
  }
});
