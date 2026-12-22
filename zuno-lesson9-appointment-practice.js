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
})();