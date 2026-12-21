const hamburger = document.querySelector('.hamburger');
const menuList = document.querySelector('.menu-list');
const overlay = document.querySelector('.overlay');

// Open menu by clicking the hamburger button
hamburger.addEventListener('click', () => {
    const isOpen = hamburger.getAttribute('aria-expanded') === 'true';
    hamburger.setAttribute('aria-expanded', !isOpen);
    hamburger.classList.toggle('open');
    menuList.classList.toggle('open');
    overlay.classList.toggle('active');
    hamburger.setAttribute('aria-label', isOpen ? 'Open menu' : 'Close menu');
});

// Close menu with escape
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && menuList.classList.contains('open')) {
        hamburger.click();
        hamburger.focus();
    }
});

// Close menu by clicking outside the menu
document.addEventListener('click', (e) => {
    if (!menuList.contains(e.target) && !hamburger.contains(e.target) && menuList.classList.contains('open')) {
        hamburger.click();
    }
});