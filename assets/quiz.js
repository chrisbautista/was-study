// Reusable quiz. Page supplies <script type="application/json" id="quiz-data">[{q,options:[..],answer:idx,why}]</script>
// and <div id="quiz"></div>. Immediate feedback; each question locks after one answer.
// UDL: sticky progress strip (jump to any question), "think first" mode, keys 1-9 choose, Retry missed,
// symbols as well as color, and mastery wording ("Not yet").
(() => {
  const data = JSON.parse(document.getElementById('quiz-data').textContent);
  const root = document.getElementById('quiz');
  const res = [], fs = [];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const nav = document.querySelector('.nav');
  if (nav) new ResizeObserver(() => document.documentElement.style.setProperty('--barh', nav.offsetHeight + 'px')).observe(nav);
  const answered = () => res.filter(r => r !== undefined).length;
  const rightN = () => res.filter(Boolean).length;
  const firstOpen = () => data.findIndex((_, i) => res[i] === undefined);

  const strip = document.createElement('div'); strip.className = 'qsticky';
  const inner = document.createElement('div');
  const prog = document.createElement('div'); prog.className = 'prog'; prog.setAttribute('aria-live', 'polite');
  const bar = document.createElement('div'); bar.className = 'pbar'; bar.setAttribute('role', 'group'); bar.setAttribute('aria-label', 'Jump to question');
  inner.append(prog, bar); strip.append(inner);
  const tools = document.createElement('div'); tools.className = 'qtools';
  tools.innerHTML = '<label><input type="checkbox" id="think"> Think first: hide the choices until I ask</label><span>With a question focused, press 1 to 9 to choose.</span>';
  const think = tools.querySelector('input');
  const summary = document.createElement('div'); summary.className = 'score'; summary.setAttribute('aria-live', 'polite');

  const jump = i => { fs[i].scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' }); fs[i].querySelector('.opt:not(:disabled)')?.focus({ preventScroll: true }); };
  data.forEach((_, i) => { const b = document.createElement('button'); b.type = 'button'; b.onclick = () => jump(i); bar.append(b); });

  function paint() {
    const nx = firstOpen(), n = answered();
    [...bar.children].forEach((b, i) => {
      b.className = res[i] === undefined ? (i === nx ? 'at' : '') : (res[i] ? 'ok' : 'no');
      b.setAttribute('aria-label', `Question ${i + 1}, ${res[i] === undefined ? 'unanswered' : res[i] ? 'correct' : 'incorrect'}`);
    });
    prog.innerHTML = n === data.length ? `<b>Finished.</b> ${rightN()} of ${data.length} correct`
      : `Question <b>${nx + 1}</b> of ${data.length} &middot; ${rightN()} correct`;
    if (n > 0 && n < data.length) {
      const a = document.createElement('a'); a.href = '#'; a.textContent = 'Go to next unanswered';
      a.onclick = e => { e.preventDefault(); jump(nx); }; prog.append(a);
    }
    summarize();
  }

  function summarize() {
    summary.innerHTML = '';
    if (answered() < data.length) return;
    const missed = data.map((_, i) => i).filter(i => !res[i]);
    const line = document.createElement('p');
    line.textContent = `${rightN()}/${data.length}. Missed: ${missed.length ? missed.map(i => i + 1).join(', ') : 'none'}`;
    summary.append(line);
    if (missed.length) {
      const ul = document.createElement('ul');
      missed.forEach(i => { const li = document.createElement('li'); li.textContent = `${i + 1}. ${data[i].q} Answer: ${data[i].options[data[i].answer]}`; ul.append(li); });
      const rb = document.createElement('button'); rb.type = 'button'; rb.className = 'sec'; rb.textContent = `Retry missed (${missed.length})`;
      rb.onclick = () => { missed.forEach(i => fs[i]._reset()); paint(); jump(missed[0]); };
      summary.append(ul, rb);
    }
  }

  data.forEach((d, qi) => {
    const f = document.createElement('fieldset'); f.className = 'q'; fs[qi] = f;
    f.innerHTML = `<legend>${qi + 1}. ${d.q}</legend>`;
    const fb = document.createElement('p'); fb.className = 'fb'; fb.setAttribute('aria-live', 'polite');
    const box = document.createElement('div'); box.className = 'opts';
    const rv = document.createElement('button'); rv.type = 'button'; rv.className = 'sec show'; rv.textContent = 'Show choices';
    rv.onclick = () => { box.hidden = false; rv.remove(); box.querySelector('.opt').focus(); };
    f._sync = () => { const t = think.checked && res[qi] === undefined; box.hidden = t; if (t) f.insertBefore(rv, box); else rv.remove(); };
    f._reset = () => {
      box.querySelectorAll('.opt').forEach(x => { x.disabled = false; x.className = 'opt'; x.firstChild.textContent = ''; });
      fb.className = 'fb'; fb.textContent = ''; res[qi] = undefined; f._sync();
    };
    f.addEventListener('keydown', e => {
      if (/^[1-9]$/.test(e.key) && !box.hidden && !e.ctrlKey && !e.metaKey && !e.altKey) {
        const o = box.querySelectorAll('.opt')[+e.key - 1];
        if (o && !o.disabled) { e.preventDefault(); o.click(); }
      }
    });
    d.options.forEach((o, oi) => {
      const b = document.createElement('button'); b.type = 'button'; b.className = 'opt';
      b.innerHTML = '<span class="g" aria-hidden="true"></span><span></span>'; b.lastChild.textContent = o;
      b.onclick = () => {
        const ok = oi === d.answer;
        box.querySelectorAll('.opt').forEach((x, i) => { x.disabled = true; if (i === d.answer) { x.classList.add('right'); x.firstChild.textContent = '✓'; } });
        if (!ok) { b.classList.add('wrong'); b.firstChild.textContent = '✕'; }
        fb.className = 'fb ' + (ok ? 'ok' : 'no'); fb.innerHTML = `<b>${ok ? 'Correct.' : 'Not yet.'}</b> `; fb.append(d.why);
        res[qi] = ok; paint();
      };
      box.append(b);
    });
    f.append(box, fb); root.append(f);
  });
  think.onchange = () => fs.forEach(f => f._sync());
  root.prepend(strip, tools); root.append(summary); paint();
})();
