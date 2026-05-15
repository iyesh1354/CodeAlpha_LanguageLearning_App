// SVG icons as strings for dynamic HTML
const IC = {
  check: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>`,
  cards: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="5" width="20" height="14" rx="2"/><line x1="2" y1="10" x2="22" y2="10"/></svg>`,
  hand:    `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 11V6a2 2 0 0 0-4 0v0"/><path d="M14 10V4a2 2 0 0 0-4 0v2"/><path d="M10 10.5V6a2 2 0 0 0-4 0v8"/><path d="M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15"/></svg>`,
  num:     `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 10l2-2v8"/><path d="M9 10c0-1.1.9-2 2-2s2 .9 2 2v.5c0 .55-.45 1-1 1H10c-.55 0-1 .45-1 1v.5c0 1.1.9 2 2 2s2-.9 2-2"/><path d="M17 10h2.5a1.5 1.5 0 0 1 0 3H17h2.5a1.5 1.5 0 0 1 0 3H17"/></svg>`,
  soup:    `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 21a9 9 0 0 0 9-9H3a9 9 0 0 0 9 9z"/><path d="M7 21h10"/><path d="M12 2v3"/><path d="M7.5 5C7 3.5 7 2 7 2"/></svg>`,
  palette: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="13.5" cy="6.5" r=".5" fill="currentColor"/><circle cx="17.5" cy="10.5" r=".5" fill="currentColor"/><circle cx="8.5" cy="7.5" r=".5" fill="currentColor"/><circle cx="6.5" cy="12.5" r=".5" fill="currentColor"/><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.93 0 1.65-.75 1.65-1.69 0-.44-.18-.84-.44-1.12-.29-.29-.44-.65-.44-1.13a1.64 1.64 0 0 1 1.67-1.67h2c3.05 0 5.55-2.5 5.55-5.55C21.97 6.01 17.46 2 12 2z"/></svg>`,
  users:   `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>`,
  body:    `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="5" r="2"/><path d="M12 7v8"/><path d="M8 11h8"/><path d="M9 21l3-5 3 5"/></svg>`,
};

const CAT = {
  greetings: {label:'Greetings', bg:'rgba(45,212,168,0.12)',  color:'#2DD4A8', icon:IC.hand,    ibg:'rgba(45,212,168,0.15)',  ic:'#2DD4A8'},
  numbers:   {label:'Numbers',   bg:'rgba(129,140,248,0.12)', color:'#818CF8', icon:IC.num,     ibg:'rgba(129,140,248,0.15)', ic:'#818CF8'},
  food:      {label:'Food',      bg:'rgba(251,191,36,0.12)',  color:'#FBBF24', icon:IC.soup,    ibg:'rgba(251,191,36,0.15)', ic:'#FBBF24'},
  colors:    {label:'Colors',    bg:'rgba(240,98,146,0.12)',  color:'#F06292', icon:IC.palette, ibg:'rgba(240,98,146,0.15)', ic:'#F06292'},
  family:    {label:'Family',    bg:'rgba(96,165,250,0.12)',  color:'#60A5FA', icon:IC.users,   ibg:'rgba(96,165,250,0.15)', ic:'#60A5FA'},
  body:      {label:'Body',      bg:'rgba(201,168,76,0.12)',  color:'#C9A84C', icon:IC.body,    ibg:'rgba(201,168,76,0.15)', ic:'#C9A84C'},
};

const WORDS = [
  {ur:'السلام علیکم',  ro:'Assalamu Alaikum', en:'Peace be upon you',    cat:'greetings', ex:'A common Islamic greeting'},
  {ur:'شکریہ',         ro:'Shukriya',          en:'Thank you',            cat:'greetings', ex:'Used to express gratitude'},
  {ur:'خوش آمدید',    ro:'Khush Amdeed',      en:'Welcome',              cat:'greetings', ex:'Said when someone arrives'},
  {ur:'معاف کریں',    ro:'Maaf Karein',       en:'Sorry / Excuse me',    cat:'greetings', ex:'Used to apologise'},
  {ur:'ہاں',           ro:'Haan',              en:'Yes',                  cat:'greetings', ex:'Simple affirmation'},
  {ur:'نہیں',          ro:'Nahi',              en:'No',                   cat:'greetings', ex:'Simple negation'},
  {ur:'خدا حافظ',     ro:'Khuda Hafiz',       en:'Goodbye',              cat:'greetings', ex:'Farewell in Urdu'},
  {ur:'کیسے ہیں آپ',  ro:'Kaise Hain Aap',   en:'How are you?',         cat:'greetings', ex:'Polite inquiry'},
  {ur:'ٹھیک ہوں',     ro:'Theek Hoon',        en:'I am fine',            cat:'greetings', ex:'Reply to how are you'},
  {ur:'میرا نام',      ro:'Mera Naam',         en:'My name is',           cat:'greetings', ex:'Introduction phrase'},
  {ur:'ایک',ro:'Ek',en:'One',cat:'numbers',ex:'The number 1'},
  {ur:'دو',ro:'Do',en:'Two',cat:'numbers',ex:'The number 2'},
  {ur:'تین',ro:'Teen',en:'Three',cat:'numbers',ex:'The number 3'},
  {ur:'چار',ro:'Chaar',en:'Four',cat:'numbers',ex:'The number 4'},
  {ur:'پانچ',ro:'Paanch',en:'Five',cat:'numbers',ex:'The number 5'},
  {ur:'چھ',ro:'Chhay',en:'Six',cat:'numbers',ex:'The number 6'},
  {ur:'سات',ro:'Saat',en:'Seven',cat:'numbers',ex:'The number 7'},
  {ur:'آٹھ',ro:'Aath',en:'Eight',cat:'numbers',ex:'The number 8'},
  {ur:'نو',ro:'Nau',en:'Nine',cat:'numbers',ex:'The number 9'},
  {ur:'دس',ro:'Das',en:'Ten',cat:'numbers',ex:'The number 10'},
  {ur:'روٹی',ro:'Roti',en:'Bread / Flatbread',cat:'food',ex:'A staple Pakistani food'},
  {ur:'چاول',ro:'Chawal',en:'Rice',cat:'food',ex:'A common grain staple'},
  {ur:'دودھ',ro:'Doodh',en:'Milk',cat:'food',ex:'Dairy drink'},
  {ur:'پانی',ro:'Paani',en:'Water',cat:'food',ex:'Essential for life'},
  {ur:'چائے',ro:'Chai',en:'Tea',cat:'food',ex:'Very popular in Pakistan'},
  {ur:'گوشت',ro:'Gosht',en:'Meat',cat:'food',ex:'Commonly beef or mutton'},
  {ur:'سبزی',ro:'Sabzi',en:'Vegetable',cat:'food',ex:'Any cooked vegetable dish'},
  {ur:'پھل',ro:'Phal',en:'Fruit',cat:'food',ex:'Any type of fruit'},
  {ur:'مٹھائی',ro:'Mithai',en:'Sweets / Dessert',cat:'food',ex:'Traditional sweets'},
  {ur:'نمک',ro:'Namak',en:'Salt',cat:'food',ex:'Common seasoning'},
  {ur:'سرخ',ro:'Surkh',en:'Red',cat:'colors',ex:'The color of roses'},
  {ur:'نیلا',ro:'Neela',en:'Blue',cat:'colors',ex:'The color of the sky'},
  {ur:'سبز',ro:'Sabz',en:'Green',cat:'colors',ex:'The color of leaves'},
  {ur:'پیلا',ro:'Peela',en:'Yellow',cat:'colors',ex:'The color of sunshine'},
  {ur:'سفید',ro:'Sufaid',en:'White',cat:'colors',ex:'The color of clouds'},
  {ur:'کالا',ro:'Kaala',en:'Black',cat:'colors',ex:'The darkest color'},
  {ur:'گلابی',ro:'Gulaabi',en:'Pink',cat:'colors',ex:'A light rosy color'},
  {ur:'نارنجی',ro:'Naaranji',en:'Orange',cat:'colors',ex:'Color of the fruit'},
  {ur:'بھورا',ro:'Bhoora',en:'Brown',cat:'colors',ex:'Earthy brown tone'},
  {ur:'سنہری',ro:'Sunahri',en:'Golden',cat:'colors',ex:'A shiny gold color'},
  {ur:'ماں',ro:'Maa',en:'Mother',cat:'family',ex:'Most beloved relation'},
  {ur:'باپ',ro:'Baap',en:'Father',cat:'family',ex:'Head of the family'},
  {ur:'بھائی',ro:'Bhai',en:'Brother',cat:'family',ex:'Male sibling'},
  {ur:'بہن',ro:'Behan',en:'Sister',cat:'family',ex:'Female sibling'},
  {ur:'دادا',ro:'Dada',en:'Paternal grandfather',cat:'family',ex:"Father's father"},
  {ur:'دادی',ro:'Dadi',en:'Paternal grandmother',cat:'family',ex:"Father's mother"},
  {ur:'چچا',ro:'Chacha',en:'Uncle (paternal)',cat:'family',ex:"Father's brother"},
  {ur:'خالہ',ro:'Khala',en:'Aunt (maternal)',cat:'family',ex:"Mother's sister"},
  {ur:'بیٹا',ro:'Beta',en:'Son',cat:'family',ex:'Male child'},
  {ur:'بیٹی',ro:'Beti',en:'Daughter',cat:'family',ex:'Female child'},
  {ur:'سر',ro:'Sar',en:'Head',cat:'body',ex:'Top of the body'},
  {ur:'آنکھ',ro:'Aankh',en:'Eye',cat:'body',ex:'Used for seeing'},
  {ur:'ناک',ro:'Naak',en:'Nose',cat:'body',ex:'Used for smelling'},
  {ur:'کان',ro:'Kaan',en:'Ear',cat:'body',ex:'Used for hearing'},
  {ur:'منہ',ro:'Munh',en:'Mouth',cat:'body',ex:'Used for eating, speaking'},
  {ur:'ہاتھ',ro:'Haath',en:'Hand',cat:'body',ex:'Used for holding things'},
  {ur:'پیر',ro:'Pair',en:'Foot / Leg',cat:'body',ex:'Used for walking'},
  {ur:'دل',ro:'Dil',en:'Heart',cat:'body',ex:'Symbol of love too'},
  {ur:'پیٹ',ro:'Pait',en:'Stomach',cat:'body',ex:'Digestive organ area'},
  {ur:'کمر',ro:'Kamar',en:'Back / Waist',cat:'body',ex:'Middle of the body'},
];

let learnt=new Set(JSON.parse(localStorage.getItem('ll_learnt')||'[]'));
let streak=parseInt(localStorage.getItem('ll_streak')||'0');
let qCorrect=0,qWrong=0,activeTab='flashcard',fcCat='all',vcCat='all';
let fcOrder=[],fcPos=0,quizIdx=-1,quizAnswered=false;

function save(){ localStorage.setItem('ll_learnt',JSON.stringify([...learnt])); localStorage.setItem('ll_streak',streak); }
function filtered(cat){ return cat==='all'?WORDS.map((_,i)=>i):WORDS.reduce((a,w,i)=>{if(w.cat===cat)a.push(i);return a;},[]);}

function updateStats(){
  const l=learnt.size,t=WORDS.length;
  document.getElementById('sTotal').textContent=t;
  document.getElementById('sLearnt').textContent=l;
  document.getElementById('sStreak').textContent=streak;
  const pct=Math.round(l/t*100);
  document.getElementById('progFill').style.width=pct+'%';
  document.getElementById('progLabel').textContent=`${l} of ${t} words learnt`;
  document.getElementById('progPct').textContent=pct+'%';
  document.getElementById('sScore').textContent=qCorrect+qWrong>0?Math.round(qCorrect/(qCorrect+qWrong)*100)+'%':'—';
}

function switchTab(tab){
  document.querySelectorAll('.tab').forEach(t=>t.classList.remove('active'));
  document.querySelectorAll('.screen').forEach(s=>s.classList.remove('active'));
  document.getElementById('tab-'+tab).classList.add('active');
  document.getElementById('screen-'+tab).classList.add('active');
  activeTab=tab;
  if(tab==='vocab')renderVocab();
  if(tab==='quiz')renderQuiz();
  if(tab==='lessons')renderLessons();
}

function buildCatStrip(elId,activeCat,onClickFn){
  const el=document.getElementById(elId);
  el.innerHTML=['all',...Object.keys(CAT)].map(c=>`<button class="cpill${activeCat===c?' active':''}" onclick="${onClickFn}('${c}')">${c==='all'?'All':CAT[c].label}</button>`).join('');
}

function setFcCat(c){fcCat=c;fcOrder=filtered(c);fcPos=0;buildCatStrip('fcCatStrip',fcCat,'setFcCat');renderFlashcard();}
function setVcCat(c){vcCat=c;buildCatStrip('vcCatStrip',vcCat,'setVcCat');renderVocab();}

function renderFlashcard(){
  const pool=fcOrder.length?fcOrder:filtered(fcCat);
  fcOrder=pool; if(!pool.length)return;
  fcPos=Math.min(fcPos,pool.length-1);
  const i=pool[fcPos],w=WORDS[i],m=CAT[w.cat];
  const badge=document.getElementById('wcBadge');
  badge.textContent=m.label; badge.style.background=m.bg; badge.style.color=m.color; badge.style.border=`1px solid ${m.color}44`;
  document.getElementById('wcUrdu').textContent=w.ur;
  document.getElementById('wcRoman').textContent=w.ro;
  document.getElementById('wcEnglish').textContent=w.en;
  document.getElementById('wcExample').textContent=w.ex;
  document.getElementById('fcCounter').textContent=`${fcPos+1} / ${pool.length}`;
  document.getElementById('fcPrev').disabled=fcPos===0;
  document.getElementById('fcNext').disabled=fcPos===pool.length-1;
  const kb=document.getElementById('knownBtn'),kt=document.getElementById('knownTxt');
  if(learnt.has(i)){kb.classList.add('on');kt.textContent='Learnt ✓';}
  else{kb.classList.remove('on');kt.textContent='Mark learnt';}
}

function markLearnt(){
  const i=fcOrder[fcPos];
  if(learnt.has(i)){learnt.delete(i);streak=Math.max(0,streak-1);}
  else{learnt.add(i);streak++;toast('✓ Word learnt! Streak: '+streak);}
  save();updateStats();renderFlashcard();
}

function fcNav(d){
  const card=document.getElementById('wordCard');
  card.classList.add('fade');
  setTimeout(()=>{fcPos=Math.max(0,Math.min(fcOrder.length-1,fcPos+d));renderFlashcard();card.classList.remove('fade');},200);
}

function fcShuffle(){
  for(let i=fcOrder.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[fcOrder[i],fcOrder[j]]=[fcOrder[j],fcOrder[i]];}
  fcPos=0;renderFlashcard();toast('🔀 Shuffled!');
}

function fcReset(){learnt.clear();streak=0;save();updateStats();renderFlashcard();toast('Progress reset');}

function speakWord(){
  const w=WORDS[fcOrder[fcPos]];
  if('speechSynthesis' in window){const u=new SpeechSynthesisUtterance(w.ro);u.lang='ur-PK';window.speechSynthesis.speak(u);}
  else toast('Roman: '+w.ro);
}

function renderVocab(){
  buildCatStrip('vcCatStrip',vcCat,'setVcCat');
  document.getElementById('wordGrid').innerHTML=filtered(vcCat).map(i=>{
    const w=WORDS[i],m=CAT[w.cat],isL=learnt.has(i);
    return `<div class="word-tile${isL?' learnt':''}" onclick="tileClick(${i})">
      <div class="tile-top"><span style="font-size:10px;padding:3px 8px;border-radius:999px;background:${m.bg};color:${m.color};font-weight:500">${m.label}</span><div class="tile-badge${isL?' learnt':''}"></div></div>
      <div class="tile-ur">${esc(w.ur)}</div><div class="tile-en">${esc(w.en)}</div><div class="tile-roman">${esc(w.ro)}</div>
    </div>`;
  }).join('');
}

function tileClick(i){setFcCat(WORDS[i].cat);const pos=fcOrder.indexOf(i);if(pos>=0)fcPos=pos;switchTab('flashcard');renderFlashcard();}

function renderQuiz(){
  const pool=WORDS.map((_,i)=>i);
  quizIdx=pool[Math.floor(Math.random()*pool.length)];
  const w=WORDS[quizIdx];
  document.getElementById('qWord').textContent=w.ur;
  document.getElementById('qRoman').textContent=w.ro;
  const opts=[...pool.filter(i=>i!==quizIdx).sort(()=>Math.random()-0.5).slice(0,3),quizIdx].sort(()=>Math.random()-0.5);
  document.getElementById('qOptions').innerHTML=opts.map(i=>`<button class="quiz-opt" onclick="answerQuiz(${i},${quizIdx})">${esc(WORDS[i].en)}</button>`).join('');
  document.getElementById('qFeedback').style.display='none';
  document.getElementById('qNextBtn').disabled=true;
  quizAnswered=false;
}

function answerQuiz(chosen,correct){
  if(quizAnswered)return; quizAnswered=true;
  const opts=document.querySelectorAll('.quiz-opt');
  opts.forEach(o=>o.disabled=true);
  const isCorrect=chosen===correct;
  if(isCorrect){qCorrect++;streak++;}else{qWrong++;}
  save();
  opts.forEach(o=>{const idx=parseInt(o.getAttribute('onclick').match(/\d+/)[0]);if(idx===correct)o.classList.add('correct');else if(idx===chosen&&!isCorrect)o.classList.add('wrong');});
  const fb=document.getElementById('qFeedback');
  fb.style.display='block'; fb.className='quiz-feedback '+(isCorrect?'correct':'wrong');
  fb.textContent=isCorrect?'✓ Correct! Well done.':`✗ Wrong. The answer is: "${WORDS[correct].en}"`;
  document.getElementById('qCorrect').textContent=qCorrect;
  document.getElementById('qWrong').textContent=qWrong;
  document.getElementById('qPct').textContent=Math.round(qCorrect/(qCorrect+qWrong)*100)+'%';
  document.getElementById('qNextBtn').disabled=false;
  updateStats();
}

function nextQuiz(){renderQuiz();}
function resetQuiz(){qCorrect=0;qWrong=0;document.getElementById('qCorrect').textContent=0;document.getElementById('qWrong').textContent=0;document.getElementById('qPct').textContent='—';updateStats();renderQuiz();}

function renderLessons(){
  document.getElementById('lessonList').innerHTML=Object.entries(CAT).map(([key,m])=>{
    const pool=filtered(key),done=pool.filter(i=>learnt.has(i)).length,pct=Math.round(done/pool.length*100);
    return `<div class="lesson-card">
      <div class="lesson-hdr" onclick="toggleLesson('les-${key}')">
        <div class="lesson-icon" style="background:${m.ibg};color:${m.ic}">${m.icon}</div>
        <div class="lesson-info"><div class="lesson-name">${m.label}</div><div class="lesson-sub">${pool.length} words · ${done} learnt</div></div>
        <div style="text-align:right">
          <div style="font-size:13px;font-weight:600;color:${m.ic}">${pct}%</div>
          <div style="width:64px;height:4px;background:var(--bg4);border-radius:999px;margin-top:6px;overflow:hidden"><div style="height:100%;width:${pct}%;background:${m.ic};border-radius:999px"></div></div>
        </div>
      </div>
      <div class="lesson-body" id="les-${key}">
        <div class="lesson-words">${pool.map(i=>{const w=WORDS[i],isL=learnt.has(i);return`<span class="lw-chip" style="background:${isL?m.bg:'var(--bg3)'};color:${isL?m.color:'var(--text3)'};border:1px solid ${isL?m.color+'44':'var(--border)'}" onclick="tileClick(${i})" title="${w.en}">${w.ur}</span>`;}).join('')}</div>
        <div style="margin-top:14px"><button class="btn btn-primary btn-sm" onclick="switchTab('flashcard');setFcCat('${key}')">${IC.cards} Study ${m.label}</button></div>
      </div>
    </div>`;
  }).join('');
}

function toggleLesson(id){const el=document.getElementById(id);el.style.display=el.style.display==='block'?'none':'block';}
function esc(s){return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');}
let toastTimer;
function toast(msg){const t=document.getElementById('toast');t.textContent=msg;t.classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>t.classList.remove('show'),2400);}

buildCatStrip('fcCatStrip','all','setFcCat');
buildCatStrip('vcCatStrip','all','setVcCat');
fcOrder=filtered('all');
updateStats(); renderFlashcard(); renderQuiz();