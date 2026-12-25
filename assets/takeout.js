(() => {
  const button = document.querySelector('.takeout-trigger');
  if (!button) return;
  const hint = button.querySelector('.takeout-hint');
  button.addEventListener('click', () => {
    const active = button.classList.toggle('is-bouncing');
    button.setAttribute('aria-pressed', String(active));
    hint.textContent = active ? 'Tap to stop' : 'Tap to make it bounce';
  });
})();
