export function initNav() {
  const header = document.querySelector<HTMLElement>('[data-nav]');
  if (!header) return;

  // Border appears once the page scrolls under the header.
  const onScroll = () => header.toggleAttribute('data-scrolled', window.scrollY > 8);
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  // Products dropdown: click/Enter toggles, hover opens on fine pointers, Esc and outside click close.
  const menu = header.querySelector<HTMLElement>('[data-menu]');
  const button = header.querySelector<HTMLButtonElement>('[data-menu-button]');
  if (menu && button) {
    let closeTimer: number | undefined;
    const setOpen = (open: boolean) => {
      menu.toggleAttribute('data-open', open);
      button.setAttribute('aria-expanded', String(open));
    };
    button.addEventListener('click', () => setOpen(button.getAttribute('aria-expanded') !== 'true'));
    if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
      menu.addEventListener('pointerenter', () => { clearTimeout(closeTimer); setOpen(true); });
      menu.addEventListener('pointerleave', () => { closeTimer = window.setTimeout(() => setOpen(false), 160); });
    }
    menu.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && menu.hasAttribute('data-open')) { setOpen(false); button.focus(); }
    });
    menu.addEventListener('focusout', (e) => {
      if (!menu.contains(e.relatedTarget as Node | null)) setOpen(false);
    });
    document.addEventListener('click', (e) => { if (!menu.contains(e.target as Node)) setOpen(false); });
  }

  // Mobile full-screen menu.
  const burger = header.querySelector<HTMLButtonElement>('[data-burger]');
  const panel = header.querySelector<HTMLElement>('[data-mobile]');
  const label = header.querySelector<HTMLElement>('[data-burger-label]');
  if (burger && panel) {
    const setOpen = (open: boolean) => {
      burger.setAttribute('aria-expanded', String(open));
      if (label) label.textContent = open ? 'Close menu' : 'Open menu';
      panel.hidden = !open;
      panel.toggleAttribute('data-open', open);
      document.documentElement.style.overflow = open ? 'hidden' : '';
    };
    burger.addEventListener('click', () => setOpen(burger.getAttribute('aria-expanded') !== 'true'));
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !panel.hidden) { setOpen(false); burger.focus(); }
    });
    window.matchMedia('(min-width: 1024px)').addEventListener('change', (e) => { if (e.matches) setOpen(false); });
  }
}
