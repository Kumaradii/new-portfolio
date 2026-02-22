// ===== CV DOWNLOAD (PDF) =====
function downloadCV() {
  // Direct link to PDF file in same folder
  const a = document.createElement('a');
  a.href = 'Aditya_Kumar_Paika_CV.pdf';
  a.download = 'Aditya_Kumar_Paika_CV_Sales_Executive.pdf';
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);

  // Visual feedback
  const btns = document.querySelectorAll('.btn-cv, .dl-cv-btn, .cv-footer-btn');
  btns.forEach(btn => {
    const orig = btn.innerHTML;
    btn.innerHTML = '✓ Downloaded!';
    btn.style.background = '#22c55e';
    btn.style.color = '#fff';
    setTimeout(() => {
      btn.innerHTML = orig;
      btn.style.background = '';
      btn.style.color = '';
    }, 2500);
  });
}

// ===== FORM SUBMIT =====
function handleSubmit(e) {
  e.preventDefault();
  const btn = e.target.querySelector('.form-submit');
  const msg = document.getElementById('success-msg');
  btn.textContent = 'Sending...';
  btn.disabled = true;
  setTimeout(() => {
    msg.style.display = 'block';
    btn.textContent = '✓ Message Sent!';
    btn.style.background = '#22c55e';
    btn.style.color = '#fff';
    e.target.reset();
  }, 1400);
}

// ===== NAVBAR SCROLL =====
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  if (window.scrollY > 50) {
    navbar.style.boxShadow = '0 4px 24px rgba(20,17,13,0.12)';
  } else {
    navbar.style.boxShadow = 'none';
  }
});

// ===== SCROLL REVEAL =====
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
    }
  });
}, { threshold: 0.08, rootMargin: '0px 0px -40px 0px' });

document.querySelectorAll('.skill-block, .cert-card, .edu-card, .wh-item, .pillar, .route-card').forEach((el, i) => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(24px)';
  el.style.transition = `opacity 0.55s ease ${i * 0.07}s, transform 0.55s ease ${i * 0.07}s`;
  revealObserver.observe(el);
});

// ===== ACTIVE NAV =====
const navLinks = document.querySelectorAll('.nav-links a');
const sections = document.querySelectorAll('section[id]');
window.addEventListener('scroll', () => {
  let cur = '';
  sections.forEach(sec => {
    if (window.scrollY >= sec.offsetTop - 130) cur = sec.id;
  });
  navLinks.forEach(l => {
    l.removeAttribute('style');
    if (l.getAttribute('href') === `#${cur}`) l.style.color = 'var(--gold-dk)';
  });
});

console.log('Portfolio ready — Aditya Kumar Paika | Sales Executive, International Shipping');
