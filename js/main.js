const authLinks = document.querySelectorAll('[data-auth-link]');

authLinks.forEach((link) => {
    link.addAttribute?.('aria-label', link.textContent.trim());
});

