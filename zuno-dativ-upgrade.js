/* Zuno Dativ worksheet + dictionary reliability — integrated in the existing grammar module. */
(function () {
  'use strict';
  if (window.__zunoDativUpgradeV2) return;
  window.__zunoDativUpgradeV2 = true;
  const $ = id => document.getElementById(id);
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const norm = s => String(s || '').toLocaleLowerCase('de-DE').normalize('NFKC').replace(/[.!?،,؛;:]/g,'').replace(/\s+/g,' ').trim();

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

  const worksheets = [
    {title:'Übung 1: حرف تعریف معین در Dativ',hint:'مثال: der Mann → dem Mann',type:'text',items:[
      ['der Lehrer','dem Lehrer'],['die Frau','der Frau'],['das Kind','dem Kind'],['die Kinder','den Kindern'],
      ['der Arzt','dem Arzt'],['die Schwester','der Schwester'],['das Mädchen','dem Mädchen'],['die Freunde','den Freunden']
    ]},
    {title:'Übung 2: حرف تعریف نامعین در Dativ',hint:'مثال: ein Mann → einem Mann',type:'text',items:[
      ['ein Lehrer','einem Lehrer'],['eine Mutter','einer Mutter'],['ein Kind','einem Kind'],
      ['eine Schwester','einer Schwester'],['ein Hund','einem Hund'],['eine Freundin','einer Freundin']
    ]},
    {title:'Übung 3: شکل درست را کامل کن',hint:'کلمه داخل پرانتز را به شکل Dativ تبدیل کن.',type:'text',items:[
      ['Ich helfe ___ Mutter. (meine)','meiner'],['Das Buch gehört ___ Vater. (mein)','meinem'],
      ['Er hilft ___ Kind. (das)','dem'],['Wir danken ___ Lehrerin. (unsere)','unserer'],
      ['Sie hilft ___ Bruder. (ihr)','ihrem'],['Das Fahrrad gehört ___ Mann. (der)','dem'],
      ['Ich helfe ___ Freunden. (meine)','meinen'],['Das Kleid gefällt ___ Frau. (die)','der']
    ]},
    {title:'Übung 4: اشتباه را پیدا و اصلاح کن',hint:'در هر جمله دقیقاً یک اشتباه وجود دارد. جملهٔ کامل و درست را بنویس.',type:'text',items:[
      ['Ich helfe der Mann.','Ich helfe dem Mann.'],['Er hilft die Frau.','Er hilft der Frau.'],
      ['Wir danken den Lehrer.','Wir danken dem Lehrer.'],['Das Auto gehört meiner Vater.','Das Auto gehört meinem Vater.'],
      ['Ich helfe die Kinder.','Ich helfe den Kindern.'],['Sie spricht mit der Bruder.','Sie spricht mit dem Bruder.'],
      ['Er fährt mit den Bus.','Er fährt mit dem Bus.'],['Das Geschenk gehört der Kind.','Das Geschenk gehört dem Kind.']
    ]},
    {title:'Übung 5: جمله‌سازی',hint:'با کلمات داده‌شده یک جملهٔ درست بساز.',type:'text',items:[
      ['ich / helfen / meine Mutter','Ich helfe meiner Mutter.'],
      ['das Buch / gehören / mein Bruder','Das Buch gehört meinem Bruder.'],
      ['der Lehrer / helfen / der Schüler','Der Lehrer hilft dem Schüler.'],
      ['das Kleid / gefallen / ich','Das Kleid gefällt mir.'],
      ['wir / danken / unsere Lehrerin','Wir danken unserer Lehrerin.'],
      ['das Auto / gehören / meine Schwester','Das Auto gehört meiner Schwester.'],
      ['er / helfen / sein Vater','Er hilft seinem Vater.'],
      ['die Kinder / helfen / ihre Eltern','Die Kinder helfen ihren Eltern.']
    ]},
    {title:'Übung 6: به سؤال‌ها با جملهٔ کامل جواب بده',hint:'از عبارت داخل پرانتز استفاده کن و پاسخ کامل بنویس.',type:'text',items:[
      ['Wem hilfst du? (meine Mutter)','Ich helfe meiner Mutter.'],
      ['Wem gehört das Buch? (mein Bruder)','Das Buch gehört meinem Bruder.'],
      ['Wem hilfst du? (mein Freund)','Ich helfe meinem Freund.'],
      ['Wem gehört das Handy? (meine Schwester)','Das Handy gehört meiner Schwester.'],
      ['Wem dankst du? (dein Lehrer)','Ich danke deinem Lehrer.']
    ]}
  ];

  function addDativPractice() {
    const page = $('page-grammar');
    if (!page || $('zunoDativPractice')) return;
    page.insertAdjacentHTML('beforeend',
      '<section class="panel" id="zunoDativPractice"><div class="row between"><h3 class="section-title">کاربرگ تمرین داتیو (Dativ) · A1</h3><span class="chip">۶ نوع تمرین</span></div><p class="muted tiny">پاسخ‌ها را در کادرها بنویس و دکمهٔ بررسی همان تمرین را بزن. بعد از بررسی، پاسخ درست و نتیجه نمایش داده می‌شود.</p><div id="zunoDativWorksheets"></div></section>');
    const host = $('zunoDativWorksheets');
    host.innerHTML = worksheets.map((w,wi) =>
      '<section class="past-question" style="margin:12px 0"><div class="row between"><b>'+esc(w.title)+'</b><span class="chip">'+w.items.length+' سؤال</span></div><p class="muted tiny">'+esc(w.hint)+'</p><div class="past-practice-list">'+w.items.map((it,i)=>
        '<div class="past-question"><label for="zunoDativW'+wi+'_'+i+'">'+(i+1)+'. <span dir="ltr" style="display:inline-block;text-align:left">'+esc(it[0])+'</span></label><input id="zunoDativW'+wi+'_'+i+'" type="text" dir="auto" autocomplete="off" placeholder="پاسخ را بنویس"><small id="zunoDativWE'+wi+'_'+i+'" aria-live="polite"></small></div>'
      ).join('')+'</div><div class="row" style="margin-top:10px"><button type="button" class="btn primary" data-dativ-worksheet="'+wi+'">بررسی این تمرین</button><button type="button" class="btn" data-dativ-reset="'+wi+'">پاک کردن پاسخ‌ها</button></div><div class="exercise-feedback" id="zunoDativWF'+wi+'" aria-live="polite">هنوز بررسی نشده است.</div></section>'
    ).join('');
    host.querySelectorAll('[data-dativ-worksheet]').forEach(btn => btn.addEventListener('click', () => {
      const wi=Number(btn.dataset.dativWorksheet), w=worksheets[wi];let score=0,empty=0;
      w.items.forEach((it,i)=>{
        const el=$('zunoDativW'+wi+'_'+i),note=$('zunoDativWE'+wi+'_'+i),ok=norm(el.value)===norm(it[1]);
        if(!el.value.trim())empty++;
        if(ok)score++;
        el.style.borderColor=ok?'#55b98a':'var(--danger)';
        note.textContent=(ok?'✓ درست':'✗ پاسخ درست: '+it[1]);
        note.style.color=ok?'#55b98a':'var(--danger)';
      });
      $('zunoDativWF'+wi).textContent='نتیجه: '+score+' از '+w.items.length+' پاسخ درست.'+(empty?' پاسخ خالی: '+empty+'.':'');
    }));
    host.querySelectorAll('[data-dativ-reset]').forEach(btn => btn.addEventListener('click',()=>{
      const wi=Number(btn.dataset.dativReset),w=worksheets[wi];
      w.items.forEach((_,i)=>{const el=$('zunoDativW'+wi+'_'+i),note=$('zunoDativWE'+wi+'_'+i);el.value='';el.style.borderColor='';note.textContent='';});
      $('zunoDativWF'+wi).textContent='تمرین دوباره آماده است.';
    }));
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

  function init() {
    addDativLesson();
    addDativPractice();
    repairDictionary();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded',init,{once:true});
  else init();
})();
