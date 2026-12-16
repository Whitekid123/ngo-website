(() => {
  const filter = document.querySelector('.directory-filter');
  if (filter) {
    const buttons = [...filter.querySelectorAll('button')];
    const announce = () => {
      const count = document.querySelectorAll('.catalogue-card:not([hidden])').length;
      filter.querySelector('[role=status]').textContent = count + (count === 1 ? ' programme' : ' programmes');
    };
    filter.addEventListener('click', announce);
    filter.addEventListener('keydown', event => {
      const index = buttons.indexOf(event.target);
      if (index < 0) return;
      const destination = { ArrowRight: index + 1, ArrowLeft: index - 1, Home: 0, End: buttons.length - 1 }[event.key];
      if (!Number.isInteger(destination)) return;
      event.preventDefault();
      const chosen = buttons[(destination + buttons.length) % buttons.length];
      chosen.focus();
      chosen.click();
    });
    announce();
  }

  if (!matchMedia('(prefers-reduced-motion: reduce)').matches && 'IntersectionObserver' in window) {
    const reveal = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add('folio-visible');
        reveal.unobserve(entry.target);
      }
    }, { rootMargin: '0px 0px -4%' });
    document.querySelectorAll('.plan-intro > *, .actions-list dl > div, .work-columns li, #progress .shell, .impact-grid article').forEach(el => reveal.observe(el));
  }
})();
