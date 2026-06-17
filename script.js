/* =========================================
   Jan & Meray Wedding — script.js
   ========================================= */

// ── COUNTDOWN ──────────────────────────────
(function countdown() {
  const weddingDate = new Date('2026-06-26T17:00:00');

  function update() {
    const now  = new Date();
    const diff = weddingDate - now;

    if (diff <= 0) {
      document.getElementById('countdown').innerHTML =
        '<p style="font-family:var(--font-display);font-style:italic;color:var(--navy);font-size:1.5rem;">🎉 Today is the day!</p>';
      return;
    }

    const days    = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours   = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((diff % (1000 * 60)) / 1000);

    document.getElementById('days').textContent    = String(days).padStart(2, '0');
    document.getElementById('hours').textContent   = String(hours).padStart(2, '0');
    document.getElementById('minutes').textContent = String(minutes).padStart(2, '0');
    document.getElementById('seconds').textContent = String(seconds).padStart(2, '0');
  }

  update();
  setInterval(update, 1000);
})();


// ── CALENDAR MODAL ─────────────────────────
const addToCalBtn   = document.getElementById('addToCalBtn');
const calModal      = document.getElementById('calModal');
const modalOverlay  = document.getElementById('modalOverlay');
const modalClose    = document.getElementById('modalClose');

function openModal() {
  calModal.classList.remove('hidden');
  modalOverlay.classList.remove('hidden');
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  calModal.classList.add('hidden');
  modalOverlay.classList.add('hidden');
  document.body.style.overflow = '';
}

addToCalBtn.addEventListener('click', openModal);
modalClose.addEventListener('click', closeModal);
modalOverlay.addEventListener('click', closeModal);

document.addEventListener('keydown', e => {
  if (e.key === 'Escape') closeModal();
});


// ── RSVP FORM ──────────────────────────────
const rsvpForm    = document.getElementById('rsvpForm');
const rsvpSuccess = document.getElementById('rsvpSuccess');
const rsvpNo      = document.querySelector('.rsvp-no');

if (rsvpForm) {
  rsvpForm.addEventListener('submit', function(e) {
    e.preventDefault();
    rsvpForm.style.display = 'none';
    rsvpSuccess.classList.remove('hidden');
  });
}

if (rsvpNo) {
  rsvpNo.addEventListener('click', function() {
    rsvpForm.style.display = 'none';
    rsvpSuccess.classList.remove('hidden');
    rsvpSuccess.querySelector('p').textContent =
      'We\'ll miss you! Thank you for letting us know.';
    rsvpSuccess.querySelector('i').style.color = 'var(--muted)';
  });
}


// ── SCROLL REVEAL ──────────────────────────
const revealEls = document.querySelectorAll(
  '.detail-card, .attire-card, .tl-item, .story-item, .count-box, .mini-calendar'
);

const observer = new IntersectionObserver(
  entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity   = '1';
        entry.target.style.transform = 'translateY(0)';
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.15, rootMargin: '0px 0px -40px 0px' }
);

revealEls.forEach(el => {
  el.style.opacity   = '0';
  el.style.transform = 'translateY(24px)';
  el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
  observer.observe(el);
});

// Respect reduced motion
if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  revealEls.forEach(el => {
    el.style.opacity   = '1';
    el.style.transform = 'none';
    el.style.transition = 'none';
  });
}
