// Keep the regular link list available when JavaScript is disabled.
const navbar = document.querySelector('.navbar');
if (window.frameElement?.classList.contains('panel-iframe')) {
  navbar.classList.add('in-news-panel');
}

const links = navbar.querySelector('.nav-left');
const toggle = document.createElement('button');
toggle.type = 'button';
toggle.className = 'nav-toggle';
toggle.setAttribute('aria-label', document.documentElement.lang === 'ko' ? '메뉴' : 'Menu');
links.id = 'nav-links';
toggle.setAttribute('aria-controls', links.id);
toggle.setAttribute('aria-expanded', 'false');
links.before(toggle);

function closeMenu() {
  toggle.setAttribute('aria-expanded', 'false');
}

toggle.addEventListener('click', () => {
  toggle.setAttribute('aria-expanded', String(toggle.getAttribute('aria-expanded') !== 'true'));
});

document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
    closeMenu();
    toggle.focus();
  }
});

document.addEventListener('click', event => {
  if (!toggle.contains(event.target)) closeMenu();
});

document.addEventListener('focusin', event => {
  if (!navbar.contains(event.target)) closeMenu();
});
