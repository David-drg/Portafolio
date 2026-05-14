/* ============================================================
   PORTFOLIO PREMIUM — David Rodriguez Garcia
   JavaScript Principal
   ============================================================ */

// ---- LOADING SCREEN ----
window.addEventListener('load', () => {
  setTimeout(() => {
    const screen = document.getElementById('loadingScreen');
    screen.classList.add('hidden');
    // Trigger hero reveals after loading
    setTimeout(triggerHeroReveal, 400);
  }, 2400);
});

function triggerHeroReveal() {
  const heroReveals = document.querySelectorAll('#hero [data-reveal]');
  heroReveals.forEach((el, i) => {
    const delay = parseInt(el.dataset.delay || 0);
    setTimeout(() => el.classList.add('revealed'), delay);
  });
  startCounters();
  startTypewriter();
}

// ---- CUSTOM CURSOR ----
const dot = document.getElementById('cursorDot');
const ring = document.getElementById('cursorRing');
let mouseX = 0, mouseY = 0;
let ringX = 0, ringY = 0;

if (window.innerWidth > 768) {
  document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    dot.style.transform = `translate(${mouseX - 4}px, ${mouseY - 4}px)`;
  });

  function animateRing() {
    ringX += (mouseX - ringX) * 0.12;
    ringY += (mouseY - ringY) * 0.12;
    ring.style.transform = `translate(${ringX - 18}px, ${ringY - 18}px)`;
    requestAnimationFrame(animateRing);
  }
  animateRing();

  document.querySelectorAll('a, button, [data-cursor-hover]').forEach(el => {
    el.addEventListener('mouseenter', () => ring.classList.add('hovering'));
    el.addEventListener('mouseleave', () => ring.classList.remove('hovering'));
  });
}

// ---- NAVBAR ----
const navbar = document.getElementById('navbar');
const navLinks = document.getElementById('navLinks');
const hamburger = document.getElementById('hamburger');

window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 50);
  updateActiveNav();
  toggleBackToTop();
});

hamburger.addEventListener('click', () => {
  const isOpen = navLinks.classList.toggle('mobile-open');
  hamburger.classList.toggle('open', isOpen);

  // Add mobile CTA if not present
  if (isOpen && !navLinks.querySelector('.mobile-cta')) {
    const cta = document.createElement('a');
    cta.href = '#contact';
    cta.className = 'btn-primary mobile-cta';
    cta.textContent = 'Hablemos →';
    cta.addEventListener('click', closeMobileMenu);
    navLinks.appendChild(cta);
  }
});

function closeMobileMenu() {
  navLinks.classList.remove('mobile-open');
  hamburger.classList.remove('open');
}

// Close on nav link click
document.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', closeMobileMenu);
});

// Active nav on scroll
function updateActiveNav() {
  const sections = document.querySelectorAll('section[id]');
  const links = document.querySelectorAll('.nav-link');
  let current = '';

  sections.forEach(section => {
    const top = section.offsetTop - 120;
    if (window.scrollY >= top) current = section.getAttribute('id');
  });

  links.forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href') === `#${current}`) link.classList.add('active');
  });
}

// Smooth scroll for all anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      e.preventDefault();
      const offset = 80;
      const top = target.offsetTop - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  });
});

// ---- TYPEWRITER ----
const typeTarget = document.getElementById('typeTarget');
const phrases = ['UX/UI Designer', 'Frontend Developer', 'Product Thinker', 'Creative Problem Solver'];
let phraseIndex = 0, charIndex = 0, isDeleting = false;

function startTypewriter() {
  typeLoop();
}

function typeLoop() {
  const current = phrases[phraseIndex];
  if (isDeleting) {
    typeTarget.textContent = current.substring(0, charIndex - 1);
    charIndex--;
  } else {
    typeTarget.textContent = current.substring(0, charIndex + 1);
    charIndex++;
  }

  let speed = isDeleting ? 60 : 100;

  if (!isDeleting && charIndex === current.length) {
    speed = 2000;
    isDeleting = true;
  } else if (isDeleting && charIndex === 0) {
    isDeleting = false;
    phraseIndex = (phraseIndex + 1) % phrases.length;
    speed = 400;
  }

  setTimeout(typeLoop, speed);
}

// ---- COUNTER ANIMATION ----
function startCounters() {
  document.querySelectorAll('.stat-number').forEach(el => {
    const target = parseInt(el.dataset.count);
    const suffix = el.dataset.suffix || '';
    let current = 0;
    const duration = 2000;
    const steps = 60;
    const increment = target / steps;
    const interval = duration / steps;

    const timer = setInterval(() => {
      current = Math.min(current + increment, target);
      el.textContent = Math.floor(current) + suffix;
      if (current >= target) {
        el.textContent = target + suffix;
        clearInterval(timer);
      }
    }, interval);
  });
}

// ---- SCROLL REVEAL ----
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const el = entry.target;
      const delay = parseInt(el.dataset.delay || 0);
      setTimeout(() => el.classList.add('revealed'), delay);
      revealObserver.unobserve(el);
    }
  });
}, { threshold: 0.12, rootMargin: '0px 0px -60px 0px' });

document.querySelectorAll('[data-reveal]').forEach(el => {
  // Skip hero section (handled after loading)
  if (!el.closest('#hero')) revealObserver.observe(el);
});

// ---- SKILLS ----
const skillsData = {
  design: [
    { name: 'Diseño UX/UI', level: 85 },
    { name: 'Prototipado & Wireframes', level: 82 },
    { name: 'Figma', level: 80 },
    { name: 'Diseño centrado en el usuario', level: 88 },
    { name: 'Testing & Validación', level: 75 },
  ],
  frontend: [
    { name: 'HTML5 & CSS3', level: 90 },
    { name: 'JavaScript', level: 82 },
    { name: 'React', level: 75 },
    { name: 'Java (Fullstack)', level: 70 },
    { name: 'Responsive Design', level: 88 },
  ]
};

let currentTab = 'design';
let skillsAnimated = false;

function renderSkills(tab) {
  const container = document.getElementById('skillBars');
  container.innerHTML = '';
  skillsData[tab].forEach((skill, i) => {
    const item = document.createElement('div');
    item.className = 'skill-bar-item';
    item.style.transitionDelay = `${i * 0.08}s`;
    item.innerHTML = `
      <div class="skill-bar-head">
        <span class="skill-bar-name">${skill.name}</span>
        <span class="skill-bar-pct">${skill.level}%</span>
      </div>
      <div class="skill-bar-track">
        <div class="skill-bar-fill" data-level="${skill.level}" style="width:0%"></div>
      </div>`;
    container.appendChild(item);
  });

  // Animate in
  requestAnimationFrame(() => {
    container.querySelectorAll('.skill-bar-item').forEach(item => {
      setTimeout(() => item.classList.add('visible'), 50);
    });
  });
}

function animateSkillBars() {
  document.querySelectorAll('.skill-bar-fill').forEach((bar, i) => {
    const level = bar.dataset.level;
    setTimeout(() => {
      bar.style.width = level + '%';
    }, i * 100 + 200);
  });
}

// Skills section observer
const skillsSection = document.getElementById('skills');
const skillsObserver = new IntersectionObserver((entries) => {
  if (entries[0].isIntersecting && !skillsAnimated) {
    skillsAnimated = true;
    renderSkills(currentTab);
    setTimeout(animateSkillBars, 300);
  }
}, { threshold: 0.2 });
if (skillsSection) skillsObserver.observe(skillsSection);

// Tab switching
document.querySelectorAll('.skill-tab').forEach(tab => {
  tab.addEventListener('click', function() {
    document.querySelectorAll('.skill-tab').forEach(t => t.classList.remove('active'));
    this.classList.add('active');
    currentTab = this.dataset.tab;
    skillsAnimated = false;
    renderSkills(currentTab);
    setTimeout(animateSkillBars, 100);
  });
});

// ---- PROJECT FILTERS ----
const filterBtns = document.querySelectorAll('.filter-btn');
const projectCards = document.querySelectorAll('.project-card');

const catMap = { ux: 'ux', design: 'design', web: 'web' };

filterBtns.forEach(btn => {
  btn.addEventListener('click', function() {
    filterBtns.forEach(b => b.classList.remove('active'));
    this.classList.add('active');
    const filter = this.dataset.filter;

    projectCards.forEach((card, i) => {
      const cat = card.dataset.cat;
      const show = filter === 'all' || cat === filter;
      if (show) {
        card.classList.remove('hidden');
        card.style.animationDelay = `${i * 0.05}s`;
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        setTimeout(() => {
          card.style.transition = 'opacity .4s ease, transform .4s ease';
          card.style.opacity = '1';
          card.style.transform = 'translateY(0)';
        }, i * 60 + 50);
      } else {
        card.classList.add('hidden');
      }
    });
  });
});

// ---- CONTACT FORM ----
const contactForm = document.getElementById('contactForm');
const formSuccess = document.getElementById('formSuccess');
const submitBtn = document.getElementById('submitBtn');

if (contactForm) {
  contactForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Enviando...';
    submitBtn.disabled = true;

    await new Promise(r => setTimeout(r, 1800));

    contactForm.style.display = 'none';
    formSuccess.style.display = 'flex';
  });
}

// ---- BACK TO TOP ----
const backToTop = document.getElementById('backToTop');

function toggleBackToTop() {
  backToTop.classList.toggle('visible', window.scrollY > 500);
}

backToTop.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// ---- INITIAL RENDER ----
renderSkills('design');
