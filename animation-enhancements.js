(function () {
    'use strict';

    var revealSelectors = [
        'section',
        '.main-header',
        '.hero',
        '.place-card',
        '.card',
        '.food-card',
        '.food-detail-card',
        '.destination-card',
        '.transport-card',
        '.route-card',
        '.info-card',
        '.culture-card',
        '.gallery-item',
        '.feature-card',
        '.booking-card',
        '.payment-card',
        '.service-card',
        '.team-card',
        '.timeline-item',
        '.footer-section'
    ];

    var staggerContainers = [
        '.places-grid',
        '.Bagan-grid',
        '.ကျိုက်ထီးရိုး-grid',
        '.အင်းလေး-grid',
        '.ကလော-grid',
        '.Mandalay-grid',
        '.Ngapali-grid',
        '.cards',
        '.card-grid',
        '.grid',
        '.gallery',
        '.features',
        '.destinations',
        '.food-grid',
        '.transport-grid',
        '.route-grid'
    ];

    function markPageLoaded() {
        document.body.classList.add('site-loaded');
    }

    function updateScrolledNav() {
        document.body.classList.toggle('nav-is-scrolled', window.scrollY > 12);
    }

    function prepareRevealItems() {
        var items = document.querySelectorAll(revealSelectors.join(','));
        items.forEach(function (item) {
            if (!item.hasAttribute('data-animate') && !item.closest('.navbar') && item.tagName !== 'SCRIPT') {
                item.setAttribute('data-animate', 'fade-up');
            }
        });

        document.querySelectorAll(staggerContainers.join(',')).forEach(function (container) {
            container.setAttribute('data-stagger', '');
            Array.prototype.slice.call(container.children).forEach(function (child, index) {
                if (!child.hasAttribute('data-animate')) {
                    child.setAttribute('data-animate', 'fade-up');
                }
                child.style.setProperty('--motion-delay', Math.min(index * 70, 420) + 'ms');
            });
        });
    }

    function revealWithObserver() {
        var items = document.querySelectorAll('[data-animate]');

        if (!('IntersectionObserver' in window)) {
            items.forEach(function (item) {
                item.classList.add('is-visible');
            });
            return;
        }

        var observer = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    entry.target.classList.add('is-visible');
                    observer.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.12,
            rootMargin: '0px 0px -8% 0px'
        });

        items.forEach(function (item) {
            observer.observe(item);
        });
    }

    document.addEventListener('DOMContentLoaded', function () {
        prepareRevealItems();
        revealWithObserver();
        requestAnimationFrame(markPageLoaded);
        updateScrolledNav();
    });

    window.addEventListener('scroll', updateScrolledNav, { passive: true });
})();
