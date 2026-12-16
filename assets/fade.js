(() => {
  const intro = document.getElementById('intro');
  const replay = document.querySelector('[data-replay]');
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  if (!intro?.showModal || !replay) return;

  let timer;
  function stop() {
    clearTimeout(timer);
    if (intro.open) intro.close();
  }
  function play() {
    if (intro.open || motion.matches) return;
    intro.showModal();
    timer = setTimeout(stop, 1400);
  }
  function syncMotion() {
    replay.hidden = motion.matches;
    if (motion.matches) stop();
  }
  intro.querySelector('.pass').onclick = stop;
  intro.addEventListener('cancel', stop);
  window.addEventListener('pagehide', stop);
  motion.addEventListener('change', syncMotion);
  replay.onclick = play;
  syncMotion();
  try {
    if (!location.hash && !motion.matches && !navigator.connection?.saveData &&
        !sessionStorage.getItem('bl-golden-fade-1') && !sessionStorage.getItem('bl-emblem-3')) {
      sessionStorage.setItem('bl-emblem-3', '1');
      play();
    }
  } catch { /* The replay button also works without session storage. */ }
})();
