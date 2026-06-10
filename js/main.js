/* 4MATION PROJECTS — shared behaviour */
(function () {
  const head = document.querySelector('.site-head');
  const nav = document.querySelector('.nav');
  const burger = document.querySelector('.burger');
  const topBtn = document.querySelector('.top-btn');

  /* sticky header + back-to-top */
  function onScroll() {
    if (head) head.classList.toggle('scrolled', window.scrollY > 30);
    if (topBtn) topBtn.classList.toggle('show', window.scrollY > 600);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  if (topBtn) topBtn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

  /* mobile menu */
  if (burger && nav) {
    burger.addEventListener('click', () => {
      const open = nav.classList.toggle('open');
      burger.classList.toggle('open', open);
      burger.setAttribute('aria-expanded', open);
    });
    nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
      nav.classList.remove('open'); burger.classList.remove('open');
    }));
  }

  /* reveal on scroll */
  const rev = document.querySelectorAll('.rev');
  if ('IntersectionObserver' in window && rev.length) {
    const io = new IntersectionObserver(entries => {
      entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
    }, { threshold: 0.12 });
    rev.forEach(el => io.observe(el));
  } else { rev.forEach(el => el.classList.add('in')); }

  /* animated counters */
  const counters = document.querySelectorAll('[data-count]');
  if (counters.length && 'IntersectionObserver' in window) {
    const cio = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (!e.isIntersecting) return;
        const el = e.target, end = +el.dataset.count, dur = 1400, t0 = performance.now();
        (function tick(t) {
          const p = Math.min((t - t0) / dur, 1);
          el.textContent = Math.round(end * (1 - Math.pow(1 - p, 3)));
          if (p < 1) requestAnimationFrame(tick);
        })(t0);
        cio.unobserve(el);
      });
    }, { threshold: 0.5 });
    counters.forEach(el => cio.observe(el));
  }

  /* gallery filters */
  const filters = document.querySelectorAll('.filters button');
  const items = document.querySelectorAll('.gitem');
  filters.forEach(btn => btn.addEventListener('click', () => {
    filters.forEach(b => b.classList.remove('on'));
    btn.classList.add('on');
    const f = btn.dataset.filter;
    items.forEach(it => it.classList.toggle('hide', f !== 'all' && it.dataset.cat !== f));
  }));

  /* lightbox */
  const lb = document.querySelector('.lb');
  if (lb && items.length) {
    const lbImg = lb.querySelector('img');
    const lbCap = lb.querySelector('.lb-cap');
    let list = [], idx = 0;
    function visible() { return [...items].filter(i => !i.classList.contains('hide')); }
    function show(i) {
      list = visible();
      idx = (i + list.length) % list.length;
      const el = list[idx];
      lbImg.src = el.dataset.full || el.querySelector('img').src;
      lbCap.textContent = el.dataset.cap || '';
      lb.classList.add('open');
      document.body.style.overflow = 'hidden';
    }
    function hide() { lb.classList.remove('open'); document.body.style.overflow = ''; }
    items.forEach(el => el.addEventListener('click', () => show(visible().indexOf(el))));
    lb.querySelector('.lb-x').addEventListener('click', hide);
    lb.querySelector('.lb-prev').addEventListener('click', e => { e.stopPropagation(); show(idx - 1); });
    lb.querySelector('.lb-next').addEventListener('click', e => { e.stopPropagation(); show(idx + 1); });
    lb.addEventListener('click', e => { if (e.target === lb) hide(); });
    document.addEventListener('keydown', e => {
      if (!lb.classList.contains('open')) return;
      if (e.key === 'Escape') hide();
      if (e.key === 'ArrowLeft') show(idx - 1);
      if (e.key === 'ArrowRight') show(idx + 1);
    });
  }

  /* contact form (FormSubmit AJAX) */
  const form = document.querySelector('#contact-form');
  if (form) {
    form.addEventListener('submit', async e => {
      e.preventDefault();
      const btn = form.querySelector('button[type=submit]');
      const note = form.querySelector('.form-note');
      btn.disabled = true; btn.textContent = 'Sending…';
      try {
        const res = await fetch(form.action, { method: 'POST', body: new FormData(form), headers: { Accept: 'application/json' } });
        if (!res.ok) throw new Error();
        form.reset();
        note.textContent = 'Message sent. We will get back to you shortly.';
        note.style.color = '#1c8f4a';
      } catch {
        note.textContent = 'Could not send right now — please email info@4mationprojects.co.za or call 083 281 9038.';
        note.style.color = '#a8120e';
      }
      btn.disabled = false; btn.textContent = 'Send message';
    });
  }

  /* footer year */
  const yr = document.querySelector('#yr');
  if (yr) yr.textContent = new Date().getFullYear();
})();
