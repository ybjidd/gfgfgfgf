/* ============================================================
   FitLife — script.js
   ============================================================ */

/* ── Navbar Toggle (mobile) ── */
function toggleMenu() {
  const links = document.querySelector('.nav-links');
  if (links) links.classList.toggle('open');
}

// Tutup menu saat klik di luar navbar
document.addEventListener('click', function (e) {
  const navbar = document.querySelector('.navbar');
  const links = document.querySelector('.nav-links');
  if (links && navbar && !navbar.contains(e.target)) {
    links.classList.remove('open');
  }
});

/* ── Jadwal: Tampilkan hari ── */
function showDay(dayId, btn) {
  // Sembunyikan semua jadwal
  document.querySelectorAll('.day-schedule').forEach(el => el.classList.remove('active'));
  // Nonaktifkan semua tombol
  document.querySelectorAll('.day-btn').forEach(el => el.classList.remove('active'));

  // Tampilkan hari yang dipilih
  const target = document.getElementById(dayId);
  if (target) target.classList.add('active');
  if (btn) btn.classList.add('active');
}

/* ── Nutrisi: Kalkulator Kalori ── */
function hitungKalori() {
  const berat    = parseFloat(document.getElementById('berat')?.value);
  const tinggi   = parseFloat(document.getElementById('tinggi')?.value);
  const usia     = parseFloat(document.getElementById('usia')?.value);
  const gender   = document.getElementById('gender')?.value;
  const aktivitas = parseFloat(document.getElementById('aktivitas')?.value);
  const resultBox = document.getElementById('calcResult');

  if (!resultBox) return;

  // Validasi
  if (!berat || !tinggi || !usia || isNaN(aktivitas)) {
    resultBox.innerHTML = `
      <div class="result-placeholder">
        <span>⚠️</span>
        <p>Mohon isi semua data terlebih dahulu.</p>
      </div>`;
    return;
  }
  if (berat <= 0 || tinggi <= 0 || usia <= 0) {
    resultBox.innerHTML = `
      <div class="result-placeholder">
        <span>⚠️</span>
        <p>Masukkan angka yang valid (lebih dari 0).</p>
      </div>`;
    return;
  }

  // Rumus Harris-Benedict
  let bmr;
  if (gender === 'pria') {
    bmr = 88.362 + (13.397 * berat) + (4.799 * tinggi) - (5.677 * usia);
  } else {
    bmr = 447.593 + (9.247 * berat) + (3.098 * tinggi) - (4.330 * usia);
  }
  const tdee = Math.round(bmr * aktivitas);

  // Distribusi makro (standar umum untuk aktif berlatih)
  const protein = Math.round((tdee * 0.25) / 4);   // 25% dari kalori → gram
  const karbo   = Math.round((tdee * 0.50) / 4);   // 50%
  const lemak   = Math.round((tdee * 0.25) / 9);   // 25%

  resultBox.innerHTML = `
    <div class="result-card">
      <div class="main-cal">${tdee.toLocaleString('id-ID')}</div>
      <div class="cal-label">kkal / hari (estimasi TDEE)</div>
      <div class="macros-row">
        <div class="macro-box">
          <div class="val">${protein}g</div>
          <div class="lbl">Protein</div>
        </div>
        <div class="macro-box">
          <div class="val">${karbo}g</div>
          <div class="lbl">Karbo</div>
        </div>
        <div class="macro-box">
          <div class="val">${lemak}g</div>
          <div class="lbl">Lemak</div>
        </div>
      </div>
    </div>`;
}

/* ── Kontak: Kirim Pesan ── */
function kirimPesan() {
  const nama  = document.getElementById('nama')?.value.trim();
  const email = document.getElementById('email')?.value.trim();
  const hp    = document.getElementById('hp')?.value.trim();
  const topik = document.getElementById('topik')?.value;
  const pesan = document.getElementById('pesan')?.value.trim();

  // Validasi sederhana
  if (!nama || !email || !pesan) {
    showFormError('Nama, email, dan pesan wajib diisi.');
    return;
  }
  if (!isValidEmail(email)) {
    showFormError('Format email tidak valid.');
    return;
  }

  // Sembunyikan form, tampilkan pesan sukses
  const form = document.getElementById('contactForm');
  const success = document.getElementById('formSuccess');
  if (form) form.style.display = 'none';
  if (success) success.classList.remove('hidden');

  // Reset form (opsional, berlaku jika form ditampilkan kembali)
  ['nama', 'email', 'hp', 'pesan'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.value = '';
  });
  const topikEl = document.getElementById('topik');
  if (topikEl) topikEl.selectedIndex = 0;
}

function showFormError(msg) {
  // Hapus error lama
  const old = document.getElementById('formError');
  if (old) old.remove();

  const el = document.createElement('p');
  el.id = 'formError';
  el.style.cssText = 'color:#ff4d00; font-size:.85rem; margin-bottom:12px;';
  el.textContent = '⚠️ ' + msg;

  const btn = document.querySelector('.btn-primary.full-width');
  if (btn) btn.parentNode.insertBefore(el, btn);
}

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

/* ── Inisialisasi ── */
document.addEventListener('DOMContentLoaded', function () {
  // Tandai jadwal hari pertama aktif (sudah ada class di HTML, ini sebagai fallback)
  const firstDay = document.querySelector('.day-schedule');
  const firstBtn = document.querySelector('.day-btn');
  if (firstDay && !document.querySelector('.day-schedule.active')) {
    firstDay.classList.add('active');
  }
  if (firstBtn && !document.querySelector('.day-btn.active')) {
    firstBtn.classList.add('active');
  }
});
