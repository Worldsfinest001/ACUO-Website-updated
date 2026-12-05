/* ACUO website interactions — button and navigation fix */
(() => {
  'use strict';

  const ready = (fn) => {
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', fn, { once: true });
    else fn();
  };

  ready(() => {
    const pageIds = new Set([
      'home', 'who', 'how', 'services', 'coaching', 'sprint',
      'fractional', 'focused', 'about', 'results', 'referrals',
      'resources', 'book'
    ]);

    const menu = document.getElementById('menu');
    const links = document.getElementById('links');
    const searchBtn = document.getElementById('searchBtn');
    const search = document.getElementById('search');
    const searchInput = document.getElementById('searchInput');
    const searchResults = document.getElementById('searchResults');

    function closeMenu() {
      if (links) links.classList.remove('open');
      if (menu) menu.setAttribute('aria-expanded', 'false');
    }

    function showPage() {
      const requested = (window.location.hash || '#home').slice(1);
      const pageId = pageIds.has(requested) ? requested : 'home';
      document.querySelectorAll('.page').forEach((page) => {
        page.classList.toggle('active', page.id === pageId);
      });
      closeMenu();
      window.scrollTo({ top: 0, behavior: 'auto' });
    }

    // All internal page links use the same hash-based page navigation.
    document.addEventListener('click', (event) => {
      const link = event.target.closest('a[href^="#"]');
      if (!link) return;
      const target = link.getAttribute('href').slice(1);
      if (!pageIds.has(target)) return;
      event.preventDefault();
      if (window.location.hash === `#${target}`) showPage();
      else window.location.hash = target;
    });

    window.addEventListener('hashchange', showPage);
    showPage();

    if (menu && links) {
      menu.setAttribute('aria-expanded', 'false');
      menu.setAttribute('aria-controls', 'links');
      menu.addEventListener('click', () => {
        const isOpen = links.classList.toggle('open');
        menu.setAttribute('aria-expanded', String(isOpen));
      });
    }

    if (searchBtn && search) {
      searchBtn.setAttribute('aria-expanded', 'false');
      searchBtn.setAttribute('aria-controls', 'search');
      searchBtn.addEventListener('click', () => {
        const isOpen = search.classList.toggle('show');
        searchBtn.setAttribute('aria-expanded', String(isOpen));
        if (isOpen && searchInput) searchInput.focus();
      });
    }

    const searchPages = [
      ['Home', 'home'], ['Who We Help', 'who'], ['How We Work', 'how'],
      ['Services', 'services'], ['Business Coaching & Advising', 'coaching'],
      ['90-Day Execution Sprint', 'sprint'], ['Fractional / Interim CXO', 'fractional'],
      ['Focused Support', 'focused'], ['About Ben', 'about'],
      ['Testimonials', 'results'], ['Resources', 'resources'],
      ['For Referral Partners', 'referrals'], ['Book a Fit Call', 'book']
    ];

    if (searchInput && searchResults) {
      searchInput.addEventListener('input', () => {
        const query = searchInput.value.trim().toLowerCase();
        if (!query) {
          searchResults.textContent = 'Try “coaching”, “focused support” or “leadership”.';
          return;
        }
        const matches = searchPages.filter(([label]) => label.toLowerCase().includes(query));
        if (!matches.length) {
          searchResults.textContent = 'No matching page found.';
          return;
        }
        searchResults.replaceChildren(...matches.map(([label, id]) => {
          const result = document.createElement('a');
          result.href = `#${id}`;
          result.textContent = `${label} →`;
          result.style.cssText = 'display:block;padding:6px 0;color:#007EA0';
          return result;
        }));
      });
    }

    // Expand/collapse the People, Strategy, Execution and Cash accordions.
    document.querySelectorAll('.acc button').forEach((button) => {
      button.setAttribute('aria-expanded', String(button.parentElement.classList.contains('open')));
      button.addEventListener('click', () => {
        const panel = button.parentElement;
        const isOpen = panel.classList.toggle('open');
        button.setAttribute('aria-expanded', String(isOpen));
      });
    });

    // Resource topic filters.
    const tabs = [...document.querySelectorAll('.tab')];
    const resources = [...document.querySelectorAll('.resource')];
    tabs.forEach((button) => {
      button.addEventListener('click', () => {
        tabs.forEach((tab) => {
          const selected = tab === button;
          tab.classList.toggle('on', selected);
          tab.setAttribute('aria-pressed', String(selected));
        });
        const filter = button.dataset.filter || 'all';
        resources.forEach((card) => {
          card.classList.toggle('hide', filter !== 'all' && card.dataset.topic !== filter);
        });
      });
    });

    // The prototype form intentionally does not send or store personal information.
    const interestForm = document.getElementById('interest');
    if (interestForm) {
      interestForm.addEventListener('submit', (event) => {
        event.preventDefault();
        const message = document.getElementById('formMsg');
        if (message) message.textContent = 'Thank you. This prototype does not transmit information. Connect an approved secure form service before launch.';
      });
    }

    // Homepage testimonial excerpt carousel and its previous/next/dot buttons.
    const proofTrack = document.getElementById('proofTrack');
    const proofDots = document.getElementById('proofDots');
    const proofPrev = document.getElementById('proofPrev');
    const proofNext = document.getElementById('proofNext');

    if (proofTrack && proofDots && proofPrev && proofNext) {
      const cards = [...proofTrack.querySelectorAll('.proof-card')];
      if (cards.length) {
        let index = 0;
        let timer = null;
        let scrollTimer = null;
        const visibleCount = () => window.matchMedia('(max-width: 740px)').matches ? 1 : 3;
        const maxIndex = () => Math.max(0, cards.length - visibleCount());
        const step = () => {
          const card = cards[0];
          return card.getBoundingClientRect().width + (parseFloat(getComputedStyle(proofTrack).gap) || 0);
        };
        const updateDots = () => [...proofDots.children].forEach((dot, i) => {
          dot.classList.toggle('active', i === index);
          dot.setAttribute('aria-current', i === index ? 'true' : 'false');
        });
        const goTo = (nextIndex, smooth = true) => {
          index = nextIndex > maxIndex() ? 0 : nextIndex < 0 ? maxIndex() : nextIndex;
          proofTrack.scrollTo({ left: index * step(), behavior: smooth ? 'smooth' : 'auto' });
          updateDots();
        };
        const stopRotation = () => window.clearInterval(timer);
        const startRotation = () => {
          stopRotation();
          if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches && cards.length > visibleCount()) {
            timer = window.setInterval(() => goTo(index + 1), 5500);
          }
        };

        proofDots.replaceChildren();
        cards.forEach((card, i) => {
          const dot = document.createElement('button');
          dot.type = 'button';
          dot.className = `testimonial-dot${i === 0 ? ' active' : ''}`;
          dot.setAttribute('aria-label', `Show testimonial excerpt ${i + 1}`);
          dot.setAttribute('aria-current', i === 0 ? 'true' : 'false');
          dot.addEventListener('click', () => {
            stopRotation();
            goTo(Math.min(i, maxIndex()));
            startRotation();
          });
          proofDots.appendChild(dot);
        });

        proofPrev.addEventListener('click', () => { stopRotation(); goTo(index - 1); startRotation(); });
        proofNext.addEventListener('click', () => { stopRotation(); goTo(index + 1); startRotation(); });
        proofTrack.addEventListener('mouseenter', stopRotation);
        proofTrack.addEventListener('mouseleave', startRotation);
        proofTrack.addEventListener('focusin', stopRotation);
        proofTrack.addEventListener('focusout', startRotation);
        proofTrack.addEventListener('scroll', () => {
          window.clearTimeout(scrollTimer);
          scrollTimer = window.setTimeout(() => {
            index = Math.min(maxIndex(), Math.round(proofTrack.scrollLeft / step()));
            updateDots();
          }, 100);
        }, { passive: true });
        window.addEventListener('resize', () => goTo(Math.min(index, maxIndex()), false));
        startRotation();
      }
    }
  });
})();
