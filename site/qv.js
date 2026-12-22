/* Qisas word deck for the Arabic Year 1 map. Loaded before the main script; its functions run later. */
(function(){const s=document.createElement('style');s.textContent=".qv-bar{height:8px;border-radius:99px;background:var(--soft);overflow:hidden;margin:6px 0 16px} .qv-bar i{display:block;height:100%;background:var(--gold);border-radius:99px;transition:width .3s}\n.qv-ctl{display:flex;flex-wrap:wrap;gap:6px;margin:0 0 10px} .qv-ctl .chip[aria-pressed=\"true\"]{border-color:var(--ink);box-shadow:inset 0 0 0 1px var(--ink);background:var(--soft)}\n.qv-ctl .gap{flex-basis:100%;height:0}\n.qv-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(210px,1fr));gap:10px;margin-top:14px}\n.qv-t{border:1px solid var(--line);border-radius:12px;padding:10px 14px 12px;display:flex;flex-direction:column;gap:2px;position:relative}\n.qv-t.known{border-color:var(--gold);background:color-mix(in srgb,var(--gold) 9%,transparent)}\n.qv-t .ar{font-size:30px;line-height:1.7;display:block} .qv-say{color:var(--muted);font-size:13px} .qv-m{font-weight:500}\n.qv-x{font-size:13px;color:var(--muted)} .qv-x .ar{display:inline;font-size:20px;line-height:1.5;color:var(--ink)}\n.qv-k{position:absolute;top:8px;left:8px;border:1px solid var(--line);background:var(--panel);border-radius:99px;width:28px;height:28px;cursor:pointer;font-size:14px;line-height:1;color:var(--muted)}\n.qv-t.known .qv-k{background:var(--gold);border-color:var(--gold);color:#fff}\n.qv-quiz .qv-m,.qv-quiz .qv-say{filter:blur(6px);cursor:pointer;user-select:none} .qv-quiz .qv-t.open .qv-m,.qv-quiz .qv-t.open .qv-say{filter:none}\n.qv-t .chips{margin-top:6px;gap:4px} .qv-t .chip{font-size:12px;padding:1px 8px}\n.qv-card{background:#7a1f1e;color:#f7ecd9;border-radius:18px;min-height:300px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px;padding:28px 22px;text-align:center;cursor:pointer;margin:14px 0 12px;border:0;width:100%;font:inherit}\n.qv-card .ar{font-size:58px;line-height:1.6;color:#edc980;display:block} .qv-card .en{font:700 30px/1.25 var(--display)}\n.qv-card .say{color:#e6cfc0} .qv-card .x{color:#e6cfc0;font-size:14.5px} .qv-card .x .ar{display:inline;font-size:26px;line-height:1.5}\n.qv-card .hint{font-size:12.5px;color:#d9b8a8;margin-top:10px;letter-spacing:.04em}\n.qv-act{display:flex;gap:10px} .qv-act button{flex:1;border-radius:12px;padding:11px;cursor:pointer;font-weight:600;border:1px solid var(--line);background:none}\n.qv-act .yes{background:var(--gold);border-color:var(--gold);color:#fff} .qv-act button:hover{filter:brightness(1.06)}";document.head.appendChild(s);})();

/* Qisas word deck: the story's own vocabulary, with a list, a self-test and flashcards. */
const QV = [
/* [section, kind (v verb, n noun, p small word), arabic, say, meaning, extra arabic (verb: present + masdar; noun: plural), pattern or note] */
['1.1','v','كَسَرَ','kasara','to break, shatter, fracture','يَكْسِرُ · كَسْرٌ','daraba'],
['1.1','v','بَاعَ','ba\'a','to sell','يَبِيعُ · بَيْعٌ','daraba, irregular'],
['1.1','v','كَثُرَ','kathura','to be many, numerous','يَكْثُرُ · كَثْرَةٌ','karuma'],
['1.1','v','سَجَدَ','sajada','to prostrate (to: li-); to bow down in worship','يَسْجُدُ · سُجُودٌ','nasara'],
['1.1','v','عَبَدَ','\'abada','to worship; to serve, adore','يَعْبُدُ · عِبَادَةٌ','nasara'],
['1.1','v','كَانَ','kana','to be, "was"; to happen','يَكُونُ','nasara, irregular'],
['1.1','n','صَنَمٌ','sanam','idol','أَصْنَامٌ',''],
['1.1','n','بَائِعٌ','ba\'i\'','seller, vendor','',''],
['1.1','n','يَوْمٌ','yawm','day','أَيَّامٌ',''],
['1.1','n','كَثِيرٌ','kathir','many, a lot; much, numerous','كَثِيرُونَ / كِثَارٌ',''],
['1.1','n','قَرْيَةٌ','qarya','village; small town','قُرًى',''],
['1.1','n','رَجُلٌ','rajul','man','رِجَالٌ',''],
['1.1','n','مَشْهُورٌ','mashhur','famous; well-known','مَشْهُورُونَ / مَشَاهِيرُ',''],
['1.1','n','اِسْمٌ','ism','name','',''],
['1.1','n','بَيْتٌ','bayt','house, building','بُيُوتٌ',''],
['1.1','n','كَبِيرٌ','kabir','big; great, large','',''],
['1.1','n','النَّاسُ','an-nas','the people','','acts as a plural'],
['1.1','p','قَبْلَ','qabla','before, prior to','','time word, takes a mudaf ilayh'],
['1.1','p','جِدًّا','jiddan','very; very much','','always a maf\'ul mutlaq'],
['1.1','p','هٰذَا / هٰذِهِ','hadha / hadhihi','this (m) / this (f)','',''],
['1.2','n','وَلَدٌ','walad','son; boy, child','',''],
['1.2','n','رَشِيدٌ','rashid','intelligent; rightly guided, reasonable','رُشَدَاءُ',''],
['1.2','n','حَجَرٌ','hajar','stone, rock','حِجَارَةٌ',''],
['1.2','n','ذُبَابٌ','dhubab','fly, flies','أَذِبَّةٌ',''],
['1.2','n','فَأْرٌ','fa\'r','mouse; rat','فِئْرَانٌ',''],
['1.2','n','طَعَامٌ','ta\'am','food; meal','',''],
['1.2','n','نَفْسٌ','nafs','self; soul','',''],
['1.2','v','رَأَى','ra\'a','to see; to perceive, notice','يَرَى · رُؤْيَةٌ','fataha, irregular'],
['1.2','v','عَرَفَ','\'arafa','to know; to recognize','يَعْرِفُ','daraba'],
['1.2','v','تَكَلَّمَ','takallama','to speak, talk','يَتَكَلَّمُ','form V'],
['1.2','v','سَمِعَ','sami\'a','to hear; to listen','يَسْمَعُ','sami\'a'],
['1.2','v','ضَرَّ','darra','to harm, damage, hurt','يَضُرُّ · ضَرٌّ','nasara, doubled'],
['1.2','v','نَفَعَ','nafa\'a','to benefit; to be of use, help','يَنْفَعُ · نَفْعٌ','fataha'],
['1.2','v','جَلَسَ','jalasa','to sit, sit down','يَجْلِسُ','daraba'],
['1.2','v','دَفَعَ','dafa\'a','to push away, repel','يَدْفَعُ · دَفْعٌ','fataha'],
['1.2','v','أَكَلَ','akala','to eat','يَأْكُلُ','nasara'],
['1.2','v','مَنَعَ','mana\'a','to prevent; to stop, hinder','يَمْنَعُ','fataha'],
['1.2','v','قَالَ','qala','to say; to speak, tell','يَقُولُ','nasara, irregular'],
['1.2','v','سَأَلَ','sa\'ala','to ask; to ask for, request (in 1.2: to beg)','يَسْأَلُ · سُؤَالٌ','fataha'],
['1.2','p','أَنَّ','anna','that','','ism in nasb, khabar in raf\''],
['1.2','p','لِمَاذَا','limadha','why?','','li + madha'],
['1.3','n','نَصِيحَةٌ','nasiha','advice; sincere advice, well-wishing','',''],
['1.3','n','وَالِدٌ','walid','father, parent','',''],
['1.3','n','شَيْءٌ','shay\'','thing; something','',''],
['1.3','n','شَرَابٌ','sharab','drink; beverage','',''],
['1.3','n','قَوْمٌ','qawm','people; tribe, nation','أَقْوَامٌ','collective noun'],
['1.3','v','نَصَحَ','nasaha','to advise (with li-); to give sincere advice','يَنْصَحُ','fataha'],
['1.3','v','وَضَعَ','wada\'a','to put, place; to lay down','يَضَعُ','fataha, the waw drops'],
['1.3','v','غَضِبَ','ghadiba','to become angry, be angry','يَغْضَبُ','sami\'a'],
['1.3','v','فَهِمَ','fahima','to understand, comprehend','يَفْهَمُ','sami\'a'],
['1.3','v','شَرِبَ','shariba','to drink','يَشْرَبُ','sami\'a'],
['1.3','v','ذَهَبَ','dhahaba','to go; to go away, leave','يَذْهَبُ','fataha'],
['1.3','p','يَا','ya','O (calling someone)','',''],
['1.3','p','إِنَّ','inna','indeed; verily, truly','','ism in nasb, khabar in raf\''],
['1.3','p','أَيّ','ayy','which? what?','','always a mudaf'],
['1.3','p','إِذَا','idha','when; whenever','','time word'],
['1.3','p','حِينَئِذٍ','hina\'idhin','at that time, then','','time word'],
['1.4','n','عِيدٌ','\'id','Eid; festival','أَعْيَادٌ',''],
['1.4','n','طِفْلٌ','tifl','child; baby, infant','أَطْفَالٌ',''],
['1.4','n','سَقِيمٌ','saqim','sick, ill','',''],
['1.4','v','جَاءَ','ja\'a','to come; to arrive','يَجِيءُ','daraba, irregular'],
['1.4','v','فَرِحَ','fariha','to be happy, become happy; to be glad','يَفْرَحُ','sami\'a'],
['1.4','v','خَرَجَ','kharaja','to leave; to go out','يَخْرُجُ · خُرُوجٌ','nasara'],
['1.4','v','بَقِيَ','baqiya','to remain, stay, continue to be','يَبْقَى · بَقَاءٌ','sami\'a, irregular'],
['1.4','v','سَكَتَ','sakata','to be silent, say nothing','يَسْكُتُ · سُكُوتٌ','nasara'],
['1.4','v','نَطَقَ','nataqa','to speak, talk; to articulate','يَنْطِقُ · نُطْقٌ','daraba'],
['1.4','p','مَعَ','ma\'a','with, together with','','place word, always a mudaf'],
['1.4','p','لِأَنَّ','li-anna','because','','li + anna'],
['1.4','v','أَخَذَ','akhadha','to take','يَأْخُذُ','nasara'],
['1.4','v','ضَرَبَ','daraba','to strike, hit, beat','يَضْرِبُ','daraba'],
['1.4','v','تَرَكَ','taraka','to leave; to let be, give up (in 1.4: to spare)','يَتْرُكُ','nasara'],
['1.4','v','عَلَّقَ','\'allaqa','to hang (something), suspend, attach','يُعَلِّقُ','form II'],
['1.4','n','فَأْسٌ','fa\'s','axe, hatchet','فُؤُوسٌ / أَفْؤُسٌ',''],
['1.4','n','عُنُقٌ','\'unuq','neck, nape','أَعْنَاقٌ',''],
['1.4','n','أَكْبَرُ','akbar','biggest, bigger; greater','','ism at-tafdil (af\'alu)'],
['1.4','p','مَا','ma','not (before a past verb)','','harf an-nafy'],
['1.5','v','فَعَلَ','fa\'ala','to do; to act','يَفْعَلُ',''],
['1.5','v','رَجَعَ','raja\'a','to come back, return','يَرْجِعُ · رُجُوعٌ','daraba'],
['1.5','v','دَخَلَ','dakhala','to enter','يَدْخُلُ','nasara'],
['1.5','v','أَرَادَ','arada','to want, wish; to intend','يُرِيدُ · إِرَادَةٌ','form IV, irregular'],
['1.5','v','تَعَجَّبَ','ta\'ajjaba','to be astonished; to wonder, marvel','يَتَعَجَّبُ · تَعَجُّبٌ','form V'],
['1.5','v','دَهِشَ','dahisha','to be bewildered, astonished','يَدْهَشُ','sami\'a; passive duhisha'],
['1.5','v','تَأَسَّفَ','ta\'assafa','to be upset, to grieve; to be regretful','يَتَأَسَّفُ','form V'],
['1.5','v','ذَكَرَ','dhakara','to mention; to remember, name','يَذْكُرُ','nasara'],
['1.5','v','قَدَرَ','qadara','to be capable of, be able to','يَقْدِرُ','daraba'],
['1.5','v','مَشَى','masha','to walk; to go on foot','يَمْشِي','irregular'],
['1.5','v','تَحَرَّكَ','taharraka','to move; to be in motion','يَتَحَرَّكُ','form V'],
['1.5','n','إِلٰهٌ','ilah','god; something worshipped','آلِهَةٌ',''],
['1.5','n','فَتًى','fatan','young boy; youth, young man','',''],
['1.5','p','مَنْ','man','who?','','question noun (an ism)'],
['1.5','p','أَنْ','an','to (before a verb)','','an al-masdariyya: the verb goes into nasb'],
['1.5','p','لٰكِنْ','lakin','but; however, yet','','harf al-\'atf'],
['1.5','p','بَلْ','bal','rather; nay, but','','harf al-\'atf (idrab)'],
['1.5','p','إِنْ','in','if','','harf ash-shart'],
['1.5','p','أَيْضًا','aydan','as well, also, too','','always a maf\'ul mutlaq'],
['1.5','v','عَلِمَ','\'alima','to know, have knowledge','يَعْلَمُ · عِلْمٌ','sami\'a'],
['1.5','v','عَقَلَ','\'aqala','to use one\'s mind; to comprehend, understand','يَعْقِلُ · عَقْلٌ','daraba'],
['1.5','v','خَجِلَ','khajila','to become embarrassed; to be ashamed','يَخْجَلُ · خَجَلٌ','sami\'a'],
['1.5','p','كَيْفَ','kayfa','how?','','question noun, like a hal. Never the mubtada\''],
['1.6','v','بَرَدَ','barada','to be or become cold','يَبْرُدُ','nasara'],
['1.6','v','اِجْتَمَعَ','ijtama\'a','to gather, come together; to meet','يَجْتَمِعُ · اِجْتِمَاعٌ','form VIII'],
['1.6','v','أَهَانَ','ahana','to humiliate; to humble, insult','يُهِينُ · إِهَانَةٌ','form IV, irregular'],
['1.6','v','حَرَّقَ','harraqa','to burn (something)','يُحَرِّقُ · تَحْرِيقٌ','form II'],
['1.6','v','نَصَرَ','nasara','to help, aid, assist','يَنْصُرُ · نَصْرٌ','nasara'],
['1.6','v','أَوْقَدَ','awqada','to light (a fire); to kindle, ignite','يُوقِدُ · إِيقَادٌ','form IV, irregular'],
['1.6','v','أَلْقَى','alqa','to throw; to cast, fling','يُلْقِي · إِلْقَاءٌ','form IV, irregular'],
['1.6','v','تَحَيَّرَ','tahayyara','to be bewildered, perplexed, confused','يَتَحَيَّرُ · تَحَيُّرٌ','form V'],
['1.6','n','نَارٌ','nar','fire','نِيرَانٌ','feminine, with no sign on it'],
['1.6','n','بَارِدٌ','barid','cold; cool, chilly','','ism al-fa\'il of barada'],
['1.6','n','بَرْدٌ','bard','coolness, coldness','','a masdar'],
['1.6','n','سَلَامٌ','salam','peace; safety, well-being','','a masdar'],
['1.6','n','عِقَابٌ','\'iqab','punishment; penalty','','only for something bad'],
['1.6','n','جَزَاءٌ','jaza\'','recompense; a reward or a punishment','','for good or bad'],
['1.6','n','جَوَابٌ','jawab','answer, reply','أَجْوِبَةٌ',''],
['1.6','n','مَسْرُورٌ','masrur','happy; glad, delighted','','ism al-maf\'ul of sarra, to make happy'],
['1.6','n','سَالِمٌ','salim','safe; unharmed, safe and sound','','ism al-fa\'il of salima, to be safe'],
['1.6','p','مَاذَا','madha','what?','','question noun; in 1.6 it is the object'],
['1.6','p','لٰكِنَّ','lakinna','but; however','','sister of inna: ism in nasb, khabar in raf\''],
['1.6','p','هٰكَذَا','hakadha','like this; so, thus','','one compound word; its job is hal'],
['1.7','v','غَابَ','ghaba','to be absent, disappear','يَغِيبُ · غَيْبٌ','daraba, irregular'],
['1.7','v','طَلَعَ','tala\'a','to rise','يَطْلُعُ · طُلُوعٌ','nasara'],
['1.7','v','مَاتَ','mata','to die','يَمُوتُ · مَوْتٌ','nasara, irregular'],
['1.7','v','غَلَبَ','ghalaba','to overcome, overpower','يَغْلِبُ · غَلَبَةٌ','daraba'],
['1.7','n','رَبٌّ','rabb','lord; master','أَرْبَابٌ',''],
['1.7','n','لَيْلَةٌ','layla','night; evening','لَيَالٍ',''],
['1.7','n','كَوْكَبٌ','kawkab','big, bright star; planet','كَوَاكِبُ',''],
['1.7','n','قَمَرٌ','qamar','moon','أَقْمَارٌ',''],
['1.7','n','حَيٌّ','hayy','alive','أَحْيَاءٌ',''],
['1.7','n','صُبْحٌ','subh','morning','أَصْبَاحٌ',''],
['1.7','n','غَيْمٌ','ghaym','cloud','غُيُومٌ',''],
['1.7','p','ذَاتَ','dhata','possessor of (f)','','a mudaf: dhata laylatin, on a very dark night'],
].map((r, i) => ({i, sec:r[0], k:r[1], ar:r[2], say:r[3], en:r[4], x:r[5], note:r[6]}));
const qvS = {sec:'all', k:'all', mode:'list', dir:'ar', quiz:false, flip:false, pos:0};
let qvKnown = new Set(); try { qvKnown = new Set(JSON.parse(localStorage.getItem('qvocab-known') || '[]')); } catch (e) {}
const qvSave = () => { try { localStorage.setItem('qvocab-known', JSON.stringify([...qvKnown])); } catch (e) {} };
const qvBare = s => s.replace(/[ً-ْٰـ]/g, '').replace(/[أإآٱ]/g, 'ا');
function qvLines(w) {
  if (typeof QL === 'undefined') return [];
  const marks = s => s.replace(/[\u064B-\u0652\u0670\u0640]/g, '');
  if (w.k === 'p') {
    const ks = w.ar.split(' / ').map(marks);
    return QL.filter(x => marks(x.ar).split(/[\s،:؟]+/).some(t => { const tt = t.replace(/^[وف]/, ''); return ks.some(k => tt === k || t === k || tt === 'ل' + k || (k.length >= 3 && tt.startsWith(k)) || (k === 'مع' && tt.startsWith(k))); })).slice(0, 4);
  }
  const keys = [];
  w.ar.split(' / ').forEach(a => keys.push(qvBare(a).replace(/^ال/, '')));
  if (w.k === 'v' && w.x) { const pr = qvBare(w.x.split(' · ')[0]); keys.push(/^[يتناأ]/.test(pr) && pr.length >= 3 ? pr.slice(1) : pr) /* drop the present-tense prefix so تَضَعُ also matches يَضَعُ */; }
  if (w.k === 'n' && w.x) w.x.split(' / ').forEach(a => keys.push(qvBare(a)));
  const ks = keys.filter(k => k.length >= 2);
  return QL.filter(x => { const t = qvBare(x.ar); return ks.some(k => t.includes(k)); }).slice(0, 4);
}
const qvKind = {v:'Verbs', n:'Nouns and adjectives', p:'Small words'};
const qvOne = {v:'Verb', n:'Noun', p:'Small word'};
function qvForms(w) {
  let parts;
  if (w.k === 'v') { const [pr, ms] = (w.x || '').split(' · '); parts = [['Past', w.ar], ['Present / future', pr], ['Masdar', ms]]; }
  else if (w.k === 'n') parts = w.x ? [['Singular', w.ar], ['Plural', w.x]] : [['Singular', w.ar]];
  else parts = [['Word', w.ar]];
  return `<div class="qv-forms">${parts.map(([l, a]) => `<div>${a ? `<span class="ar" lang="ar" dir="rtl">${esc(a)}</span>` : '<span class="qv-none">not in the notes</span>'}<small>${l}</small></div>`).join('')}</div>`;
}
(function(){const s=document.createElement('style');s.textContent=`
.qv-grid{grid-template-columns:repeat(auto-fill,minmax(270px,1fr));gap:14px}
.qv-t{padding:12px 16px 16px;gap:0}
.qv-top{display:flex;justify-content:space-between;align-items:center;font-size:11px;letter-spacing:.08em;text-transform:uppercase;color:var(--muted);margin-bottom:6px}
.qv-k{position:static}
.qv-m{font:700 19px/1.3 var(--display)} .qv-say{font-size:14px;margin-top:1px}
.qv-forms{display:grid;grid-auto-flow:column;grid-auto-columns:1fr;direction:ltr;border:1px solid var(--line);border-radius:10px;overflow:hidden;margin:12px 0 0;background:var(--panel);align-self:stretch}
.qv-forms>div{padding:4px 6px 9px;text-align:center;border-inline-start:1px solid var(--line);display:flex;flex-direction:column;justify-content:flex-end;min-width:0}
.qv-forms>div:first-child{border-inline-start:0}
.qv-forms .ar{display:block;font-size:28px;line-height:1.75}
.qv-forms small{display:block;direction:ltr;font-size:10.5px;letter-spacing:.07em;text-transform:uppercase;color:var(--muted);line-height:1.2}
.qv-none{direction:ltr;font-size:12px;color:var(--muted);padding:14px 0 10px}
.qv-x{margin-top:9px} .qv-in{font-size:11px;letter-spacing:.08em;text-transform:uppercase;color:var(--muted);margin:12px 0 0}
.qv-card .qv-forms{width:100%;max-width:540px;background:none;border-color:rgba(255,255,255,.35);margin-top:16px} .qv-card .qv-forms>div{border-color:rgba(255,255,255,.35)}
.qv-card .qv-forms .ar{font-size:40px;color:#edc980} .qv-card .qv-forms small,.qv-card .qv-none{color:#e6cfc0}
`;document.head.appendChild(s);})();
const qvPick = () => QV.filter(w => (qvS.sec === 'all' || w.sec === qvS.sec) && (qvS.k === 'all' || w.k === qvS.k));
const qvExtra = w => w.x ? `<div class="${'qv-x'}">${w.k === 'v' ? 'present · masdar' : 'plural'}: <span class="ar" lang="ar" dir="rtl">${esc(w.x)}</span></div>` : '';
function qvDraw() {
  const box = document.getElementById('qv'); if (!box) return;
  const pick = qvPick(), known = pick.filter(w => qvKnown.has(w.ar)).length;
  const chip = (act, label, on) => `<button class="chip" data-qv="${act}" aria-pressed="${on}">${label}</button>`;
  let h = `<div class="meta">${pick.length} words · you have marked ${known} as known</div><div class="qv-bar"><i style="width:${pick.length ? Math.round(known / pick.length * 100) : 0}%"></i></div>
    <div class="qv-ctl">${chip('sec:all', 'All sections', qvS.sec === 'all')}${[...new Set(QV.map(w => w.sec))].map(s => chip('sec:' + s, s, qvS.sec === s)).join('')}<span class="gap"></span>
    ${chip('k:all', 'All words', qvS.k === 'all')}${Object.entries(qvKind).map(([k, v]) => chip('k:' + k, v, qvS.k === k)).join('')}<span class="gap"></span>
    ${chip('mode:list', 'List', qvS.mode === 'list')}${chip('mode:cards', 'Flashcards', qvS.mode === 'cards')}
    ${qvS.mode === 'list' ? chip('quiz', 'Hide the meanings', qvS.quiz) : chip('dir:ar', 'Arabic first', qvS.dir === 'ar') + chip('dir:en', 'English first', qvS.dir === 'en')}</div>`;
  if (qvS.mode === 'list') {
    h += `<div class="qv-grid${qvS.quiz ? ' qv-quiz' : ''}">` + pick.map(w => { const ls = qvLines(w);
      return `<div class="qv-t${qvKnown.has(w.ar) ? ' known' : ''}" data-qv="open"><div class="qv-top"><span>${qvOne[w.k]} · section ${w.sec}</span><button class="qv-k" data-qv="tog:${w.i}" title="Mark as known" aria-label="Mark as known">✓</button></div>
        <span class="qv-m">${esc(w.en)}</span><span class="qv-say">${esc(w.say)}</span>${qvForms(w)}${w.note ? `<div class="qv-x">${w.k === 'v' ? 'Pattern: ' : ''}${esc(w.note)}</div>` : ''}
        ${ls.length ? `<div class="qv-in">In the story</div><div class="chips">${ls.map(x => `<button class="chip" data-qv="line:${x.i}">${esc(lineName(x))}</button>`).join('')}</div>` : ''}</div>`; }).join('') + '</div>';
  } else {
    const pile = pick.filter(w => !qvKnown.has(w.ar));
    if (!pile.length) h += `<div class="qv-card" style="cursor:default"><div class="en">You know every word in this set.</div></div><div class="qv-act"><button data-qv="reset">Start this set again</button></div>`;
    else { const w = pile[qvS.pos % pile.length], ls = qvLines(w), front = qvS.dir === 'ar';
      h += `<button class="qv-card" data-qv="flip">${!qvS.flip
        ? (front ? `<span class="ar" lang="ar" dir="rtl">${esc(w.ar)}</span>` : `<span class="en">${esc(w.en)}</span>`) + `<span class="hint">${w.sec} · ${pile.length} left in this set · click to turn over</span>`
        : `<span class="en">${esc(w.en)}</span><span class="say">${esc(w.say)}</span>${qvForms(w)}${w.note ? `<span class="x">${w.k === 'v' ? 'Pattern: ' : ''}${esc(w.note)}</span>` : ''}`}</button>
        <div class="qv-act"><button data-qv="skip">Not yet</button><button class="yes" data-qv="know:${w.i}">I know it</button></div>
        ${qvS.flip && ls.length ? `<div class="lbl">In the story</div><div class="chips">${ls.map(x => `<button class="chip" data-qv="line:${x.i}">${esc(lineName(x))}</button>`).join('')}</div>` : ''}`; }
  }
  box.innerHTML = h;
}
function renderQVocab() {
  setPanel(crumb(['home', 'Year 1'], ['qisas', 'Qisas an-Nabiyyin'], [null, 'Word deck']), `<h2>Qisas word deck</h2><p>The main words from chapter 1 of the story, sections ${QV[0].sec} to ${QV.at(-1).sec}. Tick the ones you know, hide the meanings to test yourself, or run them as flashcards. Your ticks are saved in this browser only.</p><div id="qv"></div>`);
  qvDraw();
}
document.addEventListener('click', e => {
  const b = e.target.closest('[data-qv]'); if (!b) return; const [a, v] = b.dataset.qv.split(':');
  if (a === 'open') { if (qvS.quiz) b.classList.toggle('open'); return; }
  e.stopPropagation();
  if (a === 'sec') { qvS.sec = v; qvS.pos = 0; qvS.flip = false; } else if (a === 'k') { qvS.k = v; qvS.pos = 0; qvS.flip = false; }
  else if (a === 'mode') { qvS.mode = v; qvS.flip = false; } else if (a === 'dir') { qvS.dir = v; qvS.flip = false; } else if (a === 'quiz') qvS.quiz = !qvS.quiz;
  else if (a === 'flip') qvS.flip = !qvS.flip; else if (a === 'skip') { qvS.pos++; qvS.flip = false; }
  else if (a === 'know') { qvKnown.add(QV[+v].ar); qvSave(); qvS.flip = false; }
  else if (a === 'tog') { const w = QV[+v]; qvKnown.has(w.ar) ? qvKnown.delete(w.ar) : qvKnown.add(w.ar); qvSave(); }
  else if (a === 'reset') { qvPick().forEach(w => qvKnown.delete(w.ar)); qvSave(); qvS.pos = 0; }
  else if (a === 'line') { focusLine = +v; go('qisas'); return; }
  qvDraw();
}, true);
