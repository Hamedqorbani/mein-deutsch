/* Zuno A1 lesson practice: lessons 1–7. Immediate typing feedback. */
(function(){
'use strict';
if(window.__zunoA1CorePracticeLoaded)return;
window.__zunoA1CorePracticeLoaded=true;
const section=document.getElementById('page-book-exercises');
if(!section)return;
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const norm=s=>String(s??'').toLocaleLowerCase('de').normalize('NFC').replace(/[يى]/g,'ی').replace(/ك/g,'ک').replace(/[.,!?؟؛:،]/g,' ').replace(/[\u200c\u200f\u202a-\u202e]/g,'').replace(/\s+/g,' ').trim();
const lessons=[
{n:1,title:'سلام و معرفی',items:[
['fill','Ich ___ Hamed.','من حامد هستم.',['heiße'],'فعل heißen با ich'],
['fill','Woher ___ du?','اهل کجا هستی؟',['kommst'],'فعل kommen با du'],
['order','wohne / ich / in Karaj','من در کرج زندگی می‌کنم.',['Ich wohne in Karaj.'],''],
['choice','پاسخ درست به «Wie heißt du?» کدام است؟','اسمت چیست؟',['Ich heiße Hamed.','Ich bin dreißig Jahre alt.','Ich wohne in Karaj.'],['Ich heiße Hamed.']],
['fill','Ich ___ aus dem Iran.','من اهل ایران هستم.',['komme'],'فعل kommen با ich'],
['translate','به آلمانی بنویس: من در کرج زندگی می‌کنم.','ترجمه فارسی به آلمانی',['Ich wohne in Karaj.'],'ترجمه جمله با فعل wohnen']
]},
{n:2,title:'زبان و کلاس',items:[
['fill','Ich ___ Persisch.','من فارسی صحبت می‌کنم.',['spreche'],'فعل sprechen با ich'],
['order','Deutsch / ich / lerne','من آلمانی یاد می‌گیرم.',['Ich lerne Deutsch.'],''],
['choice','برای درخواست آهسته صحبت کردن کدام جمله مناسب است؟','لطفاً آهسته صحبت کنید.',['Sprechen Sie bitte langsam.','Ich heiße Hamed.','Guten Abend.'],['Sprechen Sie bitte langsam.']],
['fill','Wie sagt man das ___ Deutsch?','این را به آلمانی چگونه می‌گویند؟',['auf'],''],
['order','Sie / bitte / wiederholen','لطفاً تکرار کنید.',['Wiederholen Sie bitte.','Bitte wiederholen Sie.'],''],
['translate','به آلمانی بنویس: من فارسی صحبت می‌کنم.','ترجمه فارسی به آلمانی',['Ich spreche Persisch.'],'صرف فعل sprechen']
]},
{n:3,title:'اشخاص و خانواده',items:[
['fill','Das ist ___ Mutter.','این مادر من است.',['meine'],'ضمیر ملکی برای Mutter'],
['fill','Ich ___ einen Bruder.','من یک برادر دارم.',['habe'],'فعل haben با ich'],
['order','eine Schwester / ich / habe','من یک خواهر دارم.',['Ich habe eine Schwester.'],''],
['choice','کدام ضمیر برای «پدر» درست است؟','او (مذکر)',['er','sie','es'],['er']],
['choice','معنی «der Mann» چیست؟','واژهٔ پایه برای اشخاص',['مرد','زن','کودک'],['مرد']],
['fill','Er ___ in Berlin.','او در برلین زندگی می‌کند.',['wohnt'],'فعل wohnen با er'],
['verb','صرف فعل haben برای ich را بنویس.','من دارم.',['habe'],'صرف فعل برای ضمیر ich'],
['choice','معنی «der Hund» چیست؟','واژهٔ حیوانات',['سگ','گربه','اسب'],['سگ'],'واژگان پایه A1']
]},
{n:4,title:'روزمرگی و ساعت',items:[
['fill','Es ist sieben ___.','ساعت هفت است.',['Uhr'],''],
['order','Ich / um sieben Uhr / stehe / auf','من ساعت هفت بیدار می‌شوم.',['Ich stehe um sieben Uhr auf.'],'فعل جداشدنی aufstehen'],
['choice','معنی «halb neun» چیست؟','ساعت چند؟',['۸:۳۰','۹:۳۰','۸:۱۵'],['۸:۳۰']],
['fill','Ich arbeite ___ acht bis siebzehn Uhr.','من از ساعت هشت تا هفده کار می‌کنم.',['von'],'von ... bis'],
['order','Wie spät / es / ist','ساعت چند است؟',['Wie spät ist es?'],'']
]},
{n:5,title:'غذا و خرید',items:[
['fill','Ich esse ___ Apfel.','من یک سیب می‌خورم.',['einen'],'آرتیکل نامعین مذکر در Akkusativ'],
['choice','آرتیکل درست برای Milch کدام است؟','شیر',['der','die','das'],['die']],
['order','Ich / gern / Tee / trinke','من با علاقه چای می‌نوشم.',['Ich trinke gern Tee.'],''],
['fill','Was ___ das?','این چقدر قیمت دارد؟',['kostet'],'فعل kosten با das'],
['choice','کدام جمله یعنی «من آب می‌خواهم»؟','انتخاب ترجمه درست',['Ich möchte Wasser.','Ich bin Wasser.','Ich wohne Wasser.'],['Ich möchte Wasser.']],
['choice','معنی «der Kaffee» چیست؟','واژگان نوشیدنی‌ها',['قهوه','چای','آب'],['قهوه'],'واژگان غذا و نوشیدنی'],
['choice','معنی «die Banane» چیست؟','واژگان خوراکی‌ها',['موز','سیب','نان'],['موز'],'واژگان غذا و خرید'],
['choice','معنی «das Brot» چیست؟','واژگان خوراکی‌ها',['نان','پنیر','تخم‌مرغ'],['نان'],'واژگان غذا و خرید'],
['choice','معنی «das Ei» چیست؟','واژگان خوراکی‌ها',['تخم‌مرغ','موز','سیب'],['تخم‌مرغ'],'واژگان غذا و خرید']
]},
{n:6,title:'خانه و شهر',items:[
['fill','Ich wohne ___ Karaj.','من در کرج زندگی می‌کنم.',['in'],''],
['choice','معنی «nicht weit» چیست؟','توصیف فاصله',['دور نیست','خیلی گران','خیلی شلوغ'],['دور نیست']],
['order','in Karaj / ich / wohne','من در کرج زندگی می‌کنم.',['Ich wohne in Karaj.'],''],
['fill','Die Geschäfte sind ___ weit.','مغازه‌ها دور نیستند.',['nicht'],''],
['choice','کدام عبارت یعنی «در شهر»؟','عبارت مکانی',['in der Stadt','am Bahnhof','im Zimmer'],['in der Stadt']],
['choice','معنی «der Tisch» چیست؟','واژگان خانه',['میز','صندلی','چراغ'],['میز'],'واژگان وسایل خانه'],
['choice','معنی «der Stuhl» چیست؟','واژگان خانه',['صندلی','میز','پنجره'],['صندلی'],'واژگان وسایل خانه'],
['choice','معنی «der Schlüssel» چیست؟','واژگان روزمره',['کلید','کیف','بطری'],['کلید'],'واژگان روزمره'],
['choice','معنی «die Tasche» چیست؟','واژگان روزمره',['کیف','کلید','کتاب'],['کیف'],'واژگان روزمره'],
['choice','معنی «die Lampe» چیست؟','واژگان خانه',['چراغ','پنجره','در'],['چراغ'],'واژگان وسایل خانه'],
['choice','معنی «die Zeitung» چیست؟','واژگان روزمره',['روزنامه','کتاب','نامه'],['روزنامه'],'واژگان روزمره'],
['choice','معنی «die Jacke» چیست؟','واژگان پوشاک',['ژاکت','کفش','پیراهن'],['ژاکت'],'واژگان پوشاک'],
['choice','معنی «die Flasche» چیست؟','واژگان روزمره',['بطری','لیوان','بشقاب'],['بطری'],'واژگان روزمره'],
['choice','معنی «das Buch» چیست؟','واژگان روزمره',['کتاب','روزنامه','دفتر'],['کتاب'],'واژگان روزمره'],
['choice','معنی «das Handy» چیست؟','واژگان روزمره',['تلفن همراه','ماشین','رادیو'],['تلفن همراه'],'واژگان روزمره'],
['choice','معنی «das Auto» چیست؟','واژگان شهر',['ماشین','اتوبوس','قطار'],['ماشین'],'واژگان شهر'],
['choice','معنی «das Fenster» چیست؟','واژگان خانه',['پنجره','در','دیوار'],['پنجره'],'واژگان وسایل خانه']
]},
{n:7,title:'آب‌وهوا و گذشته (war / waren / Perfekt)',items:[
['choice','Ich kenne Ali. Ich kenne ___.','من علی را می‌شناسم. من او را می‌شناسم.',['er','ihn','ihm'],['ihn'],'در Akkusativ، ضمیر er به ihn تبدیل می‌شود.'],
['choice','Du kennst Hamed. Du kennst ___.','تو حامد را می‌شناسی. تو او را می‌شناسی.',['ich','mich','mir'],['ihn'],'Hamed مذکر است؛ ضمیر مفعولی او ihn است.'],
['fill','Kennt ihr Hamed und Fariborz? – Ja, wir kennen ___.','آیا حامد و فریبرز را می‌شناسید؟ بله، ما آن‌ها را می‌شناسیم.',['sie'],'ضمیر sie برای آن‌ها در Akkusativ نیز sie است.'],
['choice','Ich sehe meine Schwester. Ich sehe ___.','من خواهرم را می‌بینم. من او را می‌بینم.',['sie','ihr','ihn'],['sie'],'برای sie مؤنث، شکل Akkusativ همان sie است.'],
['fill','Du kennst ___. (ich)','تو مرا می‌شناسی.',['mich'],'ich در Akkusativ به mich تبدیل می‌شود.'],
['fill','Wir kennen ___. (du)','ما تو را می‌شناسیم.',['dich'],'du در Akkusativ به dich تبدیل می‌شود.'],
['choice','Wir sehen den Lehrer. Wir sehen ___.','ما معلم را می‌بینیم. ما او را می‌بینیم.',['ihn','er','ihm'],['ihn'],'der Lehrer مذکر است؛ ضمیر مفعولی آن ihn است.']
],
['fill','Gestern ___ es kalt.','دیروز هوا سرد بود.',['war'],'گذشته sein برای es'],
['fill','Wir ___ gestern in Österreich.','ما دیروز در اتریش بودیم.',['waren'],'گذشته sein برای wir'],
['choice','کدام جمله در Perfekt درست است؟','من آلمانی یاد گرفته‌ام.',['Ich habe Deutsch gelernt.','Ich bin Deutsch gelernt.','Ich gelernt Deutsch habe.'],['Ich habe Deutsch gelernt.']],
['fill','Es hat gestern ___. (schneien)','دیروز برف باریده است.',['geschneit'],'Partizip Perfekt فعل schneien'],
['order','Ich / habe / gestern / Deutsch / gelernt','من دیروز آلمانی یاد گرفتم.',['Ich habe gestern Deutsch gelernt.','Gestern habe ich Deutsch gelernt.'],''],
['choice','برای «هوا آفتابی است» کدام جمله درست است؟','توصیف آب‌وهوا',['Es ist sonnig.','Es hat sonnig.','Es sind sonnig.'],['Es ist sonnig.']],
['correct','جمله را اصلاح کن: Gestern ich bin kalt.','دیروز هوا سرد بود.',['Gestern war es kalt.','Es war gestern kalt.'],'تصحیح ترتیب جمله و فعل sein']
]}
];
const style=`<style>
.zcp2{margin:16px 0}.zcp2-nav{display:flex;flex-wrap:wrap;gap:7px;margin:12px 0}.zcp2-nav button,.zcp2-btn{border:1px solid var(--line);border-radius:11px;background:var(--panel2);color:var(--text);padding:8px 12px;min-height:44px}.zcp2-nav button[aria-pressed=true]{border-color:var(--accent);background:var(--accent2);font-weight:800}.zcp2-card{border:1px solid var(--line);background:var(--panel);border-radius:14px;padding:13px;margin:10px 0}.zcp2-lesson{border:1px solid var(--line);border-radius:13px;margin:9px 0;overflow:hidden;background:var(--panel)}.zcp2-lesson-head{width:100%;display:flex;align-items:center;justify-content:space-between;gap:10px;padding:13px;background:var(--panel2);border:0;color:var(--text);text-align:right;font:inherit;font-weight:800;min-height:50px}.zcp2-lesson-head small{display:block;color:var(--muted);font-weight:500;margin-top:3px}.zcp2-lesson-body{padding:7px 10px 10px}.zcp2-exercise{border:1px solid var(--line);border-radius:11px;margin:8px 0;overflow:hidden;background:var(--bg)}.zcp2-exercise summary{cursor:pointer;list-style:none;padding:12px;display:flex;align-items:center;justify-content:space-between;gap:8px;font-weight:700;min-height:46px}.zcp2-exercise summary::-webkit-details-marker{display:none}.zcp2-exercise summary:after{content:'＋';color:var(--muted);font-size:18px}.zcp2-exercise[open] summary:after{content:'−'}.zcp2-exercise .zcp2-card{border:0;border-top:1px solid var(--line);border-radius:0;margin:0}.zcp2-top{display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap}.zcp2-q{direction:ltr;text-align:left;font-size:18px;font-weight:750;margin:7px 0}.zcp2-fa,.zcp2-muted{color:var(--muted);font-size:13px}.zcp2-input{display:block;width:100%;min-height:46px;margin-top:10px;padding:9px 12px;border:2px solid var(--line);border-radius:10px;background:var(--bg);color:var(--text);direction:ltr;text-align:left}.zcp2-input.zcp2-good{border-color:#28a36a;background:color-mix(in srgb,#28a36a 12%,var(--bg))}.zcp2-input.zcp2-bad{border-color:#d6535c;background:color-mix(in srgb,#d6535c 10%,var(--bg))}.zcp2-feedback{min-height:22px;margin-top:5px;font-size:13px}.zcp2-goodtxt{color:#28a36a}.zcp2-badtxt{color:#d6535c}.zcp2-choices{display:flex;flex-wrap:wrap;gap:7px;margin-top:10px}.zcp2-choices button{border:1px solid var(--line);border-radius:10px;background:var(--panel2);color:var(--text);padding:8px 11px}.zcp2-choices button.good{border:2px solid #28a36a}.zcp2-choices button.bad{border:2px solid #d6535c}.zcp2-actions{display:flex;gap:8px;flex-wrap:wrap;margin:12px 0}.zcp2-hint{font-size:12px;color:var(--muted);margin-top:5px}.zcp2-choices button{min-height:44px}.zcp-tab,.zcp-btn{min-height:44px}.zcp-row select,.zcp-row input{min-height:44px}@media(max-width:480px){.zcp2-nav{gap:6px}.zcp2-lesson-head{padding:11px}.zcp2-choices{display:grid;grid-template-columns:1fr}}.zcp2 :focus-visible{outline:2px solid var(--accent);outline-offset:2px}
</style>`;
const html=`<section class="panel zcp2" id="zunoCorePractice">
<div class="zcp2-top"><div><h2 class="section-title">تمرین‌های درس‌به‌درس</h2><p class="zcp2-muted">Starten Wir! A1 · تا پایان درس ۷</p>
<p class="zcp2-muted">تمرین‌های مستقل و تألیفی بر پایه مهارت‌های رایج سطح A1؛ منبع دقیق صفحه‌ای ادعا نمی‌شود.</p></div><span class="chip" id="zcp2Score">۰ پاسخ درست</span></div>
<div class="zcp2-nav" id="zcp2Nav"></div>
<div class="zcp2-top"><div><strong id="zcp2Title"></strong><div class="zcp2-muted" id="zcp2Sub"></div></div><button class="zcp2-btn" id="zcp2Mix" type="button">آزمون ترکیبی ۱ تا ۷</button></div>
<div id="zcp2Tasks"></div><div class="zcp2-actions"><button class="zcp2-btn" id="zcp2Check" type="button">چک نهایی و نمایش پاسخ صحیح</button><button class="zcp2-btn" id="zcp2Reset" type="button">شروع دوباره</button></div>
<p class="zcp2-muted">رنگ کادر هم‌زمان با تایپ تغییر می‌کند: سبز یعنی درست، قرمز یعنی اشتباه. لازم نیست برای تشخیص پاسخ غلط منتظر دکمه چک بمانی.</p>
</section>`;
section.insertAdjacentHTML('afterbegin',style+html);
const root=document.getElementById('zunoCorePractice'),nav=root.querySelector('#zcp2Nav'),tasks=root.querySelector('#zcp2Tasks');
let active=1,mixed=false,correct=new Set(),total=0;
function currentItems(){return mixed?lessons.flatMap(l=>l.items.map((x,i)=>({x,lesson:l.n,index:i}))):lessons[active-1].items.map((x,i)=>({x,lesson:active,index:i}));}
function status(card,kind,msg){const f=card.querySelector('.zcp2-feedback');f.className='zcp2-feedback '+(kind==='good'?'zcp2-goodtxt':kind==='bad'?'zcp2-badtxt':'zcp2-muted');f.textContent=msg;}
function mark(id,ok){if(ok)correct.add(id);else correct.delete(id);root.querySelector('#zcp2Score').textContent=correct.size+' پاسخ درست';}
function draw(){
nav.innerHTML='';
root.querySelector('#zcp2Title').textContent=mixed?'آزمون ترکیبی درس‌های ۱ تا ۷':'تمرین‌ها بر اساس درس';
root.querySelector('#zcp2Sub').textContent='هر درس را باز کن؛ سپس فقط تمرین موردنظرت را انتخاب کن.';
tasks.innerHTML=lessons.map(l=>{
const items=l.items.map((x,i)=>({x,lesson:l.n,index:i}));
return `<section class="zcp2-lesson" data-lesson="${l.n}">
<button class="zcp2-lesson-head" type="button" aria-expanded="false" data-open-lesson="${l.n}">
<span><span>درس ${l.n} · ${esc(l.title)}</span><small>${l.items.length} تمرین · برای مشاهده لمس کن</small></span><span aria-hidden="true">⌄</span>
</button>
<div class="zcp2-lesson-body" hidden>
${items.map(({x,lesson,index},i)=>{const [type,q,fa,opts,extra]=x;const id='l'+lesson+'-'+index;const kind=type==='fill'?'جای خالی':type==='order'?'مرتب‌سازی جمله':type==='choice'?'چندگزینه‌ای':type==='translate'?'ترجمه':type==='verb'?'صرف فعل':type==='correct'?'تصحیح جمله':'تمرین';return `
<details class="zcp2-exercise" data-exercise="${id}">
<summary><span>تمرین ${i+1}</span><span class="zcp2-muted">${kind}</span></summary>
<article class="zcp2-card" data-id="${id}" data-answer="${esc((type==='choice'?extra:opts).join('|||'))}">
<div class="zcp2-q">${esc(q)}</div><div class="zcp2-fa">${esc(fa)}</div>
${type==='choice'?'<div class="zcp2-choices">'+opts.map(o=>'<button type="button" data-choice="'+esc(o)+'">'+esc(o)+'</button>').join('')+'</div>':'<input class="zcp2-input" type="text" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="'+(type==='order'?'جمله را با ترتیب درست بنویس…':type==='translate'?'ترجمه آلمانی را بنویس…':type==='correct'?'جمله صحیح را بنویس…':'پاسخ را تایپ کن…')+'">'}
${type==='fill'&&extra?'<div class="zcp2-hint">راهنما: '+esc(extra)+'</div>':''}<div class="zcp2-feedback zcp2-muted">پاسخت را وارد کن.</div></article>
</details>`;}).join('')}
</div></section>`;
}).join('');
tasks.querySelectorAll('[data-open-lesson]').forEach(btn=>btn.addEventListener('click',()=>{
active=Number(btn.dataset.openLesson);mixed=false;
const section=btn.closest('.zcp2-lesson'),body=section.querySelector('.zcp2-lesson-body'),opening=body.hidden;
tasks.querySelectorAll('.zcp2-lesson-body').forEach(el=>{el.hidden=true;el.closest('.zcp2-lesson').querySelector('[data-open-lesson]').setAttribute('aria-expanded','false');});
if(opening){body.hidden=false;btn.setAttribute('aria-expanded','true');}
}));
tasks.querySelectorAll('.zcp2-exercise').forEach(details=>details.addEventListener('toggle',()=>{
if(!details.open)return;
details.closest('.zcp2-lesson-body').querySelectorAll('.zcp2-exercise').forEach(other=>{if(other!==details)other.open=false;});
}));
const list=lessons.flatMap(l=>l.items.map((x,i)=>({x,lesson:l.n,index:i})));
list.forEach(({x,lesson,index})=>{
const [type,q,fa,opts,extra]=x,id='l'+lesson+'-'+index,card=tasks.querySelector('[data-id="'+id+'"]');
const answers=type==='choice'?extra:opts;
if(type==='choice'){
card.querySelectorAll('[data-choice]').forEach(btn=>btn.addEventListener('click',()=>{const ok=answers.some(a=>norm(a)===norm(btn.dataset.choice));card.querySelectorAll('[data-choice]').forEach(b=>b.disabled=true);btn.classList.add(ok?'good':'bad');status(card,ok?'good':'bad',ok?'درست است.':'اشتباه است.');mark(id,ok);}));
}else{
const input=card.querySelector('input');input.addEventListener('input',()=>{
const v=norm(input.value);input.classList.remove('zcp2-good','zcp2-bad');
if(!v){status(card,'neutral','پاسخت را وارد کن.');mark(id,false);return;}
const exact=answers.some(a=>norm(a)===v);
const possible=answers.some(a=>norm(a).startsWith(v));
if(exact){input.classList.add('zcp2-good');status(card,'good','درست است!');mark(id,true);}
else if(possible){status(card,'neutral','ادامه بده…');mark(id,false);}
else{input.classList.add('zcp2-bad');status(card,'bad','این پاسخ تا اینجا درست نیست.');mark(id,false);}
});
}
});
}
nav.addEventListener('click',e=>{const b=e.target.closest('[data-l]');if(!b)return;active=Number(b.dataset.l);mixed=false;draw();});
root.querySelector('#zcp2Mix').addEventListener('click',()=>{mixed=true;draw();});
root.querySelector('#zcp2Reset').addEventListener('click',()=>{correct.clear();draw();root.querySelector('#zcp2Score').textContent='۰ پاسخ درست';});
root.querySelector('#zcp2Check').addEventListener('click',()=>{
currentItems().forEach(({x,lesson,index})=>{const [type,q,fa,opts,extra]=x,id='l'+lesson+'-'+index,card=tasks.querySelector('[data-id="'+id+'"]'),answers=type==='choice'?extra:opts;if(!card)return;const details=card.closest('.zcp2-exercise'),group=card.closest('.zcp2-lesson');if(details)details.open=true;if(group){group.querySelector('.zcp2-lesson-body').hidden=false;group.querySelector('[data-open-lesson]').setAttribute('aria-expanded','true');}
if(type==='choice'){const selected=card.querySelector('[data-choice].good,[data-choice].bad');if(!selected)status(card,'bad','پاسخی انتخاب نشده. پاسخ صحیح: '+answers[0]);else if(!answers.some(a=>norm(a)===norm(selected.dataset.choice)))status(card,'bad','پاسخ صحیح: '+answers[0]);}
else{const v=norm(card.querySelector('input').value),ok=answers.some(a=>norm(a)===v);if(!ok)status(card,'bad','پاسخ صحیح: '+answers[0]);}
});
});
draw();
})();