/* Mind map tab for the Arabic Year 1 map.
   The Sheikh's concept map of the language (2025-2027 cohort), drawn as a foldable, zoomable tree.
   Blank boxes and blank numbered slots on his map stay blank here. Nothing is filled in by guesswork.
   People can also add to it by hand (see "adding to the map by hand" near the end): those additions are kept
   in the artifact's shared store, not in this file, and are laid over the tree below when the page loads.
   Kept in its own file so the main page is not rewritten. It uses these globals from index.html:
   d3, G, CC, L, go, cardHTML, hideCard, cardPinned, cchip, esc, panelW, panelH, canHover, vw. */
(function () {
  if (!window.d3 || typeof CC === 'undefined' || document.getElementById('mm')) return;

  /* ---------- the map, box by box ---------- */
  const R = (n, t, o) => Object.assign({ n, t }, o || {});
  const B = n => ({ n, blank: true });
  let T = { k: 'utterance', t: 'Utterance', fill: 1, src: [2],
    def: 'Anything you say out loud. It is either meaningful or meaningless. Grammar only studies the meaningful kind.',
    ch: [{ k: 'meaningful', t: 'Meaningful', src: [2],
      def: 'An utterance that carries a meaning. It is either one word or several words. Meaningless here means random noise that means nothing at all.',
      ch: [
        { k: 'compound', t: 'Compound', col: 'sent', fill: 1, src: [2],
          def: 'Several words together. It is either a phrase or a sentence. The test from class: can you say true or false to it?',
          ch: [
            { k: 'ghayr-mufid', t: 'Murakkab', t2: 'ghayr mufid', src: [2, 9],
              def: 'This name is from the Sheikh\'s map. The three phrases sit under it. The class notes say a phrase is two or more words that link together but do not complete the thought. The listener is still waiting.',
              ch: [{ k: 'ghayr-mufid-list', rows: [R(1, 'Possessive', { c: 'idafa' }), R(2, 'Descriptive', { c: 'wasfi' }), R(3, 'Prepositional', { c: 'jarr-majrur' })] }] },
            { k: 'mufid', t: 'Murakkab mufid', src: [2, 7], rel: ['isnad'],
              def: 'This name is from the Sheikh\'s map. The sentences sit under it. The class notes say a sentence is a compound meaningful utterance: more than one word, and complete. You can say true or false to it.',
              ch: [
                { k: 'mufid-blank-1', blank: true, ch: [
                  { k: 'filiyya', t: 'Verbal sentence', s: 'Fi\'liyyah', c: 'jumla-filiyya' },
                  { k: 'ismiyya', t: 'Nominal', s: 'Ismiyyah', c: 'jumla-ismiyya' }] },
                { k: 'mufid-blank-2', blank: true }] }] },
        { k: 'word', t: 'Singular / Word', p: 'Word', src: [2],
          def: 'One word. It is one of three things: ism, fi\'l or harf. There is no fourth type.',
          ch: [
            { k: 'harf', t: 'Harf', c: 'harf', col: 'part', fill: 1, ch: [
              { k: 'ghayr-amil', t: 'Non-governing', s: 'Ghayr \'amil', ar: 'غَيْرُ عَامِلٍ', src: [3],
                def: 'A particle that does not change the grammatical state of the word after it.',
                ch: [{ k: 'ghayr-amil-list', rows: [
                  R(0, 'Ma', { x: 'negation, comes before a madi verb', c: 'small-words' }),
                  R(0, 'Qad', { x: 'emphasis, comes before a madi verb', c: 'small-words' }),
                  R(0, 'La', { x: 'negation, comes before a mudari\' verb', c: 'small-words', rel: ['two-la'] })] }] },
              { k: 'amil', t: 'Governing', s: '\'Amil', ar: 'عَامِلٌ', src: [3],
                def: 'A particle that changes the grammatical state of the word after it. In "I came with Zayd", the bi gives Zayd two kasras.',
                exAr: 'جِئْتُ بِزَيْدٍ', exEn: 'I came with Zayd',
                ch: [{ k: 'amil-list', rows: [
                  R(0, 'Inna', { x: 'acts on a mubtada\' and khabar', c: 'inna' }),
                  R(0, 'Harf al-jarr', { x: 'gives the genitive case to the following word', c: 'harf-jarr' })] }] }] },
            { k: 'ism', t: 'Ism', c: 'ism', col: 'state', fill: 1, ch: [
              { k: 'expr', t: 'Expression of states', rel: ['mabni', 'irab'],
                def: 'This box is from the Sheikh\'s map. Its two branches, mu\'rab and mabni, are in your notes from lessons 38 and 39.',
                ch: [
                  { k: 'murab', t: 'Mu\'rab', c: 'mabni', ch: [{ k: 'murab-blank-1', blank: true }, { k: 'murab-blank-2', blank: true }] },
                  { k: 'mabni', t: 'Mabni', c: 'mabni', ch: [
                    { k: 'pronouns', t: 'Pronouns', src: [38], rel: ['damir-munfasil', 'damir-muttasil', 'hidden-pronoun'],
                      def: 'Pronouns are mabni. They never show their state on their ending.' }] }] },
              { k: 'gstates', t: 'Grammatical states', c: 'states', ch: [
                { k: 'raf', t: 'Raf\'', c: 'raf', ch: [{ k: 'raf-list', rows: [
                  R(1, 'Mubtada\'', { c: 'mubtada' }), R(2, 'Fa\'il', { c: 'fail' }), R(3, 'Na\'ib al-fa\'il', { c: 'naib-fail' }), R(4, 'Khabar', { c: 'khabar' }),
                  R(5, 'Ism kana', { c: 'kana' }), R(6, 'Khabar inna', { c: 'inna' }), B(7), B(8)] }] },
                { k: 'nasb', t: 'Nasb', c: 'nasb', ch: [{ k: 'nasb-list', rows: [
                  R(1, 'Maf\'ul bih', { x: 'direct object', c: 'maful-bih' }), R(2, 'Maf\'ul mutlaq', { x: 'emphasizes the verb', c: 'maful-mutlaq' }),
                  R(3, 'Maf\'ul fih', { x: 'adverb of time or place', c: 'maful-fih' }), R(4, 'Maf\'ul lahu', { x: 'reason for the action', c: 'maful-lahu' }), B(5),
                  R(6, 'Hal', { x: 'circumstantial adverb', c: 'hal' }), R(7, 'Khabar of kana', { c: 'kana' }), R(8, 'Ism of inna', { c: 'inna' }), B(9), B(10), B(11), B(12)] }] },
                { k: 'jarr', t: 'Jarr', c: 'jarr', ch: [{ k: 'jarr-list', rows: [
                  R(1, 'Preceded by a harf jarr', { c: 'ism-majrur' }),
                  R(2, 'Mudaf ilayh', { x: 'possessed noun', c: 'mudaf-ilayh',
                    note: 'The Sheikh\'s map says "possessed noun" here. The lesson 10 notes call the mudaf ilayh the possessor (the owner), and the mudaf the possessed thing. Ask him which wording he wants.' })] }] }] },
              { k: 'deriv', t: 'Derivation', src: [3],
                def: 'Ism splits into three sub-types by one question: was this word built from another word, did other words come from it, or neither?',
                ch: [
                  { k: 'masdar', t: 'Root', s: 'Masdar', c: 'masdar' },
                  { k: 'jamid', t: 'Coined', s: 'Jamid', ar: 'جَامِدٌ', src: [3],
                    def: 'Frozen. It is not built from anything, and nothing is built from it. It has no word family. Class examples: rajul (man) and shajara (tree).' },
                  { k: 'mushtaqq', t: 'Derived', s: 'Mushtaqq', ar: 'مُشْتَقٌّ', src: [3],
                    def: 'Built from a masdar. Class examples: \'alim from \'ilm, and maktab from kitaba.',
                    ch: [{ k: 'mushtaqq-list', rows: [B(1), B(2), B(3), B(4), B(5), B(6), B(7)] }] }] }] },
            { k: 'fil', t: 'Fi\'l', c: 'fil', col: 'verb', fill: 1, ch: [
              { k: 'tense-list', rows: [R(0, 'Madi', { x: 'past', c: 'madi' }), R(0, 'Mudari\'', { x: 'present', c: 'mudari' }), R(0, 'Amr', { x: 'command', c: 'amr' })] },
              { k: 'voice-list', rows: [
                R(0, 'Ma\'ruf', { x: 'active', ar: 'مَعْرُوفٌ', src: [23], def: 'Active. The doer is known.', rel: ['majhul'] }),
                R(0, 'Majhul', { x: 'passive', c: 'majhul' })] },
              { k: 'naqis', t: 'Naqis', s: '(kana)', c: 'fil-naqis', rel: ['kana'] }] }] }] }] };

  const BASE = JSON.stringify(T); /* the tree as written above, before anything added by hand is laid over it */
  /* ids of hand-made additions (the "id" in a MAPADDS line) that have since been built into T above.
     They are dropped from the sender's browser, so the box does not show twice. */
  const DONE = [];

  /* ---------- index: every box and every row, with its path from the top ---------- */
  const nm = it => it.t + (it.t2 ? ' ' + it.t2 : '');
  const IDX = {}, PAR = {}, BYC = {}, DEPTH = {}, UKEY = {}; /* UKEY: id of a hand-made addition -> its key on the map */
  function index() {
    [IDX, PAR, BYC, DEPTH, UKEY].forEach(o => Object.keys(o).forEach(k => delete o[k]));
    (function walk(n, path, col, depth, parent) {
      n._col = n.col ? 'var(--g-' + n.col + ')' : col; PAR[n.k] = parent; DEPTH[n.k] = depth;
      IDX[n.k] = { it: n, own: n.k, path }; if (n.u) UKEY[n.u] = n.k;
      const here = n.t ? path.concat(n.p || nm(n)) : n.blank && n.ch ? path.concat('(blank box)') : path;
      (n.rows || []).forEach((r, i) => { const key = n.k + '-' + i; IDX[key] = { it: r, own: n.k, path }; if (r.c) (BYC[r.c] = BYC[r.c] || []).push(key); if (r.u) UKEY[r.u] = key; });
      if (n.c) (BYC[n.c] = BYC[n.c] || []).push(n.k);
      (n.ch || []).forEach(c => walk(c, here, n._col, depth + 1, n.k));
    })(T, [], 'var(--ink)', 0, null);
  }
  index();

  /* ---------- styles ---------- */
  const st = document.createElement('style');
  st.textContent = `
.mmtabs{display:flex;padding:2px;background:var(--fill);border-radius:10px}
.mmtabs button{flex:1;border:0;background:none;border-radius:8px;padding:6px 10px;cursor:pointer;font-weight:500;font-size:13px;color:var(--ink)}
.mmtabs button[aria-selected="true"]{background:var(--thumb);font-weight:600;box-shadow:0 3px 8px rgba(0,0,0,.12),0 1px 1px rgba(0,0,0,.05)}
#mm{position:absolute;inset:0;width:100%;height:100%;touch-action:none;cursor:grab;visibility:hidden;pointer-events:none}
#mm:active{cursor:grabbing}
/* the map that is not showing is hidden, not removed, so its zoom maths still has a size to work with */
body[data-tab="lang"] #mm{visibility:visible;pointer-events:auto}
body[data-tab="lang"] #map{visibility:hidden;pointer-events:none}
body[data-tab="lang"] .tools{display:none}
.mmtools{position:absolute;left:12px;bottom:12px;z-index:4;display:none;flex-direction:column;gap:8px;align-items:flex-start;max-width:calc(100% - 24px - var(--pw,0px))}
body[data-tab="lang"] .mmtools{display:flex}
.mmtools .zoom{flex-wrap:wrap;align-items:center}
.mmtools .zoom span{font-size:13px;font-weight:600;color:var(--muted);margin-right:2px}
.mmtools .zoom button[aria-pressed="true"]{background:var(--ink);color:var(--bg)}
.mmkey{box-sizing:border-box;padding:10px 13px;font-size:12px;line-height:1.5;color:var(--muted);max-width:min(340px,calc(100vw - 24px - var(--pw,0px)));background:var(--mat);-webkit-backdrop-filter:var(--glass);backdrop-filter:var(--glass);border-radius:14px;box-shadow:var(--mat-shadow)}
.mmkey i{display:inline-block;width:22px;height:12px;border:1.5px dashed var(--muted);border-radius:4px;vertical-align:-1px;margin-right:7px}
#mm .ml{fill:none;stroke:var(--c);stroke-width:2.5;opacity:.5;animation:mmin .35s}
#mm .mn{cursor:pointer;animation:mmin .35s}
#mm .mn:focus{outline:none} #mm .mn:focus-visible .bx{stroke-width:5}
#mm .bx{fill:var(--panel);stroke:var(--c);stroke-width:2.5}
#mm .mn text{font-family:var(--body);fill:var(--ink);pointer-events:none}
#mm .mn .t{font-weight:600} #mm .mn .s,#mm .mn .x,#mm .mn .n{fill:var(--muted)}
#mm .mn.fill>.bx{fill:var(--c)} #mm .mn.fill>.t{fill:var(--bg)} #mm .mn.fill>.s{fill:var(--bg);opacity:.85}
#mm .mn.blank>.bx{fill:none;stroke:var(--muted);stroke-dasharray:8 7;stroke-width:2}
#mm .mn.list{cursor:grab}
#mm .mr{cursor:pointer} #mm .mr>rect{fill:transparent} #mm .mr:hover>rect{fill:var(--soft)}
#mm .mr.blank line{stroke:var(--muted);stroke-width:1.5;stroke-dasharray:5 6}
#mm .tg{cursor:pointer} #mm .tg circle{fill:var(--panel);stroke:var(--c);stroke-width:2.5} #mm .tg:hover circle{fill:var(--soft)}
#mm .tg path{fill:none;stroke:var(--ink);stroke-width:2.8;stroke-linecap:round}
/* the fold buttons grow when the map is zoomed out, so they stay big enough to see and tap (--tgs is set on zoom) */
#mm .tgi{transform:scale(var(--tgs,1));transform-box:fill-box;transform-origin:50% 0}
#mm.dim .mn:not(.on){opacity:.3} #mm.dim .ml:not(.on){opacity:.14} #mm.dim .ml.on{opacity:.95}
#mm .mn.flash>.bx,#mm .mr.flash>rect{animation:mmflash 2.2s ease}
@keyframes mmin{from{opacity:0}}
@keyframes mmflash{0%,45%{stroke:var(--gold);stroke-width:7}100%{stroke-width:2.5}}
#mm .mr.flash>rect{stroke:var(--gold);stroke-width:0}
#card .mmp{font-size:12px;color:var(--muted);line-height:1.4;margin-bottom:6px}
#card .mmnote{margin-top:9px;padding:7px 10px;border-left:3px solid var(--gold);background:var(--soft);border-radius:0 8px 8px 0;font-size:13.5px}
.mm-where .row small{margin-top:2px}
@media (max-width:760px),(max-height:560px){.mmkey{display:none}}
/* adding by hand */
.mmkey b.gk{display:inline-block;width:22px;height:12px;border:2px solid var(--gold);border-radius:4px;vertical-align:-1px;margin-right:7px;box-sizing:border-box}
.mmaddrow{display:flex;gap:8px;flex-wrap:wrap;align-items:center}
.mmadd{border:0;background:var(--accent);color:var(--accent-ink);border-radius:999px;height:42px;padding:0 20px;font-weight:600;font-size:15px;cursor:pointer;box-shadow:0 8px 20px color-mix(in srgb,var(--accent) 32%,transparent)}
.mmnew{border:1.5px solid var(--gold);background:var(--mat);-webkit-backdrop-filter:var(--glass);backdrop-filter:var(--glass);border-radius:999px;height:42px;padding:0 16px;font-size:13.5px;cursor:pointer;box-shadow:var(--mat-shadow)}
body[data-mmadd] .mmadd{background:var(--panel);color:var(--ink);box-shadow:inset 0 0 0 2px var(--accent),var(--mat-shadow)}
#mm .mn.add>.bx{stroke:var(--gold);stroke-width:3.5}
#mm .mn.blank>.bx{pointer-events:all} /* an empty box has no fill, so without this only its dashed edge could be hovered or clicked */
#mm .nb rect{fill:color-mix(in srgb,var(--gold) 30%,var(--panel));stroke:var(--gold);stroke-width:1.5}
#mm .mn .nb text{font-weight:600;text-anchor:middle;fill:var(--ink)}
body[data-mmadd] #mm{cursor:default}
body[data-mmadd] #mm .mn,body[data-mmadd] #mm .mr{cursor:copy}
body[data-mmadd] #mm .mn:hover>.bx,body[data-mmadd] #mm .mr:hover>rect{stroke:var(--gold);stroke-width:4;stroke-dasharray:none}
.mmhint{position:fixed;left:50%;top:16px;transform:translateX(-50%);z-index:30;display:none;gap:14px;align-items:center;width:max-content;max-width:min(560px,calc(100vw - 32px));box-sizing:border-box;background:var(--ink);color:var(--bg);border-radius:14px;padding:12px 16px;font-size:15px;line-height:1.45;box-shadow:var(--shadow)}
.mmhint.open{display:flex}
.mmhint button{flex:none;border:1px solid currentColor;background:none;color:inherit;border-radius:8px;padding:5px 12px;cursor:pointer}
.mmhint.toast button{display:none}
/* on narrower screens the hint sits at the bottom, and the map controls move up to make room for it */
@media (max-width:1320px){.mmhint{top:auto;bottom:16px} body.mmhinting .mmtools{bottom:calc(28px + var(--mmhint-h,0px))}}
@media (max-height:560px){body.mmhinting .mmtools .zoom{display:none}}
.mmdlg{position:fixed;inset:0;z-index:80;display:none;align-items:center;justify-content:center;padding:16px;background:rgba(25,12,12,.5)}
.mmdlg.open{display:flex}
.mmdlg .sheet{box-sizing:border-box;width:min(500px,100%);max-height:calc(100vh - 32px);max-height:calc(100dvh - 32px);overflow:auto;background:var(--panel);border-radius:18px;box-shadow:var(--shadow);padding:24px 24px 20px;margin:0}
.mmdlg h3{font:700 21px/1.25 var(--display);margin:4px 0 18px;text-wrap:balance}
.mmdlg .pth{font-size:13px;color:var(--muted);line-height:1.45}
.mmdlg .sub{font-size:14.5px;color:var(--muted);line-height:1.5;margin:-8px 0 16px}
.mmdlg label{display:block;font-weight:500;font-size:15px;margin:0 0 16px}
.mmdlg label i{font-style:normal;font-weight:400;color:var(--muted);font-size:13px;margin-left:4px}
.mmdlg input,.mmdlg textarea{display:block;width:100%;box-sizing:border-box;margin-top:6px;padding:11px 12px;border:1px solid var(--line);border-radius:10px;background:var(--bg);font:400 16px/1.4 var(--body);color:var(--ink)}
.mmdlg input[lang="ar"]{font-family:var(--arabic);font-size:24px;line-height:1.5;padding:5px 12px}
.mmdlg details{border-top:1px solid var(--line);padding:6px 0 0;margin:4px 0 0}
.mmdlg summary{font:500 15px/1.4 var(--body);padding:8px 0 14px;color:var(--accent);cursor:pointer}
.mmdlg .relres{display:flex;flex-direction:column;margin:-8px 0 10px}
.mmdlg .relres button{text-align:left;border:0;background:none;padding:8px 12px;border-radius:8px;cursor:pointer;font-size:14.5px}
.mmdlg .relres button:hover,.mmdlg .relres button:focus-visible{background:var(--soft)}
.mmdlg .relres small{color:var(--muted);padding:4px 12px}
.mmdlg .picked{margin-bottom:12px}
.mmdlg .msg{font-size:13.5px;color:var(--muted);margin:14px 0 0;line-height:1.45}
.mmdlg .msg:empty{display:none}
.mmdlg .msg.bad{color:var(--accent);font-weight:500}
.mmdlg .btns{display:flex;justify-content:flex-end;gap:10px;margin-top:16px}
.mmdlg .btns button{border:1px solid var(--line);background:none;border-radius:10px;height:44px;padding:0 18px;cursor:pointer;font-size:15px}
.mmdlg .btns .pri{border:0;background:var(--accent);color:var(--accent-ink);font-weight:600}
.mmdlg .btns .pri:disabled{opacity:.6}
.mmdlg .rows{margin:0 0 16px}
.mmdlg .out{font-size:16px}
.mmdlg [hidden]{display:none}
#card .mmact{display:flex;gap:8px;flex-wrap:wrap;margin-top:10px}
#card .mmact button{border:1px solid var(--line);background:none;border-radius:8px;padding:6px 12px;cursor:pointer;font-size:13.5px}
#card .mmact button:first-child{background:var(--accent);color:var(--accent-ink);border-color:transparent;font-weight:500}
`;
  document.head.appendChild(st);

  /* ---------- page furniture: the tab switch, the drawing surface, the tools ---------- */
  const bar = document.querySelector('.bar');
  const tabs = document.createElement('div'); tabs.className = 'mmtabs'; tabs.setAttribute('role', 'tablist'); tabs.setAttribute('aria-label', 'Choose a map');
  tabs.innerHTML = '<button role="tab" data-tab="rev" title="Weeks, lessons and ideas, in the order you learned them">Revision map</button><button role="tab" data-tab="lang" title="How the whole language is organised, from the Sheikh\'s concept map">Language map</button>';
  const brand = bar && bar.querySelector('.brand'); if (brand) brand.after(tabs); else document.body.appendChild(tabs);

  const NS = 'http://www.w3.org/2000/svg';
  const svgEl = document.createElementNS(NS, 'svg'); svgEl.id = 'mm'; svgEl.setAttribute('role', 'img'); svgEl.setAttribute('aria-label', 'Language map of the Arabic language');
  document.getElementById('map').after(svgEl);
  const svg = d3.select(svgEl), world = svg.append('g'), gl = world.append('g'), gn = world.append('g');
  /* fold buttons hang just under their box, on the line. They keep a radius of at least 10px on screen (12px on touch screens)
     when the map is zoomed out, but never more than TGMAX map units, so they stay clear of the branch line below. */
  const TGR = 17, TGMAX = 27;
  function tgSize(k) { const min = canHover ? 10 : 12; svgEl.style.setProperty('--tgs', Math.min(TGMAX / TGR, Math.max(1, min / (TGR * k))).toFixed(3)); }

  const tools = document.createElement('div'); tools.className = 'mmtools';
  tools.innerHTML = '<div class="mmkey"><i></i>Dashed means the Sheikh left it blank.<br><b class="gk"></b>Gold means it was added by hand and is not checked yet.<br>Hover over a box for its meaning. Click it for the full idea card. The round − and + buttons fold a branch.</div>'
    + '<div class="zoom"><span>Show</span><button class="txt" data-lv="big">Big picture</button><button class="txt" data-lv="mid">Branches</button><button class="txt" data-lv="all">Everything</button></div>'
    + '<div class="zoom"><button data-z="in" aria-label="Zoom in">+</button><button data-z="out" aria-label="Zoom out">−</button><button class="txt" data-z="fit">Whole map</button></div>';
  document.body.appendChild(tools);

  /* ---------- sizes ---------- */
  const cv = document.createElement('canvas').getContext('2d');
  const fam = getComputedStyle(document.body).fontFamily;
  const tw = (s, px, wt) => { cv.font = (wt || 400) + ' ' + px + 'px ' + fam; return cv.measureText(s).width; };
  const FS = d => d <= 1 ? 44 : d === 2 ? 40 : d === 3 ? 34 : d === 4 ? 26 : d === 5 ? 22 : 20;
  const RH = 37, RF = 19, XF = 17, PADX = 20;
  function size(d) {
    const it = d.data;
    if (it.rows) {
      it._nw = it.rows.some(r => r.n) ? tw('12', RF) + 14 : 0;
      let w = 0;
      it.rows.forEach(r => { r._tw = r.blank ? 96 : tw(r.t, RF, 600); r._xw = r.x ? tw(r.x, XF) + 12 : 0; w = Math.max(w, r._tw + r._xw + (r.u ? 58 : 0)); });
      d.w = Math.max(150, it._nw + w + PADX * 2 + 6); d.h = it.rows.length * RH + 20;
    } else if (it.blank) { d.w = 160; d.h = 66; }
    else { const f = FS(d.depth), sf = Math.round(f * 0.76); d.f = f; d.sf = sf;
      d.w = Math.max(150, Math.max(tw(it.t, f, 600), it.t2 ? tw(it.t2, f, 600) : 0, it.s ? tw(it.s, sf) : 0) + 52);
      d.h = 18 + f * (it.t2 ? 2.12 : 1) + (it.s ? 7 + sf : 0) + 18; }
  }

  /* ---------- layout ---------- */
  const fold = new Set(); let root = null, preset = 'all';
  function layout() {
    root = d3.hierarchy(T, n => fold.has(n.k) ? null : n.ch);
    root.each(size);
    d3.tree().nodeSize([1, 1]).separation((a, b) => (a.w + b.w) / 2 + (a.parent === b.parent ? 34 : 72))(root);
    const lv = []; root.each(d => { lv[d.depth] = Math.max(lv[d.depth] || 0, Math.min(d.h, 132)); });
    const ys = []; let acc = 0; lv.forEach((h, i) => { ys[i] = acc; acc += h + 104; });
    root.each(d => { d.y = ys[d.depth]; });
  }
  const pos = d => 'translate(' + (d.x - d.w / 2) + ',' + d.y + ')';
  function elbow(l) {
    const sx = l.source.x, sy = l.source.y + l.source.h, tx = l.target.x, ty = l.target.y, my = ty - 34, dx = tx - sx; /* the branch line runs low, to leave room for the fold button under the parent box */
    if (Math.abs(dx) < 2) return 'M' + sx + ',' + sy + 'V' + ty;
    const r = Math.min(14, Math.abs(dx) / 2, (ty - sy) / 2), s = dx > 0 ? 1 : -1;
    return 'M' + sx + ',' + sy + 'V' + (my - r) + 'Q' + sx + ',' + my + ' ' + (sx + s * r) + ',' + my + 'H' + (tx - s * r) + 'Q' + tx + ',' + my + ' ' + tx + ',' + (my + r) + 'V' + ty;
  }
  function build(g, d) {
    const it = d.data;
    g.append('rect').attr('class', 'bx').attr('width', d.w).attr('height', d.h).attr('rx', 16);
    if (it.rows) {
      it.rows.forEach((r, i) => {
        const row = g.append('g').attr('class', 'mr' + (r.blank ? ' blank' : '') + (r.u ? ' add' : '')).attr('data-k', it.k + '-' + i).attr('transform', 'translate(0,' + (10 + i * RH) + ')').attr('tabindex', 0).attr('role', 'button')
          .attr('aria-label', r.blank ? 'Slot ' + r.n + ', left blank' : (r.n ? r.n + '. ' : '') + r.t + (r.x ? ', ' + r.x : ''));
        row.append('rect').attr('x', 7).attr('width', d.w - 14).attr('height', RH - 2).attr('rx', 9);
        if (r.n) row.append('text').attr('class', 'n').attr('x', PADX).attr('y', RH * 0.66).attr('font-size', RF).text(r.n);
        const x0 = PADX + it._nw;
        if (r.blank) row.append('line').attr('x1', x0).attr('x2', x0 + 96).attr('y1', RH * 0.62).attr('y2', RH * 0.62);
        else { row.append('text').attr('class', 't').attr('x', x0).attr('y', RH * 0.66).attr('font-size', RF).text(r.t);
          if (r.x) row.append('text').attr('class', 'x').attr('x', x0 + r._tw + 12).attr('y', RH * 0.66).attr('font-size', XF).text(r.x); }
        if (r.u) { const nb = row.append('g').attr('class', 'nb').attr('transform', 'translate(' + (d.w - 14 - 50) + ',' + (RH / 2 - 12) + ')');
          nb.append('rect').attr('width', 44).attr('height', 22).attr('rx', 11); nb.append('text').attr('x', 22).attr('y', 15.5).attr('font-size', 13).text('new'); }
      });
      return;
    }
    if (!it.blank) {
      let y = 18 + d.f * 0.8;
      g.append('text').attr('class', 't').attr('x', d.w / 2).attr('y', y).attr('text-anchor', 'middle').attr('font-size', d.f).text(it.t);
      if (it.t2) { y += d.f * 1.12; g.append('text').attr('class', 't').attr('x', d.w / 2).attr('y', y).attr('text-anchor', 'middle').attr('font-size', d.f).text(it.t2); }
      if (it.s) g.append('text').attr('class', 's').attr('x', d.w / 2).attr('y', y + d.f * 0.2 + 7 + d.sf * 0.8).attr('text-anchor', 'middle').attr('font-size', d.sf).text(it.s);
    }
    if (it.u) { const bf = Math.round(Math.max(13, (d.f || 20) * 0.5)), bw = bf * 3.1, bh = bf * 1.7, nb = g.append('g').attr('class', 'nb').attr('transform', 'translate(' + (d.w - bw - 12) + ',' + (-bh / 2) + ')');
      nb.append('rect').attr('width', bw).attr('height', bh).attr('rx', bh / 2); nb.append('text').attr('x', bw / 2).attr('y', bh / 2 + bf * 0.35).attr('font-size', bf).text('new'); }
    if (it.ch) { const tg = g.append('g').attr('class', 'tg').attr('transform', 'translate(' + d.w / 2 + ',' + (d.h - 3) + ')'); const ti = tg.append('g').attr('class', 'tgi'); ti.append('circle').attr('cy', TGR).attr('r', TGR); ti.append('path'); }
  }
  function draw() {
    layout();
    const lk = gl.selectAll('path').data(root.links(), l => l.target.data.k);
    lk.exit().remove();
    lk.enter().append('path').attr('class', 'ml').style('--c', l => l.target.data._col).attr('d', elbow);
    lk.transition().duration(380).attr('d', elbow);
    const nd = gn.selectAll('g.mn').data(root.descendants(), d => d.data.k);
    nd.exit().remove();
    const ne = nd.enter().append('g')
      .attr('class', d => 'mn' + (d.data.rows ? ' list' : '') + (d.data.blank ? ' blank' : '') + (d.data.fill ? ' fill' : '') + (d.data.u ? ' add' : ''))
      .attr('data-k', d => d.data.k).style('--c', d => d.data._col).attr('transform', pos);
    ne.filter(d => !d.data.rows).attr('tabindex', 0).attr('role', 'button').attr('aria-label', d => d.data.blank ? 'Box left blank' : nm(d.data) + (d.data.s ? ', ' + d.data.s : ''));
    ne.each(function (d) { build(d3.select(this), d); });
    nd.transition().duration(380).attr('transform', pos);
    gn.selectAll('g.mn').each(function (d) { const k = d.data.k, open = !fold.has(k);
      d3.select(this).select('.tg path').attr('d', open ? 'M-7,' + TGR + 'H7' : 'M-7,' + TGR + 'H7M0,' + (TGR - 7) + 'V' + (TGR + 7)); /* drawn, not typed, so the sign sits in the exact middle in every font */
      d3.select(this).select('.tg').attr('aria-label', open ? 'Fold this branch' : 'Unfold this branch'); });
    tools.querySelectorAll('[data-lv]').forEach(b => b.setAttribute('aria-pressed', b.dataset.lv === preset));
  }

  /* ---------- zoom and move ---------- */
  let moved = false;
  const zoom = d3.zoom().scaleExtent([0.05, 2.6]).on('zoom', e => { world.attr('transform', e.transform); tgSize(e.transform.k); if (e.sourceEvent) { moved = true; hideCard(); } });
  svg.call(zoom).on('dblclick.zoom', null);
  function fit(dur) {
    if (!root) return;
    let x0 = Infinity, x1 = -Infinity, y1 = 0;
    root.each(d => { x0 = Math.min(x0, d.x - d.w / 2); x1 = Math.max(x1, d.x + d.w / 2); y1 = Math.max(y1, d.y + d.h + (d.data.ch ? 2 * TGMAX : 14)); }); /* room for a fold button under a bottom box */
    const phone = vw() <= 760, w = vw() - panelW(), h = innerHeight - panelH();
    /* keep clear of the controls: on a wide screen they fill a column on the left, on a phone a band at the top and bottom */
    const wide = w > 900, left = wide ? (bar ? bar.offsetWidth : 340) + 40 : 14, right = wide ? 40 : 14;
    const top = phone ? (bar ? bar.offsetHeight : 0) + 28 : wide ? 40 : 250, bottom = phone ? tools.offsetHeight + 28 : wide ? 40 : 202;
    const k = Math.min(1.15, (w - left - right) / (x1 - x0), Math.max(120, h - top - bottom) / y1);
    const tx = left + (w - left - right) / 2 - k * (x0 + x1) / 2, ty = top + Math.max(0, (h - top - bottom - k * y1) / 2);
    svg.transition().duration(dur == null ? 500 : dur).call(zoom.transform, d3.zoomIdentity.translate(tx, ty).scale(k));
    moved = false;
  }
  function flyTo(key) {
    const e = IDX[key]; if (!e) return;
    for (let p = PAR[e.own]; p; p = PAR[p]) fold.delete(p);
    preset = null; draw();
    const d = root.descendants().find(n => n.data.k === e.own); if (!d) return;
    const w = vw() - panelW(), h = innerHeight - panelH(), k = vw() <= 760 ? 0.6 : 0.85;
    svg.transition().duration(650).call(zoom.transform, d3.zoomIdentity.translate(w / 2 - k * d.x, h / 2 - k * (d.y + d.h / 2)).scale(k));
    moved = true;
    const el = svgEl.querySelector('[data-k="' + key + '"]'); if (el) { el.classList.add('flash'); setTimeout(() => el.classList.remove('flash'), 2300); }
    hi(key); setTimeout(() => hi(null), 2300);
  }
  function setPreset(p) {
    preset = p; fold.clear();
    const min = p === 'big' ? 3 : p === 'mid' ? 4 : 99;
    Object.keys(DEPTH).forEach(k => { if (IDX[k].it.ch && DEPTH[k] >= min) fold.add(k); });
    draw(); fit(450);
  }
  tools.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    if (b.dataset.lv) setPreset(b.dataset.lv);
    else if (b.dataset.z === 'in') svg.transition().duration(200).call(zoom.scaleBy, 1.5);
    else if (b.dataset.z === 'out') svg.transition().duration(200).call(zoom.scaleBy, 1 / 1.5);
    else if (b.dataset.z === 'fit') fit();
  });

  /* ---------- light up the path from the top down to one box ---------- */
  function hi(key) {
    if (!key || !root) { svg.classed('dim', false); return; }
    const d = root.descendants().find(n => n.data.k === IDX[key].own); if (!d) return;
    const s = new Set(d.ancestors().map(n => n.data.k)); d.descendants().forEach(n => s.add(n.data.k));
    svg.classed('dim', true);
    gn.selectAll('g.mn').classed('on', n => s.has(n.data.k));
    gl.selectAll('path').classed('on', l => s.has(l.target.data.k));
  }

  /* ---------- hover card ---------- */
  const card = document.getElementById('card');
  const srcLine = a => 'From your notes: ' + a.map(n => 'Lesson ' + n + (L[n] ? ' (Week ' + L[n].w + ')' : '')).join(' and ');
  function cardFor(key, pin) {
    const e = IDX[key]; if (!e || e.it.rows) return '';
    const it = e.it, linked = it.c && CC[it.c];
    let h = e.path.length ? '<div class="mmp">' + e.path.map(esc).join(' › ') + '</div>' : '';
    if (it.blank) h += '<h4>Left blank</h4><p>This ' + (it.n ? 'slot' : 'box') + ' is empty on the Sheikh\'s map. It is waiting for him to fill it in.</p>';
    else if (linked) h += cardHTML('c-' + it.c);
    else h += '<div class="k"><span class="dot" style="background:' + (it.u ? 'var(--gold)' : IDX[e.own].it._col) + '"></span>' + (it.loc ? 'Added on this device · not sent yet' : it.u ? 'Added by hand · not checked yet' : 'The Sheikh\'s map') + '</div><h4>' + esc(nm(it)) + (it.s ? ' · ' + esc(it.s) : it.x ? ' · ' + esc(it.x) : '') + '</h4>'
      + (it.ar ? '<span class="ar" lang="ar" dir="rtl">' + esc(it.ar) + '</span>' : '') + '<p>' + esc(it.def || (it.u ? 'No explanation yet.' : '')) + '</p>'
      + (it.exAr ? '<div class="cex"><span class="ar" lang="ar" dir="rtl">' + esc(it.exAr) + '</span>' + (it.exEn ? '<br>' + esc(it.exEn) : '') + '</div>' : '')
      + (it.src ? '<div class="from">' + srcLine(it.src) + '</div>' : '');
    if (it.note) h += '<div class="mmnote"><b>Check this.</b> ' + esc(it.note) + '</div>';
    const rel = (it.rel || []).filter(r => CC[r]);
    if (rel.length) h += '<div class="wl">Related in the notes</div><div class="chips">' + rel.map(r => cchip(CC[r])).join('') + '</div>';
    if (it.u && pin && (it.loc || canWrite !== false)) h += '<div class="mmact"><button type="button" data-mm-edit="' + esc(it.u) + '">Change it</button><button type="button" data-mm-del="' + esc(it.u) + '">Remove</button></div>';
    else if (it.u && !pin) h += '<div class="from">Click it to change or remove it.</div>';
    if (pin && linked) h += '<button class="open-btn" data-go="c-' + it.c + '">Open the idea card</button>';
    else if (pin && it.src) h += '<button class="open-btn" data-go="l-' + it.src[0] + '">Open the Lesson ' + it.src[0] + ' notes</button>';
    return h;
  }
  function show(key, x, y, pin) {
    const h = cardFor(key, pin); if (!h) { if (!cardPinned) hideCard(); return; }
    document.body.dataset.ck = IDX[key].it.blank || (IDX[key].it.u && pin) ? 'other' : 'concept';
    card.innerHTML = h; card.classList.add('open'); card.dataset.for = ''; cardPinned = !!pin;
    const r = card.getBoundingClientRect(); let cx = x + 16, cy = y + 16;
    if (cx + r.width > vw() - 8) cx = Math.max(8, x - r.width - 16);
    if (cy + r.height > innerHeight - 8) cy = Math.max(8, y - r.height - 16);
    card.style.left = cx + 'px'; card.style.top = cy + 'px';
  }
  const hit = t => t.closest && t.closest('.mr,.mn');
  svgEl.addEventListener('pointerover', e => { if (e.pointerType !== 'mouse') return; const el = hit(e.target); if (!el) return; hi(el.dataset.k); if (!cardPinned && !adding) show(el.dataset.k, e.clientX, e.clientY); });
  svgEl.addEventListener('pointermove', e => { if (e.pointerType !== 'mouse' || cardPinned || adding || e.buttons) return; const el = hit(e.target); if (el) show(el.dataset.k, e.clientX, e.clientY); });
  svgEl.addEventListener('pointerout', e => { if (e.pointerType !== 'mouse') return; if (e.relatedTarget && hit(e.relatedTarget)) return; if (!cardPinned) hideCard(); hi(null); });
  function act(el, x, y) {
    const e = IDX[el.dataset.k]; if (!e || e.it.rows) return;
    if (canHover && e.it.c && CC[e.it.c]) { hideCard(); go('c-' + e.it.c); }
    else show(el.dataset.k, x, y, true);
  }
  function toggle(k) { if (fold.has(k)) fold.delete(k); else fold.add(k); preset = null; hideCard(); draw(); }
  svgEl.addEventListener('click', e => {
    const tg = e.target.closest('.tg'); if (tg) { toggle(tg.closest('.mn').dataset.k); return; }
    const el = hit(e.target); if (!el) return;
    if (adding) pick(el); else act(el, e.clientX, e.clientY);
  });
  svgEl.addEventListener('keydown', e => {
    if (e.key !== 'Enter' && e.key !== ' ') return; const el = hit(e.target); if (!el) return; e.preventDefault();
    if (adding) { pick(el); return; }
    const r = el.getBoundingClientRect(); act(el, r.left + r.width / 2, r.bottom - 8);
  });

  /* ---------- tabs ---------- */
  let built = false;
  function setTab(t, save) {
    document.body.dataset.tab = t;
    tabs.querySelectorAll('button').forEach(b => b.setAttribute('aria-selected', b.dataset.tab === t));
    hideCard();
    if (t !== 'lang' && adding) setAdding(false);
    if (t === 'lang' && !built) { built = true; /* open folded, so the words are big enough to read: the big picture on a phone, the branches on a wider screen */
      const min = vw() <= 760 ? 3 : 4; preset = min === 3 ? 'big' : 'mid'; Object.keys(DEPTH).forEach(k => { if (IDX[k].it.ch && DEPTH[k] >= min) fold.add(k); }); draw(); fit(0); }
    if (save) { try { localStorage.setItem('mm-tab', t); } catch (err) {}
      /* keep the tab in the address, so a copied link opens the same map */
      try { history.replaceState(history.state, '', location.pathname + (t === 'lang' ? '?map=language' : '') + location.hash); } catch (err) {} }
  }
  tabs.addEventListener('click', e => { const b = e.target.closest('button'); if (b) setTab(b.dataset.tab, true); });
  addEventListener('resize', () => { if (document.body.dataset.tab === 'lang' && !moved) fit(0); });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => { if (built) { gn.selectAll('g.mn').remove(); gl.selectAll('path').remove(); draw(); if (!moved) fit(0); } });

  /* ---------- on an idea card: where that idea sits on the mind map ---------- */
  const pb = document.getElementById('pbody');
  function where() {
    const h = location.hash; if (!h.startsWith('#c-') || pb.querySelector('.mm-where')) return;
    const keys = BYC[h.slice(3)]; if (!keys) return;
    const div = document.createElement('div'); div.className = 'mm-where';
    div.innerHTML = '<div class="lbl">Where it sits in the language</div><div class="rows">' + keys.map(k => { const e = IDX[k], it = e.it;
      return '<button class="row" data-mm-show="' + k + '"><b>' + esc((it.n ? it.n + '. ' : '') + nm(it) + (it.s ? ' · ' + it.s : '')) + '</b><small>' + e.path.map(esc).join(' › ') + '</small><small>Show it on the language map</small></button>'; }).join('') + '</div>';
    pb.appendChild(div);
  }
  new MutationObserver(where).observe(pb, { childList: true });
  document.addEventListener('click', e => { const b = e.target.closest && e.target.closest('[data-mm-show]'); if (!b) return; setTab('lang', true); flyTo(b.dataset.mmShow); });

  /* ---------- adding to the map by hand ----------
     Anyone who may change the shared data can add a box, add a line to a list, or fill in a blank.
     Each addition is one document in the shared store (collection "mapadds"), so everyone who opens the map sees it,
     and Claude can read the list from chat. Someone who cannot write to the shared store (or is signed out) still
     gets the same tools: their additions stay in their own browser, with a "Copy to send" button.
     Additions are laid over the base tree on every load. They show in gold until they are built into T above. */
  const str = (v, n) => typeof v === 'string' ? v.replace(/\s+/g, ' ').trim().slice(0, n) : '';
  function clean(a) {
    if (!a || typeof a !== 'object') return null;
    const o = { id: str(a.id, 40), kind: str(a.kind, 8), at: str(a.at, 80), t: str(a.t, 60), s: str(a.s, 60), ar: str(a.ar, 60),
      def: str(a.def, 600), exAr: str(a.exAr, 120), exEn: str(a.exEn, 160),
      rel: (Array.isArray(a.rel) ? a.rel : []).filter(r => typeof r === 'string' && CC[r]).slice(0, 8),
      ts: +a.ts || 0, by: str(a.by, 80) };
    if (Number.isInteger(a.i) && a.i >= 0) o.i = a.i;
    if (!/^[A-Za-z0-9_-]+$/.test(o.id) || !o.at || !o.t || !['box', 'line', 'fill'].includes(o.kind)) return null;
    return o;
  }
  const pack = a => { const o = {}; Object.keys(a).forEach(f => { const v = a[f]; if (f !== 'id' && f[0] !== '_' && v !== '' && !(Array.isArray(v) && !v.length)) o[f] = v; }); return o; };
  let shared = [], local = [], adds = [], lost = [], adding = false, db = null, dbDead = false, canWrite = null, me = '', slow = false;
  /* Additions live in this browser. Another open tab may have changed the list, so it is read again before every change. */
  let stored = true;
  const readLocal = () => { try { return JSON.parse(localStorage.getItem('mm-adds') || '[]').map(clean).filter(a => a && !DONE.includes(a.id)); } catch (err) { return null; } };
  const saveLocal = () => { try { localStorage.setItem('mm-adds', JSON.stringify(local)); stored = true; } catch (err) { stored = false; } return stored; };
  const freshLocal = () => { if (!stored) return; const cur = readLocal(); if (cur) local = cur; };
  local = readLocal() || [];
  addEventListener('storage', e => { if (e.key !== 'mm-adds') return; const cur = readLocal(); if (cur) { local = cur; rebuild(); } });
  const isLocal = id => local.some(a => a.id === id);
  const upsert = (list, a) => { const i = list.findIndex(x => x.id === a.id); if (i < 0) list.push(a); else list[i] = a; };

  function applyAdds() {
    const byK = {}; (function w(n) { byK[n.k] = n; (n.ch || []).forEach(w); })(T);
    const body = a => { const o = { u: a.id }; if (a._local) o.loc = 1; ['ar', 'def', 'exAr', 'exEn'].forEach(f => { if (a[f]) o[f] = a[f]; }); if (a.rel.length) o.rel = a.rel; return o; };
    let todo = adds.slice().sort((a, b) => a.ts - b.ts || (a.id < b.id ? -1 : 1)), more = true;
    while (more && todo.length) {
      more = false; const rest = [];
      todo.forEach(a => {
        const n = byK[a.at]; let ok = false;
        if (n && a.kind === 'box' && !n.rows && !n.blank) { const c = Object.assign({ k: 'u-' + a.id, t: a.t }, a.s ? { s: a.s } : {}, body(a)); (n.ch = n.ch || []).push(c); byK[c.k] = c; ok = true; }
        else if (n && a.kind === 'line' && n.rows) { const num = n.rows.some(r => r.n) ? Math.max.apply(null, n.rows.map(r => r.n || 0)) + 1 : 0; n.rows.push(Object.assign({ n: num, t: a.t }, a.s ? { x: a.s } : {}, body(a))); ok = true; }
        else if (n && a.kind === 'fill' && n.rows) { const r = n.rows[a.i]; if (r && r.blank) { delete r.blank; Object.assign(r, { t: a.t }, a.s ? { x: a.s } : {}, body(a)); ok = true; } }
        else if (n && a.kind === 'fill' && n.blank) { delete n.blank; Object.assign(n, { t: a.t }, a.s ? { s: a.s } : {}, body(a)); ok = true; }
        if (ok) more = true; else rest.push(a);
      });
      todo = rest;
    }
    lost = todo;
  }
  function rebuild() {
    adds = shared.filter(s => !isLocal(s.id)).concat(local.map(a => Object.assign({ _local: 1 }, a)));
    T = JSON.parse(BASE); applyAdds(); index();
    if (built) { hideCard(); gn.selectAll('g.mn').remove(); gl.selectAll('path').remove(); draw(); }
    paint();
  }

  /* the shared store */
  function connect() {
    const cl = window.claude; if (!cl || typeof cl.use !== 'function') return false;
    Promise.resolve(cl.use('user')).then(u => {
      if (!u) return;
      Promise.resolve(u.can('data.write')).then(v => { if (v === true || v === false) { canWrite = v; paint(); } }).catch(() => {});
      if (u.id) Promise.resolve(u.id()).then(v => { me = v || ''; }).catch(() => {});
    }).catch(() => {});
    Promise.resolve(cl.use('db')).then(d => {
      if (!d) { paint(); return; }
      db = d;
      const timer = setTimeout(() => { slow = true; paint(); }, 10000);
      d.collection('mapadds').onSnapshot(snap => {
        if (!snap.metadata || !snap.metadata.fromCache) { clearTimeout(timer); slow = false; }
        const next = snap.docs.map(x => clean(Object.assign({}, x.data(), { id: x.id }))).filter(Boolean);
        if (JSON.stringify(next) !== JSON.stringify(shared)) { shared = next; rebuild(); if (built && !moved && document.body.dataset.tab === 'lang') fit(300); } else paint();
        if (!snap.metadata || !snap.metadata.fromCache) sendLocal();
      }, () => { clearTimeout(timer); slow = false; dbDead = true; paint(); });
    }).catch(() => {});
    return true;
  }
  const sharedOK = () => !!db && !dbDead && canWrite !== false;
  async function put(a) {
    if (sharedOK() && !isLocal(a.id)) {
      try { await db.doc('mapadds/' + a.id).set(pack(a)); upsert(shared, a); rebuild(); return 'shared'; }
      catch (err) { if (err && (err.code === 'invalid_argument' || err.code === 'not_granted')) canWrite = false; }
    }
    freshLocal(); upsert(local, a); const kept = saveLocal(); rebuild(); return kept ? 'local' : 'unsaved';
  }
  /* additions that were saved on this device (made while signed out, or before the store answered) move to the shared store as soon as this person may write there */
  let sending = false;
  async function sendLocal() {
    if (sending || !local.length || !sharedOK()) return;
    sending = true; let moved = 0;
    for (const a of local.slice()) {
      try { await db.doc('mapadds/' + a.id).set(pack(a)); upsert(shared, a); local = local.filter(x => x.id !== a.id); moved++; }
      catch (err) { if (err && (err.code === 'invalid_argument' || err.code === 'not_granted')) canWrite = false; break; }
    }
    sending = false;
    if (moved) { saveLocal(); rebuild(); }
  }
  const under = id => { /* this addition and everything that was added beneath it */
    const ids = [id];
    for (let i = 0; i < ids.length; i++) { const a = adds.find(x => x.id === ids[i]); if (!a) continue;
      adds.forEach(x => { if (ids.includes(x.id)) return; if (x.at === 'u-' + a.id || (a.kind === 'fill' && a.i == null && x.at === a.at)) ids.push(x.id); }); }
    return ids;
  };
  async function removeAdd(id) {
    const ids = under(id), mine = ids.filter(isLocal); let failed = 0;
    freshLocal();
    for (const x of ids) {
      if (mine.includes(x)) { local = local.filter(a => a.id !== x); continue; }
      if (!sharedOK()) { failed++; continue; }
      try { await db.doc('mapadds/' + x).delete(); shared = shared.filter(a => a.id !== x); } catch (err) { failed++; }
    }
    saveLocal(); rebuild();
    return failed;
  }

  /* the Add button, the hint bar, and the pop-up */
  const addRow = document.createElement('div'); addRow.className = 'mmaddrow';
  addRow.innerHTML = '<button class="mmadd" type="button">+ Add to the map</button><button class="mmnew" type="button" hidden></button>';
  tools.prepend(addRow);
  const hint = document.createElement('div'); hint.className = 'mmhint'; hint.setAttribute('role', 'status');
  hint.innerHTML = '<span></span><button type="button">Cancel</button>';
  document.body.appendChild(hint);
  const dlg = document.createElement('div'); dlg.className = 'mmdlg'; dlg.setAttribute('role', 'dialog'); dlg.setAttribute('aria-modal', 'true');
  document.body.appendChild(dlg);
  const TAP = canHover ? 'Click' : 'Tap';
  const HOWTO = TAP + ' the box you want to add under. ' + TAP + ' inside a list to add a line to it. ' + TAP + ' a dashed blank to fill it in.';
  let hintTimer = 0;
  function hideHint() { clearTimeout(hintTimer); hint.classList.remove('open'); document.body.classList.remove('mmhinting'); }
  function say(text, ms) { clearTimeout(hintTimer); hint.firstChild.textContent = text; hint.classList.add('open'); hint.classList.toggle('toast', !!ms);
    document.body.style.setProperty('--mmhint-h', hint.offsetHeight + 'px'); document.body.classList.add('mmhinting');
    if (ms) hintTimer = setTimeout(hideHint, ms); }
  function paint() {
    const b = addRow.querySelector('.mmnew'), n = adds.length - lost.length, loc = local.filter(a => UKEY[a.id]).length;
    b.hidden = !n; b.textContent = n + (n === 1 ? ' new addition' : ' new additions') + (loc ? ' · ' + loc + ' not sent yet' : '');
  }
  function setAdding(on) {
    adding = on; hideCard(); hi(null);
    addRow.querySelector('.mmadd').textContent = on ? 'Stop adding' : '+ Add to the map';
    if (on) { document.body.dataset.mmadd = '1'; const p = document.getElementById('panel'); if (p && p.classList.contains('open')) document.getElementById('close').click();
      say(HOWTO); }
    else { delete document.body.dataset.mmadd; hideHint(); }
  }
  addRow.querySelector('.mmadd').addEventListener('click', () => setAdding(!adding));
  addRow.querySelector('.mmnew').addEventListener('click', openList);
  hint.querySelector('button').addEventListener('click', () => setAdding(false));
  const closeDlg = () => { dlg.classList.remove('open'); dlg.innerHTML = ''; if (adding) say(HOWTO); };
  dlg.addEventListener('keydown', e => { e.stopPropagation(); if (e.key === 'Escape') closeDlg(); });
  addEventListener('keydown', e => { if (e.key === 'Escape' && adding) setAdding(false); });

  const label = k => { const it = IDX[k] && IDX[k].it; return !it ? 'the map' : it.t ? (it.p || nm(it)) : it.blank ? 'the blank box' : label(PAR[k]); };
  function pick(el) {
    const key = el.dataset.k, e = IDX[key]; if (!e) return;
    let tg;
    if (el.classList.contains('mr')) { const i = +key.slice(e.own.length + 1); tg = e.it.blank ? { kind: 'fill', at: e.own, i } : { kind: 'line', at: e.own }; }
    else if (e.it.rows) tg = { kind: 'line', at: key };
    else if (e.it.blank) tg = { kind: 'fill', at: key };
    else tg = { kind: 'box', at: key };
    openForm(tg, null);
  }
  function heading(a) {
    const par = a.kind === 'box' ? a.at : PAR[a.at];
    if (a.kind === 'box') return 'New box under “' + label(par) + '”';
    if (a.kind === 'line') return 'New line in the “' + label(par) + '” list';
    if (a.i != null) { const r = IDX[a.at] && IDX[a.at].it.rows[a.i]; return 'Fill in blank' + (r && r.n ? ' number ' + r.n : '') + ' under “' + label(par) + '”'; }
    return 'Fill in the blank box under “' + label(par) + '”';
  }
  const pathOf = a => { const e = IDX[a.at]; if (!e) return ''; const p = a.kind === 'box' && e.it.t ? e.path.concat(e.it.p || nm(e.it)) : e.path; return p.join(' › '); };
  const flat = s => String(s).normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[ʾʿ'’`‘-]/g, '').toLowerCase();
  const IDEAS = Object.values(CC).map(c => ({ id: c.id, key: flat(c.t + ' ' + (c.en || '')) }));

  function openForm(tg, old) {
    const a = old || tg, isLine = a.kind === 'line' || (a.kind === 'fill' && a.i != null);
    let rel = old ? old.rel.slice() : [];
    dlg.innerHTML = '<form class="sheet" novalidate>'
      + '<div class="pth">' + esc(pathOf(a)) + '</div><h3>' + esc(old ? 'Change “' + old.t + '”' : heading(a)) + '</h3>'
      + '<label>Name<input name="t" maxlength="60" autocomplete="off" placeholder="For example: Ism al-fa’il"></label>'
      + '<label>Name in Arabic <i>optional</i><input name="ar" lang="ar" dir="rtl" maxlength="60" autocomplete="off"></label>'
      + '<label>Meaning in a few words <i>optional</i><input name="s" maxlength="60" autocomplete="off" placeholder="For example: the doer"></label>'
      + '<details' + (old && (old.def || old.exAr || old.exEn || old.rel.length) ? ' open' : '') + '><summary>Add an explanation, an example or connections</summary>'
      + '<label>Explanation<textarea name="def" rows="3" maxlength="600"></textarea></label>'
      + '<label>An example in Arabic<input name="exAr" lang="ar" dir="rtl" maxlength="120" autocomplete="off"></label>'
      + '<label>What the example means<input name="exEn" maxlength="160" autocomplete="off"></label>'
      + '<label>Connected ideas<input name="q" type="search" autocomplete="off" placeholder="Type to find one, for example: khabar"></label>'
      + '<div class="relres"></div><div class="chips picked"></div></details>'
      + '<p class="msg" role="status"></p>'
      + '<div class="btns"><button type="button" data-x>Cancel</button><button type="submit" class="pri">' + (old ? 'Save changes' : 'Add to the map') + '</button></div></form>';
    const f = dlg.firstChild, msg = f.querySelector('.msg'), res = f.querySelector('.relres'), picked = f.querySelector('.picked');
    if (old) ['t', 'ar', 's', 'def', 'exAr', 'exEn'].forEach(n => { f.elements[n].value = old[n] || ''; });
    msg.textContent = sharedOK() ? 'It will show in gold until it has been checked.' : 'This will be saved on this device only. When you are done, press “new additions”, then “Copy to send to Danyal”.';
    const drawRel = () => { picked.innerHTML = rel.map(r => '<button type="button" class="chip" data-un="' + esc(r) + '" title="Remove this connection">' + esc(CC[r].t) + ' ✕</button>').join(''); };
    const find = () => { const q = flat(f.elements.q.value).trim();
      res.innerHTML = !q ? '' : IDEAS.filter(c => c.key.includes(q) && !rel.includes(c.id)).slice(0, 6).map(c => '<button type="button" data-rel="' + esc(c.id) + '"><b>' + esc(CC[c.id].t) + '</b>' + (CC[c.id].en ? ' · ' + esc(CC[c.id].en) : '') + '</button>').join('') || '<small>Nothing found. Try a shorter word.</small>'; };
    drawRel();
    f.elements.q.addEventListener('input', find);
    f.elements.q.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); const b = res.querySelector('[data-rel]'); if (b) b.click(); } });
    f.addEventListener('click', e => {
      const b = e.target.closest('button'); if (!b) return;
      if (b.dataset.x !== undefined) closeDlg();
      else if (b.dataset.rel) { if (rel.length < 8) rel.push(b.dataset.rel); f.elements.q.value = ''; res.innerHTML = ''; drawRel(); f.elements.q.focus(); }
      else if (b.dataset.un) { rel = rel.filter(r => r !== b.dataset.un); drawRel(); }
    });
    f.addEventListener('submit', async e => {
      e.preventDefault();
      const v = n => str(f.elements[n].value, 600);
      if (!v('t')) { msg.textContent = 'Please type a name first.'; msg.classList.add('bad'); f.elements.t.focus(); return; }
      const rec = clean(Object.assign({}, old || tg, { id: old ? old.id : 'a' + Date.now().toString(36) + Math.random().toString(36).slice(2, 7),
        t: v('t'), ar: v('ar'), s: v('s'), def: v('def'), exAr: v('exAr'), exEn: v('exEn'), rel, ts: old ? old.ts : Date.now(), by: old ? old.by : me }));
      if (!rec) { msg.textContent = 'That did not work. Please try again.'; msg.classList.add('bad'); return; }
      const btn = f.querySelector('.pri'); btn.disabled = true; btn.textContent = 'Saving…';
      const how = await put(rec);
      adding = false; closeDlg(); setAdding(false);
      if (document.body.dataset.tab === 'lang' && UKEY[rec.id]) flyTo(UKEY[rec.id]);
      if (how === 'unsaved') say('This device would not save it. Press “new additions” and copy it now, before you close this page.', 12000);
      else say(how === 'shared' ? (old ? 'Saved.' : 'Added. It shows in gold until it has been checked.') : 'Saved on this device only. Press “new additions”, then “Copy to send to Danyal”.', 6000);
    });
    hideHint(); dlg.classList.add('open'); f.elements.t.focus();
  }

  /* the list of additions, and a text copy of them for sending */
  const what = a => a.kind === 'box' ? 'New box' : a.kind === 'line' ? 'New line' : 'Filled blank';
  function asText(list) {
    return 'Additions to the Arabic language map (' + list.length + ')\n\n' + list.map((a, i) => (i + 1) + '. ' + what(a) + ' under ' + (pathOf(a) || a.at) + ': ' + a.t
      + (a.ar ? ' (' + a.ar + ')' : '') + (a.s ? ', ' + a.s : '') + (a.def ? '\n   Explanation: ' + a.def : '') + (a.exAr || a.exEn ? '\n   Example: ' + [a.exAr, a.exEn].filter(Boolean).join(' = ') : '')
      + (a.rel.length ? '\n   Connected to: ' + a.rel.map(r => CC[r].t).join(', ') : '')).join('\n') + '\n\nMAPADDS:' + JSON.stringify(list.map(a => Object.assign({ id: a.id }, pack(a))));
  }
  function openList() {
    const ok = adds.filter(a => UKEY[a.id]), mine = ok.filter(a => a._local);
    dlg.innerHTML = '<div class="sheet"><h3>New additions</h3><p class="sub">These show in gold on the map. They have not been checked yet. Press one to see it.</p><div class="rows">'
      + ok.map(a => '<button type="button" class="row" data-fly="' + esc(a.id) + '"><b>' + esc(a.t) + (a.s ? ' · ' + esc(a.s) : '') + '</b><small>' + what(a) + ' under ' + esc(pathOf(a)) + (a._local ? ' · on this device only' : '') + '</small></button>').join('')
      + '</div>' + (mine.length ? '<p class="sub">' + mine.length + (mine.length === 1 ? ' addition is' : ' additions are') + ' saved on this device only. Copy them, then paste them into a message to Danyal.</p><textarea class="out" readonly rows="4" hidden></textarea>' : '')
      + '<p class="msg" role="status"></p><div class="btns"><button type="button" data-x>Close</button>' + (mine.length ? '<button type="button" class="pri" data-copy>Copy to send to Danyal</button>' : '') + '</div></div>';
    dlg.firstChild.addEventListener('click', e => {
      const b = e.target.closest('button'); if (!b) return;
      if (b.dataset.x !== undefined) closeDlg();
      else if (b.dataset.fly) { const k = UKEY[b.dataset.fly]; closeDlg(); if (k) { setTab('lang', true); flyTo(k); } }
      else if (b.dataset.copy !== undefined) {
        const txt = asText(mine), msg = dlg.querySelector('.msg'), out = dlg.querySelector('.out');
        const manual = () => { out.hidden = false; out.value = txt; out.focus(); out.select(); msg.textContent = 'Copy the text in the box above, then paste it into a message to Danyal.'; };
        try { navigator.clipboard.writeText(txt).then(() => { msg.textContent = 'Copied. Now paste it into a message to Danyal.'; }, manual); } catch (err) { manual(); }
      }
    });
    hideHint(); dlg.classList.add('open'); dlg.querySelector('[data-x]').focus();
  }

  /* Edit and Remove on a pinned card */
  document.addEventListener('click', async e => {
    const ed = e.target.closest && e.target.closest('[data-mm-edit]');
    if (ed) { const a = adds.find(x => x.id === ed.dataset.mmEdit); hideCard(); if (a) openForm(null, a); return; }
    const del = e.target.closest && e.target.closest('[data-mm-del]'); if (!del) return;
    const n = under(del.dataset.mmDel).length - 1;
    if (!del.dataset.sure) { del.dataset.sure = '1'; del.textContent = n ? 'Press again to remove it and the ' + n + ' under it' : 'Press again to remove'; return; }
    hideCard(); const failed = await removeAdd(del.dataset.mmDel);
    say(failed ? 'That one could not be removed from here. Ask Danyal to remove it.' : 'Removed.', 5000);
  });

  rebuild();
  if (!connect()) addEventListener('load', () => setTimeout(connect, 800));

  let saved = 'rev'; try { saved = localStorage.getItem('mm-tab') || 'rev'; } catch (err) {}
  const asked = new URLSearchParams(location.search).get('map'); /* a link can ask for a map: ?map=language or ?map=revision */
  if (asked === 'language') saved = 'lang'; else if (asked === 'revision') saved = 'rev';
  setTab(saved === 'lang' ? 'lang' : 'rev', false);
  where();
})();
