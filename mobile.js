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

(() => {
  const trigger = document.querySelector('[data-open-message-dialog]');
  const dialog = document.querySelector('[data-message-dialog]');
  const statusDialog = document.querySelector('[data-message-status]');
  const form = dialog && dialog.querySelector('[data-message-form]');

  if (!trigger || !dialog || !statusDialog || !form || typeof dialog.showModal !== 'function') return;

  let opener = trigger;

  trigger.addEventListener('click', (event) => {
    event.preventDefault();
    opener = trigger;
    dialog.showModal();
    const nameField = form.querySelector('[name="name"]');
    if (nameField) nameField.focus();
  });

  dialog.querySelectorAll('[data-close-message]').forEach((button) => {
    button.addEventListener('click', () => dialog.close());
  });

  dialog.addEventListener('click', (event) => {
    if (event.target === dialog) dialog.close();
  });

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    if (!form.reportValidity()) return;

    const formData = new FormData(form);
    const name = String(formData.get('name') || '').trim();
    const email = String(formData.get('email') || '').trim();
    const message = String(formData.get('message') || '').trim();
    const recipient = trigger.getAttribute('href').replace(/^mailto:/i, '');
    const subject = `Portfolio message from ${name}`;
    const body = `Name: ${name}\nEmail: ${email}\n\n${message}`;
    const mailto = `mailto:${recipient}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

    dialog.close();
    statusDialog.showModal();
    window.location.href = mailto;
  });

  const closeStatusButton = statusDialog.querySelector('[data-close-status]');
  if (closeStatusButton) {
    closeStatusButton.addEventListener('click', () => statusDialog.close());
  }

  statusDialog.addEventListener('click', (event) => {
    if (event.target === statusDialog) statusDialog.close();
  });

  statusDialog.addEventListener('close', () => opener.focus());
})();
