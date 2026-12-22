/* Zuno · Starten Wir A1 · Lektion 9 · Kursbuch S.103 · Übung 11 */
(function(){
  'use strict';
  if(window.__zunoL9AppointmentPractice)return;
  window.__zunoL9AppointmentPractice=true;
  const page=document.getElementById('page-book-exercises');
  if(!page)return;
  const panel=document.createElement('section');
  panel.className='panel';
  panel.id='zunoL9AppointmentPractice';
  panel.innerHTML=`
    <div class="row between"><h2 class="section-title">تمرین مکالمه · قرار گذاشتن</h2><span class="chip">Lektion 9 · Kursbuch S.103</span></div>
    <p class="muted tiny">بر اساس جمله‌های تمرین ۱۱؛ پاسخ مناسب را انتخاب کن.</p>
    <div id="zunoL9Questions"></div>
    <button class="btn primary" id="zunoL9Check" type="button">بررسی پاسخ‌ها</button>
    <button class="btn" id="zunoL9Reset" type="button">شروع دوباره</button>
    <div id="zunoL9Result" class="muted tiny" aria-live="polite"></div>`;
  page.appendChild(panel);
  const items=[
   {q:'A: Hast du am Sonntag Zeit?',t:'یکشنبه وقت داری؟',o:['Ja, klar.','Heute nicht.','Wann hast du denn Zeit?'],a:0},
   {q:'B: Was wollen wir am Sonntag machen?',t:'یکشنبه می‌خواهیم چه کار کنیم؟',o:['Hast du Lust?','Wollen wir auf den Flohmarkt gehen?','Ja, wann?'],a:1},
   {q:'A: Wollen wir auf den Flohmarkt gehen?',t:'برویم بازار دست‌دوم‌فروشی؟',o:['Gute Idee.','Heute nicht. Ich muss noch ...','Wann hast du denn Zeit?'],a:0},
   {q:'B: Hast du Lust?',t:'تمایل داری؟',o:['Nein, am Sonntag geht es leider nicht.','Ja, cool!','Wann hast du denn Zeit?'],a:1},
   {q:'A: Wann hast du denn Zeit?',t:'پس چه زمانی وقت داری؟',o:['Am Sonntag.','Hast du Lust?','Was wollen wir machen?'],a:0},
   {q:'B: Kannst du am Sonntag?',t:'یکشنبه می‌توانی؟',o:['Nein, am Sonntag kann ich nicht.','Gute Idee.','Ja, wann?'],a:0}
  ];
  const answers={};
  const root=panel.querySelector('#zunoL9Questions');
  function render(){
    root.innerHTML=items.map((x,i)=>'<div class="result" style="margin:10px 0"><b>'+ (i+1)+'. '+x.q+'</b><p class="muted tiny">'+x.t+'</p>'+x.o.map((v,j)=>'<label style="display:block;margin:8px 0"><input type="radio" name="zunoL9_'+i+'" value="'+j+'" '+(answers[i]===j?'checked':'')+'> '+v+'</label>').join('')+'</div>').join('');
    root.querySelectorAll('input').forEach(el=>el.addEventListener('change',()=>{answers[Number(el.name.split('_')[1])]=Number(el.value);}));
  }
  panel.querySelector('#zunoL9Check').addEventListener('click',()=>{
    const score=items.filter((x,i)=>answers[i]===x.a).length;
    panel.querySelector('#zunoL9Result').textContent='نتیجه: '+score+' از '+items.length+' پاسخ درست. '+(score===items.length?'همه پاسخ‌ها درست است.':'پاسخ‌های درست: '+items.map((x,i)=>(i+1)+') '+x.o[x.a]).join(' | '));
  });
  panel.querySelector('#zunoL9Reset').addEventListener('click',()=>{Object.keys(answers).forEach(k=>delete answers[k]);panel.querySelector('#zunoL9Result').textContent='';render();});
  render();

  const outing=document.createElement('section');
  outing.className='panel';
  outing.id='zunoL9OutingPlanner';
  outing.innerHTML=`
    <div class="row between"><h2 class="section-title">Wir planen einen Ausflug · برنامه‌ریزی گردش</h2><span class="chip">Lektion 9</span></div>
    <p class="muted tiny">جمله‌ها و عبارت‌های روی تخته کلاس، همراه با معنی فارسی.</p>
    <h3 class="section-title">Wohin? · کجا؟</h3>
    <div class="result"><p dir="ltr">ins Kino gehen</p><p>به سینما رفتن</p><p dir="ltr">ins Café gehen</p><p>به کافه رفتن</p><p dir="ltr">in den Park gehen</p><p>به پارک رفتن</p><p dir="ltr">auf den Flohmarkt gehen</p><p>به بازار دست‌دوم‌فروشی رفتن</p></div>
    <h3 class="section-title">Wann? · چه زمانی؟</h3>
    <div class="result"><p dir="ltr">am Samstagabend</p><p>شنبه‌شب</p><p dir="ltr">am Sonntag</p><p>یکشنبه</p><p dir="ltr">am Morgen</p><p>صبح</p><p dir="ltr">am Wochenende</p><p>آخر هفته</p></div>
    <h3 class="section-title">Was machen wir? · چه کار کنیم؟</h3>
    <div class="result"><p dir="ltr">einen Film sehen</p><p>یک فیلم دیدن</p><p dir="ltr">Kaffee trinken</p><p>قهوه نوشیدن</p><p dir="ltr">Fußball spielen</p><p>فوتبال بازی کردن</p><p dir="ltr">Fotos machen</p><p>عکس گرفتن</p></div>
    <h3 class="section-title">جمله‌سازی</h3>
    <div class="result"><p dir="ltr">Ich möchte ins Kino gehen.</p><p>من دوست دارم به سینما بروم.</p><p dir="ltr">Ich möchte ins Café gehen.</p><p>من دوست دارم به کافه بروم.</p><p dir="ltr">Ich möchte in den Park gehen.</p><p>من دوست دارم به پارک بروم.</p><p dir="ltr">Ich möchte auf den Flohmarkt gehen.</p><p>من دوست دارم به بازار دست‌دوم‌فروشی بروم.</p><p dir="ltr">Wir möchten einen Film sehen.</p><p>ما می‌خواهیم یک فیلم ببینیم.</p><p dir="ltr">Wir möchten Kaffee trinken.</p><p>ما می‌خواهیم قهوه بنوشیم.</p><p dir="ltr">Wir möchten Fußball spielen.</p><p>ما می‌خواهیم فوتبال بازی کنیم.</p><p dir="ltr">Wir möchten Fotos machen.</p><p>ما می‌خواهیم عکس بگیریم.</p></div>
    <h3 class="section-title">عبارت‌های مکالمه</h3>
    <div class="result"><p dir="ltr">Was möchtest du machen?</p><p>دوست داری چه کار کنی؟</p><p dir="ltr">Ich möchte ...</p><p>من دوست دارم ...</p><p dir="ltr">Gute Idee!</p><p>ایده خوبیه!</p></div>
    <h3 class="section-title">مکالمه نمونه</h3>
    <div class="result"><p dir="ltr">A: Was möchtest du machen?</p><p>دوست داری چه کار کنی؟</p><p dir="ltr">B: Ich möchte einen Film sehen.</p><p>دوست دارم یک فیلم ببینم.</p><p dir="ltr">A: Gute Idee! Wohin möchtest du gehen?</p><p>ایده خوبیه! دوست داری کجا بروی؟</p><p dir="ltr">B: Ich möchte ins Kino gehen.</p><p>دوست دارم به سینما بروم.</p><p dir="ltr">A: Wann möchtest du gehen?</p><p>چه زمانی دوست داری بروی؟</p><p dir="ltr">B: Am Samstagabend.</p><p>شنبه‌شب.</p></div>
    <h3 class="section-title">نکته گرامری</h3>
    <div class="result"><p><b dir="ltr">möchte</b> = دوست دارم / مایلم</p><p><b dir="ltr">möchtest</b> = دوست داری / مایلی</p><p>بعد از <b dir="ltr">möchte / möchtest</b>، فعل اصلی به آخر جمله می‌رود.</p><p dir="ltr">Ich möchte Kaffee trinken.</p><p>من دوست دارم قهوه بنوشم.</p></div>`;
  page.appendChild(outing);
})();
