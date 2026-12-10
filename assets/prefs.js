// UDL helpers for lessons. Include at the end of <body>. Every feature is optional and remembered on this device only.
//  - Reading options: text size, line spacing, body font, line length. Adds a button to .nav and a panel under it.
//  - Listen: a read-aloud button. Reads [data-listen] if present, else <main>. Hidden when the browser cannot speak.
//  - Own words: any <div class="own" data-key="lesson-0001"> keeps its textarea text under that key.
(() => {
  const root = document.documentElement, $ = s => document.querySelector(s);
  const store = {
    get: k => { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set: (k, v) => { try { localStorage.setItem(k, v); return true; } catch (e) { return false; } }
  };
  const DEFAULT = { size: '100', lh: '1.65', font: 'sans', measure: '62ch' };
  const FONT = { serif: 'var(--serif)', sans: 'var(--ui)', system: 'system-ui,sans-serif' };
  const pf = { ...DEFAULT };
  try { Object.assign(pf, JSON.parse(store.get('was-prefs') || '{}')); } catch (e) {}
  const apply = () => {
    root.style.fontSize = pf.size + '%';
    root.style.setProperty('--lh', pf.lh);
    root.style.setProperty('--measure', pf.measure);
    root.style.setProperty('--read', FONT[pf.font] || FONT.sans);
    store.set('was-prefs', JSON.stringify(pf));
  };
  apply();

  const nav = $('.nav');
  if (nav) {
    const field = (key, label, opts) => `<label>${label}<select data-k="${key}">${opts.map(([v, t]) => `<option value="${v}">${t}</option>`).join('')}</select></label>`;
    const panel = document.createElement('div'); panel.className = 'prefs'; panel.id = 'prefs'; panel.hidden = true;
    panel.innerHTML =
      field('size', 'Text size', [['90', 'Small'], ['100', 'Default'], ['115', 'Large'], ['130', 'Larger'], ['150', 'Largest']]) +
      field('lh', 'Line spacing', [['1.5', 'Tight'], ['1.65', 'Default'], ['1.85', 'Relaxed'], ['2.1', 'Wide']]) +
      field('font', 'Body font', [['sans', 'Sans-serif (Atkinson)'], ['serif', 'Serif (Literata)'], ['system', 'Your system font']]) +
      field('measure', 'Line length', [['52ch', 'Narrow'], ['62ch', 'Default'], ['75ch', 'Wide']]) +
      '<button class="sec" type="button" data-reset>Reset to defaults</button>';
    const sync = () => panel.querySelectorAll('select').forEach(s => { s.value = pf[s.dataset.k]; });
    panel.addEventListener('change', e => { const k = e.target.dataset.k; if (k) { pf[k] = e.target.value; apply(); } });
    panel.querySelector('[data-reset]').onclick = () => { Object.assign(pf, DEFAULT); apply(); sync(); };
    const btn = document.createElement('button'); btn.type = 'button'; btn.className = 'sec'; btn.textContent = 'Reading options';
    btn.setAttribute('aria-expanded', 'false'); btn.setAttribute('aria-controls', 'prefs');
    btn.onclick = () => { panel.hidden = !panel.hidden; btn.setAttribute('aria-expanded', String(!panel.hidden)); };
    nav.append(btn); nav.after(panel); sync();
  }

  const ss = window.speechSynthesis;
  const anchor = $('.win') || $('.lede');
  if (ss && typeof SpeechSynthesisUtterance !== 'undefined' && anchor && !$('#quiz[data-minutes]')) {
    const bar = document.createElement('div'); bar.className = 'tools';
    const lb = document.createElement('button'); lb.type = 'button'; lb.className = 'sec'; lb.textContent = 'Listen to this lesson';
    const st = document.createElement('span'); st.setAttribute('aria-live', 'polite');
    const idle = () => { lb.textContent = 'Listen to this lesson'; st.textContent = ''; };
    lb.onclick = () => {
      if (ss.speaking) { ss.cancel(); idle(); return; }
      const u = new SpeechSynthesisUtterance(($('[data-listen]') || $('main')).innerText);
      u.lang = 'en-US'; u.rate = +pf.rate || 1;
      const v = ss.getVoices().find(x => x.voiceURI === pf.voice); if (v) { u.voice = v; u.lang = v.lang; }
      u.onend = u.onerror = idle; ss.speak(u);
      lb.textContent = 'Stop listening'; st.textContent = 'Reading aloud';
    };
    bar.append(lb, st); anchor.after(bar);
    const panel = $('#prefs');
    if (panel) { // voice and speed pickers, saved with the other reading options
      const vl = document.createElement('label'); vl.innerHTML = 'Read-aloud voice<select></select>';
      const rl = document.createElement('label'); rl.innerHTML = 'Read-aloud speed<select>' + [['0.8', 'Slower'], ['1', 'Normal'], ['1.2', 'Faster'], ['1.4', 'Fastest']].map(([v, t]) => `<option value="${v}">${t}</option>`).join('') + '</select>';
      const vs = vl.firstElementChild, rs = rl.firstElementChild;
      const fill = () => {
        const all = ss.getVoices().filter(v => /^en/i.test(v.lang));
        vs.innerHTML = '<option value="">Browser default</option>' + all.map(v => `<option value="${v.voiceURI}">${v.name} (${v.lang})</option>`).join('');
        vs.value = all.some(v => v.voiceURI === pf.voice) ? pf.voice : '';
      };
      fill(); ss.addEventListener('voiceschanged', fill);
      rs.value = pf.rate || '1';
      vs.onchange = () => { pf.voice = vs.value; apply(); };
      rs.onchange = () => { pf.rate = rs.value; apply(); };
      panel.querySelector('[data-reset]').before(vl, rl);
    }
    addEventListener('pagehide', () => ss.cancel());
  }

  document.querySelectorAll('.own[data-key]').forEach(box => {
    const ta = box.querySelector('textarea'), msg = box.querySelector('small'), key = 'was-own-' + box.dataset.key;
    ta.value = store.get(key) || '';
    ta.addEventListener('input', () => { msg.textContent = store.set(key, ta.value) ? 'Saved on this device.' : 'Could not save here. Your text stays until you leave the page.'; });
  });
})();
