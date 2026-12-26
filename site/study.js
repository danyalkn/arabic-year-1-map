/* Study tools for the Arabic Year 1 map: hide meanings until you have tried, and quiz the sentence diagrams.
   Works on the rendered page, so it does not depend on how the diagrams were built.
   The quiz has three levels. Easy (fill in the names) is here. Medium and Hard (draw the brackets yourself) are in draw.js. */
(function () {
  const css = `
.study .strows{display:flex;flex-direction:column;background:var(--fill);border-radius:12px;overflow:hidden}
.study .stlv{border-top:.5px solid var(--mat-line);padding:10px 12px 12px;font-size:14px;line-height:1.3} .study .stlv small{display:block;font-size:12px;line-height:1.4;color:var(--muted);margin:3px 0 9px;min-height:2.8em}
.study button[data-st]{display:flex;flex-direction:row-reverse;justify-content:space-between;align-items:center;gap:14px;border:0;border-top:.5px solid var(--mat-line);background:none;padding:10px 12px;font-size:14px;line-height:1.3;text-align:left;cursor:pointer;color:var(--ink)}
.study button[data-st]:first-child{border-top:0}
.study button small{display:block;font-size:12px;line-height:1.4;color:var(--muted);margin-top:3px}
.study button i{flex:none;width:38px;height:23px;border-radius:99px;background:var(--fill-on);position:relative;transition:background .15s}
.study button i::after{content:"";position:absolute;top:2px;left:2px;width:19px;height:19px;border-radius:50%;background:#fff;box-shadow:0 2px 4px rgba(0,0,0,.22);transition:left .15s}
.study button[aria-pressed="true"] i{background:var(--on)} .study button[aria-pressed="true"] i::after{left:17px}
@media (hover:hover){body.hw[data-ck="word"]:not(.peek) #card,body.hc[data-ck="concept"]:not(.peek) #card{display:none!important}}
@media (hover:none){body.hw[data-ck="word"] #card:not(.rev)>*,body.hc[data-ck="concept"] #card:not(.rev)>:not(.open-btn){display:none!important}
body.hw[data-ck="word"] #card:not(.rev)::after,body.hc[data-ck="concept"] #card:not(.rev)::after{content:"Say it first. Tap here to check.";display:block;font-size:13px;color:var(--muted)}}
body.hc[data-view="c"] #pbody .lead:not(.rev),body.hc[data-view="c"] #pbody .ex:not(.rev),body.hc[data-view="c"] #pbody .vs:not(.rev){filter:blur(8px);cursor:pointer;user-select:none}
body.hc[data-view="c"] #pbody h2::after{content:"Say it first, then click the blurred parts to check.";display:block;font:400 13px/1.4 var(--body);color:var(--muted);margin-top:6px}
body.hw:not(.peek) .ql .qen:not(.rev),body.hw:not(.peek) #fbody .qen:not(.rev){filter:blur(7px);cursor:pointer;user-select:none}
body.qhard .ql:has(.dg.covered) .qen:not(.rev){filter:blur(7px);cursor:pointer;user-select:none}
.dg.quizzing .dw{pointer-events:none}
.qz-q{border:1px dashed #edc980!important;color:#edc980!important;cursor:pointer!important;min-width:26px;text-align:center;font-weight:600;background:rgba(237,201,128,.08)}
.qz-q:hover,.qz-q:focus-visible{background:rgba(237,201,128,.25)!important;outline:none}
.qz-q.qz-cur{background:#edc980!important;color:#5e1716!important}
.qz-ok{outline:1px solid #bfe3b0;background:rgba(191,227,176,.14)} .qz-gave{outline:1px solid #f0b46a;background:rgba(240,180,106,.14)}
.qz-bar{display:flex;flex-wrap:wrap;gap:8px 12px;align-items:center;font-size:13.5px;color:var(--muted);margin-top:8px}
.qz-bar b{color:var(--ink)} .qz-bar button{border:1px solid var(--line);background:none;border-radius:8px;padding:3px 10px;cursor:pointer;font-size:13px;color:inherit}
#full .qz-bar{color:#e6cfc0;justify-content:center} #full .qz-bar b{color:#fff} #full .qz-bar button{border-color:rgba(255,255,255,.4)}
#qzpop{position:fixed;z-index:70;width:min(300px,calc(100vw - 20px));background:var(--panel);color:var(--ink);border:1px solid var(--line);border-radius:12px;box-shadow:var(--shadow);padding:12px;display:none;direction:ltr;font-size:14px}
#qzpop.open{display:block} #qzpop h5{margin:0 0 8px;font:600 14px/1.3 var(--body)}
#qzpop input{width:100%;box-sizing:border-box;padding:8px 10px;border:1px solid var(--line);border-radius:8px;background:var(--bg);font:inherit;color:inherit}
#qzpop .msg{min-height:20px;font-size:13px;margin:6px 0 2px;color:var(--muted)} #qzpop .msg.bad{color:var(--accent)}
#qzpop .opts{display:grid;gap:6px;margin-top:6px} #qzpop .opts button,#qzpop .row2 button{border:1px solid var(--line);background:none;border-radius:8px;padding:6px 10px;cursor:pointer;text-align:left;font:inherit;color:inherit}
#qzpop .opts button:hover{background:var(--soft)} #qzpop .opts button.no{opacity:.4;text-decoration:line-through}
#qzpop .row2{display:flex;gap:6px;margin-top:8px} #qzpop .row2 button{flex:1;text-align:center;font-size:13px;color:var(--muted)}
@keyframes qzshake{20%,60%{transform:translateX(-4px)}40%,80%{transform:translateX(4px)}} #qzpop.shake{animation:qzshake .3s}
`;
  const st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
  const get = k => { try { return localStorage.getItem(k) === '1'; } catch (e) { return false; } };
  const set = (k, v) => { try { localStorage.setItem(k, v ? '1' : '0'); } catch (e) {} };
  let hideW = get('study-hidewords'), hideC = get('study-hideconcepts') || get('study-nohints');
  /* the level every diagram on the page is quizzed at: '', easy, medium or hard. '1' is how "on" was saved before there were levels */
  let quizAll = (() => { let v = ''; try { v = localStorage.getItem('study-quiz') || ''; } catch (e) {} return v === '1' ? 'easy' : ['easy', 'medium', 'hard'].includes(v) ? v : ''; })();

  /* ---------- the three switches: a small menu opened by the "Test yourself" button, bottom right of the map
     (and by "Test" in the panel's header on a phone, where the panel covers that corner) ---------- */
  const box = document.createElement('div'); box.className = 'study pop'; box.id = 'stPop'; box.hidden = true;
  const more = matchMedia('(hover:hover)').matches ? ' Hold Shift to peek.' : '';
  box.innerHTML = '<b class="h">Test yourself</b><div class="strows">'
    + '<button data-st="words"><i></i><span>Hide word meanings<small>Word cards stay shut and translations are blurred until you check.' + more + '</small></span></button>'
    + '<button data-st="concepts"><i></i><span>Hide concepts<small>Idea cards stay shut until you check.' + more + '</small></span></button>'
    + '<div class="stlv">Quiz the sentence diagrams<small></small><div class="seg" role="group" aria-label="Quiz the sentence diagrams">' + [['', 'Off'], ['easy', 'Easy'], ['medium', 'Medium'], ['hard', 'Hard']].map(([k, t]) => `<button data-lv="${k}">${t}</button>`).join('') + '</div></div></div>';
  document.body.appendChild(box);
  const stBtn = document.getElementById('stBtn'), stBtn2 = document.getElementById('stBtn2');
  if (stBtn2) stBtn2.addEventListener('click', () => togglePop(box, stBtn2));
  if (stBtn && !matchMedia('(hover:hover)').matches) stBtn.addEventListener('click', () => togglePop(box, stBtn));
  else if (stBtn) {
    /* with a mouse: resting on the button opens the menu, and it shuts again when the mouse moves away.
       A click keeps it open until the next click, a click elsewhere, or Escape. */
    let kept = false, timer = 0;
    const mine = () => !box.hidden && popNow && popNow.btn === stBtn;
    const stay = () => clearTimeout(timer);
    const leave = () => { clearTimeout(timer); timer = setTimeout(() => { if (mine() && !kept) hidePop(); }, 300); };
    stBtn.addEventListener('mouseenter', () => { stay(); if (!mine()) { kept = false; showPop(box, stBtn); } });
    stBtn.addEventListener('mouseleave', leave); box.addEventListener('mouseenter', stay); box.addEventListener('mouseleave', leave);
    stBtn.addEventListener('click', () => { stay(); if (!mine()) { kept = true; showPop(box, stBtn); } else if (!kept) kept = true; else { kept = false; hidePop(); } });
  }
  function paint() {
    document.body.classList.toggle('qhard', quizAll === 'hard'); document.body.classList.toggle('hw', hideW); document.body.classList.toggle('hc', hideC); document.body.classList.toggle('testing', hideW || hideC || !!quizAll);
    box.querySelector('[data-st="words"]').setAttribute('aria-pressed', hideW);
    box.querySelector('[data-st="concepts"]').setAttribute('aria-pressed', hideC);
    box.querySelector('.stlv small').textContent = quizAll ? LEVELS[quizAll][1] : 'The diagrams show everything.'; box.querySelectorAll('[data-lv]').forEach(b => b.setAttribute('aria-pressed', b.dataset.lv === quizAll));
  }
  const view = () => { const h = location.hash.slice(1); document.body.dataset.view = h.startsWith('c-') ? 'c' : h.startsWith('l-') ? 'l' : h; };
  addEventListener('hashchange', view); view();
  addEventListener('keydown', e => { if (e.key === 'Shift') document.body.classList.add('peek'); if (e.key === 'Escape') closePop(); });
  addEventListener('keyup', e => { if (e.key === 'Shift') { document.body.classList.remove('peek'); dropHidden(); } });
  addEventListener('blur', () => document.body.classList.remove('peek'));

  /* which kind of hover card is about to show: a word's meaning, a grammar idea, or something else */
  function kindOf(t) {
    if (!t.closest || t.closest('#card')) return null;
    const n = t.closest('#map .node'), a = t.closest('a.term,[data-hover],[data-pin]');
    if (t.closest('.dw[data-word]')) return 'word';
    if (n) return n.classList.contains('concept') ? 'concept' : 'other';
    if (a) return (a.dataset.c || (a.dataset.hover || a.dataset.pin || '').startsWith('c-')) ? 'concept' : 'other';
    return null;
  }
  const setKind = k => { if (k) document.body.dataset.ck = k; };
  const cardEl = document.getElementById('card');
  /* a card that was clicked open stays open. While it does, its kind must not change under it,
     or a hidden card would be shown (or a shown one hidden) just by moving the mouse over something else. */
  const pinnedOpen = () => { try { return !!cardPinned && cardEl.classList.contains('open'); } catch (e) { return false; } };
  const hiddenKind = () => { const k = document.body.dataset.ck; return (hideW && k === 'word') || (hideC && k === 'concept'); };
  /* with the mouse, a hidden card cannot be seen at all, so it must not stay pinned open where it would block every other card */
  function dropHidden() { if (matchMedia('(hover:hover)').matches && !document.body.classList.contains('peek') && pinnedOpen() && hiddenKind()) hideCard(); }
  document.addEventListener('mouseover', e => { if (!pinnedOpen()) setKind(kindOf(e.target)); }, true);
  document.addEventListener('pointerdown', e => { const k = kindOf(e.target); if (k && k !== document.body.dataset.ck && pinnedOpen()) hideCard(); setKind(k); }, true);
  document.addEventListener('click', dropHidden);

  /* ---------- diagram quiz ---------- */
  const norm = s => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/\(.*?\)/g, '').replace(/\b(of|the|al)\b/g, '')
    .replace(/[^a-z]/g, '').replace(/bihi/g, 'bih').replace(/fihi/g, 'fih').replace(/ilayhi/g, 'ilayh').replace(/sifah/g, 'sifa').replace(/mutaallaq/g, 'mutaalliq').replace(/filiyyah/g, 'filiyya').replace(/ismiyyah/g, 'ismiyya');
  const accepts = ans => { const out = new Set([norm(ans)]); ans.split('·').forEach(p => out.add(norm(p))); out.delete(''); return out; };
  const labels = dg => [...dg.querySelectorAll('.dl,.dt')];
  function arm(dg) {
    if (dg.dataset.qz) return; dg.dataset.qz = '1'; dg.classList.add('quizzing');
    labels(dg).forEach(el => {
      el.dataset.ans = el.textContent.trim();
      if (el.hasAttribute('data-pin')) { el.dataset.pin0 = el.getAttribute('data-pin'); el.removeAttribute('data-pin'); }
      el.dataset.miss = '0'; el.textContent = '?'; el.classList.add('qz-q'); el.classList.remove('qz-ok', 'qz-gave'); el.tabIndex = 0;
    });
    const b = document.createElement('div'); b.className = 'qz-bar'; dg.after(b); score(dg);
  }
  function reveal(el, how) {
    if (!el.classList.contains('qz-q')) return;
    el.textContent = el.dataset.ans; el.classList.remove('qz-q', 'qz-cur'); el.classList.add(how); el.removeAttribute('tabindex');
    if (el.dataset.pin0 !== undefined) { el.setAttribute('data-pin', el.dataset.pin0); delete el.dataset.pin0; }
  }
  function disarm(dg) {
    if (!dg.dataset.qz) return;
    labels(dg).forEach(el => { reveal(el, 'x'); el.classList.remove('x', 'qz-ok', 'qz-gave'); });
    delete dg.dataset.qz; dg.classList.remove('quizzing');
    if (dg.nextElementSibling?.classList.contains('qz-bar')) dg.nextElementSibling.remove();
  }
  /* Medium and Hard: the class diagram stays off the page, and a button opens the drawing board instead */
  const lineOf = el => +el.closest('.ql').querySelector('[data-full]').dataset.full;
  function cover(dg) { uncover(dg); dg.classList.add('covered'); const c = document.createElement('div'), p = tarkib.progress(lineOf(dg), quizAll); c.className = 'dg-cv';
    c.innerHTML = `<button data-qz="draw">${tarkib.icon}${p === 'started' ? 'Carry on drawing' : p === 'done' ? 'Done. Open it again' : 'Draw this line'}</button><button data-qz="uncover">Show the answer</button>`; dg.prepend(c); }
  function uncover(dg) { dg.classList.remove('covered'); dg.querySelector('.dg-cv')?.remove(); }
  /* put a diagram on the page into the state the menu asks for */
  function setUp(dg) { disarm(dg); uncover(dg); if (quizAll === 'easy') arm(dg); else if (quizAll) cover(dg); }
  const onPage = () => document.querySelectorAll('#pbody .ql .dg');
  function score(dg) {
    const b = dg.nextElementSibling; if (!b || !b.classList.contains('qz-bar')) return;
    const all = labels(dg), left = all.filter(e => e.classList.contains('qz-q')).length;
    const clean = all.filter(e => e.classList.contains('qz-ok') && e.dataset.miss === '0').length;
    if (left) b.innerHTML = `<span><b>${all.length - left} of ${all.length}</b> filled in. Start with the green sentence type at the bottom, then work inward.</span><button data-qz="all">Show all</button>`;
    else { dg.classList.remove('quizzing'); b.innerHTML = `<span><b>Done.</b> ${clean} of ${all.length} right on the first try.</span><button data-qz="again">Try again</button>`; }
  }
  /* answer box */
  const pop = document.createElement('div'); pop.id = 'qzpop'; document.body.appendChild(pop);
  let cur = null, openedAt = 0;
  function closePop() { pop.classList.remove('open'); if (cur) cur.classList.remove('qz-cur'); cur = null; }
  function options(el) {
    const dg = el.closest('.dg'), isType = el.classList.contains('dt');
    const pool = new Set(); document.querySelectorAll('.dg ' + (isType ? '.dt' : '.dl')).forEach(x => pool.add(x.dataset.ans || x.textContent.trim()));
    ['mubtada’', 'khabar', 'fa’il', 'maf’ul bih', 'ism of kana', 'khabar of kana', 'mudaf', 'mudaf ilayh', 'mawsuf', 'sifah', 'hal', 'muta’alliq'].forEach(x => { if (!isType) pool.add(x); });
    ['jumla ismiyya', 'jumla fi’liyya', 'jumla fi’liyya naqisa', 'jumla insha’iyya'].forEach(x => { if (isType) pool.add(x); });
    const ok = accepts(el.dataset.ans), wrong = [...pool].filter(x => x !== '?' && !ok.has(norm(x)) && ![...accepts(x)].some(a => ok.has(a)));
    let seed = [...el.dataset.ans].reduce((a, c) => a + c.charCodeAt(0), labels(dg).indexOf(el) * 7 + 3);
    const rnd = () => (seed = (seed * 9301 + 49297) % 233280) / 233280;
    const pick = []; while (pick.length < 3 && wrong.length) pick.push(wrong.splice(Math.floor(rnd() * wrong.length), 1)[0]);
    pick.splice(Math.floor(rnd() * (pick.length + 1)), 0, el.dataset.ans); return pick;
  }
  function openPop(el) {
    closePop(); cur = el; openedAt = Date.now(); el.classList.add('qz-cur');
    pop.innerHTML = `<h5>${el.classList.contains('dt') ? 'What kind of sentence or unit is this?' : 'What is this part’s job?'}</h5><input id="qzin" type="text" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Type it, then press Enter" aria-label="Your answer"><div class="msg"></div><div class="opts" hidden></div><div class="row2"><button data-qz="opts">Show options</button><button data-qz="give">Show me</button></div>`;
    pop.classList.add('open');
    const r = el.getBoundingClientRect(), w = pop.offsetWidth, h = pop.offsetHeight;
    pop.style.left = Math.max(8, Math.min(vw() - w - 8, r.left + r.width / 2 - w / 2)) + 'px';
    pop.style.top = (r.bottom + h + 12 > innerHeight ? Math.max(8, r.top - h - 8) : r.bottom + 8) + 'px';
    if (matchMedia('(hover:hover)').matches) pop.querySelector('input').focus();
    if (+el.dataset.miss >= 2) showOpts();
  }
  function showOpts() { const o = pop.querySelector('.opts'); if (!o || !cur || !o.hidden) return; o.hidden = false; pop.querySelector('[data-qz="opts"]').hidden = true; o.innerHTML = options(cur).map(x => `<button data-qz="pick">${x.replace(/[&<>]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;'}[c]))}</button>`).join(''); }
  function right() { const el = cur, dg = el.closest('.dg'); reveal(el, 'qz-ok'); closePop(); score(dg);
    const next = labels(dg).filter(e => e.classList.contains('qz-q')); if (next.length && matchMedia('(hover:hover)').matches) next[next.length - 1].focus(); }
  function wrongAns(btn) { cur.dataset.miss = String(+cur.dataset.miss + 1); const m = pop.querySelector('.msg'); m.textContent = 'Not that one. Look at the word’s ending and the words around it.'; m.className = 'msg bad';
    pop.classList.remove('shake'); void pop.offsetWidth; pop.classList.add('shake'); if (btn) btn.classList.add('no'); if (+cur.dataset.miss >= 2) showOpts(); }
  pop.addEventListener('keydown', e => { if (e.key !== 'Enter' || !cur) return; const v = norm(e.target.value || ''); if (!v) return; accepts(cur.dataset.ans).has(v) ? right() : wrongAns(); });

  document.addEventListener('click', e => {
    const s = e.target.closest('[data-st]');
    if (s) { if (s.dataset.st === 'words') { hideW = !hideW; set('study-hidewords', hideW); } else { hideC = !hideC; set('study-hideconcepts', hideC); set('study-nohints', false); } paint(); return; }
    const lv = e.target.closest('#stPop [data-lv]');
    if (lv) { quizAll = lv.dataset.lv; try { localStorage.setItem('study-quiz', quizAll); } catch (x) {} closePop(); onPage().forEach(setUp); paint(); return; }
    if (!pinnedOpen()) setKind(kindOf(e.target));
    if (hideW || hideC || quizAll === 'hard') { const c = e.target.closest('#card'); if (c) c.classList.add('rev'); const b = e.target.closest('#pbody .lead, #pbody .ex, #pbody .vs, .qen'); if (b) b.classList.add('rev'); }
    const q = e.target.closest('.qz-q'); if (q) { e.stopPropagation(); e.preventDefault(); openPop(q); return; }
    const a = e.target.closest('[data-qz]');
    if (a) { e.stopPropagation(); const act = a.dataset.qz;
      if (act === 'draw') { closePop(); openFull(lineOf(a), quizAll || tarkib.last()); }
      else if (act === 'uncover') uncover(a.closest('.dg'));
      else if (act === 'all') { const dg = a.closest('.qz-bar').previousElementSibling; labels(dg).forEach(el => reveal(el, 'qz-gave')); closePop(); score(dg); }
      else if (act === 'again') { const dg = a.closest('.qz-bar').previousElementSibling; disarm(dg); arm(dg); }
      else if (act === 'opts') showOpts();
      else if (act === 'give' && cur) { const dg = cur.closest('.dg'), el = cur; el.dataset.miss = '9'; reveal(el, 'qz-gave'); closePop(); score(dg); }
      else if (act === 'pick' && cur) { accepts(cur.dataset.ans).has(norm(a.textContent)) ? right() : wrongAns(a); }
      return; }
    if (cur && !e.target.closest('#qzpop')) closePop();
  }, true);
  document.addEventListener('keydown', e => { if ((e.key === 'Enter' || e.key === ' ') && e.target.classList?.contains('qz-q')) { e.preventDefault(); openPop(e.target); } });
  document.addEventListener('scroll', e => { if (cur && Date.now() - openedAt > 500 && !e.target.closest?.('#qzpop')) closePop(); }, true);

  /* ---------- keep new diagrams in step ---------- */
  function dress(root) {
    if (!root?.querySelectorAll) return; /* already taken off the page again */
    root.querySelectorAll('.ql').forEach(ql => { const h = ql.querySelector('.qh'); if (h && !h.querySelector('[data-qz]')) { const b = document.createElement('button'); b.className = 'ib'; b.dataset.qz = 'draw'; b.textContent = 'Quiz me'; h.insertBefore(b, h.querySelector('[data-full]')); } });
    if (quizAll) root.querySelectorAll('.ql .dg').forEach(dg => { if (!dg.dataset.met) { dg.dataset.met = '1'; setUp(dg); } }); /* once each: a diagram opened by hand stays open */
  }
  new MutationObserver(ms => { for (const m of ms) m.addedNodes.forEach(n => { if (n.nodeType === 1 && !n.classList.contains('qz-bar') && n.id !== 'qzpop') dress(n.matches?.('.ql,.dg') ? n.parentNode : n); }); })
    .observe(document.body, {childList:true, subtree:true});
  const card = document.getElementById('card'); if (card) new MutationObserver(() => card.classList.remove('rev')).observe(card, {childList:true});
  /* draw.js runs the full screen and uses these there */
  window.study = {level: () => quizAll, arm, close: closePop, refresh: () => onPage().forEach(dg => { if (dg.classList.contains('covered')) cover(dg); })};
  paint(); dress(document.body);
})();
