(() => {
  const header = document.querySelector('header');
  const headerRow = header && header.firstElementChild;
  const nav = headerRow && headerRow.querySelector('nav');
  const controls = headerRow && headerRow.lastElementChild;

  if (!header || !nav || !controls) return;

  if (!nav.id) nav.id = 'primary-navigation';
  nav.setAttribute('aria-label', 'Primary navigation');

  const menuButton = document.createElement('button');
  menuButton.className = 'mobile-menu-toggle';
  menuButton.type = 'button';
  menuButton.setAttribute('aria-label', 'Open navigation');
  menuButton.setAttribute('aria-expanded', 'false');
  menuButton.setAttribute('aria-controls', nav.id);
  menuButton.innerHTML = '<span class="material-symbols-outlined" aria-hidden="true">menu</span>';
  controls.prepend(menuButton);

  if (!nav.querySelector('[data-path="contact"]')) {
    const contactLink = document.createElement('a');
    contactLink.className = 'mobile-nav-contact';
    contactLink.href = '#contact';
    contactLink.dataset.path = 'contact';
    contactLink.textContent = 'Contact';
    nav.appendChild(contactLink);
  }

  const menuIcon = menuButton.querySelector('.material-symbols-outlined');
  const setMenuOpen = (isOpen) => {
    nav.classList.toggle('mobile-open', isOpen);
    menuButton.setAttribute('aria-expanded', String(isOpen));
    menuButton.setAttribute('aria-label', isOpen ? 'Close navigation' : 'Open navigation');
    menuIcon.textContent = isOpen ? 'close' : 'menu';
  };

  menuButton.addEventListener('click', () => {
    setMenuOpen(menuButton.getAttribute('aria-expanded') !== 'true');
  });

  nav.addEventListener('click', (event) => {
    if (event.target.closest('a')) setMenuOpen(false);
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && nav.classList.contains('mobile-open')) {
      setMenuOpen(false);
      menuButton.focus();
    }
  });

  document.addEventListener('click', (event) => {
    if (!header.contains(event.target)) setMenuOpen(false);
  });

  window.addEventListener('resize', () => {
    if (window.innerWidth >= 1024) setMenuOpen(false);
  });
})();
