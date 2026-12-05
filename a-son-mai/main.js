/* Mạch Nghề — prototype A "Sơn mài"
   Loaded in <head> (not deferred) so the .js class is set before first paint:
   the mobile menu then starts collapsed without a flash. */
document.documentElement.classList.add('js');

document.addEventListener('DOMContentLoaded', () => {
  // Mobile navigation toggle
  const header = document.querySelector('.site-header');
  const toggle = header.querySelector('.nav-toggle');
  const nav = document.getElementById(toggle.getAttribute('aria-controls'));

  const setOpen = (open) => {
    toggle.setAttribute('aria-expanded', String(open));
    header.classList.toggle('is-open', open);
  };

  toggle.addEventListener('click', () => {
    setOpen(toggle.getAttribute('aria-expanded') !== 'true');
  });

  // Close after choosing a link (matters for same-page anchors like #dong-gop)
  nav.addEventListener('click', (event) => {
    if (event.target.closest('a')) setOpen(false);
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && header.classList.contains('is-open')) {
      setOpen(false);
      toggle.focus();
    }
  });

  // Demo forms: validate natively, send nothing, confirm inline
  document.querySelectorAll('form[data-demo]').forEach((form) => {
    const status = form.querySelector('[data-form-status]');

    form.addEventListener('submit', (event) => {
      event.preventDefault();
      if (!form.reportValidity()) return;
      form.reset();
      status.textContent = form.dataset.confirm;
    });

    // Clear the old confirmation once the visitor starts a new entry
    form.addEventListener('input', () => {
      status.textContent = '';
    });
  });
});
