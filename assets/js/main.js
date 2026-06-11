// Footer year
document.querySelectorAll('[data-year]').forEach(el => el.textContent = new Date().getFullYear());

// Navbar scroll state
const navbar = document.getElementById('navbar');
const onScroll = () => {
  if (!navbar) return;
  navbar.classList.toggle('scrolled', window.scrollY > 12);

  const backToTop = document.getElementById('back-to-top');
  if (backToTop) backToTop.classList.toggle('show', window.scrollY > 600);
};
document.addEventListener('scroll', onScroll, { passive: true });
onScroll();

// Mobile menu toggle
const menuBtn = document.getElementById('menu-btn');
const mobileMenu = document.getElementById('mobile-menu');
if (menuBtn && mobileMenu) {
  menuBtn.addEventListener('click', () => {
    menuBtn.classList.toggle('open');
    mobileMenu.classList.toggle('open');
    document.body.classList.toggle('overflow-hidden');
  });
  mobileMenu.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      menuBtn.classList.remove('open');
      mobileMenu.classList.remove('open');
      document.body.classList.remove('overflow-hidden');
    });
  });
}

// Scroll-reveal via IntersectionObserver
const revealEls = document.querySelectorAll('[data-reveal]');
const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if (prefersReduced) {
  revealEls.forEach(el => el.classList.add('is-visible'));
} else if ('IntersectionObserver' in window) {
  const io = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });

  revealEls.forEach((el, i) => {
    el.style.setProperty('--reveal-delay', `${(i % 6) * 80}ms`);
    io.observe(el);
  });
} else {
  revealEls.forEach(el => el.classList.add('is-visible'));
}

// Accordion (FAQ)
document.querySelectorAll('.accordion-item').forEach(item => {
  const trigger = item.querySelector('.accordion-trigger');
  if (!trigger) return;
  trigger.addEventListener('click', () => {
    const wasOpen = item.classList.contains('open');
    item.parentElement.querySelectorAll('.accordion-item').forEach(i => i.classList.remove('open'));
    if (!wasOpen) item.classList.add('open');
  });
});

// Animated counters
const counters = document.querySelectorAll('[data-counter]');
if (counters.length) {
  const animateCounter = (el) => {
    const target = parseFloat(el.dataset.counter);
    const decimals = el.dataset.counter.includes('.') ? 1 : 0;
    const duration = 1600;
    const start = performance.now();

    const step = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const value = target * eased;
      el.textContent = decimals ? value.toFixed(1) : Math.round(value).toLocaleString('nl-NL');
      if (progress < 1) requestAnimationFrame(step);
      else el.textContent = decimals ? target.toFixed(1) : target.toLocaleString('nl-NL');
    };

    if (prefersReduced) {
      el.textContent = decimals ? target.toFixed(1) : target.toLocaleString('nl-NL');
    } else {
      requestAnimationFrame(step);
    }
  };

  if ('IntersectionObserver' in window) {
    const cIo = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          cIo.unobserve(entry.target);
        }
      });
    }, { threshold: 0.5 });
    counters.forEach(el => cIo.observe(el));
  } else {
    counters.forEach(animateCounter);
  }
}

// Active nav link based on current page
(() => {
  const path = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-link').forEach(link => {
    const href = link.getAttribute('href');
    if (href === path || (path === '' && href === 'index.html')) {
      link.classList.add('active');
    }
  });
})();

// Back to top click
const backToTop = document.getElementById('back-to-top');
if (backToTop) {
  backToTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: prefersReduced ? 'auto' : 'smooth' });
  });
}

// Tabs (e.g. Schakel / Automaat pricing toggle)
document.querySelectorAll('[data-tabs]').forEach(group => {
  const buttons = group.querySelectorAll('[data-tab-target]');
  const panels = group.querySelectorAll('[data-tab-panel]');
  buttons.forEach(btn => {
    btn.addEventListener('click', () => {
      buttons.forEach(b => b.classList.remove('tab-active'));
      panels.forEach(p => p.classList.add('hidden'));
      btn.classList.add('tab-active');
      const target = group.querySelector(`[data-tab-panel="${btn.dataset.tabTarget}"]`);
      if (target) target.classList.remove('hidden');
    });
  });
});

// Contact form (static demo, no backend wired up)
const contactForm = document.getElementById('contact-form');
if (contactForm) {
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const feedback = document.getElementById('form-feedback');
    if (feedback) {
      feedback.classList.remove('hidden');
      feedback.textContent = 'Bedankt! Je bericht is verzonden. We nemen zo snel mogelijk contact met je op.';
    }
    contactForm.reset();
  });
}
