(() => {
  const section = document.querySelector('[data-website-selection]');
  if (!section) return;
  const slides = Array.from(section.querySelectorAll('[data-website-slide]'));
  const title = section.querySelector('[data-website-title]');
  const count = section.querySelector('[data-website-count]');
  const names = ['Filial Project', 'Poom Dhararag', 'botanbeauty'];
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let active = 0;
  let visible = false;

  function syncPlayback() {
    slides.forEach((slide) => {
      const video = slide.querySelector('video');
      if (visible && !document.hidden && !reducedMotion.matches) {
        video.play().catch(() => {});
      } else {
        video.pause();
      }
    });
  }

  function select(index) {
    active = (index + slides.length) % slides.length;
    slides.forEach((slide, i) => {
      const offset = (i - active + slides.length) % slides.length;
      slide.dataset.position = ['center', 'next', 'previous'][offset];
      slide.tabIndex = offset === 0 ? 0 : -1;
      slide.setAttribute('aria-hidden', String(offset !== 0));
      if (offset === 0) slide.setAttribute('aria-current', 'true');
      else slide.removeAttribute('aria-current');
    });
    title.textContent = `${names[active]} ↗`;
    title.setAttribute('href', slides[active].getAttribute('href'));
    count.textContent = `${String(active + 1).padStart(2, '0')} / 03`;
    syncPlayback();
  }

  section.querySelector('[data-website-previous]').addEventListener('click', () => select(active - 1));
  section.querySelector('[data-website-next]').addEventListener('click', () => select(active + 1));
  slides.forEach((slide, index) => {
    slide.addEventListener('click', (event) => {
      if (index !== active) {
        event.preventDefault();
        select(index);
      }
    });
  });
  section.addEventListener('keydown', (event) => {
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
    event.preventDefault();
    select(active + (event.key === 'ArrowRight' ? 1 : -1));
    if (slides.includes(document.activeElement)) slides[active].focus();
  });
  document.addEventListener('visibilitychange', syncPlayback);
  reducedMotion.addEventListener('change', syncPlayback);
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      syncPlayback();
    }, { threshold: 0.1 }).observe(section);
  } else {
    visible = true;
    syncPlayback();
  }
})();
