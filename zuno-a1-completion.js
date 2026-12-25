/* Zuno A1 completion pack — verb bank, grammar drills, dialogues and final assessment.
   All learning content in this file is original and designed to complement the existing app. */
(function () {
  'use strict';
  if (window.__zunoA1CompletionLoaded) return;
  window.__zunoA1CompletionLoaded = true;

  const $ = (id) => document.getElementById(id);
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const pronouns = ['ich','du','er / sie / es','wir','ihr','sie / Sie'];

  // Forms are listed in pronoun order. Irregular vowel changes are shown explicitly.
  function speak(text, rate) {
    if (!('speechSynthesis' in window) || !('SpeechSynthesisUtterance' in window)) {
      const uiLang=document.documentElement.lang||'fa'; alert(uiLang==='de'?'Sprachausgabe ist in diesem Browser nicht verfügbar. Verwende eine aktuelle Safari-Version oder einen anderen Browser.':uiLang==='en'?'Speech playback is unavailable in this browser. Use an up-to-date Safari or another browser.':'پخش گفتار در این مرورگر در دسترس نیست. از Safari به‌روز یا مرورگر دیگری استفاده کن.');
      return;
    }
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = 'de-DE';
    u.rate = rate || 0.82;
    const voices = window.speechSynthesis.getVoices();
    const german = voices.find(v => /^de(-|_)/i.test(v.lang));
    if (german) u.voice = german;
    window.speechSynthesis.speak(u);
  }

  function panel(title, subtitle, inner) {
    return '<div class="panel zuno-completion-panel"><div class="row between"><div><h3 class="section-title">'+esc(title)+'</h3><p class="muted tiny">'+esc(subtitle)+'</p><small class="muted tiny">مکمل تألیفی A1 · بدون تطبیق صفحه‌ای با کتاب</small></div></div>'+inner+'</div>';
  }

  function addGrammar() {
    if (typeof grammar === 'undefined' || !Array.isArray(grammar)) return;
    const page = $('page-grammar');
    if (!page || $('zunoA1GrammarPlus')) return;
    const cards = grammar.map((g,i)=>'<details class="result" style="margin:8px 0"><summary><b>'+(i+1)+'. '+esc(g[0])+'</b></summary><p>'+esc(g[1])+'</p><p dir="ltr">'+esc(g[2])+'</p><p class="muted tiny">'+esc(g[3])+'</p><button type="button" class="btn small" data-grammar-say="'+i+'">🔊 شنیدن مثال</button></details>').join('');
    page.insertAdjacentHTML('beforeend',panel('تکمیل گرامر A1','۱۲ مبحث تکمیلی با مثال و تلفظ', '<div id="zunoA1GrammarPlus">'+cards+'</div>'));
    page.querySelectorAll('[data-grammar-say]').forEach(b=>b.addEventListener('click',()=>speak(grammar[Number(b.dataset.grammarSay)][2],0.78)));
  }

  function addDialogues() {
    if (typeof dialogues === 'undefined' || !Array.isArray(dialogues)) return;
    const page = $('page-stories');
    if (!page || $('zunoA1Dialogues')) return;
    const html = '<div class="panel" id="zunoA1Dialogues"><div class="row between"><div><h3 class="section-title">مکالمه‌های کاربردی A1</h3><p class="muted tiny">۸ موقعیت واقعی؛ گوش کن، متن را بخوان و تکرار کن.</p><small class="muted tiny">مکمل تألیفی A1 · بدون تطبیق صفحه‌ای با کتاب</small></div><span class="chip">۸ مکالمه</span></div><select id="zunoDialogueSelect" style="width:100%">'+dialogues.map((d,i)=>'<option value="'+i+'">'+(i+1)+'. '+esc(d[0])+'</option>').join('')+'</select><div id="zunoDialogueText" class="result" style="margin-top:12px"></div><div class="row"><button class="btn primary" id="zunoDialoguePlay">🔊 پخش مکالمه</button><button class="btn" id="zunoDialogueSlow">🐢 آهسته</button></div></div>';
    page.insertAdjacentHTML('beforeend',html);
    const select=$('zunoDialogueSelect'), host=$('zunoDialogueText');
    function render(){const d=dialogues[Number(select.value)||0];host.innerHTML='<b>'+esc(d[0])+'</b><p dir="ltr">'+[d[1],d[2],d[3],d[4]].filter(Boolean).map(esc).join('<br>')+'</p><p class="muted tiny">'+esc(d[5])+'</p>';}
    select.addEventListener('change',render); $('zunoDialoguePlay').onclick=()=>speak(dialogues[Number(select.value)][6],0.88); $('zunoDialogueSlow').onclick=()=>speak(dialogues[Number(select.value)][6],0.65); render();
  }

  function addFinalExam() {
    if (typeof exam === 'undefined' || !Array.isArray(exam)) return;
    const page = $('page-book-exercises');
    if (!page || $('zunoA1FinalExam')) return;
    const html = '<div class="panel" id="zunoA1FinalExam"><div class="row between"><div><h3 class="section-title">آزمون جامع پایان A1</h3><p class="muted tiny">۳۰ سؤال از گرامر، واژگان، فعل‌ها، جمله‌سازی و زمان گذشته</p><small class="muted tiny">مکمل تألیفی A1 · بدون تطبیق صفحه‌ای با کتاب</small></div><span class="chip">۳۰ امتیاز</span></div><div id="zunoExamQuestions"></div><div class="row" style="margin-top:12px"><button class="btn primary" id="zunoExamCheck">تصحیح آزمون</button><button class="btn" id="zunoExamReset">شروع دوباره</button></div><div id="zunoExamResult" class="exercise-feedback" aria-live="polite" style="margin-top:12px">پاسخ‌ها را انتخاب کن و آزمون را تصحیح کن.</div></div>';
    page.insertAdjacentHTML('beforeend',html);
    const host=$('zunoExamQuestions');
    host.innerHTML=exam.map((q,i)=>'<div class="result" style="margin:8px 0"><b>'+(i+1)+'. '+esc(q[0])+'</b><select data-exam="'+i+'" style="width:100%;margin-top:7px"><option value="">انتخاب پاسخ</option>'+q[1].map((o,j)=>'<option value="'+j+'">'+esc(o)+'</option>').join('')+'</select><small class="muted tiny" id="zunoExamExplain'+i+'"></small></div>').join('');
    $('zunoExamCheck').onclick=()=>{
      let score=0;
      exam.forEach((q,i)=>{const sel=host.querySelector('[data-exam="'+i+'"]');const ok=sel.value!==''&&Number(sel.value)===q[2];if(ok)score++;sel.style.borderColor=ok?'var(--accent)':'var(--danger)';$('zunoExamExplain'+i).innerHTML=ok?'<span>✓ درست · </span><span>'+esc(q[3])+'</span>':'<span>✗ پاسخ: </span><b dir="ltr">'+esc(q[1][q[2]])+'</b><span> · '+esc(q[3])+'</span>';});
      const pct=Math.round(score/exam.length*100);
      $('zunoExamResult').innerHTML='<b>نتیجه: '+score+' از '+exam.length+' ('+pct+'٪)</b><p>'+(pct>=90?'عالی! تسلط بسیار خوبی داری.':pct>=75?'خوب است؛ چند مبحث را دوباره مرور کن.':pct>=60?'در مسیر یادگیری هستی؛ اشتباه‌ها را بررسی کن.':'پیشنهاد می‌شود درس‌ها را مرور و دوباره امتحان کنی.')+'</p><p class="muted tiny">این آزمون تشخیصی تألیفی است و به‌تنهایی مدرک رسمی سطح A1 محسوب نمی‌شود.</p>';
      try{localStorage.setItem('zuno_a1_final_exam',JSON.stringify({score,total:exam.length,pct,date:new Date().toISOString()}));}catch(e){}
    };
    $('zunoExamReset').onclick=()=>{host.querySelectorAll('select').forEach(s=>{s.value='';s.style.borderColor='';});exam.forEach((_,i)=>$('zunoExamExplain'+i).textContent='');$('zunoExamResult').textContent='آزمون دوباره آماده است.';};
  }

  function init() {
    addGrammar(); addDialogues(); addFinalExam();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded',init,{once:true});
  else init();
  window.addEventListener('load',init,{once:true});
})();