(() => {
  const intro = document.querySelector('#intro');
  const replay = document.querySelector('[data-replay]');
  if (!intro.showModal || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  let end;
  function play() {
    intro.showModal();
    end = setTimeout(() => intro.close(),1360);
  }
  intro.onclose = () => clearTimeout(end);
  intro.querySelector('.pass').onclick = () => intro.close();
  replay.hidden = false;
  replay.onclick = play;
  try {
    if (!location.hash && !sessionStorage.getItem('bl-emblem-3')) {
      sessionStorage.setItem('bl-emblem-3','1');
      play();
    }
  } catch {}
})();
