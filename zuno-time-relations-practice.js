/* Zuno A1 calendar, Tageszeiten and word-relations practice */
(function(){
'use strict';
if(window.__zunoTimeRelationsPracticeLoaded)return;
window.__zunoTimeRelationsPracticeLoaded=true;
const host=document.getElementById('zuno-time-relations-root');if(!host)return;
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const days=[['Montag','دوشنبه','مونتاگ'],['Dienstag','سه‌شنبه','دینستاگ'],['Mittwoch','چهارشنبه','میت‌وُخ'],['Donnerstag','پنج‌شنبه','دونِرستاگ'],['Freitag','جمعه','فرایتاگ'],['Samstag','شنبه','زامستاگ'],['Sonntag','یکشنبه','زونتاگ']];
const months=[['Januar','ژانویه','یانوآر'],['Februar','فوریه','فِبروآر'],['März','مارس','مِرتس'],['April','آوریل','آپریل'],['Mai','مه','مای'],['Juni','ژوئن','یونی'],['Juli','ژوئیه','یولی'],['August','اوت','آوگوست'],['September','سپتامبر','زِپتِمبِر'],['Oktober','اکتبر','اوکتوبِر'],['November','نوامبر','نووِمبِر'],['Dezember','دسامبر','دِتسِمبِر']];
const times=[['der Morgen','صبح','دِر مورگِن'],['morgens','صبح‌ها','مورگِنس'],['der Vormittag','قبل‌ازظهر','فورمیتاگ'],['vormittags','در ساعات قبل‌ازظهر','فورمیتاگس'],['der Mittag','ظهر','میتاگ'],['der Nachmittag','بعدازظهر','ناخمیتاگ'],['nachmittags','بعدازظهرها','ناخمیتاگس'],['der Abend','عصر / شب','آبِنت'],['abends','عصرها / شب‌ها','آبِنتس'],['die Nacht','شب','ناخت'],['heute','امروز','هویته'],['morgen','فردا','مورگِن'],['übermorgen','پس‌فردا','اوبرمورگِن'],['gestern','دیروز','گِسترن'],['vorgestern','پریروز','فورگِسترن']];
const relations=[
['gut','خوب','prima','عالی','schlecht','بد'],['groß','بزرگ','riesig','بسیار بزرگ','klein','کوچک'],['schön','زیبا','hübsch','قشنگ','hässlich','زشت'],['schnell','سریع','rasch','تند','langsam','آهسته'],['teuer','گران','kostspielig','پرهزینه','billig','ارزان'],['warm','گرم','mild','ملایم','kalt','سرد'],['glücklich','خوشحال','froh','شاد','traurig','غمگین'],['beginnen','شروع کردن','anfangen','آغاز کردن','beenden','تمام کردن'],['sprechen','صحبت کردن','reden','حرف زدن','schweigen','سکوت کردن'],['leicht','آسان / سبک','einfach','ساده','schwer','سخت / سنگین'],['alt','قدیمی / پیر','betagt','سالخورده','jung','جوان'],['sauber','تمیز','rein','پاک','schmutzig','کثیف']];
const questions=[
['روز دوشنبه به آلمانی کدام است؟',['Montag','Dienstag','Mittwoch'],0,'Montag = دوشنبه.'],
['بعد از Mittwoch چه روزی می‌آید؟',['Freitag','Donnerstag','Dienstag'],1,'ترتیب: Mittwoch، Donnerstag.'],
['روز جمعه کدام است؟',['Samstag','Freitag','Sonntag'],1,'Freitag = جمعه.'],
['ماه ژانویه کدام است؟',['Januar','Juni','Juli'],0,'Januar = ژانویه.'],
['بعد از März کدام ماه می‌آید؟',['Mai','April','Februar'],1,'ترتیب: März، April.'],
['ماه دسامبر کدام است؟',['November','Oktober','Dezember'],2,'Dezember = دسامبر.'],
['«قبل‌ازظهر» به آلمانی چیست؟',['Nachmittag','Vormittag','Abend'],1,'der Vormittag = قبل‌ازظهر.'],
['«بعدازظهر» به آلمانی چیست؟',['Nachmittag','Morgen','Nacht'],0,'der Nachmittag = بعدازظهر.'],
['«فردا» کدام است؟',['gestern','heute','morgen'],2,'morgen = فردا؛ با der Morgen (صبح) فرق دارد.'],
['«پس‌فردا» کدام است؟',['übermorgen','vorgestern','heute'],0,'übermorgen = پس‌فردا.'],
['صبح‌ها (به‌طور معمول) کدام است؟',['morgens','abends','nachts'],0,'morgens = صبح‌ها.'],
['«عصرها» کدام است؟',['vormittags','abends','mittags'],1,'abends = عصرها / شب‌ها.'],
['متضاد schnell چیست؟',['rasch','langsam','schnell'],1,'schnell ↔ langsam.'],
['مترادف schön کدام است؟',['hässlich','hübsch','klein'],1,'schön ≈ hübsch.'],
['متضاد teuer چیست؟',['billig','kostspielig','prima'],0,'teuer ↔ billig.'],
['مترادف sprechen کدام است؟',['schweigen','reden','beenden'],1,'sprechen ≈ reden.'],
['متضاد glücklich چیست؟',['froh','traurig','prima'],1,'glücklich ↔ traurig.'],
['متضاد sauber چیست؟',['rein','schmutzig','sauber'],1,'sauber ↔ schmutzig.']
];
let index=0,score=0,answered=false;
const style=document.createElement('style');style.textContent=`
.ztr-tabs{display:flex;flex-wrap:wrap;gap:7px;margin:12px 0}.ztr-tabs button{border:1px solid var(--line);border-radius:10px;padding:8px 11px;background:var(--panel2);color:var(--text)}.ztr-tabs button[aria-pressed=true]{border-color:var(--accent);background:var(--accent2);font-weight:800}.ztr-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(125px,1fr));gap:8px}.ztr-word{padding:10px;border:1px solid var(--line);border-radius:11px;background:var(--panel2)}.ztr-word b{display:block;direction:ltr;text-align:left}.ztr-word small{display:block;color:var(--muted);margin-top:3px}.ztr-rel{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:8px}.ztr-rel>div{border:1px solid var(--line);border-radius:11px;padding:10px;background:var(--panel2)}.ztr-q{padding:14px;border:1px solid var(--line);border-radius:13px;background:var(--panel2);margin:12px 0}.ztr-opt{display:block;width:100%;text-align:left;direction:ltr;margin:7px 0;padding:10px;border:1px solid var(--line);border-radius:9px;background:var(--panel);color:var(--text)}.ztr-opt:disabled{opacity:1}.ztr-feedback{min-height:25px;margin-top:9px;font-size:13px}.ztr-note{padding:11px;border-radius:10px;background:var(--panel2);margin:8px 0}.ztr-score{font-weight:800;color:var(--accent)}`;document.head.appendChild(style);
host.innerHTML=`
<div class="panel"><h2 class="section-title">تقویم و زمان در آلمانی</h2><p class="muted tiny">روزهای هفته و ماه‌ها در واژه‌نامه زونو وجود دارند؛ اینجا آن‌ها را با تمرین و گرامر کاربردی مرور کن.</p>
<div class="ztr-tabs"><button data-tab="days" aria-pressed="true">روزهای هفته</button><button data-tab="months" aria-pressed="false">ماه‌های سال</button><button data-tab="times" aria-pressed="false">اوقات روز</button><button data-tab="relations" aria-pressed="false">مترادف و متضاد</button><button data-tab="quiz" aria-pressed="false">تمرین ترکیبی</button></div>
<div data-panel="days"><div class="ztr-grid">${days.map((x,i)=>'<div class="ztr-word"><b>'+(i+1)+'. '+x[0]+'</b>'+x[1]+'<small>تلفظ: '+x[2]+'</small></div>').join('')}</div><div class="ztr-note"><b>نکته گرامری:</b> برای گفتن «در روزِ ...» از <b dir="ltr">am</b> استفاده کن: <span dir="ltr">am Montag</span> = روز دوشنبه. <span dir="ltr">Am Montag lerne ich Deutsch.</span> = دوشنبه آلمانی می‌خوانم.</div></div>
<div data-panel="months" hidden><div class="ztr-grid">${months.map((x,i)=>'<div class="ztr-word"><b>'+(i+1)+'. der '+x[0]+'</b>'+x[1]+'<small>تلفظ: '+x[2]+'</small></div>').join('')}</div><div class="ztr-note"><b>نکته گرامری:</b> برای گفتن «در ماهِ ...» از <b dir="ltr">im</b> استفاده کن: <span dir="ltr">im Januar</span> = در ژانویه. <span dir="ltr">Ich habe im August Urlaub.</span> = من در ماه اوت تعطیلات دارم.</div></div>
<div data-panel="times" hidden><div class="ztr-grid">${times.map(x=>'<div class="ztr-word"><b>'+x[0]+'</b>'+x[1]+'<small>تلفظ: '+x[2]+'</small></div>').join('')}</div><div class="ztr-note"><b>فرق مهم:</b> <span dir="ltr">der Morgen</span> یعنی «صبح»، اما <span dir="ltr">morgen</span> یعنی «فردا».<br><span dir="ltr">heute Morgen</span> = امروز صبح · <span dir="ltr">morgen früh</span> = فردا صبح.</div><div class="ztr-note"><b>نمونه‌ها:</b><br><span dir="ltr">Ich arbeite vormittags.</span> = من قبل‌ازظهرها کار می‌کنم.<br><span dir="ltr">Am Nachmittag lerne ich Deutsch.</span> = بعدازظهر آلمانی می‌خوانم.<br><span dir="ltr">Wir kommen morgen.</span> = ما فردا می‌آییم.</div></div>
<div data-panel="relations" hidden><p class="muted tiny">مترادف‌ها معنی نزدیک دارند و متضادها معنی مخالف. این فهرست مستقل از نمایش مترادف و متضاد در نتایج دیکشنری است.</p><div class="ztr-rel">${relations.map(x=>'<div><b dir="ltr">'+x[0]+'</b> · '+x[1]+'<p class="tiny">مترادف: <b dir="ltr">'+x[2]+'</b> · '+x[3]+'</p><p class="tiny">متضاد: <b dir="ltr">'+x[4]+'</b> · '+x[5]+'</p></div>').join('')}</div></div>
<div data-panel="quiz" hidden><div class="row between"><b>تمرین ترکیبی تقویم، زمان و روابط واژگان</b><span class="chip" id="ztr-count">۱ از ${questions.length}</span></div><div class="ztr-q"><div id="ztr-question" style="font-weight:800"></div><div id="ztr-options"></div><div id="ztr-feedback" class="ztr-feedback"></div></div><div class="row between"><span class="ztr-score" id="ztr-score">امتیاز: ۰</span><button class="btn primary" id="ztr-next">سؤال بعدی</button></div><button class="btn" id="ztr-reset" style="margin-top:9px">شروع دوباره</button></div>
</div>`;
const tabs=[...host.querySelectorAll('[data-tab]')],panels=[...host.querySelectorAll('[data-panel]')];
tabs.forEach(b=>b.addEventListener('click',()=>{tabs.forEach(x=>x.setAttribute('aria-pressed',String(x===b)));panels.forEach(p=>p.hidden=p.dataset.panel!==b.dataset.tab)}));
function render(){const q=questions[index];host.querySelector('#ztr-count').textContent=(index+1)+' از '+questions.length;host.querySelector('#ztr-question').textContent=q[0];host.querySelector('#ztr-options').innerHTML=q[1].map((o,i)=>'<button class="ztr-opt" data-choice="'+i+'">'+esc(o)+'</button>').join('');host.querySelector('#ztr-feedback').textContent='';answered=false;host.querySelectorAll('[data-choice]').forEach(b=>b.addEventListener('click',()=>{if(answered)return;answered=true;const ok=Number(b.dataset.choice)===q[2];if(ok)score++;host.querySelectorAll('[data-choice]').forEach(x=>{x.disabled=true;if(Number(x.dataset.choice)===q[2])x.style.borderColor='#35a66b'});host.querySelector('#ztr-feedback').textContent=(ok?'✓ درست است. ':'✗ پاسخ درست: '+q[1][q[2]]+'. ')+q[3];host.querySelector('#ztr-score').textContent='امتیاز: '+score+' از '+(index+1)}))}
host.querySelector('#ztr-next').addEventListener('click',()=>{if(!answered){host.querySelector('#ztr-feedback').textContent='اول یک گزینه انتخاب کن.';return}index=(index+1)%questions.length;if(index===0)score=0;render()});
host.querySelector('#ztr-reset').addEventListener('click',()=>{index=0;score=0;render()});
render();
})();