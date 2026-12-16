(() => {
  'use strict';
  const find = selector => document.querySelector(selector);
  const all = selector => Array.from(document.querySelectorAll(selector));
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const compact = matchMedia('(max-width: 990px)');
  const toggle = find('.toggle');
  const navigation = find('#navigation');
  function menu(open) {
    navigation.hidden = compact.matches && !open;
    toggle.setAttribute('aria-expanded', String(open));
  }
  menu(false);
  toggle.hidden = false;
  compact.addEventListener('change', () => menu(false));
  toggle.addEventListener('click', () => menu(navigation.hidden));
  document.addEventListener('click', e => {
    if (!toggle.contains(e.target)) menu(false);
    if (e.target.closest('a[href="#prestations"]')) find('#services').open = true;
  });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
      menu(false);
      toggle.focus();
    }
  });
  if (location.hash === '#prestations' || location.hash === '#services') find('#services').open = true;

  const form = find('#reservation-form');
  form?.addEventListener('submit', e => {
    e.preventDefault();
    const zone = form.elements.zone.value;
    if (!zone) return;
    const message = 'Bonjour, je souhaite réserver un barber à domicile. 💈\n\n📍 Quartier : ' + zone;
    location.assign(form.action + '?text=' + encodeURIComponent(message));
  });

  function swipe(region, move) {
    let start;
    region.addEventListener('touchstart', e => {
      start = e.touches.length === 1 ? e.touches[0] : null;
    }, {passive:true});
    region.addEventListener('touchend', e => {
      if (!start || e.touches.length) return;
      const dx = e.changedTouches[0].clientX - start.clientX;
      const dy = e.changedTouches[0].clientY - start.clientY;
      start = null;
      if (Math.abs(dx) > 42 && Math.abs(dx) > Math.abs(dy)) move(dx < 0 ? 1 : -1);
    }, {passive:true});
  }
  const slides = all('.cover-shot');
  const slider = find('.slider');
  let active = 0;
  function slide(by) {
    active = (active + by + slides.length) % slides.length;
    const current = slides[active];
    if (!current.src) current.src = current.dataset.src;
    slides.forEach(el => el.hidden = el !== current);
    if (!motion.matches) current.animate([{opacity:.45},{opacity:1}], {duration:330});
    slider.querySelector('b').textContent = String(active + 1).padStart(2,'0');
    slider.style.setProperty('--step', (active * 100) + '%');
  }
  slider.hidden = false;
  all('.slider button').forEach(btn => btn.onclick = () => slide(+btn.dataset.step));
  swipe(find('.pictures'), slide);
  const viewer = find('#viewer');
  const photos = all('.photo');
  const full = viewer.querySelector('img');
  const more = find('.more');
  const label = more.querySelector('span');
  const original = label.textContent;
  const mosaic = find('.mosaic');
  mosaic.classList.add('folded');
  more.hidden = false;
  more.onclick = () => {
    const folded = mosaic.classList.toggle('folded');
    more.setAttribute('aria-expanded',String(!folded));
    label.textContent = folded ? original : 'Voir moins';
  };
  let n = 0;
  function view(i) {
    n = (i + photos.length) % photos.length;
    const thumb = photos[n].querySelector('img');
    full.alt = thumb.alt;
    full.src = photos[n].href;
    full.onerror = () => { full.onerror = null; full.src = thumb.src; };
    viewer.querySelector('.pager span').textContent = (n + 1) + ' / ' + photos.length;
  }
  photos.forEach((a,i) => a.onclick = e => {
    if (!viewer.showModal) return;
    e.preventDefault();
    view(i);
    viewer.showModal();
  });
  viewer.onkeydown = e => {
    if (e.key === 'ArrowLeft') view(n-1);
    if (e.key === 'ArrowRight') view(n+1);
  };
  viewer.onclose = () => {full.onerror = null; full.removeAttribute('src');};
  all('#viewer [data-step]').forEach(btn => btn.onclick = () => view(n + +btn.dataset.step));
  swipe(viewer, by => view(n + by));
  const wifi = find('#wifi');
  find('[data-wifi]').hidden = false;
  find('[data-wifi]').onclick = () => wifi.showModal();
  const copy = find('[data-copy]');
  copy.onclick = async () => {
    const code = wifi.querySelector('code');
    try {
      await navigator.clipboard.writeText(code.textContent);
      copy.textContent = 'Copié !';
    } catch {
      getSelection().selectAllChildren(code);
      copy.textContent = 'Sélectionné · Copier';
    }
  };
  wifi.onclose = () => copy.textContent = 'Copier le mot de passe';
  all('.quit').forEach(b => b.onclick = () => b.closest('dialog').close());

  // The original silent background film loads only near the visit section.
  const film = find('#site-background-video');
  const control = find('.film-control');
  let visible = false;
  let autoplay = !motion.matches && !navigator.connection?.saveData;
  function syncFilm() {
    if (!autoplay || !visible || document.hidden || document.querySelector('dialog[open]')) {
      film.pause();
      return;
    }
    if (!film.src) film.src = film.dataset.src;
    film.play().catch(() => {});
  }
  function filmState() {
    control.classList.toggle('paused', film.paused);
    control.setAttribute('aria-label',film.paused ? 'Lire la vidéo' : 'Mettre la vidéo en pause');
  }
  control.hidden = false;
  filmState();
  film.onpause = film.onplay = filmState;
  film.onerror = () => control.hidden = true;
  control.onclick = () => {autoplay = film.paused; syncFilm();};
  motion.addEventListener('change', () => {if (motion.matches) {autoplay=false;syncFilm();}});
  document.addEventListener('visibilitychange',syncFilm);
  const watch = new MutationObserver(syncFilm);
  all('dialog').forEach(el => watch.observe(el,{attributes:true,attributeFilter:['open']}));
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    syncFilm();
  },{rootMargin:'100px'}).observe(film);
})();
