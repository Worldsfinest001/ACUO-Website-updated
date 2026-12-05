const ids = [
  'home',
  'who',
  'how',
  'services',
  'coaching',
  'sprint',
  'fractional',
  'focused',
  'about',
  'results',
  'referrals',
  'resources',
  'book'
];

function route() {
  let id = (location.hash || '#home').slice(1);

  if (!ids.includes(id)) {
    id = 'home';
  }

  document.querySelectorAll('.page').forEach(page => {
    page.classList.toggle('active', page.id === id);
  });

  const links = document.getElementById('links');

  if (links) {
    links.classList.remove('open');
  }

  window.scrollTo(0, 0);
}

window.addEventListener('hashchange', route);

const menu = document.getElementById('menu');

if (menu) {
  menu.onclick = () => {
    document.getElementById('links')?.classList.toggle('open');
  };
}

const searchBtn = document.getElementById('searchBtn');

if (searchBtn) {
  searchBtn.onclick = () => {
    document.getElementById('search')?.classList.toggle('show');
  };
}

const searchPages = [
  ['Home', 'home'],
  ['Who We Help', 'who'],
  ['How We Work', 'how'],
  ['Services', 'services'],
  ['Business Coaching & Advising', 'coaching'],
  ['90-Day Execution Sprint', 'sprint'],
  ['Fractional / Interim CXO', 'fractional'],
  ['Focused Support', 'focused'],
  ['About Ben', 'about'],
  ['Testimonials', 'results'],
  ['Resources', 'resources'],
  ['For Referral Partners', 'referrals'],
  ['Book a Fit Call', 'book']
];

const searchInput = document.getElementById('searchInput');

if (searchInput) {
  searchInput.oninput = event => {
    const query = event.target.value.toLowerCase();

    const matches = searchPages.filter(page =>
      page[0].toLowerCase().includes(query)
    );

    const results = document.getElementById('searchResults');

    if (!results) return;

    results.innerHTML = query
      ? (
          matches.length
            ? matches.map(page =>
                `<a style="display:block;padding:6px 0;color:#007EA0" href="#${page[1]}">${page[0]} →</a>`
              ).join('')
            : 'No matching page found.'
        )
      : 'Try “coaching”, “focused support” or “leadership”.';
  };
}

// Accordion functionality
document.querySelectorAll('.acc button').forEach(button => {
  button.onclick = () => {
    button.parentElement.classList.toggle('open');
  };
});

// Resources filtering
document.querySelectorAll('.tab').forEach(button => {
  button.onclick = () => {
    document.querySelectorAll('.tab').forEach(tab => {
      tab.classList.remove('on');
    });

    button.classList.add('on');

    const filter = button.dataset.filter;

    document.querySelectorAll('.resource').forEach(card => {
      card.classList.toggle(
        'hide',
        filter !== 'all' && card.dataset.topic !== filter
      );
    });
  };
});

// Contact form prototype
const interestForm = document.getElementById('interest');

if (interestForm) {
  interestForm.onsubmit = event => {
    event.preventDefault();

    const message = document.getElementById('formMsg');

    if (message) {
      message.textContent =
        'Thank you. This prototype does not transmit information. Connect an approved secure form service before launch.';
    }
  };
}

// Initial page routing
route();

// Homepage testimonial carousel
const testimonialTrack = document.getElementById('testimonialTrack');

if (testimonialTrack) {
  const testimonialCards = [
    ...testimonialTrack.querySelectorAll('.testimonial-card')
  ];

  const testimonialDots = document.getElementById('testimonialDots');
  const previousButton = document.getElementById('testimonialPrev');
  const nextButton = document.getElementById('testimonialNext');

  let activeTestimonial = 0;
  let scrollTimer;

  const getStepWidth = () => {
    const gap = parseFloat(
      getComputedStyle(testimonialTrack).gap
    ) || 0;

    return testimonialTrack.clientWidth + gap;
  };

  const updateDots = () => {
    if (!testimonialDots) return;

    [...testimonialDots.children].forEach((dot, index) => {
      const active = index === activeTestimonial;

      dot.classList.toggle('active', active);
      dot.setAttribute('aria-current', active ? 'true' : 'false');
    });
  };

  const goToTestimonial = index => {
    if (!testimonialCards.length) return;

    activeTestimonial =
      (index + testimonialCards.length) % testimonialCards.length;

    testimonialTrack.scrollTo({
      left: activeTestimonial * getStepWidth(),
      behavior: 'smooth'
    });

    updateDots();
  };

  if (testimonialDots) {
    testimonialCards.forEach((card, index) => {
      const dot = document.createElement('button');

      dot.type = 'button';
      dot.className =
        'testimonial-dot' + (index === 0 ? ' active' : '');

      dot.setAttribute(
        'aria-label',
        `Show testimonial ${index + 1}`
      );

      dot.setAttribute(
        'aria-current',
        index === 0 ? 'true' : 'false'
      );

      dot.addEventListener('click', () => {
        goToTestimonial(index);
      });

      testimonialDots.appendChild(dot);
    });
  }

  previousButton?.addEventListener('click', () => {
    goToTestimonial(activeTestimonial - 1);
  });

  nextButton?.addEventListener('click', () => {
    goToTestimonial(activeTestimonial + 1);
  });

  testimonialTrack.addEventListener('scroll', () => {
    window.clearTimeout(scrollTimer);

    scrollTimer = window.setTimeout(() => {
      activeTestimonial = Math.max(
        0,
        Math.min(
          testimonialCards.length - 1,
          Math.round(
            testimonialTrack.scrollLeft / getStepWidth()
          )
        )
      );

      updateDots();
    }, 80);
  }, { passive: true });
}

// Six-testimonial proof strip
const proofTrack = document.getElementById('proofTrack');

if (proofTrack) {
  const proofCards = [
    ...proofTrack.querySelectorAll('.proof-card')
  ];

  const proofDots = document.getElementById('proofDots');
  const proofPrev = document.getElementById('proofPrev');
  const proofNext = document.getElementById('proofNext');

  let activeProof = 0;
  let proofTimer;
  let proofScrollTimer;

  const getProofStep = () => {
    const gap = parseFloat(
      getComputedStyle(proofTrack).gap
    ) || 0;

    return proofTrack.clientWidth + gap;
  };

  const updateProofDots = () => {
    if (!proofDots) return;

    [...proofDots.children].forEach((dot, index) => {
      const active = index === activeProof;

      dot.classList.toggle('active', active);
      dot.setAttribute('aria-current', active ? 'true' : 'false');
    });
  };

  const goToProof = index => {
    if (!proofCards.length) return;

    activeProof =
      (index + proofCards.length) % proofCards.length;

    proofTrack.scrollTo({
      left: activeProof * getProofStep(),
      behavior: 'smooth'
    });

    updateProofDots();
  };

  if (proofDots) {
    proofCards.forEach((card, index) => {
      const dot = document.createElement('button');

      dot.type = 'button';
      dot.className =
        'proof-dot' + (index === 0 ? ' active' : '');

      dot.setAttribute(
        'aria-label',
        `Show review ${index + 1}`
      );

      dot.setAttribute(
        'aria-current',
        index === 0 ? 'true' : 'false'
      );

      dot.addEventListener('click', () => {
        goToProof(index);
      });

      proofDots.appendChild(dot);
    });
  }

  proofPrev?.addEventListener('click', () => {
    goToProof(activeProof - 1);
  });

  proofNext?.addEventListener('click', () => {
    goToProof(activeProof + 1);
  });

  proofTrack.addEventListener('scroll', () => {
    window.clearTimeout(proofScrollTimer);

    proofScrollTimer = window.setTimeout(() => {
      activeProof = Math.max(
        0,
        Math.min(
          proofCards.length - 1,
          Math.round(
            proofTrack.scrollLeft / getProofStep()
          )
        )
      );

      updateProofDots();
    }, 80);
  }, { passive: true });

  // Automatic rotation
  const startProofRotation = () => {
    window.clearInterval(proofTimer);

    proofTimer = window.setInterval(() => {
      goToProof(activeProof + 1);
    }, 6000);
  };

  const stopProofRotation = () => {
    window.clearInterval(proofTimer);
  };

  startProofRotation();

  proofTrack.addEventListener('mouseenter', stopProofRotation);
  proofTrack.addEventListener('mouseleave', startProofRotation);

  proofTrack.addEventListener('touchstart', stopProofRotation, {
    passive: true
  });

  proofTrack.addEventListener('touchend', startProofRotation, {
    passive: true
  });

  proofPrev?.addEventListener('click', startProofRotation);
  proofNext?.addEventListener('click', startProofRotation);
}
