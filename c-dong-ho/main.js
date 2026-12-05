/* Mạch Nghề — prototype C. Mobile nav toggle + demo form submit. Nothing is sent anywhere. */
document.documentElement.classList.add('js');

document.addEventListener('DOMContentLoaded', () => {
  const header = document.querySelector('.site-header');
  const toggle = header.querySelector('.nav-toggle');
  const nav = header.querySelector('.site-nav');

  const setOpen = (open) => {
    toggle.setAttribute('aria-expanded', String(open));
    header.classList.toggle('is-open', open);
  };

  toggle.addEventListener('click', () => {
    setOpen(toggle.getAttribute('aria-expanded') !== 'true');
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && header.classList.contains('is-open')) {
      setOpen(false);
      toggle.focus();
    }
  });

  // Same-page anchors (Về chúng tôi, Đóng góp, Phản hồi) should close the menu.
  nav.addEventListener('click', (event) => {
    if (event.target.closest('a')) setOpen(false);
  });

  document.querySelectorAll('form[data-confirm]').forEach((form) => {
    const status = form.querySelector('.form-status');
    if (!status) throw new Error('Demo form is missing its .form-status region');

    form.addEventListener('submit', (event) => {
      event.preventDefault();
      if (!form.reportValidity()) return;
      form.reset();
      status.textContent = form.dataset.confirm;
    });

    form.addEventListener('input', () => {
      status.textContent = '';
    });
  });
});
