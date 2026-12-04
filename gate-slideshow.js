(() => {
  const images = [...document.querySelectorAll('.gate-scene')];
  const control = document.querySelector('.gate-pause');
  if (!control || images.length < 2) return;
  const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let current = 0;
  let playing = !motion.matches;
  let timer;
  const sync = () => {
    window.clearInterval(timer);
    control.textContent = playing ? '背景写真を一時停止' : '背景写真を再生';
    if (!playing || document.hidden) return;
    timer = window.setInterval(() => {
      const next = images[(current + 1) % images.length];
      if (!next.complete || next.naturalWidth === 0) return;
      images[current].classList.remove('is-current');
      current = (current + 1) % images.length;
      images[current].classList.add('is-current');
    }, 5900);
  };
  control.hidden = false;
  control.addEventListener('click', () => { playing = !playing; sync(); });
  document.addEventListener('visibilitychange', sync);
  motion.addEventListener?.('change', (event) => { if (event.matches) { playing = false; sync(); } });
  sync();
})();
