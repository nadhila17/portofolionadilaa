// ============================================
// THEME TOGGLE (Dark / Light) + simpan preferensi
// ============================================
const themeToggle = document.getElementById('themeToggle');
const themeIcon = document.getElementById('themeIcon');
const root = document.documentElement;

let savedTheme = 'dark';
try {
  savedTheme = window.localStorage.getItem('portfolio-theme') || 'dark';
} catch (e) {
  savedTheme = 'dark';
}
applyTheme(savedTheme);

themeToggle.addEventListener('click', () => {
  const current = root.getAttribute('data-theme') === 'light' ? 'light' : 'dark';
  const next = current === 'light' ? 'dark' : 'light';
  applyTheme(next);
  try { window.localStorage.setItem('portfolio-theme', next); } catch (e) {}
});

function applyTheme(theme) {
  if (theme === 'light') {
    root.setAttribute('data-theme', 'light');
    themeIcon.classList.remove('fa-moon');
    themeIcon.classList.add('fa-sun');
  } else {
    root.removeAttribute('data-theme');
    themeIcon.classList.remove('fa-sun');
    themeIcon.classList.add('fa-moon');
  }
}

// ============================================
// NAVBAR: scroll style + active link + mobile menu
// ============================================
const navbar = document.getElementById('navbar');
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');
const navLinkItems = document.querySelectorAll('.nav-link');

window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 40);
  toggleBackToTop();
});

hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('open');
  navLinks.classList.toggle('open');
});

navLinkItems.forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('open');
    navLinks.classList.remove('open');
  });
});

const sections = document.querySelectorAll('section[id]');
const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const id = entry.target.getAttribute('id');
      navLinkItems.forEach(link => {
        link.classList.toggle('active', link.dataset.section === id);
      });
    }
  });
}, { rootMargin: '-45% 0px -50% 0px', threshold: 0 });

sections.forEach(sec => sectionObserver.observe(sec));

// ============================================
// TYPED ROLE TEXT (Web Developer / UI/UX Designer / ...)
// ============================================
const roles = ['Web Developer', 'UI/UX Designer', 'Front-End Enthusiast', 'Problem Solver'];
const typedEl = document.getElementById('typedRole');
let roleIndex = 0, charIndex = 0, deleting = false;

function typeLoop() {
  const current = roles[roleIndex];

  if (!deleting) {
    charIndex++;
    typedEl.textContent = current.slice(0, charIndex);
    if (charIndex === current.length) {
      deleting = true;
      setTimeout(typeLoop, 1600);
      return;
    }
  } else {
    charIndex--;
    typedEl.textContent = current.slice(0, charIndex);
    if (charIndex === 0) {
      deleting = false;
      roleIndex = (roleIndex + 1) % roles.length;
    }
  }
  setTimeout(typeLoop, deleting ? 45 : 85);
}
typeLoop();

// ============================================
// REVEAL ON SCROLL (sections, cards)
// ============================================
const revealTargets = document.querySelectorAll(
  '.about-grid, .skills-grid, .timeline-item, .cert-card, .contact-card'
);
revealTargets.forEach(el => el.classList.add('reveal'));

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('in-view');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });

revealTargets.forEach(el => revealObserver.observe(el));

// ============================================
// SKILL BARS: animate width when in view
// ============================================
const skillBars = document.querySelectorAll('.skill-bar-fill');
const skillObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const fill = entry.target;
      fill.style.width = fill.dataset.width + '%';
      skillObserver.unobserve(fill);
    }
  });
}, { threshold: 0.4 });
skillBars.forEach(bar => skillObserver.observe(bar));

// ============================================
// COUNTER ANIMATION (stat numbers in About)
// ============================================
const statNums = document.querySelectorAll('.stat-num');
const counterObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      animateCounter(entry.target);
      counterObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.5 });
statNums.forEach(el => counterObserver.observe(el));

function animateCounter(el) {
  const target = parseInt(el.dataset.count, 10);
  let current = 0;
  const duration = 1200;
  const stepTime = Math.max(Math.floor(duration / target), 20);
  const timer = setInterval(() => {
    current++;
    el.textContent = current;
    if (current >= target) clearInterval(timer);
  }, stepTime);
}

// ============================================
// UPLOAD FOTO PROFIL (hero + about) — disimpan di memori sesi
// ============================================
const photoBox = document.getElementById('photoBox');
const photoInput = document.getElementById('photoInput');
const profileImg = document.getElementById('profileImg');
const aboutImg = document.getElementById('aboutImg');

photoBox.addEventListener('click', () => photoInput.click());

photoInput.addEventListener('change', (e) => {
  const file = e.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = (ev) => {
    profileImg.src = ev.target.result;
    aboutImg.src = ev.target.result;
  };
  reader.readAsDataURL(file);
});

// ============================================
// TAMBAH SERTIFIKAT (upload gambar baru ke grid)
// ============================================
const certAddCard = document.getElementById('certAddCard');
const certInput = document.getElementById('certInput');
const certGrid = document.getElementById('certGrid');

certAddCard.addEventListener('click', () => certInput.click());

certInput.addEventListener('change', (e) => {
  const file = e.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = (ev) => {
    const card = document.createElement('div');
    card.className = 'cert-card reveal in-view';
    card.innerHTML = `
      <div class="cert-img-wrap">
        <img src="${ev.target.result}" alt="Sertifikat baru" />
        <div class="cert-zoom"><i class="fa-solid fa-magnifying-glass-plus"></i></div>
      </div>
      <div class="cert-info">
        <h4>Sertifikat Baru</h4>
        <span>Klik untuk edit judul</span>
      </div>
    `;
    certGrid.insertBefore(card, certAddCard);
    attachLightbox(card.querySelector('.cert-img-wrap'));
  };
  reader.readAsDataURL(file);
  certInput.value = '';
});

// ============================================
// LIGHTBOX UNTUK SERTIFIKAT
// ============================================
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightboxImg');
const lightboxClose = document.getElementById('lightboxClose');

function attachLightbox(wrap) {
  wrap.addEventListener('click', () => {
    const img = wrap.querySelector('img');
    lightboxImg.src = img.src;
    lightbox.classList.add('open');
  });
}

document.querySelectorAll('.cert-img-wrap').forEach(attachLightbox);

lightboxClose.addEventListener('click', closeLightbox);
lightbox.addEventListener('click', (e) => {
  if (e.target === lightbox) closeLightbox();
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeLightbox();
});

function closeLightbox() {
  lightbox.classList.remove('open');
}

// ============================================
// BACK TO TOP
// ============================================
const backToTop = document.getElementById('backToTop');
function toggleBackToTop() {
  backToTop.classList.toggle('show', window.scrollY > 600);
}
backToTop.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// ============================================
// FOOTER YEAR
// ============================================
document.getElementById('year').textContent = new Date().getFullYear();
