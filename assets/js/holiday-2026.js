(() => {
  const garlands = document.querySelector('.pawsh-holiday-garlands');
  const footer = document.querySelector('footer');
  const main = document.querySelector('main');
  if (!garlands || !(footer || main)) return;

  const updateLength = () => {
    const end = footer ? footer.getBoundingClientRect().top : main.getBoundingClientRect().bottom;
    const length = Math.max(0, Math.round(end - garlands.getBoundingClientRect().top));
    garlands.style.setProperty('--pawsh-holiday-length', `${length}px`);
  };

  updateLength();
  window.addEventListener('resize', updateLength);
  window.addEventListener('load', updateLength, { once: true });

  if ('ResizeObserver' in window) {
    const observer = new ResizeObserver(updateLength);
    observer.observe(document.body);
    const header = garlands.previousElementSibling;
    if (header) observer.observe(header);
    if (main) observer.observe(main);
  }
})();
