(() => {
  const type = document.querySelector('[data-type]');
  if (type) {
    type.hidden = false;
    type.onclick = () => {
      const large = type.closest('.letter').classList.toggle('large-type');
      type.setAttribute('aria-pressed', String(large));
    };
  }

  const library = document.querySelector('.library');
  if (!library) return;
  const controls = document.querySelector('.topic-nav');
  const filters = [...controls.querySelectorAll('[data-topic]')];
  const sheets = [...library.querySelectorAll('article')];
  const topics = {
    School: ['girls','school'],
    Work: ['business','digital','cv'],
    Family: ['clinic','school','girls'],
    Technology: ['digital']
  };
  function filter(button) {
    const selected = topics[button.dataset.topic];
    filters.forEach(item => item.setAttribute('aria-pressed', String(item === button)));
    sheets.forEach(item => {item.hidden = !!selected && !selected.includes(item.id)});
    const count = selected?.length || sheets.length;
    controls.querySelector('[role=status]').textContent = count + (count === 1 ? ' worksheet' : ' worksheets');
  }
  controls.hidden = false;
  filters.forEach(item => item.addEventListener('click', () => filter(item)));
  filter(filters[0]);
  function revealLinkedSheet() {
    const linked = sheets.find(item => '#' + item.id === location.hash);
    if (linked?.hidden) {
      filter(filters[0]);
      linked.scrollIntoView();
    }
  }
  window.addEventListener('hashchange', revealLinkedSheet);
  document.querySelector('.cover-stack').addEventListener('click', () => {
    if (document.getElementById('school').hidden) filter(filters[0]);
  });

  const dialog = document.getElementById('paper-reader');
  if (!dialog.showModal) return;
  const viewport = dialog.querySelector('.sheet-window');
  const zoom = dialog.querySelector('[data-enlarge]');
  const next = dialog.querySelector('[data-next]');
  let current;
  function enlarge(active) {
    viewport.classList.toggle('zoomed',active);
    zoom.setAttribute('aria-pressed',String(active));
    zoom.textContent = active ? 'Fit page' : 'Zoom in';
    viewport.scrollTo(0,0);
  }
  function display(sheet) {
    current = sheet;
    const title = sheet.querySelector('h2').textContent;
    const preview = viewport.querySelector('img');
    preview.src = sheet.querySelector('.paper img').src;
    preview.alt = title + '. Choose Read text for the full accessible worksheet.';
    dialog.querySelector('#sheet-title').textContent = title;
    next.hidden = sheets.filter(item => !item.hidden).length < 2;
    enlarge(false);
  }
  sheets.forEach(sheet => {
    const link = sheet.querySelector('.paper');
    link.setAttribute('aria-haspopup','dialog');
    link.addEventListener('click', event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      display(sheet);
      dialog.showModal();
    });
  });
  dialog.querySelector("[data-save]").onclick = () => current.querySelector("a[download]").click();
  dialog.querySelector('[data-close]').onclick = () => dialog.close();
  zoom.onclick = () => enlarge(!viewport.classList.contains('zoomed'));
  next.onclick = () => {
    const visible = sheets.filter(item => !item.hidden);
    display(visible[(visible.indexOf(current)+1)%visible.length]);
  };
  dialog.querySelector('[data-read]').onclick = () => {
    dialog.close();
    const details = current.querySelector('details');
    details.open = true;
    details.querySelector('summary').focus({preventScroll:true});
    details.scrollIntoView({block:'start'});
  };
})();
