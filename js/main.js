/* =========================================================
   Beep Uncensored — main script
   ========================================================= */
(function () {
  'use strict';

  const WHATSAPP_NUMBER = '917466912000';

  /* ---------------- year ---------------- */
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ---------------- header + active nav ---------------- */
  const header = document.getElementById('header');
  const toTop = document.getElementById('toTop');
  const navLinks = Array.from(document.querySelectorAll('#navLinks a'));
  const sections = navLinks
    .map(a => document.querySelector(a.getAttribute('href')))
    .filter(Boolean);

  function onScroll() {
    const y = window.scrollY;
    header.classList.toggle('scrolled', y > 40);
    toTop.classList.toggle('show', y > 700);

    let current = null;
    for (const s of sections) {
      if (s.getBoundingClientRect().top <= 140) current = s.id;
    }
    navLinks.forEach(a => a.classList.toggle('active', a.getAttribute('href') === '#' + current));
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  toTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

  /* ---------------- mobile menu ---------------- */
  const burger = document.getElementById('burger');
  const mobileMenu = document.getElementById('mobileMenu');

  burger.addEventListener('click', () => {
    const open = mobileMenu.classList.toggle('open');
    burger.classList.toggle('open', open);
    burger.setAttribute('aria-expanded', String(open));
  });
  mobileMenu.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => {
      mobileMenu.classList.remove('open');
      burger.classList.remove('open');
      burger.setAttribute('aria-expanded', 'false');
    });
  });

  /* ---------------- reveal on scroll ---------------- */
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('in');
        io.unobserve(e.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
  document.querySelectorAll('.reveal').forEach(el => io.observe(el));

  /* ---------------- sparkle canvas ---------------- */
  (function sparkles() {
    const cv = document.getElementById('sparkles');
    if (!cv) return;
    const ctx = cv.getContext('2d');
    let dots = [], raf;

    function size() {
      cv.width = cv.offsetWidth * devicePixelRatio;
      cv.height = cv.offsetHeight * devicePixelRatio;
      ctx.setTransform(devicePixelRatio, 0, 0, devicePixelRatio, 0, 0);
    }
    function seed() {
      dots = Array.from({ length: 70 }, () => ({
        x: Math.random() * cv.offsetWidth,
        y: Math.random() * cv.offsetHeight,
        r: Math.random() * 1.8 + 0.4,
        vy: -(Math.random() * 0.22 + 0.05),
        vx: (Math.random() - 0.5) * 0.12,
        a: Math.random() * 0.55 + 0.12,
        hue: Math.random() > 0.55 ? '232,176,75' : '255,214,150'
      }));
    }
    function draw() {
      ctx.clearRect(0, 0, cv.offsetWidth, cv.offsetHeight);
      for (const d of dots) {
        d.y += d.vy;
        d.x += d.vx;
        if (d.y < -10) {
          d.y = cv.offsetHeight + 10;
          d.x = Math.random() * cv.offsetWidth;
        }
        ctx.beginPath();
        ctx.fillStyle = 'rgba(' + d.hue + ',' + d.a + ')';
        ctx.shadowBlur = 8;
        ctx.shadowColor = 'rgba(' + d.hue + ',.7)';
        ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.shadowBlur = 0;
      raf = requestAnimationFrame(draw);
    }
    function init() {
      cancelAnimationFrame(raf);
      size();
      seed();
      draw();
    }
    window.addEventListener('resize', init);
    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) init();
  })();

  /* ---------------- marquee loop ---------------- */
  const track = document.getElementById('marqueeTrack');
  if (track) track.innerHTML += track.innerHTML;

  /* ---------------- menu tabs ---------------- */
  const MENU = window.BEEP_MENU || {};
  const menuGrid = document.getElementById('menuGrid');
  const tabs = document.getElementById('tabs');
  const TAG_LABEL = { veg: 'Veg', spicy: 'Spicy', chef: 'Chef’s Pick' };

  function renderMenu(cat) {
    const items = MENU[cat] || [];
    menuGrid.innerHTML = '';
    items.forEach((item, i) => {
      const el = document.createElement('article');
      el.className = 'dish';
      el.style.animationDelay = i * 45 + 'ms';

      const tags = (item.t || [])
        .map(t => '<span class="tag ' + t + '">' + (TAG_LABEL[t] || t) + '</span>')
        .join('');

      el.innerHTML =
        '<div>' +
          '<h4>' + item.n + ' ' + tags + '</h4>' +
          '<p>' + item.d + '</p>' +
        '</div>' +
        '<div class="price">₹' + item.p + '</div>';
      menuGrid.appendChild(el);
    });
  }

  if (tabs && menuGrid) {
    tabs.addEventListener('click', e => {
      const btn = e.target.closest('.tab');
      if (!btn) return;
      tabs.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
      btn.classList.add('active');
      renderMenu(btn.dataset.cat);
    });
    renderMenu('starters');
  }

  /* ---------------- testimonial slider ---------------- */
  const quotes = Array.from(document.querySelectorAll('.quote'));
  const dotsWrap = document.getElementById('dots');
  let qi = 0, qTimer = null;

  function goQuote(i) {
    qi = (i + quotes.length) % quotes.length;
    quotes.forEach((q, k) => q.classList.toggle('active', k === qi));
    Array.from(dotsWrap.children).forEach((d, k) => d.classList.toggle('on', k === qi));
  }
  function restartQuotes() {
    clearInterval(qTimer);
    qTimer = setInterval(() => goQuote(qi + 1), 6000);
  }

  if (quotes.length && dotsWrap) {
    quotes.forEach((_, i) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.setAttribute('aria-label', 'Show review ' + (i + 1));
      if (i === 0) b.classList.add('on');
      b.addEventListener('click', () => { goQuote(i); restartQuotes(); });
      dotsWrap.appendChild(b);
    });
    restartQuotes();
  }

  /* ---------------- reservation form ---------------- */
  const form = document.getElementById('resForm');
  const formBody = document.getElementById('formBody');
  const confirmBox = document.getElementById('confirm');
  const dateInput = document.getElementById('rdate');

  if (!form) return;

  const today = new Date();
  const iso = d => d.toISOString().split('T')[0];
  dateInput.min = iso(today);

  const markInvalid = (el, bad) => el.closest('.field').classList.toggle('invalid', bad);

  form.addEventListener('submit', e => {
    e.preventDefault();

    const name = document.getElementById('rname');
    const phone = document.getElementById('rphone');
    const time = document.getElementById('rtime');
    const guests = document.getElementById('rguests');
    const seat = document.getElementById('rseating');
    const note = document.getElementById('rnote');

    let ok = true;
    const nameBad = name.value.trim().length < 2;
    const phoneBad = !/^[6-9]\d{9}$/.test(phone.value.replace(/\s|-/g, ''));
    const dateBad = !dateInput.value || dateInput.value < dateInput.min;
    const timeBad = !time.value;
    const guestBad = !guests.value;

    ok = ok && !nameBad && !phoneBad && !dateBad && !timeBad && !guestBad;
    markInvalid(name, nameBad);
    markInvalid(phone, phoneBad);
    markInvalid(dateInput, dateBad);
    markInvalid(time, timeBad);
    markInvalid(guests, guestBad);

    if (!ok) {
      const firstBad = form.querySelector('.field.invalid input, .field.invalid select');
      if (firstBad) firstBad.focus();
      return;
    }

    const pretty = new Date(dateInput.value + 'T00:00:00')
      .toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'long', year: 'numeric' });

    document.getElementById('cName').textContent = name.value.trim().split(' ')[0];
    document.getElementById('cSummary').innerHTML =
      guests.value + ' · ' + pretty + ' · ' + time.value + '<br>' + seat.value +
      (note.value.trim() ? ' · “' + note.value.trim() + '”' : '');

    const msg = encodeURIComponent(
      'Hi Beep Uncensored! I\'d like to confirm a reservation.\n\n' +
      'Name: ' + name.value.trim() + '\n' +
      'Guests: ' + guests.value + '\n' +
      'Date: ' + pretty + '\n' +
      'Time: ' + time.value + '\n' +
      'Seating: ' + seat.value +
      (note.value.trim() ? '\nNote: ' + note.value.trim() : '')
    );
    document.getElementById('waLink').href = 'https://wa.me/' + WHATSAPP_NUMBER + '?text=' + msg;

    formBody.style.display = 'none';
    confirmBox.classList.add('show');
    form.scrollIntoView({ behavior: 'smooth', block: 'center' });
  });

  document.getElementById('againBtn').addEventListener('click', () => {
    form.reset();
    form.querySelectorAll('.field').forEach(f => f.classList.remove('invalid'));
    confirmBox.classList.remove('show');
    formBody.style.display = 'block';
  });

  form.addEventListener('input', e => {
    const field = e.target.closest('.field');
    if (field) field.classList.remove('invalid');
  });
})();
