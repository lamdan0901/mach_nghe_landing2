/* Mạch Nghề — Prototype B "Sợi chỉ"
   1. Mobile navigation   2. Demo forms   3. The thread (homepage only) */
(function () {
  'use strict';

  /* 1. Mobile navigation ------------------------------------------------- */
  const toggle = document.querySelector('.nav-toggle');
  if (toggle) {
    const nav = document.getElementById(toggle.getAttribute('aria-controls'));
    const setOpen = (open) => toggle.setAttribute('aria-expanded', String(open));

    toggle.addEventListener('click', () => {
      setOpen(toggle.getAttribute('aria-expanded') !== 'true');
    });

    // Close after choosing a link (matters for same-page anchors).
    nav.addEventListener('click', (event) => {
      if (event.target.closest('a')) setOpen(false);
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
        setOpen(false);
        toggle.focus();
      }
    });
  }

  /* 2. Demo forms: validate natively, send nothing ------------------------ */
  document.querySelectorAll('form[data-demo-form]').forEach((form) => {
    const status = form.querySelector('[data-form-status]');

    form.addEventListener('submit', (event) => {
      event.preventDefault();
      if (!form.reportValidity()) return;
      form.reset();
      status.textContent = form.dataset.success;
    });

    form.addEventListener('input', () => {
      if (status.textContent) status.textContent = '';
    });
  });

  /* 3. The thread --------------------------------------------------------- */
  const svg = document.querySelector('.thread');
  if (!svg) return;

  const path = svg.querySelector('.thread__path');
  const knotStart = svg.querySelector('.thread__knot--start');
  const knotEnd = svg.querySelector('.thread__knot--end');
  const hero = document.querySelector('.hero');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const narrow = window.matchMedia('(max-width: 719.98px)');

  let total = 0;
  let lens = [];   // sampled path lengths
  let ys = [];     // highest y reached up to that length (monotonic)
  let ticking = false;

  const docY = (rect) => rect.top + window.scrollY;
  const px = (n) => Math.round(n * 10) / 10;

  function textRects(el) {
    const range = document.createRange();
    range.selectNodeContents(el);
    return range.getClientRects();
  }

  // Smooth S-curve between two lanes; vertical tangents at both ends.
  function cross(x0, y0, x1, y1) {
    const k = (y1 - y0) * 0.6;
    return ` C ${px(x0)} ${px(y0 + k)} ${px(x1)} ${px(y1 - k)} ${px(x1)} ${px(y1)}`;
  }

  // A single self-crossing loop, like a stitch pulled through cloth.
  // Starts at (x, yc - 1.3r) heading down, ends at (x, yc + 1.3r) heading down.
  function loop(x, yc, dir, r) {
    const length = r * 2.6;
    const steps = 28;
    let d = '';
    for (let i = 1; i <= steps; i += 1) {
      const t = i / steps;
      const theta = t * Math.PI * 2;
      const lx = x + dir * r * (1 - Math.cos(theta));
      const ly = yc + length * (t - 0.5) + r * Math.sin(theta);
      d += ` L ${px(lx)} ${px(ly)}`;
    }
    return d;
  }

  function build() {
    const wrap = document.querySelector('main .wrap');
    const startEl = document.querySelector('[data-thread-start]');
    const footer = document.querySelector('.site-footer');
    if (!wrap || !startEl || !footer) return;

    // Collapse the SVG so it never inflates the height being measured.
    svg.style.width = '0px';
    svg.style.height = '0px';

    const width = document.documentElement.clientWidth;
    const wrapRect = wrap.getBoundingClientRect();
    const wrapStyle = getComputedStyle(wrap);
    const padL = parseFloat(wrapStyle.paddingLeft);
    const padR = parseFloat(wrapStyle.paddingRight);
    const xL = wrapRect.left + padL / 2;
    const xR = wrapRect.right - padR / 2;
    const isNarrow = narrow.matches;
    const loopR = isNarrow ? 0 : Math.min(13, (padL / 2 - 10) / 2);

    const startRects = textRects(startEl);
    const sr = startRects[startRects.length - 1];
    if (!sr) return;
    const endY = docY(footer.getBoundingClientRect()) - 30;

    let start;
    let d;
    let cur;

    if (isNarrow) {
      // Mobile: one quiet vertical thread along the left edge.
      start = { x: xL, y: docY(sr) + sr.height * 0.55 };
      d = `M ${px(start.x)} ${px(start.y)}`;
      cur = { x: xL, y: start.y };
    } else {
      // Desktop: the thread comes out of the end of the wordmark,
      // drops through the gutter beside the hero text, then slips
      // under the hero photograph into the right-hand margin.
      const heroText = document.querySelector('.hero__text').getBoundingClientRect();
      const heroImg = document.querySelector('.hero__image').getBoundingClientRect();
      start = { x: sr.right + 12, y: docY(sr) + sr.height * 0.6 };
      const gapX = Math.max((heroText.right + heroImg.left) / 2, start.x + 24);
      const yA = Math.max(start.y + 90, docY(heroImg) + heroImg.height * 0.45);
      const yB = Math.max(yA + 80, docY(heroImg) + heroImg.height - 30);

      d = `M ${px(start.x)} ${px(start.y)}`
        + ` C ${px(start.x + (gapX - start.x) * 0.7)} ${px(start.y)} ${px(gapX)} ${px(start.y + 18)} ${px(gapX)} ${px(start.y + 60)}`
        + ` L ${px(gapX)} ${px(yA)}`
        + cross(gapX, yA, xR, yB);
      cur = { x: xR, y: yB };
    }

    // Each section says which margin it runs in; the thread crosses
    // in the empty band between sections and loops beside each heading.
    document.querySelectorAll('main [data-thread]').forEach((section) => {
      const laneX = isNarrow || section.dataset.thread === 'left' ? xL : xR;
      const top = docY(section.getBoundingClientRect());

      if (Math.abs(laneX - cur.x) > 1) {
        const band = Math.min(80, parseFloat(getComputedStyle(section).paddingTop) * 0.6);
        const y0 = Math.max(top - band, cur.y + 10);
        const y1 = Math.max(top + band, y0 + 40);
        d += ` L ${px(cur.x)} ${px(y0)}` + cross(cur.x, y0, laneX, y1);
        cur = { x: laneX, y: y1 };
      }

      const heading = section.querySelector('[data-stitch]');
      if (heading && loopR >= 5) {
        const first = textRects(heading)[0];
        const yc = first ? docY(first) + first.height / 2 : 0;
        const half = loopR * 1.3;
        if (first && yc - half > cur.y) {
          const dir = laneX === xL ? 1 : -1; // loop leans toward the content
          d += ` L ${px(laneX)} ${px(yc - half)}` + loop(laneX, yc, dir, loopR);
          cur = { x: laneX, y: yc + half };
        }
      }
    });

    d += ` L ${px(cur.x)} ${px(Math.max(endY, cur.y))}`;
    path.setAttribute('d', d);

    const height = document.documentElement.scrollHeight;
    svg.setAttribute('viewBox', `0 0 ${width} ${height}`);
    svg.style.width = `${width}px`;
    svg.style.height = `${height}px`;
    knotStart.setAttribute('cx', px(start.x));
    knotStart.setAttribute('cy', px(start.y));
    knotEnd.setAttribute('cx', px(cur.x));
    knotEnd.setAttribute('cy', px(Math.max(endY, cur.y)));

    total = path.getTotalLength();

    if (reducedMotion.matches) {
      path.style.strokeDasharray = 'none';
      path.style.strokeDashoffset = '0';
      knotEnd.classList.add('is-tied');
      return;
    }

    // Sample the path once so scroll updates are a cheap binary search.
    const step = Math.max(6, total / 1500);
    let maxY = -Infinity;
    lens = [];
    ys = [];
    for (let len = 0; len < total; len += step) {
      maxY = Math.max(maxY, path.getPointAtLength(len).y);
      lens.push(len);
      ys.push(maxY);
    }
    lens.push(total);
    ys.push(Math.max(maxY, path.getPointAtLength(total).y));

    path.style.strokeDasharray = `${total} ${total}`;
    update();
  }

  function lengthAtY(y) {
    const last = ys.length - 1;
    if (last < 0 || y <= ys[0]) return 0;
    if (y >= ys[last]) return total;
    let lo = 0;
    let hi = last;
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      if (ys[mid] < y) lo = mid + 1;
      else hi = mid;
    }
    return lens[lo];
  }

  // The drawn tip follows the reader: a little below mid-screen, catching
  // up with the bottom of the page as the scroll reaches the end.
  function update() {
    ticking = false;
    if (!total || reducedMotion.matches) return;
    const vh = window.innerHeight;
    const maxScroll = Math.max(1, document.documentElement.scrollHeight - vh);
    const progress = Math.min(1, window.scrollY / maxScroll);
    // The hero's stretch of thread is always drawn, so it is visible on arrival.
    const heroBottom = hero ? hero.getBoundingClientRect().bottom + window.scrollY : 0;
    const tipY = Math.max(heroBottom, window.scrollY + vh * 0.62 + Math.pow(progress, 4) * vh * 0.38);
    const drawn = lengthAtY(tipY);
    path.style.strokeDashoffset = String(total - drawn);
    knotEnd.classList.toggle('is-tied', drawn >= total - 1);
  }

  window.addEventListener('scroll', () => {
    if (!ticking) {
      ticking = true;
      window.requestAnimationFrame(update);
    }
  }, { passive: true });

  // Rebuild whenever the layout moves: resize, font load, menu open.
  let timer;
  const schedule = () => {
    clearTimeout(timer);
    timer = setTimeout(build, 120);
  };
  if ('ResizeObserver' in window) {
    new ResizeObserver(schedule).observe(document.body);
  } else {
    window.addEventListener('resize', schedule);
  }
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(schedule);
  window.addEventListener('load', schedule);
  reducedMotion.addEventListener('change', schedule);

  build();
})();
