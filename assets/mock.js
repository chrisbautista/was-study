// Exam-style mock. Page supplies <script type="application/json" id="quiz-data">[{q,options,answer,why,d,src}]</script>,
// <div id="quiz"></div> and optional data-minutes on #quiz. No feedback until Submit.
// UDL: nothing starts until the learner presses Start. The clock is advisory and can be hidden; screen readers hear only
// the 30, 10 and 5 minute marks, and only while the clock is shown. A question grid and a sticky answered count help navigation.
(() => {
  const data = JSON.parse(document.getElementById('quiz-data').textContent);
  const root = document.getElementById('quiz');
  const minutes = +(root.dataset.minutes || 120);
  const total = Math.round(minutes * 60);
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const nav = document.querySelector('.nav');
  if (nav) new ResizeObserver(() => document.documentElement.style.setProperty('--barh', nav.offsetHeight + 'px')).observe(nav);
  const fmt = s => `${Math.floor(s / 3600)}:${String(Math.floor(s % 3600 / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;
  const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text) e.textContent = text; return e; };
  const picked = new Array(data.length).fill(-1);
  const state = { left: total, done: false, clock: true };
  let tick;

  const start = el('div', 'mstart');
  start.innerHTML = `<label class="chk"><input type="checkbox" id="mClock" checked> Show the clock</label>
    <p>The clock is advisory. Hiding it never changes the ${minutes} minutes you have. Screen readers hear only the 30, 10 and 5 minute marks, and only while the clock is shown.</p>`;
  const go = el('button', 'go', 'Start the mock exam'); go.type = 'button'; start.append(go);

  const run = el('div'); run.hidden = true;
  const mbar = el('div', 'mockbar'), row = el('div');
  const time = el('span', 'mtime'); time.setAttribute('role', 'timer');
  const ans = el('span', 'mans'); ans.setAttribute('aria-live', 'polite');
  const hide = el('button', 'sec sp', 'Hide clock'); hide.type = 'button';
  const submitBtn = el('button', 'go sm', 'Submit'); submitBtn.type = 'button';
  row.append(time, ans, hide, submitBtn);
  const fillW = el('div', 'mfill'); fillW.setAttribute('aria-hidden', 'true'); const fill = el('i'); fillW.append(fill);
  mbar.append(row, fillW);
  const live = el('p', 'sr'); live.setAttribute('aria-live', 'polite');
  const det = el('details', 'ngrid-w'); det.append(el('summary', '', 'Jump to a question'));
  const grid = el('div', 'ngrid'); grid.setAttribute('role', 'group'); grid.setAttribute('aria-label', 'Questions'); det.append(grid);
  const qs = el('div');
  run.append(mbar, live, det, qs);
  const out = el('div', 'score'); out.setAttribute('aria-live', 'polite');

  const fsets = [];
  data.forEach((d, qi) => {
    const f = el('fieldset', 'q'); f.innerHTML = `<legend>${qi + 1}. ${d.q}</legend>`; fsets[qi] = f;
    d.options.forEach((o, oi) => {
      const l = el('label', 'opt'), r = el('input'); r.type = 'radio'; r.name = 'q' + qi;
      r.onchange = () => { picked[qi] = oi; paint(); };
      l.append(r, el('span', '', o)); f.append(l);
    });
    f.addEventListener('keydown', e => {
      if (/^[1-9]$/.test(e.key) && !e.ctrlKey && !e.metaKey && !e.altKey) {
        const r = f.querySelectorAll('input')[+e.key - 1];
        if (r && !r.disabled) { e.preventDefault(); r.checked = true; r.dispatchEvent(new Event('change')); r.focus(); }
      }
    });
    qs.append(f);
    const b = el('button', '', String(qi + 1)); b.type = 'button';
    b.onclick = () => { f.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' }); f.querySelector('input').focus({ preventScroll: true }); };
    grid.append(b);
  });

  function paint() {
    const n = picked.filter(x => x >= 0).length;
    time.textContent = state.clock ? fmt(state.left) : 'Clock hidden';
    ans.textContent = `Answered ${n} of ${data.length}`;
    fill.style.width = (n / data.length * 100) + '%';
    [...grid.children].forEach((b, i) => { const on = picked[i] >= 0; b.className = on ? 'a' : ''; b.setAttribute('aria-label', `Question ${i + 1}, ${on ? 'answered' : 'unanswered'}`); });
  }

  function submit(timeUp) {
    if (state.done) return; state.done = true; clearInterval(tick);
    run.hidden = true;
    const missed = [], by = {};
    data.forEach((d, i) => {
      const g = by[d.d] = by[d.d] || { r: 0, n: 0 }; g.n++;
      if (picked[i] === d.answer) g.r++; else missed.push(i);
    });
    const right = data.length - missed.length;
    out.innerHTML = '';
    const h = el('h2', '', timeUp ? 'Time is up. Your answers were submitted.' : 'Your result'); h.tabIndex = -1;
    const line = el('p', '', `${right}/${data.length}. Missed: ${missed.length ? missed.map(i => i + 1).join(', ') : 'none'}`);
    const dom = el('ul');
    Object.keys(by).sort().forEach(k => dom.append(el('li', '', `${k}: ${by[k].r} of ${by[k].n}`)));
    out.append(h, line, dom, el('p', '', `Time used: ${fmt(total - state.left)}`));
    if (missed.length) {
      const ul = el('ul');
      missed.forEach(i => { const d = data[i];
        ul.append(el('li', '', `${i + 1}. ${d.q} Answer: ${d.options[d.answer]}. ${d.why} (${d.d}, ${d.src})`)); });
      out.append(el('h3', '', 'Review these'), ul);
    }
    const again = el('button', 'sec', 'Take it again'); again.type = 'button'; again.onclick = () => location.reload();
    out.append(again); h.focus();
  }

  go.onclick = () => {
    state.clock = start.querySelector('#mClock').checked; hide.textContent = state.clock ? 'Hide clock' : 'Show clock';
    start.hidden = true; run.hidden = false; paint();
    tick = setInterval(() => {
      state.left--;
      if (state.clock && [1800, 600, 300].includes(state.left)) live.textContent = `${state.left / 60} minutes left`;
      if (state.left <= 0) { state.left = 0; submit(true); }
      paint();
    }, 1000);
  };
  hide.onclick = () => { state.clock = !state.clock; hide.textContent = state.clock ? 'Hide clock' : 'Show clock'; paint(); };
  submitBtn.onclick = () => submit(false);
  root.append(start, run, out);
})();
