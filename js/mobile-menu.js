(() => {
  const refs = {
    openButton: document.querySelector('[data-menu-open]'),
    closeButton: document.querySelector('[data-menu-close]'),
    menu: document.querySelector('[data-menu]'),
    links: document.querySelectorAll('[data-menu-link]'),
  };

  if (!refs.openButton || !refs.closeButton || !refs.menu) {
    return;
  }

  const toggleMenu = () => {
    const isOpen = refs.menu.classList.toggle('is-open');
    refs.openButton.setAttribute('aria-expanded', String(isOpen));
    document.body.classList.toggle('no-scroll', isOpen);
  };

  refs.openButton.addEventListener('click', toggleMenu);
  refs.closeButton.addEventListener('click', toggleMenu);
  refs.links.forEach(link => link.addEventListener('click', toggleMenu));
})();
