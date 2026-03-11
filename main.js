// ==============================
// HERO IMAGE LOAD ANIMATION
// ==============================
const heroBg = document.getElementById('heroBg');
if (heroBg) {
  const img = new Image();
  img.src = 'hero-bg.png';
  img.onload = () => {
    // Small delay so the transition is visible
    requestAnimationFrame(() => {
      setTimeout(() => heroBg.classList.add('loaded'), 80);
    });
  };
  // Fallback: show anyway after 3s if image fails to fire onload
  setTimeout(() => heroBg.classList.add('loaded'), 3000);
}

// ==============================
// NAVBAR SCROLL EFFECT
// ==============================
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 20);
});

// ==============================
// MOBILE NAV TOGGLE
// ==============================
const navToggle = document.querySelector('.nav-toggle');
const navLinks = document.querySelector('.nav-links');

navToggle?.addEventListener('click', () => {
  navLinks.classList.toggle('open');
});

// Close mobile menu on link click
navLinks?.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => navLinks.classList.remove('open'));
});

// ==============================
// REVEAL ON SCROLL
// ==============================
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
);

document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

// ==============================
// ANIMATED COUNTERS
// ==============================
function animateCounter(el, target, duration = 1800) {
  const isFloat = !Number.isInteger(target);
  const decimals = isFloat ? 1 : 0;
  const isMoney = target >= 1000;
  let start = null;

  function formatNumber(num) {
    if (isMoney) {
      return '$' + num.toLocaleString('en-US', { maximumFractionDigits: 0 });
    }
    return num.toFixed(decimals);
  }

  function step(timestamp) {
    if (!start) start = timestamp;
    const progress = Math.min((timestamp - start) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3); // ease-out cubic
    const current = eased * target;
    el.textContent = formatNumber(current);
    if (progress < 1) requestAnimationFrame(step);
    else el.textContent = formatNumber(target);
  }

  requestAnimationFrame(step);
}

const counterObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const target = parseFloat(el.dataset.target);
        animateCounter(el, target);
        counterObserver.unobserve(el);
      }
    });
  },
  { threshold: 0.5 }
);

document.querySelectorAll('.stat-number[data-target]').forEach(el => counterObserver.observe(el));

// ==============================
// SMOOTH ACTIVE NAV HIGHLIGHT
// ==============================
const sections = document.querySelectorAll('section[id]');
const navItems = document.querySelectorAll('.nav-links a');

const activeObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        navItems.forEach(link => {
          link.style.color = '';
          if (link.getAttribute('href') === `#${entry.target.id}`) {
            link.style.color = 'var(--teal-dark)';
          }
        });
      }
    });
  },
  { threshold: 0.4 }
);

sections.forEach(section => activeObserver.observe(section));
