// =========================================
// ACUO WEBSITE NAVIGATION
// =========================================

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

    document.getElementById('links')?.classList.remove('open');

    window.scrollTo(0, 0);
}

window.addEventListener('hashchange', route);


// =========================================
// MOBILE NAVIGATION
// =========================================

const menu = document.getElementById('menu');

if (menu) {
    menu.addEventListener('click', () => {
        document.getElementById('links')?.classList.toggle('open');
    });
}


// =========================================
// SEARCH
// =========================================

const searchBtn = document.getElementById('searchBtn');

if (searchBtn) {
    searchBtn.addEventListener('click', () => {
        document.getElementById('search')?.classList.toggle('show');
    });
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
    searchInput.addEventListener('input', event => {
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
                        `<a style="display:block;padding:6px 0;color:#007EA0"
                            href="#${page[1]}">${page[0]} →</a>`
                    ).join('')
                    : 'No matching page found.'
            )
            : 'Try “coaching”, “focused support” or “leadership”.';
    });
}


// =========================================
// ACCORDIONS
// =========================================

document.querySelectorAll('.acc button').forEach(button => {
    button.addEventListener('click', () => {
        button.parentElement.classList.toggle('open');
    });
});


// =========================================
// RESOURCES FILTER
// =========================================

document.querySelectorAll('.tab').forEach(button => {
    button.addEventListener('click', () => {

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
    });
});


// =========================================
// CONTACT FORM
// =========================================

const interestForm = document.getElementById('interest');

if (interestForm) {
    interestForm.addEventListener('submit', event => {
        event.preventDefault();

        const message = document.getElementById('formMsg');

        if (message) {
            message.textContent =
                'Thank you. This prototype does not transmit information. Connect an approved secure form service before launch.';
        }
    });
}


// =========================================
// INITIAL ROUTE
// =========================================

route();


// =========================================
// HOMEPAGE TESTIMONIAL CAROUSEL
// =========================================

const proofTrack = document.getElementById('proofTrack');

if (proofTrack) {

    const proofCards = [
        ...proofTrack.querySelectorAll('.proof-card')
    ];

    const proofDots = document.getElementById('proofDots');
    const proofPrev = document.getElementById('proofPrev');
    const proofNext = document.getElementById('proofNext');

    let activeProof = 0;
    let proofTimer = null;

    let touchStartX = 0;
    let touchEndX = 0;

    const reducedMotion = window.matchMedia(
        '(prefers-reduced-motion: reduce)'
    );

    // Display all six cards in a circular order.
    // Three are visible on desktop.
    // One is visible on mobile.

    function renderProofCards() {

        const orderedCards = [
            ...proofCards.slice(activeProof),
            ...proofCards.slice(0, activeProof)
        ];

        proofTrack.replaceChildren(...orderedCards);
    }


    // Update active navigation indicator.

    function updateProofDots() {

        if (!proofDots) return;

        [...proofDots.children].forEach((dot, index) => {

            const isActive = index === activeProof;

            dot.classList.toggle('active', isActive);

            dot.setAttribute(
                'aria-current',
                isActive ? 'true' : 'false'
            );
        });
    }


    // Move to a particular review.

    function goToProof(index) {

        if (!proofCards.length) return;

        activeProof =
            (index + proofCards.length) % proofCards.length;

        renderProofCards();

        updateProofDots();
    }


    // Build six navigation indicators.

    if (proofDots) {

        proofDots.innerHTML = '';

        proofCards.forEach((card, index) => {

            const dot = document.createElement('button');

            dot.type = 'button';

            dot.className =
                'testimonial-dot' +
                (index === 0 ? ' active' : '');

            dot.setAttribute(
                'aria-label',
                `Show testimonial ${index + 1}`
            );

            dot.setAttribute(
                'aria-current',
                index === 0 ? 'true' : 'false'
            );

            dot.addEventListener('click', () => {

                stopProofRotation();

                goToProof(index);

                startProofRotation();
            });

            proofDots.appendChild(dot);
        });
    }


    // Previous and next controls.

    if (proofPrev) {
        proofPrev.addEventListener('click', () => {

            stopProofRotation();

            goToProof(activeProof - 1);

            startProofRotation();
        });
    }

    if (proofNext) {
        proofNext.addEventListener('click', () => {

            stopProofRotation();

            goToProof(activeProof + 1);

            startProofRotation();
        });
    }


    // Swipe support for mobile and touch devices.

    proofTrack.addEventListener('touchstart', event => {

        touchStartX = event.changedTouches[0].screenX;

        stopProofRotation();

    }, { passive: true });


    proofTrack.addEventListener('touchend', event => {

        touchEndX = event.changedTouches[0].screenX;

        const difference = touchStartX - touchEndX;

        if (Math.abs(difference) > 45) {

            if (difference > 0) {
                goToProof(activeProof + 1);
            } else {
                goToProof(activeProof - 1);
            }
        }

        startProofRotation();

    }, { passive: true });


    // Pause when visitors interact with the carousel.

    proofTrack.addEventListener('mouseenter', stopProofRotation);

    proofTrack.addEventListener('mouseleave', startProofRotation);

    proofTrack.addEventListener('focusin', stopProofRotation);

    proofTrack.addEventListener('focusout', startProofRotation);


    // Automatic rotation.

    function stopProofRotation() {

        if (proofTimer) {
            clearInterval(proofTimer);
            proofTimer = null;
        }
    }


    function startProofRotation() {

        stopProofRotation();

        if (reducedMotion.matches) return;

        proofTimer = setInterval(() => {

            goToProof(activeProof + 1);

        }, 5500);
    }


    // Initialize carousel.

    renderProofCards();

    updateProofDots();

    startProofRotation();

}
