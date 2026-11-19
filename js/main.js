
const burgerMenu = document.querySelector('.burger-menu');
const mobileMenu = document.querySelector('.mobile-menu');

if (burgerMenu && mobileMenu) {
  burgerMenu.addEventListener('click', () => {
    burgerMenu.classList.toggle('active');
    mobileMenu.classList.toggle('active');
  });

  mobileMenu.addEventListener('click', (e) => {
    if (e.target !== mobileMenu) return;
    burgerMenu.classList.remove('active');
    mobileMenu.classList.remove('active');
  });

  const menuLinks = mobileMenu.querySelectorAll('.nav-item');
  menuLinks.forEach(link => {
    link.addEventListener('click', () => {
      burgerMenu.classList.remove('active');
      mobileMenu.classList.remove('active');
    });
  });
}

const aboutVideo = document.querySelector('.about-video-small');
if (aboutVideo && 'IntersectionObserver' in window) {
  new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) aboutVideo.play().catch(() => {});
      else aboutVideo.pause();
    });
  }).observe(aboutVideo);
}

const heroSliderEl = document.querySelector('.hero-slider');
const counterEl = document.querySelector('.hero-counter');
const captionEl = document.getElementById('heroCaption');
const currentCounter = counterEl && counterEl.querySelector('.current');

if (heroSliderEl && counterEl && captionEl && currentCounter && typeof Swiper !== 'undefined') {
  const captions = [
    'RISE Café <span class="arrow">→</span>',
    'Квартира у ЖК «Кандинський» <span class="arrow">→</span>',
    'Приватний будинок у Східниці <span class="arrow">→</span>'
  ];

  new Swiper(heroSliderEl, {
    loop: true,
    speed: 1200,
    allowTouchMove: false,
    autoplay: {
      delay: 3000,
      disableOnInteraction: false,
    },
    on: {
      slideChangeTransitionStart() {
        captionEl.style.opacity = '0';
        counterEl.style.opacity = '0';
      },
      slideChangeTransitionEnd() {
        captionEl.innerHTML = captions[this.realIndex];
        currentCounter.textContent = this.realIndex + 1;
        captionEl.style.opacity = '1';
        counterEl.style.opacity = '1';
      },
    },
  });
}

const contactTriggers = document.querySelectorAll('.nav-item.contacts');
const overlay = document.getElementById('contactOverlay');
const panel = document.getElementById('contactPanel');
const closeBtn = document.getElementById('contactPanelClose');

if (contactTriggers.length > 0 && overlay && panel && closeBtn) {
  function openPanel(e) {
    e.preventDefault();
    overlay.classList.add('open');
  }

  function closePanel() {
    overlay.classList.remove('open');
  }

  contactTriggers.forEach(trigger => {
    trigger.addEventListener('click', openPanel);
  });

  closeBtn.addEventListener('click', closePanel);

  overlay.addEventListener('click', (e) => {
    if (e.target === overlay) closePanel();
  });
}

const projectsMore = document.getElementById('projectsMore');
const projectsHide = document.getElementById('projectsHide');
const projectsExtra = document.getElementById('projectsExtra');

if (projectsMore && projectsHide && projectsExtra) {
  projectsMore.addEventListener('click', (e) => {
    e.preventDefault();
    projectsExtra.classList.add('open');
    projectsMore.setAttribute('aria-expanded', 'true');
    projectsMore.classList.add('hidden');
    projectsHide.classList.remove('hidden');
  });

  projectsHide.addEventListener('click', (e) => {
    e.preventDefault();
    projectsExtra.classList.remove('open');
    projectsMore.setAttribute('aria-expanded', 'false');
    projectsHide.classList.add('hidden');
    projectsMore.classList.remove('hidden');
    document.getElementById('projects').scrollIntoView({ behavior: 'smooth' });
  });
}

const logoLink = document.querySelector('.logo-link');
if (logoLink && document.querySelector('.hero-slider')) {
  logoLink.addEventListener('click', (e) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

const copyToast = document.createElement('div');
copyToast.className = 'copy-toast';
copyToast.setAttribute('role', 'status');
copyToast.setAttribute('aria-live', 'polite');
copyToast.textContent = 'Пошту скопійовано в буфер обміну';
document.body.appendChild(copyToast);

let copyToastTimer;
function showCopyToast() {
  copyToast.classList.add('show');
  clearTimeout(copyToastTimer);
  copyToastTimer = setTimeout(() => copyToast.classList.remove('show'), 2200);
}

function copyText(text) {
  if (navigator.clipboard && window.isSecureContext) {
    return navigator.clipboard.writeText(text);
  }
  // запасной вариант для страниц без https (например, открытых прямо с диска)
  return new Promise((resolve, reject) => {
    const field = document.createElement('textarea');
    field.value = text;
    field.setAttribute('readonly', '');
    field.style.position = 'fixed';
    field.style.opacity = '0';
    document.body.appendChild(field);
    field.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(field);
    ok ? resolve() : reject();
  });
}

document.querySelectorAll('a[href^="mailto:"]').forEach(link => {
  link.addEventListener('click', (e) => {
    e.preventDefault();
    const email = link.getAttribute('href').replace('mailto:', '');
    copyText(email).then(showCopyToast).catch(() => {
      window.location.href = link.href;
    });
  });
});

if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  document.querySelectorAll('.project-card, .next-project').forEach(card => {
    card.addEventListener('click', (e) => {
      if (e.ctrlKey || e.metaKey || e.shiftKey || e.button !== 0) return;
      e.preventDefault();
      let navigated = false;
      const go = () => {
        if (navigated) return;
        navigated = true;
        window.location.href = card.href;
      };
      // ждём конца CSS-перехода body.leaving, с запасным таймаутом на случай,
      // если transitionend по какой-то причине не сработает
      document.body.addEventListener('transitionend', go, { once: true });
      setTimeout(go, 400);
      document.body.classList.add('leaving');
    });
  });
  window.addEventListener('pageshow', () => document.body.classList.remove('leaving'));
}

if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const revealTargets = document.querySelectorAll(
    '.about-title-wrap, .about-text-group, .about-img-large, .projects-head, ' +
    '.projects-section > .projects-grid > .project-card, .service-row, .faq-title, .faq-list'
  );

  const revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('in');
      revealObserver.unobserve(entry.target);
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });

  revealTargets.forEach(el => {
    el.classList.add('reveal');
    if (el.classList.contains('project-card')) {
      const index = Array.prototype.indexOf.call(el.parentNode.children, el);
      el.style.transitionDelay = (index % 2) * 0.1 + 's';
    }
    revealObserver.observe(el);
  });
}

document.querySelectorAll('.service-row').forEach(row => {
  const more = row.querySelector('.service-more');
  const detail = row.querySelector('.service-detail');
  more.addEventListener('click', e => {
    e.preventDefault();
    if (!detail) return;
    const open = row.classList.toggle('open');
    more.setAttribute('aria-expanded', String(open));
    more.querySelector('.service-plus').textContent = open ? '−' : '+';
  });
});

const faqItems = document.querySelectorAll('.faq-item');

faqItems.forEach(item => {
  const btn = item.querySelector('.faq-q');
  btn.addEventListener('click', () => {
    const willOpen = !item.classList.contains('open');
    faqItems.forEach(other => {
      other.classList.remove('open');
      other.querySelector('.faq-q').setAttribute('aria-expanded', 'false');
    });
    if (willOpen) {
      item.classList.add('open');
      btn.setAttribute('aria-expanded', 'true');
    }
  });
});