
const ids = [
  'home', 'who', 'how', 'services', 'coaching', 'sprint',
  'fractional', 'focused', 'about', 'results', 'referrals',
  'resources', 'book'
];

function route() {
  let id = (location.hash || '#home').slice(1);
  if (!ids.includes(id)) id = 'home';

  document.querySelectorAll('.page').forEach(p =>
    p.classList.toggle('active', p.id === id)
  );

  document.getElementById('links').classList.remove('open');
  window.scrollTo(0, 0);
}

window.addEventListener('hashchange', route);

document.getElementById('menu').onclick = () =>
  document.getElementById('links').classList.toggle('open');

document.getElementById('searchBtn').onclick = () =>
  document.getElementById('search').classList.toggle('show');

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

document.getElementById('searchInput').oninput = e => {
  let q = e.target.value.toLowerCase();
  let hits = searchPages.filter(x =>
    x[0].toLowerCase().includes(q)
  );

  document.getElementById('searchResults').innerHTML = q
    ? (hits.length
        ? hits.map(x =>
            `<a style="display:block;padding:6px 0;color:#007EA0" href="#${x[1]}">${x[0]} →</a>`
          ).join('')
        : 'No matching page found.')
    : 'Try “coaching”, “focused support” or “leadership”.';
};

document.querySelectorAll('.acc button').forEach(b =>
  b.onclick = () => b.parentElement.classList.toggle('open')
);

document.querySelectorAll('.tab').forEach(b =>
  b.onclick = () => {
    document.querySelectorAll('.tab').forEach(t =>
      t.classList.remove('on')
    );

    b.classList.add('on');

    let f = b.dataset.filter;

    document.querySelectorAll('.resource').forEach(c =>
      c.classList.toggle(
        'hide',
        f !== 'all' && c.dataset.topic !== f
      )
    );
  }
);

document.getElementById('interest').onsubmit = e => {
  e.preventDefault();

  document.getElementById('formMsg').textContent =
    'Thank you. This prototype does not transmit information. Connect an approved secure form service before launch.';
};

route();

// Swipeable homepage testimonials with accessible previous/next controls.
const testimonialTrack = document.getElementById('testimonialTrack');

if (testimonialTrack) {
  const testimonialCards = [
    ...testimonialTrack.querySelectorAll('.testimonial-card')
  ];

  const testimonialDots = document.getElementById('testimonialDots');
  const prev = document.getElementById('testimonialPrev');
  const next = document.getElementById('testimonialNext');

  let activeTestimonial = 0;

  const stepWidth = () =>
    testimonialTrack.clientWidth +
    (parseFloat(getComputedStyle(testimonialTrack).gap) || 0);

  const updateDots = () =>
    [...testimonialDots.children].forEach((dot, i) => {
      dot.classList.toggle('active', i === activeTestimonial);
      dot.setAttribute(
        'aria-current',
        i === activeTestimonial ? 'true' : 'false'
      );
    });

  const goToTestimonial = index => {
    activeTestimonial =
      (index + testimonialCards.length) % testimonialCards.length;

    testimonialTrack.scrollTo({
      left: activeTestimonial * stepWidth(),
      behavior: 'smooth'
    });

    updateDots();
  };

  testimonialCards.forEach((card, i) => {
    const dot = document.createElement('button');

    dot.type = 'button';
    dot.className = 'testimonial-dot' + (i === 0 ? ' active' : '');
    dot.setAttribute('aria-label', `Show testimonial ${i + 1}`);
    dot.setAttribute('aria-current', i === 0 ? 'true' : 'false');

    dot.addEventListener('click', () => goToTestimonial(i));

    testimonialDots.appendChild(dot);
  });

  prev.addEventListener('click', () =>
    goToTestimonial(activeTestimonial - 1)
  );

  next.addEventListener('click', () =>
    goToTestimonial(activeTestimonial + 1)
  );

  let scrollTimer;

  testimonialTrack.addEventListener('scroll', () => {
    window.clearTimeout(scrollTimer);

    scrollTimer = window.setTimeout(() => {
      activeTestimonial = Math.max(
        0,
        Math.min(
          testimonialCards.length - 1,
          Math.round(testimonialTrack.scrollLeft / stepWidth())
        )
      );

      updateDots();
    }, 80);
  }, { passive: true });
}
