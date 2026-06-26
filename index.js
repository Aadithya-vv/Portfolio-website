// Initialize polished interactions and accessibility behavior for the portfolio.
document.addEventListener('DOMContentLoaded', () => {
  const nav = document.querySelector('.site-nav');
  const navToggle = document.querySelector('.nav-toggle');
  const navLinksWrapper = document.querySelector('.nav-links-wrapper');
  const navLinks = Array.from(document.querySelectorAll('.nav-links a'));
  const revealItems = Array.from(document.querySelectorAll('.reveal'));
  const backToTopButton = document.querySelector('.back-to-top');
  const sections = Array.from(document.querySelectorAll('main section[id]'));
  const typingTarget = document.getElementById('typing-subtitle');
  const buttons = Array.from(document.querySelectorAll('.btn'));

  const setNavState = () => {
    const scrolled = window.scrollY > 24;
    nav?.classList.toggle('scrolled', scrolled);
    backToTopButton?.classList.toggle('is-visible', window.scrollY > 700);
  };

  const closeMobileMenu = () => {
    navLinksWrapper?.classList.remove('is-open');
    navToggle?.setAttribute('aria-expanded', 'false');
  };

  navToggle?.addEventListener('click', () => {
    const isOpen = navLinksWrapper?.classList.toggle('is-open');
    navToggle.setAttribute('aria-expanded', String(Boolean(isOpen)));
  });

  navLinks.forEach((link) => {
    link.addEventListener('click', () => {
      if (window.innerWidth <= 760) {
        closeMobileMenu();
      }
    });
  });

  document.addEventListener('click', (event) => {
    if (window.innerWidth > 760) {
      return;
    }
    const clickedInsideNav = nav?.contains(event.target);
    if (!clickedInsideNav) {
      closeMobileMenu();
    }
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      closeMobileMenu();
    }
  });

  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.16 }
  );

  revealItems.forEach((item) => revealObserver.observe(item));

  const sectionObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          navLinks.forEach((link) => {
            const targetId = link.getAttribute('href')?.slice(1);
            link.classList.toggle('active', targetId === entry.target.id);
          });
        }
      });
    },
    { threshold: 0.45 }
  );

  sections.forEach((section) => sectionObserver.observe(section));

  const typeSubtitle = () => {
    if (!typingTarget) {
      return;
    }

    const text = typingTarget.dataset.text || '';
    let index = 0;

    const tick = () => {
      typingTarget.textContent = text.slice(0, index);
      index += 1;
      if (index <= text.length) {
        window.setTimeout(tick, 55);
      }
    };

    window.setTimeout(tick, 650);
  };

  const createRipple = (event, button) => {
    const ripple = document.createElement('span');
    ripple.className = 'ripple';
    const rect = button.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    ripple.style.width = `${size}px`;
    ripple.style.height = `${size}px`;
    ripple.style.left = `${event.clientX - rect.left}px`;
    ripple.style.top = `${event.clientY - rect.top}px`;
    button.appendChild(ripple);
    window.setTimeout(() => ripple.remove(), 600);
  };

  buttons.forEach((button) => {
    button.addEventListener('click', (event) => {
      createRipple(event, button);
    });
  });

  backToTopButton?.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  window.addEventListener('scroll', setNavState, { passive: true });
  window.addEventListener('resize', () => {
    if (window.innerWidth > 760) {
      closeMobileMenu();
    }
  });

  setNavState();
  typeSubtitle();
});
