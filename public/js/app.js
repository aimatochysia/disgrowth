(() => {
  const root = document.documentElement;

  // A logged-in player's accent follows their avatar (hael 2026-12-14): its most common vivid hue, at a saturation
  // and lightness that sit with the banner's colours and keep light text readable (contrast 4.5 or more).
  const avatar = document.querySelector('.btn-account img');
  const luminance = (r, g, b) => {
    const lin = (c) => ((c /= 255) <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);
    return 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b);
  };
  const hslToRgb = (h, s, l) => {
    const k = (n) => (n + h / 30) % 12;
    const a = s * Math.min(l, 1 - l);
    return [0, 8, 4].map((n) => Math.round(255 * (l - a * Math.max(-1, Math.min(k(n) - 3, 9 - k(n), 1)))));
  };
  function accentFromAvatar(img) {
    const c = document.createElement('canvas');
    c.width = c.height = 24;
    const ctx = c.getContext('2d', { willReadFrequently: true });
    ctx.drawImage(img, 0, 0, 24, 24);
    const px = ctx.getImageData(0, 0, 24, 24).data;
    const bins = new Array(24).fill(0);
    for (let i = 0; i < px.length; i += 4) {
      const [r, g, b] = [px[i] / 255, px[i + 1] / 255, px[i + 2] / 255];
      const max = Math.max(r, g, b);
      const min = Math.min(r, g, b);
      const sat = max === 0 ? 0 : (max - min) / max;
      if (px[i + 3] < 128 || sat < 0.25 || max < 0.15) continue;
      const d = max - min;
      const h = max === r ? ((g - b) / d) % 6 : max === g ? (b - r) / d + 2 : (r - g) / d + 4;
      bins[Math.floor((((h * 60) + 360) % 360) / 15)] += sat;
    }
    const best = bins.indexOf(Math.max(...bins));
    if (!bins[best]) return null;
    const hue = best * 15 + 7.5;
    for (let l = 0.42; l > 0.15; l -= 0.02) {
      const rgb = hslToRgb(hue, 0.55, l);
      if ((1.05) / (luminance(...rgb) + 0.05) >= 4.5) return `rgb(${rgb.join(', ')})`;
    }
    return null;
  }
  if (avatar) {
    const key = `accent:${avatar.src}`;
    const cached = localStorage.getItem(key);
    if (cached) root.style.setProperty('--accent', cached);
    else {
      const img = new Image();
      img.crossOrigin = 'anonymous';
      img.onload = () => {
        try {
          const accent = accentFromAvatar(img);
          if (!accent) return;
          localStorage.setItem(key, accent);
          root.style.setProperty('--accent', accent);
        } catch {
          // A CDN answer without CORS taints the canvas: keep the banner's green.
        }
      };
      img.src = avatar.src;
    }
  }
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const nav = document.getElementById('site-nav');
  const navBtn = document.querySelector('[data-nav-toggle]');

  function setNavOpen(open) {
    if (!nav || !navBtn) return;
    nav.classList.toggle('is-open', open);
    navBtn.classList.toggle('is-open', open);
    navBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    navBtn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  }

  // The menu only exists in portrait; close it when the layout leaves that mode.
  window.matchMedia('(orientation: portrait) and (max-width: 1024px)').addEventListener('change', (event) => {
    if (!event.matches) setNavOpen(false);
  });

  const toTop = document.querySelector('[data-to-top]');
  function syncToTop() {
    if (!toTop) return;
    const show = window.scrollY > 280;
    toTop.classList.toggle('is-visible', show);
    toTop.setAttribute('aria-hidden', show ? 'false' : 'true');
    toTop.tabIndex = show ? 0 : -1;
  }
  syncToTop();
  window.addEventListener('scroll', syncToTop, { passive: true });
  if (toTop) {
    toTop.addEventListener('click', (event) => {
      event.preventDefault();
      window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
    });
  }

  document.addEventListener('click', (event) => {
    const toggle = event.target.closest('[data-nav-toggle]');
    if (toggle) {
      setNavOpen(!nav.classList.contains('is-open'));
      return;
    }
    if (nav && nav.classList.contains('is-open') && !event.target.closest('#site-nav')) {
      setNavOpen(false);
    }
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') setNavOpen(false);
  });

  const layers = [...document.querySelectorAll('[data-depth]')];
  let tx = 0;
  let ty = 0;
  let cx = 0;
  let cy = 0;
  let scrollY = 0;

  function paint() {
    layers.forEach((el) => {
      const depth = Number(el.dataset.depth) || 0;
      const x = -cx * depth * 48;
      const y = -cy * depth * 28 + scrollY * depth * 0.12;
      el.style.transform = `translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, 0)`;
    });
  }

  function tick() {
    cx += (tx - cx) * 0.06;
    cy += (ty - cy) * 0.06;
    paint();
    requestAnimationFrame(tick);
  }

  if (!reduce && layers.length) {
    window.addEventListener(
      'pointermove',
      (event) => {
        tx = event.clientX / window.innerWidth - 0.5;
        ty = event.clientY / window.innerHeight - 0.5;
      },
      { passive: true },
    );
    window.addEventListener(
      'scroll',
      () => {
        scrollY = window.scrollY || 0;
      },
      { passive: true },
    );
    requestAnimationFrame(tick);
  }

  const form = document.querySelector('[data-buy-form]');
  if (form) {
    const boxes = [...form.querySelectorAll('input[type="checkbox"][required]')];
    const submit = form.querySelector('button[type="submit"]');
    const sync = () => {
      if (!submit || submit.hasAttribute('data-locked')) return;
      submit.disabled = boxes.some((box) => !box.checked);
    };
    if (submit && !submit.disabled) {
      submit.disabled = true;
      boxes.forEach((box) => box.addEventListener('change', sync));
      sync();
    }
  }

  const gate = document.querySelector('[data-age-gate]');
  if (gate) {
    const cookie = (value) => {
      const secure = window.location.protocol === 'https:' ? '; Secure' : '';
      document.cookie = `mg_age=${value}; Path=/; Max-Age=31536000; SameSite=Lax${secure}`;
    };
    gate.querySelector('[data-age-yes]')?.addEventListener('click', () => {
      try {
        localStorage.setItem('mg-age', 'yes');
      } catch {
        /* ignore */
      }
      cookie('yes');
      document.documentElement.dataset.ageOk = 'yes';
    });
    gate.querySelector('[data-age-no]')?.addEventListener('click', () => {
      try {
        localStorage.setItem('mg-age', 'no');
      } catch {
        /* ignore */
      }
      cookie('no');
      document.documentElement.dataset.ageOk = 'no';
    });
  }
})();
