// Index page. Reads the lesson list in index.html and draws: the "Next up" hero, the progress strip, and Done / Next / To do labels.
// To update progress, move class="cur" to the next lesson's <li> (add data-blurb, 20 words or fewer). Everything before it counts as done.
(() => {
  const items = [...document.querySelectorAll('.lessons li')];
  const c = items.findIndex(li => li.classList.contains('cur'));
  const done = c < 0 ? items.length : c;
  items.forEach((li, i) => {
    const state = i < done ? 'done' : i === c ? 'cur' : 'todo';
    if (state === 'done') li.classList.add('done');
    li.querySelector('.st').textContent = state === 'done' ? 'Done' : state === 'cur' ? 'Next' : 'To do';
  });
  const hero = document.getElementById('hero');
  if (!hero) return;
  const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text) e.textContent = text; return e; };
  const next = el('section', 'next'); next.setAttribute('aria-label', 'Next up');
  if (c >= 0) {
    const li = items[c], a = li.querySelector('a');
    next.append(el('h2', '', 'Next up: ' + li.querySelector('.t').firstChild.textContent));
    if (li.dataset.blurb) next.append(el('p', '', li.dataset.blurb));
    const go = el('a', 'go', 'Start lesson ' + li.querySelector('.n').textContent); go.href = a.getAttribute('href'); next.append(go);
  } else next.append(el('h2', '', 'Every lesson is done'), el('p', '', 'Reread the reference sheets and retake the mock exam to keep recall sharp.'));
  const where = el('div', 'where');
  const meter = el('div', 'meter'); meter.setAttribute('aria-hidden', 'true'); meter.style.setProperty('--n', items.length);
  items.forEach((_, i) => meter.append(el('i', i < done ? 'done' : i === c ? 'cur' : '')));
  where.append(meter, el('p', 'meter-label', `${done} of ${items.length} lessons done`), el('p', '', 'Start anywhere. Next up is only a suggestion.'));
  hero.append(next, where);
})();
