(() => {
  const filters = [...document.querySelectorAll('[data-filter]')];
  const films = [...document.querySelectorAll('.film-card')];
  const count = document.querySelector('#film-count');
  filters.forEach(button => button.addEventListener('click', () => {
    filters.forEach(item => item.setAttribute('aria-pressed', String(item === button)));
    const category = button.dataset.filter;
    films.forEach(film => { film.hidden = category !== 'all' && !film.dataset.categories.split(' ').includes(category); });
    const visible = films.filter(film => !film.hidden).length;
    if (count) count.textContent = `${visible} ${visible === 1 ? 'film' : 'films'} to settle into`;
  }));
  const dialog = document.querySelector('.film-dialog');
  if (!dialog || typeof dialog.showModal !== 'function') return;
  const player = dialog.querySelector('.film-player');
  const title = dialog.querySelector('#film-dialog-title');
  const external = dialog.querySelector('.film-external');
  let trigger;
  document.querySelectorAll('[data-watch]').forEach(link => link.addEventListener('click', event => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    const id = link.dataset.watch;
    if (!/^[a-zA-Z0-9_-]{11}$/.test(id)) return;
    event.preventDefault(); trigger = link;
    title.textContent = link.dataset.title;
    external.href = `https://www.youtube.com/watch?v=${id}`;
    external.target = '_blank'; external.rel = 'noopener';
    const frame = document.createElement('iframe');
    frame.title = `${link.dataset.title} — Granger’s Farm`;
    frame.src = `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`;
    frame.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';
    frame.allowFullscreen = true;
    frame.referrerPolicy = 'strict-origin-when-cross-origin';
    player.replaceChildren(frame); dialog.showModal();
    dialog.querySelector('.film-close').focus();
  }));
  dialog.querySelector('.film-close').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', event => { if (event.target === dialog) dialog.close(); });
  dialog.addEventListener('close', () => { player.replaceChildren(); trigger?.focus({preventScroll:true}); });
})();

// Open the complete story only when requested, including direct story links.
(() => {
 const story=document.getElementById('our-story');
 if (!story) return;
 const openStory=()=>{if(location.hash==='#our-story')story.open=true;};
 openStory();window.addEventListener('hashchange',openStory);
 document.querySelectorAll('a[href="#our-story"]').forEach(a=>a.addEventListener('click',()=>{story.open=true;}));
})();
