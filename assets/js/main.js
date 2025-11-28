// assets/js/main.js

// Helper: select
const $ = (selector, scope = document) => scope.querySelector(selector);
const $$ = (selector, scope = document) => Array.from(scope.querySelectorAll(selector));

// === Theme toggle ===
(function initTheme() {
    const root = document.documentElement;
    const toggle = $('#themeToggle');
    if (!toggle) return;

    const saved = localStorage.getItem('theme');
    if (saved === 'dark') {
        root.setAttribute('data-theme', 'dark');
        toggle.querySelector('.theme-icon').textContent = '🌙';
    } else {
        root.setAttribute('data-theme', 'light');
        toggle.querySelector('.theme-icon').textContent = '☀️';
    }

    toggle.addEventListener('click', () => {
        const current = root.getAttribute('data-theme') || 'light';
        const next = current === 'light' ? 'dark' : 'light';
        root.setAttribute('data-theme', next);
        localStorage.setItem('theme', next);
        toggle.querySelector('.theme-icon').textContent = next === 'light' ? '☀️' : '🌙';
    });
})();

// === Mobile nav ===
(function initNav() {
    const navToggle = $('.nav-toggle');
    const navLinks = $('.nav-links');
    if (!navToggle || !navLinks) return;

    navToggle.addEventListener('click', () => {
        navLinks.classList.toggle('open');
    });

    // Close menu when clicking link (mobile)
    $$('.nav-link', navLinks).forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('open');
        });
    });
})();

// === Back to top button ===
(function initBackToTop() {
    const btn = $('#backToTop');
    if (!btn) return;

    window.addEventListener('scroll', () => {
        if (window.scrollY > 200) {
            btn.style.display = 'flex';
        } else {
            btn.style.display = 'none';
        }
    });

    btn.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
})();

// === Accordion (Research page) ===
(function initAccordion() {
    const items = $$('.accordion-item');
    if (!items.length) return;

    items.forEach(item => {
        const header = $('.accordion-header', item);
        const icon = $('.accordion-icon', item);

        header.addEventListener('click', () => {
            const isOpen = item.classList.contains('open');
            items.forEach(i => {
                i.classList.remove('open');
                const ic = $('.accordion-icon', i);
                if (ic) ic.textContent = '+';
            });
            if (!isOpen) {
                item.classList.add('open');
                if (icon) icon.textContent = '−';
            }
        });
    });
})();

// === Publication filter (Publications page) ===
(function initPublicationFilter() {
    const buttons = $$('.filter-btn');
    const items = $$('.pub-item');
    if (!buttons.length || !items.length) return;

    buttons.forEach(btn => {
        btn.addEventListener('click', () => {
            const type = btn.getAttribute('data-filter');
            buttons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            items.forEach(item => {
                const t = item.getAttribute('data-type');
                if (type === 'all' || t === type) {
                    item.style.display = 'list-item';
                } else {
                    item.style.display = 'none';
                }
            });
        });
    });
})();
