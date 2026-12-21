// One non-nested, one-time fade per content section.
(function initSectionFade() {
  if (!('IntersectionObserver' in window) ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const targets = document.querySelectorAll(
    '.fees-copy > h2, .fees-copy > .benefits-intro, ' +
    '.fees .fee-grid > article, ' +
    '.registration-surround > .registration, ' +
    '.description > .container, .qa > .container, .notice > .container'
  );
  const delays = new Map();
  document.querySelectorAll('.fees-copy > h2, .fees-copy > .benefits-intro')
    .forEach((node, index) => delays.set(node, 120 + index * 120));
  document.querySelectorAll('.fees .fee-grid > article')
    .forEach((node, index) => delays.set(node, index * 240));

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting || entry.target.classList.contains('is-visible')) return;
      const node = entry.target;
      const delay = delays.get(node) || 0;
      // Override card hover transitions during entrance, then restore them.
      node.style.transition = 'opacity .8s ease, transform .8s ease';
      node.style.transitionDelay = delay + 'ms';
      node.classList.add('is-visible');
      observer.unobserve(node);
      setTimeout(() => {
        node.style.removeProperty('transition');
        node.style.removeProperty('transition-delay');
      }, 850 + delay);
    });
  }, { threshold: 0, rootMargin: '0px 0px -60px 0px' });

  targets.forEach(target => {
    // Hide immediately. Animating this setup state would reverse the transition
    // before the element becomes hidden, making its entrance imperceptible.
    target.style.transition = 'none';
    target.classList.add('section-fade');
  });
  // Paint the hidden state before observing elements already in the viewport.
  requestAnimationFrame(() => requestAnimationFrame(() => {
    targets.forEach(target => observer.observe(target));
  }));
})();
