/* Zuno grammar and lookup reliability upgrade — Dativ + resilient controls. */
(function () {
  'use strict';
  if (window.__zunoDativUpgradeV1) return;
  window.__zunoDativUpgradeV1 = true;
  const $ = id => document.getElementById(id);
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const norm = s => String(s || '').toLocaleLowerCase('de-DE').normalize('NFKC').replace(/\s+/g,' ').trim();

  function addDativLesson() {
    if (!Array.isArray(grammarLessons) || grammarLessons.some(g => /dativ|داتیو/i.test(g.t))) return;
    grammarLessons.push({
      t: 'حالت داتیو Dativ · مفعول غیرمستقیم',
      lessonTag: 'گرامر پایه A1–A2 · Dativ',
      d: 'Dativ برای شخص یا چیزی به کار می‌رود که دریافت‌کنندهٔ عمل است؛ در فارسی اغلب با «به / برای» ترجمه می‌شود. بعد از بعضی حرف اضافه‌ها نیز همیشه Dativ می‌آید.',
      x: 'حرف تعریف معین: der → dem · die → der · das → dem · جمع die → den (+ معمولاً n به اسم)\nحرف تعریف نامعین: ein → einem · eine → einer · ein → einem\nضمیرها: ich → mir · du → dir · er → ihm · sie → ihr · es → ihm · wir → uns · ihr → euch · sie/Sie → ihnen/Ihnen\nحرف اضافه‌های مهم: mit, nach, aus, bei, seit, von, zu, gegenüber',
      e: 'Ich helfe dem Mann. = من به آن مرد کمک می‌کنم.\nIch fahre mit dem Bus. = من با اتوبوس می‌روم.\nDas Buch gehört der Frau. = کتاب متعلق به آن خانم است.\nIch gebe dem Kind einen Apfel. = من به کودک یک سیب می‌دهم.\nWir sprechen mit unseren Freunden. = ما با دوستانمان صحبت می‌کنیم.',
      q: 'جای خالی را کامل کن: Ich fahre mit ___ Bus.',
      o: ['der','den','dem'],
      a: 2,
      h: 'Bus مذکر است و حرف اضافهٔ mit همیشه Dativ می‌گیرد؛ der Bus → mit dem Bus.'
    });
    const sel = $('grammarSelect');
    if (sel) {
      const current = Number(sel.value) || 0;
      sel.innerHTML = grammarLessons.map((g,i) => '<option value="' + i + '">' + (i+1) + '. ' + esc(g.t) + '</option>').join('');
      sel.value = String(Math.min(current, grammarLessons.length - 1));
      if (typeof renderGrammar === 'function') renderGrammar();
    }
  }

  const dativQuestions = [
    {q:'Ich helfe ___ Frau.',o:['die','der','den'],a:1,e:'helfen از Dativ استفاده می‌کند؛ die Frau → der Frau.'},
    {q:'Er fährt mit ___ Auto.',o:['dem','das','den'],a:0,e:'mit همیشه Dativ می‌گیرد؛ das Auto → dem Auto.'},
    {q:'Wir gehen zu ___ Arzt.',o:['der','den','dem'],a:2,e:'zu همیشه Dativ می‌گیرد؛ der Arzt → dem Arzt.'},
    {q:'Das Geschenk ist für ___.',o:['meinem','mich','mir'],a:1,e:'für همیشه Akkusativ می‌گیرد؛ این سؤال برای مقایسه است: für mich.'},
    {q:'Kannst du ___ helfen?',o:['ich','mich','mir'],a:2,e:'فعل helfen با Dativ می‌آید؛ ich → mir.'},
    {q:'Sie wohnt bei ___ Eltern.',o:['ihren','ihre','ihrer'],a:0,e:'bei همیشه Dativ می‌گیرد؛ جمع: bei ihren Eltern.'},
    {q:'Ich gebe ___ Kind das Buch.',o:['dem','den','das'],a:0,e:'دریافت‌کنندهٔ هدیه Dativ است؛ das Kind → dem Kind.'},
    {q:'Wir kommen aus ___ Türkei.',o:['die','der','den'],a:1,e:'aus همیشه Dativ می‌گیرد؛ die Türkei → der Türkei.'}
  ];
  function addDativPractice() {
    const page = $('page-grammar');
    if (!page || $('zunoDativPractice')) return;
    page.insertAdjacentHTML('beforeend',
      '<section class="panel" id="zunoDativPractice"><div class="row between"><h3 class="section-title">تمرین اختصاصی داتیو (Dativ)</h3><span class="chip">۸ سؤال</span></div><p class="muted tiny">گزینه‌ها را انتخاب کن و در پایان پاسخ‌ها را بررسی کن. برای هر سؤال توضیح فارسی نمایش داده می‌شود.</p><div id="zunoDativQuestions" class="past-practice-list"></div><div class="row" style="margin-top:12px"><button type="button" class="btn primary" id="zunoDativCheck">بررسی پاسخ‌ها</button><button type="button" class="btn" id="zunoDativReset">شروع دوباره</button></div><div id="zunoDativFeedback" class="exercise-feedback" aria-live="polite">هنوز پاسخ‌ها بررسی نشده‌اند.</div></section>');
    const host = $('zunoDativQuestions');
    host.innerHTML = dativQuestions.map((q,i) => '<div class="past-question"><label>'+(i+1)+'. '+esc(q.q)+'</label><select data-dativ="'+i+'"><option value="">انتخاب پاسخ</option>'+q.o.map((v,j)=>'<option value="'+j+'">'+esc(v)+'</option>').join('')+'</select><small id="zunoDativExplain'+i+'"></small></div>').join('');
    $('zunoDativCheck').onclick = () => {
      let score = 0, unanswered = 0;
      dativQuestions.forEach((q,i) => {
        const el = host.querySelector('[data-dativ="'+i+'"]');
        const ok = el.value !== '' && Number(el.value) === q.a;
        if (el.value === '') unanswered++;
        if (ok) score++;
        el.style.borderColor = ok ? 'var(--accent)' : 'var(--danger)';
        $('zunoDativExplain'+i).textContent = (ok ? '✓ درست — ' : '✗ پاسخ درست: '+q.o[q.a]+' — ') + q.e;
      });
      $('zunoDativFeedback').textContent = 'نتیجه: '+score+' از '+dativQuestions.length+' درست است.'+(unanswered ? ' پاسخ خالی: '+unanswered+'.' : '');
    };
    $('zunoDativReset').onclick = () => {
      host.querySelectorAll('select').forEach((el,i)=>{el.value='';el.style.borderColor='';$('zunoDativExplain'+i).textContent='';});
      $('zunoDativFeedback').textContent='تمرین دوباره آماده است.';
    };
  }

  function repairDictionary() {
    const input=$('dictSearch'), results=$('dictResults');
    if (!input || !results) return;
    const run = () => {
      if (typeof searchDict === 'function') { searchDict(); return; }
      const q=norm(input.value);
      if (!q) { results.innerHTML='<div class="empty">واژه آلمانی یا معنی فارسی را وارد کن.</div>'; return; }
      if (typeof words === 'undefined' || !Array.isArray(words)) {
        results.innerHTML='<div class="empty">واژه‌نامه بارگذاری نشد؛ صفحه را یک‌بار تازه‌سازی کن.</div>'; return;
      }
      const matches=words.filter(w=>[w[0],w[1],w[2]].some(v=>norm(v).includes(q)));
      results.innerHTML=matches.length ? matches.slice(0,20).map(w=>'<div class="result" style="margin:8px 0"><div class="row between"><b dir="ltr">'+esc(w[0])+'</b><span class="chip">'+esc(w[4]||'—')+'</span></div><p>'+esc(w[1]||'')+'</p><small class="muted">تلفظ: '+esc(w[3]||'—')+' · جمع: '+esc(w[5]||'—')+'</small></div>').join('') : '<div class="empty">واژه‌ای پیدا نشد؛ املای دیگری را امتحان کن.</div>';
    };
    input.addEventListener('input',run);
    input.addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();run();}});
    const clear=$('dictSearchClear');
    if(clear) clear.addEventListener('click',()=>{input.value='';run();input.focus();});
    run();
  }

  function repairVerbControls() {
    const input=$('verbInput'),button=$('conjugate'),search=$('verbLibrarySearch');
    if (button && typeof conj === 'function') button.addEventListener('click',()=>conj());
    if (input && typeof conj === 'function') input.addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();conj();}});
    if (search && typeof renderVerbLibrary === 'function') search.addEventListener('input',()=>renderVerbLibrary());
  }

  function init() {
    addDativLesson();
    addDativPractice();
    repairDictionary();
    repairVerbControls();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded',init,{once:true});
  else init();
})();