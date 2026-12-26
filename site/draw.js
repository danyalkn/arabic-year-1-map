/* Do the tarkib yourself. The full screen can show a line four ways:

     answer   the class diagram, as it is
     easy     the brackets are drawn and the names are hidden (that quiz lives in study.js)
     medium   the words are named, and you draw the brackets
     hard     only the Arabic: you write what each word means, name its job, add the hidden words and draw every bracket

   A rough line under some words turns into a straight bracket on exactly those words. Brackets sort themselves into
   inner and outer by the words they cover, so they can be drawn in any order and at any height. */

/* ---------- the rules: no page needed, so tools/check_draw.mjs can test them against every line ---------- */
const TK = (() => {
  /* The class diagram as a flat list: the words in order, and each bracket as "from word a to word b".
     Two brackets on exactly the same words (a maqula around one jumla) count as one bracket with both names. */
  function flatten(tree) {
    const words = [], marks = [], place = new Map(), phrases = [];
    (function walk(n, up) {
      if (n.w !== undefined) { place.set(n, words.length); words.push({w: n.w, l: n.l, h: !!n.h}); return; }
      const a = words.length; n.k.forEach(k => walk(k, n)); const b = words.length - 1;
      const same = marks.find(m => m.a === a && m.b === b), m = same || {a, b, l: [], t: []};
      if (n.l) m.l.push(n.l); if (n.t) m.t.push(n.t); if (!same) marks.push(m);
      if (hangs(n.l)) phrases.push({n, m, beside: up ? up.k.filter(k => k.w !== undefined) : []});
    })(tree, null);
    /* What each muta’alliq hangs on (ta’liq): the verb or hidden word beside it, never a fi’l naqis. When that is not enough the
       tree says it: "to" is the word itself, or "" when the class diagram does not show it. */
    phrases.forEach(({n, m, beside}) => { m.hang = true; const on = n.to !== undefined ? beside.filter(k => n.to && bare(k.w) === bare(n.to)) : beside.filter(k => /^(fi’l|hidden (verb|word))/.test(k.l) && !/naqis/.test(k.l)); if (on.length === 1) m.to = place.get(on[0]); else if (n.to === undefined) m.lost = true; });
    return {words, marks};
  }
  const hangs = l => /^muta[’']?all[ai]q/.test(String(l || '').toLowerCase());

  /* One spelling for every way of writing a term: fa’il, faa3il and Fail all fold to the same letters. */
  const bare = s => s.replace(/[\u064b-\u065f\u0670\u0640]/g, '').replace(/[أإآٱ]/g, 'ا').replace(/[^\u0621-\u064a]/g, '');
  function fold(s) {
    s = String(s || ''); if (/[\u0621-\u064a]/.test(s)) return bare(s);
    return s.toLowerCase().normalize('NFD').replace(/\(.*?\)/g, ' ').replace(/[^a-z\s-]/g, '').replace(/-/g, ' ')
      .replace(/\b(of|the|al|ul|an|ar|as|ash|at|az|l)\b/g, ' ').replace(/\b(ism|harf|khabar|naib|mudaf)(ul|un|u)\b/g, '$1')
      .replace(/ee|ii/g, 'i').replace(/oo|ou|uu/g, 'u').replace(/e/g, 'i').replace(/o/g, 'u').replace(/dh/g, 'd').replace(/th/g, 't')
      .replace(/(.)\1+/g, '$1').replace(/ai/g, 'ay').replace(/au/g, 'aw').replace(/h[iu]\b/g, 'h').replace(/ah\b/g, 'a').replace(/y\b/g, 'i')
      .replace(/[^a-z]/g, '').replace(/(.)\1+/g, '$1');
  }

  /* how far apart two spellings are, so a small slip is still understood */
  const slip = (a, b) => { let row = [...Array(b.length + 1).keys()]; for (let i = 1; i <= a.length; i++) { let was = row[0]; row[0] = i; for (let j = 1; j <= b.length; j++) { const up = row[j]; row[j] = Math.min(up + 1, row[j - 1] + 1, was + (a[i - 1] === b[j - 1] ? 0 : 1)); was = up; } } return row[b.length]; };

  /* The same Arabic word, typed with or without its vowels. A last vowel that is there has to match: anta is not anti. */
  const lastVowel = s => (String(s).trim().match(/[\u064b-\u0650\u0652]$/) || [''])[0];
  const sameWord = (mine, right) => bare(mine) === bare(right) && (!lastVowel(mine) || lastVowel(mine) === lastVowel(right));

  /* Other names that are just as right for a label in the class diagrams. */
  const ALSO = {};
  Object.entries({
    'muta’alliq': 'muta’allaq', 'hidden word it hangs on': 'muta’allaq|muta’alliq|hidden word', 'fa’il': 'hidden fa’il',
    'waw': 'waw al-’atf|waw al-isti’naf|harf al-’atf', 'waw al-’atf': 'waw|harf al-’atf', 'waw al-isti’naf': 'waw', 'fa': 'harf al-’atf|fa al-’atf', 'harf al-idrab': 'harf al-’atf',
    'harf an-nafy': 'nafy|la an-nafiya', 'harf al-istifham': 'istifham|hamzat al-istifham', 'harf an-nida’': 'nida’', 'harf jarr': 'jarr', 'majrur': 'ism majrur',
    'khabar of kana (fronted)': 'khabar muqaddam|khabar of kana muqaddam', 'khabar muqaddam': 'khabar', 'mubtada’ mu’akhkhar': 'mubtada’', 'khabar 1': 'khabar of kana', 'khabar 2': 'khabar of kana',
    'maqula': 'maqul|maqul al-qawl', 'ism az-zarf': 'zarf', 'hidden verb': 'fi’l|hidden fi’l', 'repeat (takrar)': 'takrar|ta’kid', 'joined to it': 'ma’tuf|khabar|khabar of kana',
    'fi’l majhul': 'fi’l', 'fi’l amr': 'fi’l', 'fi’l tamm': 'fi’l', 'fi’l amr naqis': 'fi’l naqis|fi’l amr', 'like a hal': 'hal', 'like a maf’ul bih': 'maf’ul bih',
    '2nd maf’ul bih of ya’rifuna': 'maf’ul bih|2nd maf’ul bih', '3rd maf’ul bih of ya’rifuna': 'maf’ul bih|3rd maf’ul bih',
    'jumla fi’liyya': 'jumla fi’liyya khabariyya|jumla fi’liyya istifhamiyya', 'jumla ismiyya': 'jumla ismiyya khabariyya|jumla ismiyya istifhamiyya',
    'jumla fi’liyya istifhamiyya': 'jumla fi’liyya|jumla istifhamiyya', 'jumla ismiyya istifhamiyya': 'jumla ismiyya|jumla istifhamiyya',
    'two sentences': 'two verbal sentences', 'two verbal sentences': 'two sentences|jumla fi’liyya', 'three sentences': 'three verbal sentences', 'three verbal sentences': 'three sentences|jumla fi’liyya',
    'a phrase, not a sentence': 'phrase|not a sentence|idafa'
  }).forEach(([k, v]) => { ALSO[k.trim()] = v.split('|').map(fold); });
  function accepts(label) {
    const out = new Set();
    [label, ...label.split('·')].forEach(p => { p = p.trim(); const plain = p.replace(/\s*\(.*?\)/g, '').trim(); out.add(fold(p)); [p, plain].forEach(x => (ALSO[x] || []).forEach(f => out.add(f))); });
    out.delete(''); return out;
  }
  const fits = (name, labels) => { const f = fold(name); return !!f && labels.some(l => accepts(l).has(f)); };

  /* In class the joining letters (waw, fa) are not labelled, so leaving one blank is never a mistake.
     "Two sentences" and the like are our own wording on the site, not terms anyone has to know. */
  const JOIN = new Set(['waw', 'waw al-’atf', 'waw al-isti’naf', 'waw al-hal', 'fa', 'harf al-’atf', 'harf al-idrab'].map(fold));
  const joins = l => JOIN.has(fold(l)), blankOK = l => joins(l) && fold(l) !== fold('waw al-hal');
  const ownWords = t => /^(two|three|joined|a phrase)\b/.test(t);
  /* A quote that began in the line before: nobody can tell that from this line alone, so it is right if given and fine if left out. */
  const carried = l => /the quote goes on/.test(l);

  /* ---------- what a word means (Hard) ----------
     The answer is the word's own card: its meaning, and anything in quotes in the note about this form of it. People write the
     same meaning many ways (broke, he breaks, breaking), so both sides are cut down to plain words before they are compared. */
  const WAS = {}; ('be:am,is,are,was,were,been,being|do:does,did,done|have:has,had|break:broke,broken|go:went,gone,goes|use:used,uses,using|come:came|say:said|see:saw,seen|know:knew,known|take:took,taken|leave:left|strike:struck|hang:hung|hear:heard|speak:spoke,spoken|eat:ate,eaten|drink:drank,drunk|sit:sat|get:got,gotten|'
    + 'become:became|tell:told|throw:threw,thrown|light:lit|burn:burnt|meet:met|make:made|understand:understood|give:gave,given|sell:sold|beat:beaten|find:found|think:thought|bring:brought|buy:bought|keep:kept|lose:lost|build:built|hold:held|feel:felt|fall:fell,fallen|run:ran|write:wrote,written|send:sent|teach:taught|forget:forgot,forgotten|'
    + 'choose:chose,chosen|begin:began,begun|sleep:slept|seek:sought|lead:led|lay:laid|pay:paid|stand:stood|win:won|wear:wore,worn|rise:rose,risen|grow:grew,grown|show:shown|fly:flew,flown,flies|hide:hid,hidden|ride:rode,ridden|swear:swore,sworn|steal:stole,stolen|man:men|woman:women|child:children|mouse:mice|foot:feet|tooth:teeth|'
    + 'he:him,his|she:her,hers|they:them,their,theirs|it:its|we:us,our,ours|i:me,my,mine|you:your,yours|not:no,cannot|o:oh|axe:ax,axes|good:goods').split('|').forEach(x => { const [k, v] = x.split(':'); v.split(',').forEach(w => { WAS[w] = k; }); });
  const ALIKE = {}; ['big large huge', 'biggest largest greatest', 'bigger larger greater', 'small little tiny', 'intelligent smart clever wise bright', 'happy glad joyful pleased', 'upset sad sorry regret', 'angry mad furious', 'house home', 'speak talk', 'listen hear', 'father dad', 'mother mom mum', 'child kid', 'boy lad',
    'sick ill unwell', 'astonished amazed surprised shocked stunned', 'bewildered confused perplexed puzzled', 'ashamed embarrassed shy', 'strike hit', 'break smash shatter', 'help support', 'indeed certainly surely truly verily', 'many lot lots plenty numerous', 'silent quiet', 'leave exit depart', 'able can could', 'gather assemble',
    'answer reply response', 'thing something anything', 'rock stone', 'lord master', 'safe safety unharmed', 'throw toss cast fling', 'burn scorch', 'see look', 'know realize', 'recompense payback', 'return back', 'harm hurt', 'god deity', 'path road way', 'person people', 'drive push', 'want desire', 'enter into']
    .forEach(l => { const w = l.split(' '); w.forEach(x => { ALIKE[x] = w[0]; }); });
  function plainWord(t) { t = WAS[t] || t; if (t.length > 4) { const twin = x => /([^aeiouls])\1$/.test(x) ? x.slice(0, -1) : x;
      if (/ies$/.test(t)) t = t.slice(0, -3) + 'y'; else if (/ied$/.test(t)) t = t.slice(0, -3) + 'y'; else if (/(ss|sh|ch|x|z)es$/.test(t)) t = t.slice(0, -2); else if (/[^sui]s$/.test(t)) t = t.slice(0, -1);
      if (/ness$/.test(t)) t = t.slice(0, -4); else if (/ful$/.test(t)) t = t.slice(0, -3); else if (/ing$/.test(t) && t.length > 5 && !/thing$/.test(t)) t = twin(t.slice(0, -3)); else if (/ed$/.test(t)) t = twin(t.slice(0, -2)); }
    else if (/[^sui]s$/.test(t) && t.length > 3) t = t.slice(0, -1);
    return t.length > 3 ? t.replace(/e$/, '').replace(/is$/, 'iz') : t; }
  const ALIKE1 = {}; Object.entries(ALIKE).forEach(([k, v]) => { ALIKE1[plainWord(k)] = plainWord(v); });
  const plainWords = s => String(s || '').toLowerCase().replace(/[’`]/g, "'").replace(/\(.*?\)/g, ' ').replace(/n't\b/g, ' not').replace(/'s\b|'ll\b|'d\b/g, '').replace(/\b(him|her|my|your|it|our|them)(self|selves)\b/g, '$1 self').split(/[^a-z]+/).filter(t => t && !/^(a|an|the|and)$/.test(t) || t === 'and')
    .map(plainWord).map(t => ALIKE1[t] || t).filter(t => t !== 'an');
  /* words that only help another word along. On their own they can still be the whole meaning: "in", "he", "was" */
  const HELPER = new Set('he she it they we i you be do have will would should there to of for in on at by with from that this and or so as use one some get become make go come turn keep stay up out down off away also just really'.split(' ').map(plainWord)), WITH_VERB = new Set('he she it they we i you be do have will would should there to use'.split(' ').map(plainWord)), LOOSE = new Set('back away off down up out together'.split(' ')), WEAK = new Set('come go get give put take make turn'.split(' ').map(plainWord));
  /* a few words whose card cannot say everything a student may rightly put */
  const MORE = {'كَانَ': 'was, were, is, are, used to, would', 'وَ': 'and, while, when, although, though, even though, as', 'فَـ': 'so, then, and', 'أَ': 'question, is, are, do, does, did, have, has', 'أَنْ': 'to, that', 'إِنَّ': 'certainly, surely', 'دَخَلَ': 'go in, come in, go into, come into', 'خَرَجَ': 'go out, come out', 'ذُو': 'one, a certain', 'هٰكَذَا': 'and so, this way, in this way', 'قَدَرَ': 'can, could', 'قَالَ': 'call'};
  const tidy = en => en.replace(/^big, bright/, 'big bright'), senses = (en, verb) => tidy(en).replace(/\(.*?\)/g, ' ').split(/[;,\/?!]| or /).map(x => { const w = plainWords(x.replace(/["“”]/g, ' ')); if (verb && w[0] === 'to') w.shift(); return w; }).filter(w => w.length);
  const quoted = note => [...String(note || '').matchAll(/["“]([^"”]+)["”]|(?:^|[\s(])'([^']+)'(?=[\s).,:;]|$)/g)].map(m => m[1] || m[2]).join('; ');
  let WORDS = null;      /* every English word on the cards: a slip is only forgiven when it is not one of these (house is not a slip for mouse) */
  function cards(ans, WD) { WORDS ??= new Set(Object.values(WD.l).flatMap(e => plainWords(e.en))); ans.words.forEach(w => { const f = WD.w[w.w], e = f && WD.l[f[0]]; if (e) w.card = {ar: e.ar, en: e.en, k: e.k, note: f[1]}; }); return ans; }
  const moreFor = card => { const k = Object.keys(MORE).find(x => card.ar === x || card.ar.split(' ')[0] === x); return k ? MORE[k] : ''; };
  function means(typed, card) {
    const raw = String(typed || '').trim(); if (!raw || !card) return false; if (/^\?+$/.test(raw)) return /question/.test(card.en); const verb = card.k === 'verb', mine = plainWords(raw); if (!mine.length) return false;
    if (card.k === 'name') { const names = [...card.en.split(',')[0].replace(/[()]/g, ' ').split(' '), /^Allah/.test(card.en) ? 'God' : ''].map(fold); return names.includes(fold(raw)); }
    if (verb && mine[0] === 'to') mine.shift(); else if (/noun|adjective/.test(card.k) && mine[0] === 'to') return false;
    const all = [...senses(card.en, verb), ...senses(quoted(card.note), false), ...senses(moreFor(card), false)], big = w => !HELPER.has(w), known = new Set(all.flat());
    mine.forEach((w, k) => { if (w.length > 4 && !known.has(w) && !WORDS?.has(w)) { const near = [...known].find(x => x.length > 4 && slip(w, x) < 2); if (near) mine[k] = near; } }); const have = new Set(mine);
    return all.some(sense => { const need = sense.filter(big), extra = mine.filter(w => big(w) && !known.has(w)); if (extra.length) return false;
      if (!need.length) return !mine.some(big) && sense.every(w => have.has(w)) && mine.every(w => known.has(w) || (verb && WITH_VERB.has(w)));
      const weak = need.some(w => WEAK.has(w)), firm = need.filter(w => weak || !LOOSE.has(w)), must = firm.length ? firm : need; return must.every(w => have.has(w)) || (!verb && !LOOSE.has(need.at(-1)) && have.has(need.at(-1))); });
  }
  /* the short meaning to show when someone asks for it: the class's own word, and "his" rather than "him" when it owns something */
  function gloss(card, job) { const q = card.en.match(/["“]([^"”]+)["”]/), parts = tidy(card.en).replace(/\(.*?\)/g, '').split(/[;,\/?]/).map(x => x.trim()).filter(Boolean); if (/nafy/.test(job || '') && parts.includes('not')) return 'not';
    if (/mudaf ilayh/.test(job || '')) { const own = parts.find(x => /^(his|her|its|our|your|my|their)$/.test(x)); if (own) return own; } return q ? q[1] : parts[0]; }

  /* Brackets never cross. A line that cuts through one is read by where it was drawn: under a bracket, that bracket is one
     unit and goes in whole or stays out; above its line, the new bracket is being drawn inside it.
     others: [{a, b, over}], over = the line was drawn above this bracket's own line. */
  function nest(a, b, others) {
    for (let go = 0; go < 30; go++) {
      const x = others.find(m => (a < m.a && m.a <= b && b < m.b) || (m.a < a && a <= m.b && m.b < b)); if (!x) return {a, b};
      const both = Math.min(b, x.b) - Math.max(a, x.a) + 1;
      if (x.over && both * 2 >= b - a + 1) { a = Math.max(a, x.a); b = Math.min(b, x.b); }
      else if (!x.over && both * 2 >= x.b - x.a + 1) { a = Math.min(a, x.a); b = Math.max(b, x.b); }
      else if (a < x.a) b = x.a - 1; else a = x.b + 1;
      if (b < a) return null;
    }
    return null;
  }

  /* Compare a person's work with the class diagram.
     u.words: [{id, w, n, e, own}] (e = its meaning, own = a hidden word they added)   u.marks: [{id, a, b, l, t, to}] with a, b and to as positions
     Everything comes back by id: 'ok', 'no', or 'todo' for a name that is still needed. */
  function grade(u, ans, hard) {
    const out = {hid: {}, word: {}, mean: {}, mark: {}, job: {}, type: {}, tie: {}, pair: {}, miss: [], missHid: [], extra: 0, brackets: [0, 0], names: [0, 0], hidden: [0, 0], meanings: [0, 0]};
    const A = ans.words, seen = A.map((_, k) => k).filter(k => !hard || !A[k].h), link = []; let n = 0;
    const before = u.words.map((w, k) => { if (!w.own) link[k] = seen[n++]; return n; });          /* written words up to here */
    /* a hidden word is right when it is the right word, at its place or later in the same unit. Exact places are matched
       first, because one sentence can hide the same word twice. */
    const count = to => A.filter((x, j) => j <= to && !x.h).length, slots = !hard ? [] : A.map((w, k) => ({w, k})).filter(s => s.w.h);
    slots.forEach(s => { const home = ans.marks.filter(m => m.a <= s.k && s.k <= m.b).sort((p, q) => (p.b - p.a) - (q.b - q.a))[0]; s.from = count(s.k); s.to = home ? count(home.b) : s.from; });
    [true, false].forEach(exact => slots.forEach(s => { if (s.done) return;
      const hit = u.words.findIndex((x, j) => x.own && link[j] === undefined && sameWord(x.w, s.w.w) && (exact ? before[j] === s.from : before[j] >= s.from && before[j] <= s.to));
      if (hit >= 0) { s.done = true; link[hit] = s.k; out.hid[u.words[hit].id] = 'ok'; } }));
    out.hidden = [slots.filter(s => s.done).length, slots.length]; out.missHid = slots.filter(s => !s.done).map(s => s.k);
    /* where the class diagram leaves out the word a phrase hangs on, adding a mawjud for it is right, not wrong */
    const unsaid = ans.marks.some(m => m.hang && m.to === undefined);
    u.words.forEach((w, k) => { if (w.own && link[k] === undefined) out.hid[w.id] = unsaid && /^(موجود|كائن)/.test(bare(w.w)) ? 'ok' : 'no'; });
    const known = new Set(link.filter(k => k !== undefined)), at = []; link.forEach((k, j) => { if (k !== undefined) at[k] = j; }); out.at = at;
    /* each bracket as the words it holds. `loose` drops a joining letter at the front: the class diagrams sometimes keep it inside and sometimes out */
    const key = ks => ks.join(), loose = ks => { ks = ks.slice(); while (ks.length > 1 && joins(A[ks[0]].l)) ks.shift(); return key(ks); };
    const inA = ans.marks.map(m => A.map((_, k) => k).filter(k => k >= m.a && k <= m.b && known.has(k)));
    const inU = u.marks.map(m => link.slice(m.a, m.b + 1).filter(k => k !== undefined).sort((p, q) => p - q));
    const free = new Set(ans.marks.keys()), score = (um, am) => (fits(um.l, am.l) ? 2 : 0) + (fits(um.t, am.t) ? 1 : 0);
    [key, loose].forEach(way => u.marks.forEach((um, i) => { if (out.pair[um.id] !== undefined) return;
      const best = [...free].filter(j => way(inA[j]) === way(inU[i])).sort((p, q) => score(um, ans.marks[q]) - score(um, ans.marks[p]) || p - q)[0];
      if (best !== undefined) { out.pair[um.id] = best; free.delete(best); } }));
    const name = (box, id, got, want, may) => { const need = want.length > 0 && !may; if (need) out.names[1]++;
      if (!got) { if (need) box[id] = 'todo'; } else if (fits(got, want)) { box[id] = 'ok'; if (need) out.names[0]++; } else box[id] = 'no'; };
    out.brackets[1] = ans.marks.length;
    u.marks.forEach(um => { const j = out.pair[um.id]; if (j === undefined) { out.mark[um.id] = 'no'; out.extra++; return; }
      const am = ans.marks[j]; out.mark[um.id] = 'ok'; out.brackets[0]++; name(out.job, um.id, um.l, am.l, am.l.every(carried)); name(out.type, um.id, um.t, am.t, am.t.every(ownWords));
      /* complete tarkib needs the link, so on Hard it is asked for. On Medium it is only marked when given. */
      if (am.to !== undefined) { if (um.to === undefined) { if (hard) out.tie[um.id] = 'todo'; } else out.tie[um.id] = link[um.to] === am.to ? 'ok' : 'no'; } });
    [...free].forEach(j => { const am = ans.marks[j]; out.miss.push(j); out.names[1] += (am.l.length && !am.l.every(carried) ? 1 : 0) + (am.t.length && !am.t.every(ownWords) ? 1 : 0); });
    out.miss.sort((p, q) => (ans.marks[q].b - ans.marks[q].a) - (ans.marks[p].b - ans.marks[p].a));   /* biggest first, the way the class works */
    if (hard) { u.words.forEach((w, k) => { if (link[k] !== undefined) name(out.word, w.id, w.n, wordNames(ans, link[k]), blankOK(A[link[k]].l)); });      /* a hidden word that is wrong is one mistake: its name is not marked as well */
      out.missHid.forEach(() => out.names[1]++);
      /* `mine` = marked ✕, but the person says theirs means the same. A name (Ibrahim) may be left blank. */
      u.words.forEach((w, k) => { const card = !w.own && A[link[k]].card; if (!card) return; const need = card.k !== 'name', ok = !!w.e && (w.mine || means(w.e, card)); if (need) out.meanings[1]++; if (ok && need) out.meanings[0]++;
        if (w.e || need) out.mean[w.id] = ok ? 'ok' : w.e ? 'no' : 'todo'; }); }
    const bad = o => Object.values(o).some(v => v !== 'ok');
    out.all = !out.miss.length && !out.missHid.length && !out.extra && ![out.hid, out.word, out.mean, out.job, out.type, out.tie].some(bad);
    return out;
  }
  /* a khabar inside the bracket "khabar of kana" may carry the longer name too */
  const wordNames = (ans, k) => { const l = ans.words[k].l; return [l, ...(l === 'khabar' ? ans.marks.filter(m => m.a <= k && k <= m.b).flatMap(m => m.l).filter(x => x.startsWith('khabar of ')) : [])]; };

  return {flatten, hangs, bare, fold, accepts, fits, blankOK, carried, cards, means, gloss, slip, nest, grade};
})();

/* ---------- the board ---------- */
if (typeof document !== 'undefined') (function () {
  const css = `
#full .seg{background:rgba(255,255,255,.12);flex:none} #full .seg button{color:#f7ecd9;height:32px;padding:0 13px} 
#full .seg button[aria-pressed="true"]{background:#f7ecd9;color:#5e1716;box-shadow:none}
@media (pointer:coarse){#full .seg button{height:36px}}
#full :focus-visible{outline-color:#edc980}
#full.board .fb{padding:0;overflow:hidden}
.tk-top{flex:none;padding:0 20px 6px} #full .tk-top .qar{font-size:28px;line-height:1.55} #full .tk-top :is(.qen,.tk-cap){margin:0;font-size:14.5px;line-height:1.6;color:#e6cfc0;text-align:center} #full .tk-cap b{color:#f7ecd9;font-weight:600}
.tk-scroll{flex:1;min-height:0;margin-top:-6px;overflow:auto;overscroll-behavior:none} /* 6px up, so a finger has room above the highest arrow */
.tk-stage{position:relative;min-width:100%;touch-action:none;cursor:crosshair;user-select:none;-webkit-user-select:none;-webkit-touch-callout:none;-webkit-tap-highlight-color:transparent}
.tk-stage[data-tool="erase"]{cursor:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='24' height='24'%3E%3Ccircle cx='12' cy='12' r='9' fill='%23ffffff33' stroke='white' stroke-width='1.5'/%3E%3C/svg%3E") 12 12,cell} .tk-stage[data-tool="gap"]{cursor:pointer}
.tk-w{position:absolute;display:flex;flex-direction:column;align-items:center;border-radius:10px;transition:left .22s ease,top .22s ease}
.tk-a{font-family:var(--arabic);font-size:var(--f);line-height:1.75;color:#edc980;white-space:nowrap;transition:opacity .15s}
.tk-w.hid .tk-a{font-size:calc(var(--f)*.74);line-height:1.6;border:1px dashed rgba(237,201,128,.8);border-radius:8px;padding:0 9px;min-width:24px;min-height:1.6em;margin:calc(var(--f)*.283 - 1px) 0;text-align:center}
.tk-w.which .tk-a{background:#edc980;color:#4a1110;border-style:solid}
.tk-i{width:1px;height:var(--arrow);background:rgba(255,255,255,.6);margin:3px 0 7px;position:relative} .tk-i::after{content:"";position:absolute;left:-3px;bottom:-4px;border:3.5px solid transparent;border-top:5px solid rgba(255,255,255,.75);border-bottom:0}
.tk-m{display:flex;align-items:flex-end;justify-content:center;width:100%;height:var(--mh);box-sizing:border-box;padding:0 2px 4px;border:0;background:none;color:#f0dccb;font:500 var(--nf)/1.25 var(--body);text-align:center;cursor:pointer} .tk-m:disabled{visibility:hidden}
.tk-m span{display:block;position:relative;width:fit-content;max-width:100%;box-sizing:border-box;padding:1px 5px;border-radius:7px;text-wrap:balance;overflow-wrap:break-word} .tk-m i{display:block;width:62%;max-width:64px;margin-bottom:9px;border-bottom:1.5px dashed rgba(240,220,203,.65)}
.mean>.tk-m span{background:#edc980;color:#4a1110;min-width:34px}
.tk-n{border:1px solid transparent;background:none;color:#f7ecd9;border-radius:7px;padding:2px 6px;font:500 var(--nf)/1.3 var(--body);text-align:center;text-wrap:balance;cursor:pointer;max-width:100%;box-sizing:border-box}
.fixed .tk-n{cursor:inherit} .tk-n span{display:block;position:relative;width:fit-content;margin:0 auto} .tk-n .t{color:#bfe3b0;font-style:italic}
.tk-n .q{display:inline-block;min-width:26px;box-sizing:border-box;padding:0 6px;border:1px dashed #edc980;border-radius:6px;color:#edc980;background:rgba(237,201,128,.08);font-weight:600} .tk-n .q.t{border-color:#bfe3b0;color:#bfe3b0;background:rgba(191,227,176,.1);font-style:normal;margin-top:3px}
.cur>.tk-n{background:#edc980;color:#4a1110;border-color:#edc980} .cur>.tk-n .t{color:#2c4a1d} .cur>.tk-n .q{border-color:transparent;background:none;color:#4a1110}
:is(.tk-n,.tk-m) .in::after{content:"";display:inline-block;width:1.5px;height:1.05em;margin-left:1px;vertical-align:-.18em;background:#4a1110;animation:tkblink 1.1s steps(1) infinite} @keyframes tkblink{50%{opacity:0}}
:is(.tk-n,.tk-m) :is(.ok,.no)::after{position:absolute;margin-left:4px;font-weight:700;font-style:normal} :is(.tk-n,.tk-m) .ok::after{content:"✓";color:#9fdc8a} :is(.tk-n,.tk-m) .no{color:#ffb8a8} :is(.tk-n,.tk-m) .no::after{content:"✕";color:#ffb8a8} :is(.tk-n,.tk-m) .got{color:#f3bd78}
.tk-b{position:absolute;height:9px;box-sizing:border-box;border:1.5px solid rgba(255,255,255,.7);border-top:0;border-radius:0 0 3px 3px;transition:left .22s ease,top .22s ease,width .22s ease,border-color .2s}
.tk-b>.tk-n{position:absolute;top:calc(100% + 4px);left:50%;transform:translateX(-50%);width:max-content}
[data-tight="1"] .tk-b>.tk-n{top:calc(100% + 3px);padding:0 5px} [data-tight="2"] .tk-b>.tk-n{top:calc(100% + 1px);padding:0 5px;font-size:calc(var(--nf) - 1px);line-height:1.2} [data-tight="2"] .tk-i{height:13px;margin-bottom:5px}
.tk-b.wait{opacity:0} .tk-b.ok{border-color:#9fdc8a} .tk-b.no{border-color:#ffb8a8;border-style:dashed;border-top:0} .tk-b.no::after,.tk-w.bad .tk-a::after{content:"✕";position:absolute;color:#ffb8a8;background:#5e1716;font:700 13px/1 var(--body);padding:0 4px} .tk-b.no::after{right:12px;bottom:-7px} .tk-w.bad .tk-a{position:relative;border-color:#ffb8a8;color:#ffb8a8} .tk-w.bad .tk-a::after{right:-9px;top:-7px;padding:1px 2px} .tk-b.got{border-color:#f3bd78} .tk-b.cur{border-color:#edc980;border-width:2px;border-top:0}
.tk-b.new>.tk-n{animation:tkpop .24s ease .16s both} @keyframes tkpop{from{opacity:0;scale:.7}}
.gone{opacity:.22!important}
.tk-stage.pick .tk-a{opacity:.34} .tk-stage.pick .lit .tk-a{opacity:1} .tk-stage.held .tk-a{opacity:.55} .tk-stage.held .lit .tk-a{opacity:1}
.tk-g{position:absolute;top:-19px;width:40px;height:44px;cursor:ew-resize} .tk-g::after{content:"";position:absolute;left:12px;top:15px;width:16px;height:16px;box-sizing:border-box;border-radius:50%;background:#edc980;border:2.5px solid #5e1716;box-shadow:0 0 0 1px #edc980} .tk-g.r{right:-21px} .tk-g.l{left:-21px}
.tk-gap{position:absolute;width:32px;height:32px;margin:-16px;border-radius:50%;box-sizing:border-box;border:1.5px dashed #edc980;background:#5e1716;color:#edc980;font:500 20px/28px var(--body);text-align:center;animation:tkpop .2s both;pointer-events:none}
.tk-ink{position:absolute;inset:0;width:100%;height:100%;overflow:visible;pointer-events:none} .tk-ink path{fill:none;stroke:#f7ecd9;stroke-width:3.2;stroke-linecap:round;stroke-linejoin:round} .tk-ink .fade{opacity:0;transition:opacity .28s} .tk-ink .ghost{opacity:.42}
.tk-tip{position:absolute;box-sizing:border-box;text-align:center;pointer-events:none;color:#f7ecd9;font-size:17px;line-height:1.5;padding:0 24px} .tk-tip small{display:block;font-size:14.5px;color:#e6cfc0}
.tk-dock{flex:none;display:flex;flex-direction:column;align-items:center;gap:10px;padding:0 14px calc(14px + env(safe-area-inset-bottom));touch-action:manipulation}
.tk-tray{width:min(1080px,100%);box-sizing:border-box;padding:10px 12px 12px;border-radius:18px;background:rgba(34,8,8,.5);box-shadow:0 0 0 .5px rgba(255,255,255,.16);animation:tkup .16s ease} @keyframes tkup{from{opacity:0;transform:translateY(8px)}} .tk-tray[hidden]{display:none}
.tk-head{display:flex;align-items:center;gap:10px;margin-bottom:9px} .tk-ask{font-weight:600;font-size:15px;white-space:nowrap} .tk-ask .ar{color:#edc980;font-size:25px;line-height:1.2;vertical-align:-3px;margin-right:8px} .tk-head input{flex:1;min-width:60px;height:38px;box-sizing:border-box;border:0;border-radius:10px;padding:0 12px;background:rgba(255,255,255,.12);color:#fff;font-size:16px;user-select:text;-webkit-user-select:text} .tk-head input::placeholder{color:rgba(247,236,217,.55)}
.tk-acts{display:contents} .tk-set:empty{display:none} .tk-head:has(+.tk-set:empty){margin-bottom:0}
.tk-set{display:grid;grid-template-columns:auto 1fr;gap:8px 12px;align-items:start} .tk-set>b{font-size:12.5px;font-weight:500;color:#e6cfc0;line-height:34px} .tk-set>div:only-child{grid-column:1/-1}
.tk-chips{display:flex;flex-wrap:wrap;gap:7px;max-height:124px;overflow:auto;overscroll-behavior:contain;padding:1px}
.tk-c{height:34px;border:0;border-radius:999px;padding:0 12px;background:rgba(255,255,255,.11);color:#f7ecd9;font-size:14px;white-space:nowrap;cursor:pointer} .tk-c.t{color:#c9ecba} .tk-c.ar{font-size:23px;line-height:1.2;color:#edc980;padding:0 15px} .tk-c.more{background:none;color:#e6cfc0;text-decoration:underline;text-underline-offset:3px}
.tk-c.best{box-shadow:0 0 0 2px #edc980} .tk-c[aria-pressed="true"]{background:#edc980;color:#4a1110}
@media (pointer:coarse){.tk-c{height:38px;padding:0 14px} .tk-set>b{line-height:38px} .tk-chips{max-height:134px}}
.tk-bar{display:flex;align-items:center;gap:8px;width:min(1080px,100%)}
.tk-btn{flex:none;height:42px;border:0;border-radius:999px;padding:0 16px;display:inline-flex;align-items:center;justify-content:center;gap:8px;background:rgba(255,255,255,.12);color:#f7ecd9;font-size:14px;font-weight:500;white-space:nowrap;cursor:pointer} .tk-btn:disabled{opacity:.35;cursor:default} .tk-btn svg,.tk-tools svg{width:19px;height:19px;flex:none} .tk-btn[hidden]{display:none} .tk-btn.ic{width:42px;padding:0} .tk-btn[aria-pressed="true"]{background:#edc980;color:#4a1110}
.tk-btn.go{background:none;box-shadow:inset 0 0 0 1.5px #edc980;color:#edc980;font-weight:600;padding:0 22px} .tk-btn.go.ready{background:#edc980;color:#4a1110}
.tk-btn.sm{height:38px;padding:0 13px;font-size:13.5px}
@media (hover:hover){#full .seg button:not([aria-pressed="true"]):hover{background:rgba(255,255,255,.1)} .tk-n:hover .q{background:rgba(237,201,128,.25)} .tk-c:not([aria-pressed="true"]):hover,.tk-btn:not(:disabled,.go,[aria-pressed="true"]):hover{background:rgba(255,255,255,.2)} .tk-btn.go:not(.ready):hover{background:rgba(237,201,128,.16)}}
#full .tk-tools{border-radius:999px;padding:3px} #full .tk-tools button{display:inline-flex;align-items:center;gap:7px;height:36px;padding:0 15px;border-radius:999px;font-size:14px;font-weight:500}
.tk-say{flex:1;min-width:0;text-align:center;font-size:14.5px;line-height:1.35;color:#f0dccb}
.tk-res{display:flex;flex-wrap:wrap;align-items:center;gap:8px 12px} .tk-res p{flex:1 1 260px;margin:0;font-size:15.5px;line-height:1.45} .tk-res p small{display:block;font-size:13.5px;color:#e6cfc0}
@media (max-width:760px){.tk-top{padding:0 14px 4px} #full .tk-top .qar{font-size:23px} .tk-dock{padding:0 10px calc(10px + env(safe-area-inset-bottom));gap:7px} .tk-bar{flex-wrap:wrap;gap:6px} .tk-say{order:-1;flex:1 0 100%} .tk-say:empty{display:none} .tk-btn.redo{display:none} .tk-btn{padding:0 13px} #full .tk-tools button{padding:0 11px} .tk-btn.go{margin-left:auto;padding:0 18px} }
@media (max-width:420px){.tk-tools button span{display:none}}
/* an iPad on its side or a small laptop: the sentence and its meaning share a line, so the words stay on the screen above the tray */
@media (max-height:780px) and (min-width:761px){.tk-top{display:flex;flex-flow:row-reverse wrap;justify-content:center;align-items:baseline;gap:0 22px;padding:4px 20px 2px} #full .tk-top .qar{font-size:25px;line-height:1.5} .tk-c{height:34px;padding:0 12px} .tk-set>b{line-height:34px} .tk-chips{max-height:116px} .tk-head{margin-bottom:7px}}
@media (max-height:660px){#full.board .fh{padding:6px 14px} #full .tk-top .qar{font-size:22px;line-height:1.4} .tk-c{height:32px} .tk-chips{max-height:76px} .tk-dock{padding-bottom:8px;gap:7px} .tk-btn,#full .tk-tools button{height:36px} #full .tk-tools button{height:32px} .tk-btn.ic{width:36px} .tk-head input,.tk-btn.sm{height:34px}}
/* a phone, either way up: the names sit in rows that slide sideways, so the board stays in view */
@media (max-width:600px),(max-height:480px){.tk-tray{padding:9px 10px 10px} .tk-ask,.tk-set>b,.tk-btn.sm .tk-lb{display:none} .tk-head{gap:7px;margin-bottom:8px} .tk-btn.sm{padding:0 12px} .tk-set{grid-template-columns:minmax(0,1fr);gap:7px} .tk-chips{flex-wrap:nowrap;max-height:none;overflow:auto hidden;scrollbar-width:none;margin:0 -10px;padding:1px 10px} .tk-chips::-webkit-scrollbar{display:none} .tk-c{flex:none;height:36px}}
@media (max-height:480px){.tk-top,#fwhat{display:none!important} #full.board:has(.tk-tray:not([hidden])) .fh{display:none}}
/* the on-screen keyboard is up: keep only the words, the brackets and the box being typed in */
#full.typing .fh,#full.typing .tk-top,#full.typing .tk-bar{display:none} #full.typing .tk-chips{max-height:42px} #full.typing .tk-dock{padding-bottom:8px} #full.typing .tk-set>b{display:none}
/* a box that is picked: its tick or cross moves inside the gold */
:is(.cur>.tk-n,.mean>.tk-m) :is(.ok,.no){color:#4a1110} :is(.cur>.tk-n,.mean>.tk-m) :is(.ok,.no)::after{position:static;margin-left:6px;color:#a3261c} :is(.cur>.tk-n,.mean>.tk-m) .ok::after{color:#2c6a1d}
/* what a phrase hangs on: an arrow over the words */
.tk-ties{position:absolute;inset:0;width:100%;height:100%;overflow:visible;pointer-events:none} .tk-ties g{color:#edc980} .tk-ties g.ok{color:#9fdc8a} .tk-ties g.no{color:#ffb8a8} .tk-ties g.got{color:#f3bd78} .tk-ties g.try{opacity:.5} .tk-ties .arc{fill:none;stroke:currentColor;stroke-width:1.7;stroke-linecap:round} .tk-ties .no .arc,.tk-ties .try .arc{stroke-dasharray:4 4} .tk-ties .tip{fill:currentColor} .tk-ties text{fill:currentColor;font:700 13px var(--body);text-anchor:middle}
.tk-stage.linking{cursor:pointer} .tk-stage.linking .tk-a{opacity:1} .tk-stage.linking .lit .tk-a{opacity:.35} .tk-tray.linking input{display:none} .tk-tray.linking .tk-ask{display:block;flex:1;white-space:normal} .tk-btn .ar{font-size:21px;line-height:1;color:#edc980;margin-left:5px;vertical-align:-3px}
/* brackets that a new line would cut across */
.tk-b.clash{border-color:#ff9d8a;border-width:2.5px;border-top:0} .tk-say button{margin-left:8px;height:32px;border:0;border-radius:999px;padding:0 13px;background:#edc980;color:#4a1110;font-size:13.5px;font-weight:600;cursor:pointer;white-space:nowrap}
.tk-btn.nudge{animation:tknudge .55s ease 3} @keyframes tknudge{50%{background:#edc980;color:#4a1110}}
#full .dh{font-size:13px;color:#e6cfc0;direction:ltr;white-space:nowrap} #full .dh .ar{font-size:22px;line-height:1.1;color:#edc980;vertical-align:-3px;margin-left:3px}
/* the class diagram stays off the page while the menu says Medium or Hard */
.dg.covered>.dn{display:none} .dg.covered.more{box-shadow:none} .dg.covered{padding:26px 18px} .dg.covered~.qnote,.dg.quizzing~.qnote{display:none}
.dg-cv{direction:ltr;display:flex;flex-wrap:wrap;gap:10px 14px;align-items:center;justify-content:center;color:#e6cfc0;font-size:14px} .dg-cv button{border:0;border-radius:999px;cursor:pointer;height:42px;padding:0 20px;background:#edc980;color:#4a1110;font-weight:600;font-size:14.5px;display:inline-flex;align-items:center;gap:8px} .dg-cv button svg{width:18px;height:18px} .dg-cv button+button{background:none;color:#f7ecd9;font-weight:500;padding:0 6px;text-decoration:underline;text-underline-offset:3px}
`;
  const st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
  const svg = d => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
  const ICON = {
    draw: svg('<path d="M4 20l1.1-4.3L16.4 4.4a2.1 2.1 0 0 1 3 0l.2.2a2.1 2.1 0 0 1 0 3L8.3 18.9z"/><path d="M14.2 6.6l3.2 3.2"/>'),
    erase: svg('<path d="M9 20h11"/><path d="M4.7 14.1l8.8-8.8a2 2 0 0 1 2.8 0l3.4 3.4a2 2 0 0 1 0 2.8L11.2 20H8.6l-3.9-3.9a1.4 1.4 0 0 1 0-2z"/><path d="M9.6 9.2l6.2 6.2"/>'),
    undo: svg('<path d="M8.5 5L4 9.5 8.5 14"/><path d="M4 9.5h10a5.2 5.2 0 0 1 0 10.5h-3"/>'), redo: svg('<path d="M15.5 5L20 9.5 15.5 14"/><path d="M20 9.5H10a5.2 5.2 0 0 0 0 10.5h3"/>'),
    bin: svg('<path d="M5 7h14M10 7V5h4v2M7.2 7l.8 12.4h8L16.8 7M10.4 10.6v5.6M13.6 10.6v5.6"/>'),
    gap: svg('<rect x="3" y="6" width="18" height="12" rx="3.2" stroke-dasharray="3.1 2.6"/><path d="M12 9.4v5.2M9.4 12h5.2"/>')
  };
  const full = $('#full'), fbody = $('#fbody'), seg = $('#flevel'), what = $('#fwhat'), still = matchMedia('(prefers-reduced-motion:reduce)').matches;
  const make = (tag, cls, html) => { const n = document.createElement(tag); n.className = cls; if (html) n.innerHTML = html; return n; };

  /* ---------- the names to pick from. They come from the class diagrams, so a new week's terms appear by themselves ---------- */
  const ORDER = {
    word: 'fi’l|fa’il|maf’ul bih|na’ib al-fa’il|mubtada’|khabar|harf jarr|majrur|mudaf|mudaf ilayh|mawsuf|sifah|ism al-ishara|mushar ilayh|fi’l naqis|ism of kana|khabar of kana|inna|ism of inna|anna|ism of anna|khabar of anna|harf an-nafy|harf al-istifham|harf an-nida’|munada|waw al-isti’naf|waw al-’atf|waw al-hal|hal|maf’ul mutlaq|maf’ul fih',
    job: 'mubtada’|khabar|fa’il|maf’ul bih|muta’alliq|majrur|mudaf ilayh|sifah|ism of kana|khabar of kana|ism of inna|khabar of inna|ism of anna|khabar of anna|maqula|maf’ul fih|hal|munada|sila',
    type: 'jumla fi’liyya|jumla ismiyya|jumla fi’liyya naqisa|jumla insha’iyya|two sentences|a phrase, not a sentence'
  };
  const TERM = {word: [], job: [], type: [], hid: []};
  (function () {
    const put = (kind, label, c) => { const t = kind === 'hid' ? label : label.split('·')[0].replace(/\(.*?\)/g, '').trim(), f = TK.fold(t), key = kind === 'hid' ? t : f, had = TERM[kind].find(x => x.key === key); if (!f || /^\d/.test(t)) return;
      if (had) had.n++; else TERM[kind].push({t, f, key, n: 1, kind, en: (CC[c]?.en || '').toLowerCase(), ar: TK.fold(CC[c]?.ar || ''), own: CC[c]?.t && TK.fold(CC[c].t) === f}); };
    QL.forEach(x => (function walk(n) { if (n.w !== undefined) { put('word', n.l, n.c); if (n.h) put('hid', n.w); return; } if (n.l) put('job', n.l, n.c); if (n.t) put('type', n.t, n.tc); n.k.forEach(walk); })(x.tree));
    ORDER.job.split('|').forEach(t => { if (!TERM.job.some(x => x.f === TK.fold(t))) TERM.job.push({...TERM.word.find(x => x.f === TK.fold(t)), t, f: TK.fold(t), key: TK.fold(t), kind: 'job'}); });      /* a bracket can have a job that only single words have had so far */
    Object.keys(TERM).forEach(k => { const o = (ORDER[k] || '').split('|').map(TK.fold); TERM[k].forEach(x => { const p = o.indexOf(x.f); x.top = k === 'hid' || p >= 0; x.p = p < 0 ? 999 - x.n : p; }); TERM[k].sort((a, b) => a.p - b.p || b.n - a.n); });
  })();
  function find(text, kinds) {
    const f = TK.fold(text), raw = text.trim().toLowerCase(), all = kinds.flatMap(k => TERM[k]); if (!raw) return [];
    const rank = x => { if (x.t === text.trim()) return -1; if (f && x.f === f) return 0; if (f && x.f.startsWith(f)) return 1; if (f && x.t.split(/[\s-]+/).some(p => TK.fold(p).startsWith(f))) return 2;
      if (x.own && ((raw.length > 2 && x.en.split(/\W+/).some(p => p.startsWith(raw))) || (/[\u0621-\u064a]/.test(raw) && f && x.ar.startsWith(f)))) return 3;
      if (f.length > 3 && TK.slip(f, x.f) <= (f.length > 7 ? 2 : 1)) return 4; return 9; };
    return all.map(x => ({x, r: rank(x)})).filter(o => o.r < 9).sort((a, b) => a.r - b.r || a.x.p - b.x.p).map(o => o.x).filter((x, i, l) => l.findIndex(y => y.key === x.key) === i);
  }

  /* ---------- which way the line is being shown ---------- */
  let base = '', view = 'answer', line = 0, B = null;      /* base = the level being practised, so "Next line" returns to it after a look at the answer */
  const last = () => ['easy', 'medium', 'hard'].includes(store.get('tk-level')) ? store.get('tk-level') : 'medium';
  function show(i, level, first) { if (first) base = level ?? study.level(); else if (level) base = level; line = i; put(base || 'answer', true); }
  function put(v, drawn) {
    shut(); view = v; const board = v === 'medium' || v === 'hard';
    seg.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', b.dataset.lv === v)); full.classList.toggle('board', board); what.textContent = LEVELS[v][1];
    if (v !== 'answer') store.set('tk-level', v);
    if (board) open(line, v); else { if (!drawn) fullDiagram(line); if (v === 'easy') study.arm($('#fbody .dg')); else showTies(); }
  }
  seg.addEventListener('click', e => { const b = e.target.closest('button'); if (!b || b.dataset.lv === view) return; if (b.dataset.lv !== 'answer') base = b.dataset.lv; study.close(); put(b.dataset.lv); });
  /* the brackets of the page's own diagram come in the same order as the groups of the tree */
  function showTies() { const boxes = [...fbody.querySelectorAll('.dg .dn.grp')], groups = [], ans = TK.flatten(QL[line].tree); let at = 0;
    (function walk(n) { if (n.w !== undefined) { at++; return; } const g = {n, a: at}; groups.push(g); n.k.forEach(walk); g.b = at - 1; })(QL[line].tree);
    groups.forEach(({n, a, b}, k) => { const m = TK.hangs(n.l) && ans.marks.find(m => m.a === a && m.b === b), l = boxes[k]?.querySelector(':scope > .dl'); if (m && m.to !== undefined && l) l.after(make('div', 'dh', `hangs on <span class="ar" lang="ar" dir="rtl">${esc(ans.words[m.to].w)}</span>`)); }); fitFull(); }
  function shut() { if (!B) return; keepTyped(); B = null; S = P = tick = null; hands.clear(); full.classList.remove('typing'); full.style.top = full.style.bottom = ''; fitted = false; clearTimeout(later); }
  function leave() { shut(); base = ''; view = 'answer'; full.classList.remove('board'); study.refresh(); }

  /* ---------- saved work: each line and level is kept on this device ---------- */
  const work = () => { try { return JSON.parse(store.get('tk-work')) || {}; } catch (e) { return {}; } };
  function save(done) { const all = work(), k = B.i + '-' + B.level, clean = o => { const {c, ...rest} = o; return rest; };
    if (!B.marks.length && !B.words.some(touched)) delete all[k]; else all[k] = {sig: B.sig, words: B.hard ? B.words.map(clean) : [], marks: B.marks.map(clean), seq: B.seq, done: !!done};
    store.set('tk-work', JSON.stringify(all)); }
  const touched = w => w.own || (B.hard && !!(w.n || w.e));
  const progress = (i, level) => { const w = work()[i + '-' + level]; return !w ? '' : w.done ? 'done' : 'started'; };

  /* ---------- opening a line ---------- */
  let stage, scroll, inkBox, tieBox, trayEl, bar, sayEl;
  function open(i, level) {
    const x = QL[i], hard = level === 'hard', ans = hard ? TK.cards(TK.flatten(x.tree), WD) : TK.flatten(x.tree), sig = ans.words.map(w => w.w).join(' '), was = work()[i + '-' + level], had = was && was.sig === sig ? was : null;
    B = {i, level, hard, x, ans, sig, past: [], next: [], sel: '', part: '', typed: '', grips: false, tool: 'draw', el: {}, seq: had ? had.seq : 0, geo: null, res: null, more: false, wide: {}, done: !!had?.done, offer: null, wants: '', hover: -1};
    B.words = had && hard ? had.words : ans.words.filter(w => !hard || !w.h).map((w, k) => ({id: 'w' + k, w: w.w, h: w.h, n: hard ? '' : w.l, e: ''}));
    B.marks = had ? had.marks : [];
    fbody.innerHTML = `<div class="tk-top"><div class="qar" lang="ar">${esc(x.ar)}</div><div class="${hard ? 'tk-cap' : 'qen'}">${hard ? '' : esc(x.en)}</div></div>
      <div class="tk-scroll"><div class="tk-stage" data-tool="draw" role="group" aria-label="Drawing board. Draw a line under words to bracket them. With a keyboard: move along the words with the left and right arrows, hold Shift to pick several, then press Enter."><svg class="tk-ties" aria-hidden="true"></svg><svg class="tk-ink" aria-hidden="true"></svg></div></div>
      <div class="tk-dock"><div class="tk-tray" hidden></div><div class="tk-bar">
        <div class="seg tk-tools" role="group" aria-label="Tool"><button type="button" data-tool="draw" aria-pressed="true">${ICON.draw}<span>Draw</span></button><button type="button" data-tool="erase" aria-pressed="false">${ICON.erase}<span>Erase</span></button></div>
        <button type="button" class="tk-btn ic" data-tk="undo" aria-label="Undo" title="Undo">${ICON.undo}</button><button type="button" class="tk-btn ic redo" data-tk="redo" aria-label="Redo" title="Redo">${ICON.redo}</button>
        ${hard ? `<button type="button" class="tk-btn" data-tk="gap" aria-pressed="false">${ICON.gap}Hidden word</button>` : ''}<button type="button" class="tk-btn" data-tk="clear" hidden>Clear all</button>
        <span class="tk-say" role="status"></span><button type="button" class="tk-btn go" data-tk="check">Check</button></div></div>`;
    [stage, scroll, inkBox, tieBox, trayEl, bar, sayEl] = ['stage', 'scroll', 'ink', 'ties', 'tray', 'bar', 'say'].map(c => fbody.querySelector('.tk-' + c));
    wire(); caption(); paint(); scroll.scrollLeft = scroll.scrollWidth; tools(); sizer.disconnect(); sizer.observe(scroll);
    document.fonts?.load('40px "Scheherazade New"', 'ا').then(() => { if (B) { B.wide = {}; layout(); scroll.scrollLeft = scroll.scrollWidth; } }).catch(() => {});
  }
  /* Hard keeps the translation back until the line is finished */
  function caption() { const n = fbody.querySelector('.tk-cap'); if (n) n.innerHTML = B.done ? `<b>${esc(B.x.en)}</b>` : 'Write each word’s meaning on the line above it.'; }
  const sizer = new ResizeObserver(() => { if (B) { layout(); if (B.sel) reveal(B.sel, true); } });      /* the tray or the keyboard took some height: rows close up first, then scroll only if it is still needed. Never sideways: that would pull the sentence away from under a finger */
  const item = id => B.words.find(w => w.id === id) || B.marks.find(m => m.id === id), pos = id => B.words.findIndex(w => w.id === id), inAnswer = w => B.ans.words.filter(x => !x.h)[B.words.filter(x => !x.own).indexOf(w)];
  const spans = () => B.marks.map(m => ({m, a: pos(m.a), b: pos(m.b)}));

  /* ---------- drawing the board from the list of words and brackets ---------- */
  function nameHTML(o, word) {
    const c = o.c || {}, got = o.got || {}, cur = B.sel === o.id && !B.part, tag = (text, cls, k) => `<span class="${cls} ${c[k] === 'ok' || c[k] === 'no' ? c[k] : got[k] ? 'got' : ''}">${esc(text)}</span>`, ask = cls => `<span class="q ${cls}">?</span>`;
    const typing = cur && B.typed ? `<span class="in">${esc(B.typed)}</span>` : '';
    if (word) return typing || (o.n ? tag(o.n, 'l', 'n') : cur && B.keys ? '<span class="in">&nbsp;</span>' : ask(''));
    const job = o.l ? tag(o.l, 'l', 'l') : c.l === 'todo' ? ask('') : '', type = o.t ? tag(o.t, 't', 't') : c.t === 'todo' ? ask('t') : '', hang = c.k === 'todo' ? '<span class="q">hangs on ?</span>' : '';
    return job + type + hang + typing || (cur && B.keys ? '<span class="in">&nbsp;</span>' : ask(''));
  }
  function meanHTML(w) { const cur = B.sel === w.id && B.part === 'mean', c = w.c?.e; return cur && B.typed ? `<span class="in">${esc(B.typed)}</span>` : w.e ? `<span class="${c === 'ok' || c === 'no' ? c : w.got?.e ? 'got' : ''}">${esc(w.e)}</span>` : cur ? '<span class="in">&nbsp;</span>' : '<i></i>'; }
  function paint() {
    if (B.part !== 'link') B.hover = -1;
    const live = new Set([...B.words, ...B.marks].map(o => o.id)); Object.keys(B.el).forEach(id => { if (!live.has(id)) { B.el[id].remove(); delete B.el[id]; } });
    const held = B.marks.find(m => m.id === B.sel), a = held ? pos(held.a) : -1, b = held ? pos(held.b) : -1;
    stage.classList.toggle('held', !!held); stage.classList.toggle('linking', B.part === 'link'); stage.dataset.tool = B.tool;
    B.words.forEach((w, k) => { let n = B.el[w.id];
      if (!n) { n = B.el[w.id] = make('div', 'tk-w', `${B.hard ? '<button type="button" class="tk-m"></button>' : ''}<div class="tk-a" lang="ar" dir="rtl"></div><i class="tk-i"></i><button type="button" class="tk-n"${B.hard ? '' : ' tabindex="-1"'}></button>`); n.dataset.id = w.id; n.ar = n.querySelector('.tk-a'); n.job = n.querySelector('.tk-n'); n.mean = n.querySelector('.tk-m'); if (!B.hard) { n.tabIndex = 0; n.setAttribute('role', 'button'); } }
      const on = B.sel === w.id, name = `${w.w || 'empty hidden word'}${w.h ? ', hidden word' : ''}.`; n.classList.toggle('hid', !!w.h); n.classList.toggle('bad', w.c?.w === 'no'); n.classList.toggle('fixed', !B.hard); n.classList.toggle('cur', on && !B.part); n.classList.toggle('mean', on && B.part === 'mean'); n.classList.toggle('which', on && B.part === 'hid'); n.classList.toggle('lit', k >= a && k <= b);
      n.ar.textContent = w.w || '\u00a0'; n.job.innerHTML = nameHTML(w, true); if (n.mean) { n.mean.disabled = !!w.own; n.mean.innerHTML = meanHTML(w); n.mean.setAttribute('aria-label', `${name} Meaning: ${w.e || 'blank'}`); n.job.setAttribute('aria-label', `${name} Job: ${w.n || 'blank'}`); } else n.setAttribute('aria-label', `${name} ${w.n}`);
      if (stage.children[k] !== n) stage.insertBefore(n, stage.children[k]); });
    B.marks.forEach(m => { let n = B.el[m.id]; const c = m.c || {};
      if (!n) { n = B.el[m.id] = make('div', 'tk-b', '<button type="button" class="tk-n"></button>'); n.job = n.firstChild; n.dataset.id = m.id; stage.insertBefore(n, tieBox); }
      ['ok', 'no'].forEach(k => n.classList.toggle(k, c.m === k)); n.classList.toggle('got', !c.m && !!m.got?.m); n.classList.toggle('cur', B.sel === m.id); n.job.innerHTML = nameHTML(m);
      n.job.setAttribute('aria-label', `Bracket from ${item(m.a).w} to ${item(m.b).w}. ${[m.l, m.t].filter(Boolean).join(', ') || 'No name yet'}${m.to ? '. Hangs on ' + item(m.to).w : ''}`);
      const grips = n.querySelectorAll('.tk-g'); if (B.sel === m.id && B.grips) { if (!grips.length) n.append(make('i', 'tk-g r'), make('i', 'tk-g l')); } else grips.forEach(g => g.remove()); });
    layout();
  }

  /* Where everything goes. Words keep their places whatever is drawn or named, so nothing slides away under the pen.
     Each step is [size of the Arabic, least width of a word's column, space around a word, size of the names]. */
  const STEP = [[40, 108, 30, 14.5], [40, 94, 24, 14], [38, 84, 20, 13.5], [36, 75, 16, 13], [33, 67, 13, 12.5], [30, 60, 11, 12], [28, 54, 9, 11.5], [26, 50, 7, 11], [25, 46, 5, 10.5]];
  const cv = document.createElement('canvas').getContext('2d'), bodyFont = getComputedStyle(document.body).fontFamily;
  const wide = (text, font) => B.wide[font + text] ??= (cv.font = font, cv.measureText(text).width);
  function layout() {
    const W = scroll.clientWidth, H = scroll.clientHeight, tall = full.clientHeight; if (!W) return;
    const side = W < 1000 ? 16 : 34, room = W - side * 2, cap = tall < 420 ? 28 : tall < 640 ? 36 : 40; let fit;      /* little height: smaller letters, but the columns stay as wide as they can so names keep to one line */
    for (const [f0, min, pad, n0] of STEP) { const f = Math.min(f0, cap), nf = cap < 30 ? Math.min(n0, 12) : n0;
      const cw = B.words.map(w => { const g = wide(w.w || 'هُوَ', '40px "Scheherazade New"') * f / 40 * (w.h ? .74 : 1) + (w.h ? 20 : 0) + pad; if (B.hard) return Math.max(g, min);
        const font = `500 ${nf}px ${bodyFont}`; return Math.max(g, Math.min(min, wide(w.n, font) + 18), ...w.n.split(' ').map(p => wide(p, font) + (pad > 10 ? 14 : 6))); });
      fit = {f, nf, cw, sum: cw.reduce((p, q) => p + q, 0)}; if (fit.sum <= room) break; }
    const sw = Math.max(W, fit.sum + side * 2), top = tall > 940 ? 52 : tall > 700 ? 32 : 26; let r = (sw + fit.sum) / 2;
    const cells = fit.cw.map(w => { const c = {r, l: r - w, mid: r - w / 2}; r -= w; return c; });
    stage.style.width = sw + 'px'; stage.style.setProperty('--f', fit.f + 'px'); stage.style.setProperty('--nf', fit.nf + 'px'); stage.style.setProperty('--arrow', (fit.f > 34 ? 24 : 17) + 'px');
    B.words.forEach((w, k) => Object.assign(B.el[w.id].style, {left: cells[k].l + 'px', top: top + 'px', width: fit.cw[k] + 'px'}));
    const mh = B.hard ? Math.max(27, ...B.words.map(w => B.el[w.id].mean.firstChild.offsetHeight + 7)) : 0; stage.style.setProperty('--mh', mh + 'px');      /* the row of meanings above the words */
    /* Inner brackets first: each one hangs under everything it holds. The rows close up as the diagram gets deeper, so the
       words and the bracket being named fit on the screen together, even with the tray of names open. */
    B.tray = Math.max(B.tray || (W < 1000 ? 262 : 215), trayEl.hidden || B.res ? 0 : trayEl.offsetHeight + 10); const open = trayEl.hidden ? 0 : trayEl.offsetHeight + 10, free = H + open - B.tray, order = spans().sort((p, q) => (p.b - p.a) - (q.b - q.a));
    let under, low, marks; for (const [tight, gap, drop] of [[0, 11, 4], [1, 7, 3], [2, 5, 1]]) { stage.dataset.tight = tight;
      under = Math.max(...B.words.map(w => top + B.el[w.id].offsetHeight)); low = B.words.map(() => under); marks = {};
      order.forEach(({m, a, b}) => { const name = B.el[m.id].job, y = Math.max(...low.slice(a, b + 1)) + gap, l = cells[b].l + 5, rr = cells[a].r - 5; name.style.maxWidth = Math.max(rr - l, 104) + 'px';
        const nh = name.offsetHeight; marks[m.id] = {a, b, l, r: rr, top: y, y: y + 9, nw: name.offsetWidth, nh, end: y + 9 + drop + nh}; for (let k = a; k <= b; k++) low[k] = y + 9 + drop + nh; });
      if (Math.max(...low) + 14 <= free) break; }
    Object.entries(marks).forEach(([id, g]) => Object.assign(B.el[id].style, {left: g.l + 'px', top: g.top + 'px', width: g.r - g.l + 'px'}));
    const end = Math.max(...low); stage.style.height = Math.max(H, end + 86) + 'px';
    B.geo = {cells, top, under, marks, end, mean: top + mh, word: top + mh + fit.f * 1.75}; gaps(); ties(); tip();
  }

  /* ---------- what a phrase hangs on (ta’liq): an arrow over the words, from a muta’alliq to its verb or hidden word ---------- */
  const linked = () => spans().filter(q => TK.hangs(q.m.l) && pos(q.m.to) >= 0).map(q => ({...q, to: pos(q.m.to)}));
  /* Every arrow gets its own height, so one that runs over another stays a separate line. The shortest is lowest, and they share
     the space above the words, which never moves the words themselves. `more` = one that is only being tried out. */
  function arcs(more) { const c = B.geo.cells, y = B.geo.top - 1, room = B.geo.top - 12, over = (p, q) => p.l < q.r - 4 && q.l < p.r - 4;
    const all = [...linked(), ...(more ? [more] : [])].map(q => { const x1 = (c[q.a].r + c[q.b].l) / 2, x2 = c[q.to].mid; return {...q, x1, x2, y, l: Math.min(x1, x2), r: Math.max(x1, x2), lane: 0}; }).sort((p, q) => (p.r - p.l) - (q.r - q.l));
    all.forEach((q, i) => all.slice(0, i).forEach(p => { if (over(p, q)) q.lane = Math.max(q.lane, p.lane + 1); })); const lanes = 1 + Math.max(0, ...all.map(q => q.lane));
    /* ends that would land on the same spot stand side by side, in the order that keeps the lines from crossing */
    const ends = all.flatMap(q => [{q, k: 'x1', x: q.x1, left: q.x2 < q.x1}, {q, k: 'x2', x: q.x2, left: q.x1 < q.x2}]), rank = e => e.left ? e.q.r - e.q.l : 1e6 - e.q.r + e.q.l;
    ends.forEach(e => { const near = ends.filter(o => Math.abs(o.x - e.x) < 9).sort((o, n) => rank(o) - rank(n)); e.q[e.k] = e.x + (near.indexOf(e) - (near.length - 1) / 2) * 10; });
    all.forEach((q, i) => { const {x1, x2} = q, h = q.h = Math.min(room * (q.lane + 1) / lanes, Math.max(10 + (q.r - q.l) * .05, ...all.slice(0, i).filter(p => over(p, q)).map(p => p.h + 10)));
      q.at = t => { const u = 1 - t; return [u * u * (1 + 2 * t) * x1 + t * t * (1 + 2 * u) * x2, y - 4 * h * t * u - 5 * t * t * t]; };
      q.svg = `<path class="arc" d="M${x1} ${y}C${x1} ${y - h * 1.33} ${x2} ${y - h * 1.33} ${x2} ${y - 5}"/><path class="tip" d="M${x2 - 4.5} ${y - 7}L${x2} ${y + 1}L${x2 + 4.5} ${y - 7}Z"/>`; });
    return all; }
  function ties() { const m0 = B.part === 'link' && B.hover >= 0 ? item(B.sel) : null;      /* hover = the word the mouse is on while choosing */
    B.geo.arcs = arcs(m0 && {a: pos(m0.a), b: pos(m0.b), to: B.hover});
    tieBox.innerHTML = B.geo.arcs.map(q => { if (!q.m) return `<g class="try">${q.svg}</g>`; const c = q.m.c?.k, marked = c === 'ok' || c === 'no'; return `<g data-id="${q.m.id}" class="${marked ? c : q.m.got?.k ? 'got' : ''}">${q.svg}${marked ? `<text x="${q.x1 + (q.x2 > q.x1 ? -11 : 11)}" y="${q.y}">${c === 'ok' ? '✓' : '✕'}</text>` : ''}</g>`; }).join(''); }
  /* the arrow closest to a point, if one is within `pad`. Measured to the line itself, so a long arrow is as easy to hit as a short one */
  function nearTie(x, y, pad) { let best = null; (B.geo.arcs || []).forEach(q => { if (!q.m) return; let p = q.at(0);
      for (let k = 1; k <= 24; k++) { const n = q.at(k / 24), vx = n[0] - p[0], vy = n[1] - p[1], u = Math.max(0, Math.min(1, ((x - p[0]) * vx + (y - p[1]) * vy) / (vx * vx + vy * vy || 1))), d = Math.hypot(p[0] + vx * u - x, p[1] + vy * u - y); if (d <= pad) { pad = d; best = q.m.id; } p = n; } }); return best; }
  function tie(id) { const m = item(B.sel), k = pos(id); if (!m || k < 0) return; if (k >= pos(m.a) && k <= pos(m.b)) { say('It hangs on a word outside itself.'); return; } remember(); empty(m, 'k'); m.to = id; changed(''); }

  /* ---------- the pen ---------- */
  let S = null, P = null, penAt = 0; const hands = new Map();   /* S = the stroke being made, P = two fingers moving the board, hands = fingers on the glass */
  const pathOf = pts => { if (pts.length < 3) return 'M' + pts.map(p => p.join(' ')).join('L'); let d = `M${pts[0][0]} ${pts[0][1]}`; for (let k = 1; k < pts.length - 1; k++) d += `Q${pts[k][0]} ${pts[k][1]} ${(pts[k][0] + pts[k + 1][0]) / 2} ${(pts[k][1] + pts[k + 1][1]) / 2}`; return d + `L${pts.at(-1)[0]} ${pts.at(-1)[1]}`; };
  const ink = cls => { const p = document.createElementNS('http://www.w3.org/2000/svg', 'path'); if (cls) p.setAttribute('class', cls); inkBox.appendChild(p); return p; };
  const fade = p => { if (!p) return; if (still) { p.remove(); return; } p.classList.add('fade'); setTimeout(() => p.remove(), 300); };
  const spot = e => { const r = stage.getBoundingClientRect(); return [Math.round((e.clientX - r.left) * 10) / 10, Math.round((e.clientY - r.top) * 10) / 10]; };
  function wire() {
    stage.addEventListener('pointerdown', down); stage.addEventListener('pointermove', move); stage.addEventListener('pointerup', up); stage.addEventListener('pointercancel', cancel);
    stage.addEventListener('touchmove', e => e.preventDefault(), {passive: false});   /* on an iPad this also stops Scribble from taking the Pencil's strokes */
    scroll.addEventListener('scroll', () => { const t = stage.querySelector('.tk-tip'); if (t) t.style.left = scroll.scrollLeft + 'px'; });
    stage.addEventListener('mousedown', e => e.preventDefault());      /* after a tap the browser also sends a mouse press, which would take the focus out of the text box and shut an iPad's keyboard */
    stage.addEventListener('contextmenu', e => e.preventDefault()); stage.addEventListener('keydown', stageKeys);
    stage.addEventListener('click', e => { if (e.detail) return; const o = e.target.closest('[data-id]'); if (o) { B.keys = true; if (B.part === 'link' && pos(o.dataset.id) >= 0) tie(o.dataset.id); else pickUp(o.dataset.id, e.target.closest('.tk-m') ? 'mean' : ''); } });   /* a press from the keyboard: the pen handles its own taps */
    bar.addEventListener('click', barClick); trayEl.addEventListener('click', trayClick); trayEl.addEventListener('mousedown', e => { if (e.target.closest('button')) e.preventDefault(); });
  }
  function down(e) {
    if (e.button > 0 && e.button !== 5) return; const touch = e.pointerType === 'touch', pen = e.pointerType === 'pen'; if (pen) penAt = Date.now();
    try { stage.setPointerCapture(e.pointerId); } catch (x) {}      /* the board itself holds every finger, so no lift is missed when a name is redrawn */
    if (touch) { if (e.isPrimary) { hands.clear(); P = null; } hands.set(e.pointerId, [e.clientX, e.clientY]); if (S?.pen) return; if (hands.size === 2) { drop(); P = {x: scroll.scrollLeft, y: scroll.scrollTop, at: middle()}; return; } if (hands.size > 2) return; }
    if (S || P) return;
    keepTyped(); const [x, y] = spot(e), grip = e.target.closest('.tk-g');
    S = {id: e.pointerId, touch, pen, mouse: !touch && !pen, pts: [[x, y]], x0: x, x1: x, y0: y, y1: y, cx: e.clientX, cy: e.clientY, from: [scroll.scrollLeft + e.clientX, scroll.scrollTop + e.clientY]};
    B.keys = S.mouse; S.kind = grip ? 'grip' : B.tool === 'erase' || (e.buttons & 32) ? 'rub' : B.tool === 'gap' ? 'tap' : touch && Date.now() - penAt < 8000 ? 'hand' : 'ink';   /* with a Pencil in use, a finger moves the board or taps */
    if (S.kind === 'ink') { S.path = ink(); if (tick) { clearTimeout(tick.t); S.with = tick; tick = null; } tip(); if (scroll.scrollWidth > scroll.clientWidth + 2) { S.sx = e.clientX; S.hold = edge(e.clientX); requestAnimationFrame(nudge); } }
    if (S.kind === 'grip') { S.m = B.marks.find(m => m.id === B.sel); S.right = grip.classList.contains('r'); }
    if (S.kind === 'rub') { S.hit = new Set(); rub(x, y); }
  }
  const middle = () => { const v = [...hands.values()]; return [(v[0][0] + v[1][0]) / 2, (v[0][1] + v[1][1]) / 2]; };
  function move(e) {
    if (!S && !P && B.part === 'link' && e.pointerType === 'mouse') { const [x, y] = spot(e), m = item(B.sel), a = pos(m.a), b = pos(m.b), k = y < B.geo.under + 8 ? cellAt(x) : -1, on = k < 0 || (k >= a && k <= b) ? -1 : k; if (on !== B.hover) { B.hover = on; ties(); } return; }      /* choosing what a phrase hangs on: the arrow follows the mouse */
    if (hands.has(e.pointerId)) hands.set(e.pointerId, [e.clientX, e.clientY]);
    if (P) { if (hands.size >= 2) { const m = middle(); scroll.scrollLeft = P.x - m[0] + P.at[0]; scroll.scrollTop = P.y - m[1] + P.at[1]; } return; }
    if (S && e.pointerId === S.id) follow(e); }
  function follow(e) { const more = e.getCoalescedEvents ? e.getCoalescedEvents() : []; (more.length ? more : [e]).forEach(v => addPoint(...spot(v))); S.cx = e.clientX; S.cy = e.clientY; if (S.pen) penAt = Date.now();
    const far = Math.hypot(S.x1 - S.x0, S.y1 - S.y0); S.moved ||= far > (S.mouse ? 4 : 10);
    if (S.kind === 'ink') { S.path.setAttribute('d', pathOf(S.pts)); preview(S.moved ? S : null); }
    else if (S.kind === 'grip') { S.span = stretch(S); light(S.span); const c = B.geo.cells, n = B.el[S.m.id]; n.style.transition = 'none'; n.style.left = c[S.span.b].l + 5 + 'px'; n.style.width = c[S.span.a].r - c[S.span.b].l - 10 + 'px'; }
    else if (S.kind === 'hand' && S.moved) { scroll.scrollLeft = S.from[0] - e.clientX; scroll.scrollTop = S.from[1] - e.clientY; }
  }
  function addPoint(x, y) { const [px, py] = S.pts.at(-1), d = Math.hypot(x - px, y - py); if (d < 1) return;
    if (S.kind === 'rub') for (let k = 6; k < d; k += 6) rub(px + (x - px) * k / d, py + (y - py) * k / d);
    S.pts.push([x, y]); S.x0 = Math.min(S.x0, x); S.x1 = Math.max(S.x1, x); S.y0 = Math.min(S.y0, y); S.y1 = Math.max(S.y1, y); if (S.kind === 'rub') rub(x, y); }
  /* A long sentence on a small screen: holding the pen near the edge moves the board along. A line that only starts there (hold) does
     not, or the words would slide away under it: the pen has to come back to the edge first, or push on towards it. */
  const edge = x => { const r = scroll.getBoundingClientRect(); return x < r.left + 34 ? -1 : x > r.right - 34 ? 1 : 0; };
  function nudge() { if (!S || S.kind !== 'ink') return; const v = edge(S.cx); if (v !== S.hold || (S.cx - S.sx) * v > 8) S.hold = 0;
    if (v && S.moved && !S.hold) { const was = scroll.scrollLeft; scroll.scrollLeft += v * 7; if (scroll.scrollLeft !== was) { addPoint(...spot({clientX: S.cx, clientY: S.cy})); S.path.setAttribute('d', pathOf(S.pts)); preview(S); } } requestAnimationFrame(nudge); }
  function drop() { if (S) { fade(S.path); fade(S.with?.path); S = null; preview(null); paint(); } }
  function cancel(e) { hands.delete(e.pointerId); if (hands.size < 2) P = null; if (S && S.id === e.pointerId) drop(); }
  function up(e) {
    hands.delete(e.pointerId); if (P) { if (!hands.size) P = null; return; } if (!S || e.pointerId !== S.id) return;
    if (e.clientX || e.clientY) follow(e);      /* a busy browser can leave out the last movements, so where the pen was lifted counts too */
    const s = S; if (s.kind === 'rub' && !s.hit.size && !s.moved && !s.mouse) rub(...s.pts[0], true); S = null; preview(null);      /* true = a finger tap that just missed takes the nearest thing */
    if (s.kind === 'rub') { wipe(s.hit); return; }
    if (s.kind === 'grip') { B.el[s.m.id].style.transition = ''; if (s.span) resize(s); else paint(); return; }
    if (!s.moved) { s.path?.remove(); fade(s.with?.path); tap(s); return; } if (s.kind === 'ink') stroke(s);
  }

  /* Which words a line passes under (their middles). Brackets that are already there have their say: `fit` is the nearest
     stretch that overlaps none of them, or null when there is none, and `cut` is the brackets the line itself would cut across. */
  const cutBy = (a, b) => spans().filter(q => (a < q.a && q.a <= b && b < q.b) || (q.a < a && a <= q.b && q.b < b));
  function reach(s) { const c = B.geo.cells, x0 = Math.min(s.x0, ...(s.with ? [s.with.x0] : [])), x1 = Math.max(s.x1, ...(s.with ? [s.with.x1] : [])), y = (s.y0 + s.y1) / 2;
    const got = c.map((q, k) => k).filter(k => { const give = (c[k].r - c[k].l) * .07; return c[k].mid > x0 - give && c[k].mid < x1 + give; }); if (!got.length) return null;
    const a = got[0], b = got.at(-1), p = TK.nest(a, b, spans().map(({m, a, b}) => ({a, b, over: y < B.geo.marks[m.id].y - 4}))); return {a, b, fit: p && p.b > p.a ? p : null, cut: cutBy(a, b)}; }
  function preview(s) { const p = s ? reach(s) : null; light(p && (p.fit || p)); clash(p && !p.fit ? p.cut : []); }
  const clash = list => { const on = new Set(list.map(q => q.m.id)); B.marks.forEach(m => B.el[m.id]?.classList.toggle('clash', on.has(m.id))); };
  function light(p) { stage.classList.toggle('pick', !!p); B.words.forEach((w, k) => B.el[w.id]?.classList.toggle('lit', !!p && k >= p.a && k <= p.b)); }

  let tick = null;      /* a short upright line, held for a moment in case it is the first side of a bracket drawn in pieces. The next stroke takes it along as `with` */
  function stroke(s) {
    const w = s.x1 - s.x0, h = s.y1 - s.y0, x = (s.x0 + s.x1) / 2, now = Date.now(), c = B.geo.cells, [ex, ey] = s.pts.at(-1), end = cellAt(ex), start = cellAt(s.pts[0][0]);
    /* from a muta’alliq up to another word: that is what it hangs on */
    if (end >= 0 && start >= 0 && ey < B.geo.word + 4) { const q = spans().filter(q => TK.hangs(q.m.l) && start >= q.a && start <= q.b && (end < q.a || end > q.b)).sort((p, q) => (p.b - p.a) - (q.b - q.a))[0]; if (q) { fade(s.path); fade(s.with?.path); B.sel = q.m.id; tie(B.words[end].id); return; } }
    if (w < 26 && h > w * 1.2) {
      const fresh = B.marks.find(m => m.id === B.lastDrawn), g = fresh && B.geo.marks[fresh.id]; if (g && now - B.drawnAt < 3000 && Math.min(Math.abs(x - g.l), Math.abs(x - g.r)) < 30) { fade(s.path); return; }     /* its last side */
      const k = c.findIndex(q => x <= q.r && x >= q.l); if (B.hard && k >= 0 && s.y0 < B.geo.under + 6 && Math.abs(x - c[k].mid) < (c[k].r - c[k].l) * .27) { fade(s.path); pickUp(B.words[k].id); return; }    /* an arrow from a word to its name */
      fade(s.with?.path); const mine = tick = {x0: Math.min(s.x0, s.with?.x0 ?? s.x0), x1: Math.max(s.x1, s.with?.x1 ?? s.x1), path: s.path}; mine.t = setTimeout(() => { fade(mine.path); if (tick === mine) tick = null; }, 1800); return;
    }
    fade(s.with?.path);
    const r = reach(s), p = r?.fit; if (!r || r.a === r.b) { fade(s.path); paint(); if (w > 24) { say(!r ? 'Draw the line under two words or more.' : B.hard ? 'A bracket joins two words or more. Is a word hidden here? Add it with “Hidden word”.' : 'A bracket joins two words or more.'); if (r && B.hard) nudgeGap(); } return; }
    const mine = {a: B.words[r.a].id, b: B.words[r.b].id, cut: r.cut.map(q => q.m.id)};
    if (!p) { fade(s.path); paint(); clash(r.cut); say(`Two brackets can’t overlap. The ${r.cut.length === 1 ? 'one in red is' : r.cut.length + ' in red are'} in the way.`, mine); return; }
    const twin = spans().find(q => q.a === p.a && q.b === p.b); if (twin) { fade(s.path); pickUp(twin.m.id); say('These words already have a bracket. You can give it a second name.'); return; }
    remember(); const m = {id: 'm' + ++B.seq, a: B.words[p.a].id, b: B.words[p.b].id, l: '', t: ''}; B.marks.push(m); B.lastDrawn = m.id; B.drawnAt = now; changed(m.id); B.el[m.id].classList.add('new'); settle(s, m);
    if (p.a !== r.a || p.b !== r.b) say(p.a <= r.a && p.b >= r.b ? 'Brackets can’t overlap, so it took in the whole one beside it.' : 'Brackets can’t overlap, so it stopped at the next one.', {...mine, made: m.id});
  }
  /* "Replace them": the brackets in the way go, and the line stays as it was drawn */
  function replaceThem() { const f = B.offer; if (!f) return; remember(); B.marks = B.marks.filter(m => m.id !== f.made && !f.cut.includes(m.id)); const m = {id: 'm' + ++B.seq, a: f.a, b: f.b, l: '', t: ''}; B.marks.push(m); changed(m.id); B.el[m.id].classList.add('new'); }
  function nudgeGap() { const b = bar.querySelector('[data-tk="gap"]'); if (!b) return; b.classList.remove('nudge'); void b.offsetWidth; b.classList.add('nudge'); }
  /* the rough line slides into the straight bracket */
  function evenly(pts, n) { const len = [0]; for (let k = 1; k < pts.length; k++) len.push(len[k - 1] + Math.hypot(pts[k][0] - pts[k - 1][0], pts[k][1] - pts[k - 1][1])); const out = []; let k = 1;
    for (let i = 0; i < n; i++) { const d = len.at(-1) * i / (n - 1); while (k < pts.length - 1 && len[k] < d) k++; const q = (d - len[k - 1]) / (len[k] - len[k - 1] || 1); out.push([pts[k - 1][0] + (pts[k][0] - pts[k - 1][0]) * q, pts[k - 1][1] + (pts[k][1] - pts[k - 1][1]) * q]); } return out; }
  function straight(g, right, n) { const [p, q] = right ? [g.r, g.l] : [g.l, g.r], top = g.y - 8, out = []; for (let k = 0; k < n; k++) out.push(k < 3 ? [p, top + 8 * k / 3] : k > n - 4 ? [q, g.y - 8 * (k - n + 4) / 3] : [p + (q - p) * (k - 3) / (n - 7), g.y]); return out; }
  const blend = (a, b, e) => a.map((p, k) => [p[0] + (b[k][0] - p[0]) * e, p[1] + (b[k][1] - p[1]) * e]), ease = p => 1 - Math.pow(1 - p, 3), poly = pts => 'M' + pts.map(p => p[0].toFixed(1) + ' ' + p[1].toFixed(1)).join('L');
  function settle(s, m) { if (still) { s.path.remove(); return; } const n = B.el[m.id], from = evenly(s.pts, 48), to = straight(B.geo.marks[m.id], from[0][0] > from.at(-1)[0], 48); let t0 = 0; n.classList.add('wait');
    requestAnimationFrame(function step(t) { t0 ||= t; const e = ease(Math.min(1, (t - t0) / 270)); s.path.setAttribute('d', poly(blend(from, to, e))); s.path.style.strokeWidth = 3.2 - 1.7 * e; if (e < 1 && s.path.isConnected) requestAnimationFrame(step); else { s.path.remove(); n.classList.remove('wait'); } }); }

  /* pulling one end of a bracket */
  function stretch(s) { const c = B.geo.cells, x = s.pts.at(-1)[0], g = B.geo.marks[s.m.id]; let {a, b} = g;
    if (s.right) { a = c.findIndex(q => q.mid <= x + 4); if (a < 0) a = c.length - 1; a = Math.min(a, b - 1); } else { b = c.findLastIndex ? c.findLastIndex(q => q.mid >= x - 4) : c.reduce((o, q, k) => q.mid >= x - 4 ? k : o, -1); b = Math.max(b, a + 1); } return {a, b}; }
  function resize(s) { const y = B.geo.marks[s.m.id].y, p = TK.nest(s.span.a, s.span.b, spans().filter(q => q.m !== s.m).map(({m, a, b}) => ({a, b, over: y < B.geo.marks[m.id].y - 4})));
    if (!p || p.a === p.b || spans().some(q => q.m !== s.m && q.a === p.a && q.b === p.b)) { say('It can’t stop there. Another bracket is in the way.'); paint(); return; }
    if (B.words[p.a].id === s.m.a && B.words[p.b].id === s.m.b) { paint(); return; } remember(); s.m.a = B.words[p.a].id; s.m.b = B.words[p.b].id; if (pos(s.m.to) >= p.a && pos(s.m.to) <= p.b) empty(s.m, 'k'); delete s.m.c; if (s.m.got) delete s.m.got.m; changed(s.m.id); }

  /* ---------- taps ---------- */
  function hitMark(x, y, pad) { let best = null, near = 1e9; Object.entries(B.geo.marks).forEach(([id, g]) => { const mid = (g.l + g.r) / 2, inName = Math.abs(x - mid) <= g.nw / 2 + pad * .6 && y >= g.y + 1 && y <= g.end + pad * .4, d = inName ? 0 : x >= g.l - pad && x <= g.r + pad ? Math.abs(y - g.y) : 1e9; if (d <= pad && d < near) { near = d; best = id; } }); return best; }
  const cellAt = x => B.geo.cells.findIndex(c => x <= c.r && x >= c.l);
  function tap(s) { const [x, y] = s.pts[0];
    if (B.tool === 'gap') { addHidden(x); return; }
    if (B.part === 'link' && y < B.geo.under + 8 && cellAt(x) >= 0) { tie(B.words[cellAt(x)].id); return; }
    const t = y < B.geo.top + 2 && nearTie(x, y, s.mouse ? 10 : 22); if (t) { pickUp(t, 'link'); return; }
    const m = hitMark(x, y, s.mouse ? 9 : 15); if (m) { pickUp(m, item(m).c?.k === 'todo' ? 'link' : '', true); return; }
    const k = cellAt(x); if (k < 0 || y > B.geo.under + 10 || y < B.geo.top - 8) { pickUp(''); return; }
    const w = B.words[k]; if (!B.hard) { pickUp(''); say('The words are named for you. Draw a line under words that go together.'); return; }
    /* above the word is its meaning and below it is its job. The word itself opens whichever is still blank. */
    pickUp(w.id, w.own ? (y < B.geo.word + 6 || !w.w ? 'hid' : '') : y < B.geo.mean + 4 || (y < B.geo.word && !w.e) ? 'mean' : ''); }

  /* ---------- the rubber: tap or swipe, and everything it touches goes ---------- */
  /* What is under it: k: an arrow, e: a meaning, n: a word's name, or a bracket or hidden word. `wide` looks a little further around */
  function touching(x, y, wide) { const g = B.geo, t = nearTie(x, y, wide ? 22 : 10); if (t && y < g.top + 2) return 'k:' + t;
    const m = hitMark(x, y, wide ? 18 : 11), w = B.hard && y >= g.top - (wide ? 14 : 0) && y <= g.under + 4 && B.words[cellAt(x)]; if (m) return m;
    if (w) { if (w.own && y > g.mean && y < g.word + 4) return w.id; if (w.e && y < g.mean + 2) return 'e:' + w.id; if (w.n && y > g.word) return 'n:' + w.id; }
    return t ? 'k:' + t : ''; }
  function rub(x, y, wide) { const id = touching(x, y, wide); if (!id) return; S.hit.add(id); const of = id.slice(2); (id[1] !== ':' ? B.el[id] : id[0] === 'k' ? tieBox.querySelector(`[data-id="${of}"]`) : B.el[of][id[0] === 'e' ? 'mean' : 'job'])?.classList.add('gone'); }
  const empty = (o, k) => { if (k === 'k') delete o.to; else o[k] = ''; if (o.c) delete o.c[k]; if (o.got) delete o.got[k]; if (k === 'e') delete o.mine; };
  function wipe(hit) { if (!hit.size) return; remember(); hit.forEach(id => { if (id[1] === ':') { const w = item(id.slice(2)); if (w) empty(w, id[0]); } else remove(id); }); stage.querySelectorAll('.gone').forEach(n => n.classList.remove('gone')); changed(''); }
  function remove(id) { const k = pos(id); if (k < 0) { B.marks = B.marks.filter(m => m.id !== id); return; }
    /* a hidden word goes, and brackets that began or ended on it close up. One left with a single word goes too. */
    B.marks.forEach(m => { if (m.a === id) m.a = B.words[k + 1]?.id; if (m.b === id) m.b = B.words[k - 1]?.id; if (m.to === id) empty(m, 'k'); }); B.words.splice(k, 1);
    B.marks = B.marks.filter((m, i, all) => pos(m.a) >= 0 && pos(m.b) > pos(m.a) && all.findIndex(o => o.a === m.a && o.b === m.b) === i); }

  /* ---------- hidden words (Hard) ---------- */
  function gaps() { stage.querySelectorAll('.tk-gap').forEach(n => n.remove()); if (B.tool !== 'gap') return; const c = B.geo.cells, y = B.geo.word + 15; [c[0].r, ...c.map(q => q.l)].forEach(x => { const n = make('i', 'tk-gap', '+'); n.style.left = x + 'px'; n.style.top = y + 'px'; stage.insertBefore(n, inkBox); }); }
  const PRONOUN = new Set(['هو', 'هي', 'هما', 'هم', 'هن', 'انت', 'انتما', 'انتم', 'انتن', 'انا', 'نحن']);
  function addHidden(x) { const c = B.geo.cells, edges = [c[0].r, ...c.map(q => q.l)], g = edges.reduce((o, q, k) => Math.abs(q - x) < Math.abs(edges[o] - x) ? k : o, 0);
    remember(); const w = {id: 'h' + ++B.seq, w: '', h: true, own: true, n: '', e: ''}, before = B.words[g - 1]?.id, after = B.words[g]?.id; B.words.splice(g, 0, w);
    /* it joins every bracket that ends on the word before it: a hidden doer belongs with its verb. fitHidden() may take it back out */
    const need = B.wants && item(B.wants); if (need) { empty(need, 'k'); need.to = w.id; }
    B.marks.forEach(m => { if (m === need) return; if (before && m.b === before) m.b = w.id; if (!before && m.a === after && m.b === B.words.at(-1).id) m.a = w.id; }); w.after = before; setTool('draw'); changed(w.id, 'hid'); }
  /* a hidden word that is not a pronoun (mawjud) is what the phrase before it hangs on, so it stays out of that phrase's own bracket */
  function fitHidden(w) { if (PRONOUN.has(TK.bare(w.w)) || !w.after) return; const m = spans().filter(q => q.m.b === w.id && !(q.a === 0 && q.b === B.words.length - 1)).sort((p, q) => (p.b - p.a) - (q.b - q.a))[0]; if (m && m.b - m.a > 1) m.m.b = w.after; }

  /* ---------- undo, and what happens after every change ---------- */
  const shot = () => JSON.stringify({words: B.words, marks: B.marks});
  function remember() { B.past.push(shot()); if (B.past.length > 200) B.past.shift(); B.next = []; }
  function step(from, to) { if (!from.length) return; B.typed = ''; to.push(shot()); Object.assign(B, JSON.parse(from.pop())); B.res = null; changed(''); }
  function changed(sel, part) { B.sel = sel || ''; B.part = part || ''; B.typed = ''; B.grips = false; B.res = null; hush(); save(); paint(); tray(); tools(); reveal(B.sel); }
  /* bring what is being named into view: down for a deep bracket (but no further than it needs, so the words stay in sight), sideways for a word on a small screen */
  function reveal(id, upDown) { const g = B.geo.marks[id], c = B.geo.cells[pos(id)], W = scroll.clientWidth, x = scroll.scrollLeft, go = to => scroll.scrollTo({...to, behavior: still ? 'auto' : 'smooth'}); if (g) go({top: Math.max(0, g.end + 6 - scroll.clientHeight)}); else if (upDown) go({top: 0});
    else if (c && c.l < x + 10) go({left: c.r - W + 60, top: 0}); else if (c && c.r > x + W - 10) go({left: c.l - 60, top: 0}); }
  let sayT = 0; function say(t, offer) { clearTimeout(sayT); B.offer = offer || null; sayEl.textContent = t; if (offer) { const b = make('button', '', offer.cut.length === 1 ? 'Replace it' : 'Replace them'); b.type = 'button'; b.dataset.tk = 'replace'; sayEl.append(b); } if (t) sayT = setTimeout(hush, offer ? 15000 : 6000); }
  function hush() { clearTimeout(sayT); if (!B) return; if (B.offer) { B.offer = null; clash([]); } sayEl.textContent = B.tool === 'erase' ? 'Tap or swipe over anything to remove it.' : B.tool === 'gap' ? 'Tap the gap where the hidden word goes.' : ''; }
  function tools() { bar.querySelectorAll('[data-tool]').forEach(b => b.setAttribute('aria-pressed', b.dataset.tool === B.tool)); const at = k => bar.querySelector(`[data-tk="${k}"]`); at('undo').disabled = !B.past.length; at('redo').disabled = !B.next.length;
    at('gap')?.setAttribute('aria-pressed', B.tool === 'gap'); const any = B.marks.length || B.words.some(touched); at('clear').hidden = B.tool !== 'erase' || !any;
    const named = B.marks.every(m => m.l || m.t) && (!B.hard || B.words.every(w => (w.n || skip(w)) && (w.e || plain(w)))); at('check').classList.toggle('ready', !B.res && named && B.marks.some(whole)); }
  function setTool(t) { B.tool = t; if (t !== 'gap') B.wants = ''; if (t !== 'draw') { keepTyped(); B.sel = ''; B.res = null; paint(); tray(); } else { stage.dataset.tool = t; gaps(); } tools(); hush(); tip(); }
  function barClick(e) { const t = e.target.closest('[data-tool]'), b = e.target.closest('[data-tk]'); if (t) { setTool(t.dataset.tool); return; } if (!b) return; const k = b.dataset.tk;
    if (k === 'undo') { keepTyped(); step(B.past, B.next); } else if (k === 'redo') step(B.next, B.past); else if (k === 'gap') setTool(B.tool === 'gap' ? 'draw' : 'gap'); else if (k === 'check') check(); else if (k === 'replace') replaceThem();
    else if (k === 'clear') { remember(); B.marks = []; if (B.hard) { B.words = B.words.filter(w => !w.own); B.words.forEach(w => { empty(w, 'n'); empty(w, 'e'); }); } setTool('draw'); changed(''); say('Cleared. Undo brings it back.'); } }

  /* ---------- the tray: naming a word or a bracket ---------- */
  function pickUp(id, part, grips) { if (!id && !B.sel && !B.res) return; B.sel = id; B.part = part || ''; B.typed = ''; B.res = null; B.grips = !!grips; hush(); paint(); tray(); reveal(id); }
  const chip = (x, on, best) => `<button type="button" class="tk-c${x.kind === 'type' ? ' t' : x.kind === 'hid' ? ' ar' : ''}${best ? ' best' : ''}" data-term="${esc(x.t)}" data-kind="${x.kind}" aria-pressed="${!!on}"${x.kind === 'hid' ? ' lang="ar" dir="rtl"' : ''}>${esc(x.t)}</button>`;
  function tray() {
    const o = B.sel && item(B.sel); if (B.res) { result(); return; } if (!o) { trayEl.hidden = true; trayEl.innerHTML = ''; return; }
    const word = pos(o.id) >= 0, hid = B.part === 'hid', mean = B.part === 'mean', has = word ? o.n : o.l || o.t, card = mean && inAnswer(o).card, wrong = mean && o.c?.e === 'no', link = B.part === 'link', small = getComputedStyle(trayEl).paddingLeft === '10px';
    const ask = link ? 'What does this phrase hang on? Tap the word.' : wrong ? `Word card: ${card.en.replace(/;/g, ',')}` : mean ? 'What does it mean?' : hid ? 'Which word is hidden here?' : word ? 'What is its job?' : whole(o) ? 'What kind of sentence is this?' : !has ? 'What is this bracket?' : o.l && o.t ? 'Named' : o.l ? 'Is it a sentence too?' : 'Does it have a job too?';
    let box = trayEl.querySelector('input'); if (!box) { trayEl.innerHTML = '<form class="tk-head" novalidate><span class="tk-ask"></span><input type="text" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false"><span class="tk-acts"></span></form><div class="tk-set"></div>'; box = trayEl.querySelector('input');
      box.addEventListener('input', () => { B.typed = box.value; mirror(); chips(); }); trayEl.querySelector('form').addEventListener('submit', enter); }
    trayEl.querySelector('.tk-ask').innerHTML = `${word && !hid ? `<span class="ar" lang="ar" dir="rtl">${esc(o.w || '…')}</span>` : ''}${esc(ask)}`; box.value = ''; box.placeholder = small ? ask : mean ? (wrong ? 'Write it again' : 'Write it in English') : hid ? 'Tap one, or type it' : 'Tap a name, or type it'; box.setAttribute('aria-label', ask); const hint = mean ? 'next' : 'done'; if (box.enterKeyHint !== hint) box.enterKeyHint = hint;
    trayEl.classList.toggle('linking', link); const phrase = !word && TK.hangs(o.l), btn = (k, t) => `<button type="button" class="tk-btn sm" data-tk="${k}">${t}</button>`;
    trayEl.querySelector('.tk-acts').innerHTML = (link ? (B.hard ? btn('unwritten', 'It isn’t written') : '') : wrong ? btn('gloss', 'Use the card') + btn('mine', 'Mine means the same') : mean ? (o.e ? '' : btn('gloss', 'Show me')) : !word || o.own ? `${phrase ? btn('link', o.to ? `Hangs on <span class="ar" lang="ar" dir="rtl">${esc(item(o.to).w || '…')}</span>` : 'What does it hang on?') : ''}<button type="button" class="tk-btn sm" data-tk="remove" aria-label="Remove ${word ? 'word' : 'bracket'}">${ICON.bin}<span class="tk-lb">Remove ${word ? 'word' : 'bracket'}</span></button>` : has ? btn('noname', 'Clear name') : '') + btn('done', link ? 'Skip' : 'Done');
    trayEl.hidden = false; chips(); const inBox = document.activeElement === box, want = B.keys || mean || B.entered; if (want && !inBox) box.focus({preventScroll: true}); else if (!want && inBox) box.blur(); B.entered = false;      /* never focus a box that already has it: an iPad would restart its keyboard and drop keys typed meanwhile */      /* a meaning can only be typed, so the keyboard comes up by itself. For a name there are buttons to tap. */
  }
  /* Enter. This waits for the form to be sent instead of watching the key: an iPad can report the Enter key before the last letter has reached the box. */
  function enter(e) { e.preventDefault(); const text = trayEl.querySelector('input').value.trim(), o = item(B.sel), best = trayEl.querySelector('.tk-c.best'); B.entered = true;
    if (!text) { const next = B.part === 'mean' ? following(o, 'e') : ''; pickUp(next, next && 'mean'); return; }      /* Enter on an empty meaning goes on to the next word */
    best ? give(best.dataset.term, best.dataset.kind) : give(text, kinds()[0]); }
  const whole = m => pos(m.a) === 0 && pos(m.b) === B.words.length - 1;     /* the bracket round the whole sentence: it has a type, and hardly ever a job */
  const kinds = () => B.part ? [B.part] : pos(B.sel) >= 0 ? ['word'] : whole(item(B.sel)) ? ['type', 'job'] : ['job', 'type'];
  function chips() { const o = item(B.sel), ks = kinds(), has = k => k === 'word' ? o.n : k === 'job' ? o.l : k === 'type' ? o.t : o.w, set = trayEl.querySelector('.tk-set'), typed = B.typed.trim(), at = set.querySelector('.tk-chips')?.scrollTop || 0; if (ks[0] === 'mean' || ks[0] === 'link') { set.innerHTML = ''; return; }
    if (typed) { const list = find(typed, ks[0] === 'word' ? ['word', 'job'] : ks).slice(0, 14), exact = list[0] && list[0].f === TK.fold(typed); set.innerHTML = `<div class="tk-chips">${list.map((x, k) => chip({...x, kind: ks.includes(x.kind) ? x.kind : ks[0]}, false, !k)).join('')}${exact ? '' : `<button type="button" class="tk-c${list.length ? '' : ' best'}" data-term="${esc(typed)}" data-kind="${ks[0]}">Use “${esc(typed)}”</button>`}</div>`; return; }
    const alone = ks[0] === 'type' && !B.more && !o.l, more = '<button type="button" class="tk-c more" data-tk="more">More</button>', row = k => { const all = TERM[k].filter(x => B.more || x.top); return `<div class="tk-chips">${all.map(x => chip(x, k === 'hid' ? has(k) === x.t : TK.fold(has(k)) === x.f)).join('')}${alone || (!B.more && k !== 'type' && k !== 'hid' && TERM[k].some(x => !x.top)) ? more : ''}</div>`; };
    set.innerHTML = alone || ks.length < 2 ? row(ks[0]) : `<b>Its job</b>${row('job')}<b>Sentence type</b>${row('type')}`; if (at) set.querySelector('.tk-chips').scrollTop = at; }
  function mirror() { const o = item(B.sel), n = B.el[B.sel]; if (!n || B.part === 'link') return; if (B.part === 'hid') n.ar.textContent = B.typed || o.w || '\u00a0'; else if (B.part === 'mean') n.mean.innerHTML = meanHTML(o); else n.job.innerHTML = nameHTML(o, pos(o.id) >= 0); }
  function trayClick(e) { const c = e.target.closest('[data-term]'), b = e.target.closest('[data-tk]'); if (c) { give(c.dataset.term, c.dataset.kind); return; } if (!b) return; const k = b.dataset.tk, o = item(B.sel);
    if (k === 'done') { keepTyped(); pickUp(''); } else if (k === 'more') { B.more = true; chips(); } else if (k === 'remove') { remember(); remove(B.sel); changed(''); } else if (k === 'noname') { remember(); empty(o, 'n'); changed(o.id); }
    else if (k === 'link') pickUp(o.id, 'link'); else if (k === 'unwritten') { const id = o.id; setTool('gap'); B.wants = id; }
    else if (k === 'gloss') { const a = inAnswer(o); B.entered = true; give(TK.gloss(a.card, a.l), 'mean', true); } else if (k === 'mine') { remember(); o.mine = 1; o.c.e = 'ok'; const next = following(o, 'e'); B.entered = true; changed(next, next && 'mean'); }
    else if (k === 'one') one(); else if (k === 'answer') put('answer'); else if (k === 'next') $('#fnext').click(); else if (k === 'close') { B.res = null; tray(); } }
  const KEY = {word: 'n', job: 'l', type: 't', mean: 'e'};
  function setName(o, name, kind) { const k = KEY[kind], was = o[k]; empty(o, k); o[k] = was === name && kind !== 'mean' ? '' : name; if (kind === 'job' && !TK.hangs(o.l)) empty(o, 'k'); }      /* tapping a name that is already on takes it off */
  function give(name, kind, shown) { const o = item(B.sel); if (!o) return; remember();
    if (kind === 'mean') { setName(o, name, kind); if (shown) o.got = {...o.got, e: 1}; const next = following(o, 'e'); changed(next, next && 'mean'); return; }
    if (kind === 'hid') { o.w = name; delete o.c; fitHidden(o); changed(o.id); return; }
    setName(o, name, kind); if (kind === 'job' && TK.hangs(o.l) && !o.to) { changed(o.id, 'link'); return; }      /* a muta’alliq always hangs on something, so that is the next question */
    if (kind !== 'word') { changed((o.l || whole(o)) && o.t ? '' : o.id); return; } changed(o.n ? following(o, 'n') : o.id); }
  /* typing something and then going back to the board keeps what was typed */
  function keepTyped() { if (!B?.sel || !B.typed.trim()) return; const o = item(B.sel), ks = kinds(), hit = ks[0] === 'mean' ? null : find(B.typed, ks)[0], known = hit && hit.f === TK.fold(B.typed); remember(); const name = known ? hit.t : B.typed.trim(), kind = known ? hit.kind : ks[0];
    if (kind === 'hid') { o.w = name; fitHidden(o); } else if (o[KEY[kind]] !== name) setName(o, name, kind); B.typed = ''; save(); }
  /* After filling in one word the next blank one is picked up. Waw and fa are passed over when naming jobs (class does not label
     them), and names of people when writing meanings. */
  const skip = w => !w.own && TK.blankOK(inAnswer(w).l), plain = w => w.own || inAnswer(w).card?.k === 'name';
  function following(w, key) { const n = B.words.length, k = pos(w.id); for (let j = 1; j < n; j++) { const x = B.words[(k + j) % n]; if (!x[key] && !(key === 'e' ? plain(x) : skip(x))) return x.id; } return ''; }

  /* ---------- checking ---------- */
  function mark() { const g = TK.grade({words: B.words, marks: spans().map(({m, a, b}) => ({id: m.id, a, b, l: m.l, t: m.t, to: TK.hangs(m.l) && m.to ? pos(m.to) : undefined}))}, B.ans, B.hard);
    B.words.forEach(w => { w.c = {n: g.word[w.id], w: g.hid[w.id], e: g.mean[w.id]}; }); B.marks.forEach(m => { m.c = {m: g.mark[m.id], l: g.job[m.id], t: g.type[m.id], k: g.tie[m.id]}; }); return g; }
  function check() { keepTyped(); if (B.tool !== 'draw') setTool('draw'); if (!B.marks.length && !B.words.some(touched)) { pickUp(''); say('Nothing to check yet. Start with one long line under the whole sentence.'); return; }
    const g = mark(); B.sel = ''; B.res = g;
    /* finished: the names nobody has to know are filled in, so the board ends up the same as the class diagram */
    if (g.all) { B.marks.forEach(m => { const am = B.ans.marks[g.pair[m.id]]; ['l', 't'].forEach(k => { if (!m[k] && am[k].length) { m[k] = am[k][0]; m.got = {...m.got, [k]: 1}; } }); if (am.to !== undefined && !m.to && TK.hangs(m.l)) { m.to = B.words[g.at[am.to]].id; m.got = {...m.got, k: 1}; } }); B.words.forEach((w, k) => { const a = B.ans.words[k]; if (!w.n) { w.n = a.l; w.got = {...w.got, n: 1}; } if (B.hard && !w.own && !w.e) { w.e = TK.gloss(a.card, a.l); w.got = {...w.got, e: 1}; } }); B.done = true; caption(); }
    save(g.all); hush(); paint(); tray(); tools(); }
  function result() { const g = B.res, last = B.i === QL.length - 1, names = [g.word, g.job, g.type].flatMap(Object.values), means = Object.values(g.mean), links = Object.values(g.tie), left = [[g.miss.length, 'bracket'], [g.missHid.length, 'hidden word'], [names.filter(v => v === 'todo').length, 'name'], [links.filter(v => v === 'todo').length, 'link'], [means.filter(v => v === 'todo').length, 'meaning']].filter(x => x[0]).map(([n, w]) => `${n} ${w}${n > 1 ? 's' : ''}`);
    const small = (left.length ? `Still missing: ${left.join(', ').replace(/, ([^,]*)$/, ' and $1')}. ` : '') + ([...names, ...means, ...links].includes('no') || g.extra || Object.values(g.hid).includes('no') ? 'Tap anything marked ✕ to change it.' : '');
    trayEl.innerHTML = g.all ? `<div class="tk-res"><p><b>All correct.</b> This matches the class diagram.</p><button type="button" class="tk-btn sm" data-tk="answer">See the class diagram</button>${last ? '' : '<button type="button" class="tk-btn go ready" data-tk="next">Next line</button>'}</div>`
      : `<div class="tk-res"><p><b>${g.brackets[0]} of ${g.brackets[1]}</b> brackets${B.hard ? ',' : ' and'} <b>${g.names[0]} of ${g.names[1]}</b> names${B.hard ? ` and <b>${g.meanings[0]} of ${g.meanings[1]}</b> meanings` : ''} are right.<small>${small}</small></p><button type="button" class="tk-btn sm" data-tk="one">Show me one</button><button type="button" class="tk-btn sm" data-tk="answer">See the answer</button><button type="button" class="tk-btn sm" data-tk="close">Keep going</button></div>`; trayEl.hidden = false; }
  /* fills in one thing: a hidden word, then the biggest missing bracket, then a name, then a link, then a meaning */
  function one() { const g = B.res; if (!g) return; remember(); const A = B.ans;
    if (g.missHid.length) { const k = g.missHid[0], at = g.at; let p = -1; for (let j = k - 1; j >= 0 && p < 0; j--) if (at[j] !== undefined) p = at[j]; const w = {id: 'h' + ++B.seq, w: A.words[k].w, h: true, own: true, n: '', e: '', got: {w: 1}, after: B.words[p]?.id}; B.words.splice(p + 1, 0, w);
      /* it goes inside exactly the brackets that hold it in the class diagram */
      B.marks.forEach(m => { const am = A.marks[g.pair[m.id]]; if (m.b === w.after && (!am || (am.a <= k && k <= am.b))) m.b = w.id; }); }
    else if (g.miss.length) { const am = A.marks[g.miss[0]], held = []; for (let k = am.a; k <= am.b; k++) if (g.at[k] !== undefined) held.push(g.at[k]); const a = Math.min(...held), b = Math.max(...held);
      B.marks = B.marks.filter(m => { const x = pos(m.a), y = pos(m.b); return !((x < a && a <= y && y < b) || (a < x && x <= b && b < y)); }); B.marks.push({id: 'm' + ++B.seq, a: B.words[a].id, b: B.words[b].id, l: '', t: '', got: {m: 1}}); }
    else { const m = B.marks.slice().sort((p, q) => pos(q.b) - pos(q.a) - pos(p.b) + pos(p.a)).find(m => ['l', 't'].some(k => m.c[k] === 'todo' || m.c[k] === 'no') || m.c.m === 'no');
      if (m && m.c.m === 'no') remove(m.id); else if (m) { const am = A.marks[g.pair[m.id]], k = ['l', 't'].find(k => m.c[k] === 'todo' || m.c[k] === 'no'); m[k] = am[k][0] || ''; m.got = {...m.got, [k]: 1}; }
      else { const t = B.marks.find(m => m.c.k === 'todo' || m.c.k === 'no'), w = B.words.find(w => w.c.w === 'no') || B.words.find(w => w.c.n === 'todo' || w.c.n === 'no'); if (w?.c.w === 'no') remove(w.id); else if (w) { w.n = A.words[g.at.indexOf(pos(w.id))].l; w.got = {...w.got, n: 1}; }
        else if (t) { empty(t, 'k'); t.to = B.words[g.at[A.marks[g.pair[t.id]].to]].id; t.got = {...t.got, k: 1}; }
        else { const v = B.words.find(w => w.c.e === 'todo' || w.c.e === 'no'); if (v) { const a = inAnswer(v); empty(v, 'e'); v.e = TK.gloss(a.card, a.l); v.got = {...v.got, e: 1}; } } } }
    B.res = null; check(); }

  /* ---------- the empty board shows what to do: a faint line draws itself under the sentence and straightens ---------- */
  let ghost = null;
  function tip() { const idle = B.geo && !B.marks.length && !S && !B.sel && B.tool === 'draw'; let t = stage.querySelector('.tk-tip'); if (!idle) { t?.remove(); ghost?.remove(); ghost = null; return; }
    if (!t) { t = make('div', 'tk-tip', `Draw one long line under the whole sentence, then work inward.<small>${B.hard ? 'Your line straightens itself. Tap above a word to write its meaning, and the ? below it to name its job.' : 'Your line straightens itself. Then tap its box to name it.'}${scroll.scrollWidth > scroll.clientWidth + 2 ? '<br>Two fingers move the sentence along.' : ''}</small>`); stage.insertBefore(t, inkBox); }
    const c = B.geo.cells, y = B.geo.under + 30, r = c[0].r - 5, l = c.at(-1).l + 5; t.style.top = y + 30 + 'px'; t.style.width = scroll.clientWidth + 'px'; t.style.left = scroll.scrollLeft + 'px'; if (still || ghost?.isConnected && ghost.for === y + r) return; ghost?.remove();
    const me = ghost = ink('ghost'), rough = [], flat = straight({l, r, y: y + 2}, true, 48); me.for = y + r; for (let k = 0; k < 48; k++) { const p = k / 47; rough.push([r - 6 + (l - r + 12) * p, y + Math.sin(p * 8.5) * 4.5 + Math.sin(p * 21 + 1) * 2.2]); } let t0 = 0;
    requestAnimationFrame(function run(now) { if (ghost !== me || !me.isConnected) return; t0 ||= now; const q = (now - t0) % 5200 / 1000, n = q < 1.5 ? Math.max(2, Math.round(ease(q / 1.5) * 48)) : 48; me.setAttribute('d', poly((q < 1.6 ? rough : blend(rough, flat, ease(Math.min(1, (q - 1.6) / .35)))).slice(0, n))); me.style.opacity = q > 4.4 ? Math.max(0, .42 - (q - 4.4) * .8) : ''; requestAnimationFrame(run); }); }

  /* ---------- keyboard ---------- */
  function stageKeys(e) { const o = e.target.closest('.tk-w'), k = o ? pos(o.dataset.id) : -1;
    if (k >= 0 && (e.key === 'ArrowLeft' || e.key === 'ArrowRight')) { e.preventDefault(); e.stopPropagation(); const to = Math.max(0, Math.min(B.words.length - 1, k + (e.key === 'ArrowLeft' ? 1 : -1))); if (e.shiftKey) B.from ??= k; else B.from = null; const n = B.el[B.words[to].id]; (!B.hard ? n : e.target.closest('.tk-m') && !n.mean.disabled ? n.mean : n.job).focus(); light(e.shiftKey ? {a: Math.min(B.from, to), b: Math.max(B.from, to)} : null); return; }
    if (k >= 0 && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); B.keys = true; light(null); const f = B.from; B.from = null; if (f == null || f === k) { if (B.part === 'link') tie(B.words[k].id); else if (B.hard) pickUp(B.words[k].id, e.target.closest('.tk-m') ? 'mean' : B.words[k].own && !B.words[k].w ? 'hid' : ''); else say('Hold Shift and press an arrow to pick more words.'); return; }
      const c = B.geo.cells, a = Math.min(f, k), b = Math.max(f, k), y = B.geo.under + 20, pts = [[c[a].mid, y], [c[b].mid, y]]; stroke({pts, x0: c[b].mid, x1: c[a].mid, y0: y, y1: y, path: ink()}); } }
  document.addEventListener('keydown', e => { if (!B || !full.classList.contains('open')) return; const typing = e.target.matches?.('input,textarea');
    if (e.key === 'Escape' && (B.sel || B.res || B.tool !== 'draw')) { e.stopPropagation(); e.preventDefault(); B.typed = ''; if (B.tool !== 'draw') setTool('draw'); pickUp(''); return; }
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'z' && !(typing && e.target.value)) { e.preventDefault(); e.shiftKey ? step(B.next, B.past) : step(B.past, B.next); return; }
    if (typing || e.metaKey || e.ctrlKey || e.altKey) return;
    if ((e.key === 'Delete' || e.key === 'Backspace') && B.sel) { const o = item(B.sel); e.preventDefault(); remember(); if (pos(o.id) >= 0 && !o.own) { empty(o, B.part === 'mean' ? 'e' : 'n'); changed(o.id, B.part); } else { remove(o.id); changed(''); } return; }
    if (B.sel && e.key.length === 1 && e.key !== ' ') trayEl.querySelector('input')?.focus();   /* a box is picked: just start typing */
  }, true);

  /* ---------- the on-screen keyboard ----------
     Safari slides the whole page up to make room for it, which takes the words off the screen. So the full screen is fitted to
     the part above the keyboard instead. (innerHeight shrinks too on an iPad, so the page's own height is the one to compare.) */
  const vv = window.visualViewport; let fitted = false, later = 0;
  function squeeze() { if (!B || !vv) return; const all = document.documentElement.clientHeight, typing = !!document.activeElement?.closest?.('.tk-tray'), up = typing && all - vv.height > 140 && vv.scale < 1.05; clearTimeout(later);
    /* With a keyboard plugged in, an iPad folds its own away and brings it back in the middle of a word. Moving the text box then loses letters, so wait until it has stayed away. */
    if (fitted && !up && typing) { later = setTimeout(() => above(false, all), 1200); return; } above(up, all); }
  function above(up, all) { if (!B) return; fitted = up; const top = up ? vv.offsetTop + 'px' : '', bottom = up ? Math.max(0, all - vv.height - vv.offsetTop) + 'px' : '';
    full.classList.toggle('typing', up && vv.height < 560); if (full.style.top !== top) full.style.top = top; if (full.style.bottom !== bottom) full.style.bottom = bottom; }
  vv?.addEventListener('resize', squeeze); vv?.addEventListener('scroll', squeeze); document.addEventListener('focusout', () => setTimeout(squeeze, 60));

  window.tarkib = {show, leave, last, progress, icon: ICON.draw};
})();
