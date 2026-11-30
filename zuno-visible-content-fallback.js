(function(){
'use strict';
function start(){
 const $=id=>document.getElementById(id);
 const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const norm=s=>String(s||'').toLocaleLowerCase('de-DE').normalize('NFKC').replace(/[يى]/g,'ی').replace(/ك/g,'ک').trim();
 const fa=n=>String(n).replace(/\d/g,d=>'۰۱۲۳۴۵۶۷۸۹'[d]);
 const pool=[];
 try{if(typeof words!=='undefined')pool.push(...words)}catch(e){}
 try{if(typeof zunoTriLexData!=='undefined')pool.push(...zunoTriLexData)}catch(e){}
 try{if(typeof zunoExpandedVocabulary!=='undefined')pool.push(...zunoExpandedVocabulary)}catch(e){}
 const map=new Map();
 pool.forEach(w=>{
  if(!Array.isArray(w)||!w[0])return;
  const isCourseA1=String(w[6]||'').toUpperCase()==='A1';
  const isExpanded= w.length===9 && typeof w[5]==='string' && !!w[5];
  if(!isCourseA1&&!isExpanded)return;
  const key=norm(w[0])+'|'+(w[4]||'');
  if(!map.has(key)||w.length>map.get(key).length)map.set(key,w);
 });
 const entries=[...map.values()];
 const input=$('topicWordSearch'),filters=$('topicFilters'),results=$('topicWordResults'),count=$('topicWordCount');
 if(input&&filters&&results){
  const cats=['همه موضوع‌ها',...new Set(entries.map(w=>w[5]||'سایر'))].sort((a,b)=>a==='همه موضوع‌ها'?-1:b==='همه موضوع‌ها'?1:a.localeCompare(b,'fa'));
  let active='همه موضوع‌ها';
  filters.className='topic-category-grid';
  filters.innerHTML=cats.map((c,i)=>'<button class="topic-category'+(i===0?' active':'')+'" type="button" data-zv-topic="'+esc(c)+'"><span>'+esc(c)+'</span><small>'+(i===0?fa(entries.length)+' واژه':fa(entries.filter(w=>(w[5]||'سایر')===c).length)+' واژه')+'</small></button>').join('');
  function render(){
   const q=norm(input.value);
   const list=entries.filter(w=>(active==='همه موضوع‌ها'||(w[5]||'سایر')===active)&&(!q||norm([w[0],w[1],w[2],w[3],w[7],w[8],w[9]].join(' ')).includes(q)));
   if(count)count.textContent=fa(list.length)+' واژه';
   results.innerHTML=list.map(w=>'<article class="topic-word"><div class="row between"><span class="chip">'+esc(w[5]||'سایر')+'</span><span class="tiny muted">'+esc(w[4]||'')+'</span></div><strong dir="ltr" class="'+(w[4]==='der'?'der':w[4]==='die'?'die':w[4]==='das'?'das':'')+'">'+esc(w[0])+'</strong><div class="topic-meaning">'+esc(w[1]||'')+'</div><div class="tiny muted" dir="ltr">'+esc(w[2]||'')+'</div><div class="tiny muted">تلفظ: '+esc(w[3]||'—')+'</div>'+(w[7]?'<div class="topic-example" dir="ltr">'+esc(w[7])+'</div>':'')+(w[8]&&w.length>9?'<div class="tiny muted">'+esc(w[8])+'</div>':'')+'</article>').join('')||'<div class="empty">برای این موضوع واژه‌ای پیدا نشد.</div>';
  }
  filters.addEventListener('click',e=>{const b=e.target.closest('[data-zv-topic]');if(!b)return;active=b.dataset.zvTopic;filters.querySelectorAll('[data-zv-topic]').forEach(x=>x.classList.toggle('active',x===b));render()});
  input.addEventListener('input',()=>{active='همه موضوع‌ها';filters.querySelectorAll('[data-zv-topic]').forEach((x,i)=>x.classList.toggle('active',i===0));render()});
  render();
 }
 const root=$('zuno-time-relations-root');
 if(root){
  const syn=[['beginnen','شروع کردن','anfangen','آغاز کردن'],['sprechen','صحبت کردن','reden','حرف زدن'],['schön','زیبا','hübsch','قشنگ'],['schnell','سریع','rasch','تند'],['gut','خوب','prima','عالی'],['froh','خوشحال','glücklich','شاد'],['fragen','پرسیدن','sich erkundigen','پرس‌وجو کردن'],['helfen','کمک کردن','unterstützen','پشتیبانی کردن'],['wohnen','ساکن بودن','leben','زندگی کردن'],['bekommen','دریافت کردن','erhalten','گرفتن'],['lernen','یاد گرفتن','studieren','درس خواندن'],['nett','خوش‌برخورد','freundlich','مهربان'],['einfach','ساده','leicht','آسان'],['kaputt','خراب','defekt','معیوب'],['sauber','تمیز','rein','پاک'],['wichtig','مهم','bedeutsam','بااهمیت'],['ruhig','آرام','still','ساکت'],['müde','خسته','erschöpft','ازپاافتاده'],['arbeiten','کار کردن','jobben','کار پاره‌وقت کردن'],['suchen','جستجو کردن','nach etwas schauen','دنبال چیزی گشتن']];
  const ant=[['gut','خوب','schlecht','بد'],['groß','بزرگ','klein','کوچک'],['alt','پیر / قدیمی','jung','جوان'],['neu','نو','alt','قدیمی'],['schnell','سریع','langsam','آهسته'],['teuer','گران','billig','ارزان'],['warm','گرم','kalt','سرد'],['hell','روشن','dunkel','تاریک'],['laut','پرسروصدا','leise','کم‌صدا'],['lang','بلند','kurz','کوتاه'],['leicht','آسان / سبک','schwer','سخت / سنگین'],['richtig','درست','falsch','غلط'],['sauber','تمیز','schmutzig','کثیف'],['voll','پر','leer','خالی'],['offen','باز','geschlossen','بسته'],['früh','زود','spät','دیر'],['gesund','سالم','krank','بیمار'],['freundlich','مهربان','unfreundlich','نامهربان'],['glücklich','خوشحال','traurig','غمگین'],['fleißig','کوشا','faul','تنبل'],['trocken','خشک','nass','خیس'],['viel','زیاد','wenig','کم'],['nah','نزدیک','fern','دور'],['öffnen','باز کردن','schließen','بستن'],['kaufen','خریدن','verkaufen','فروختن'],['kommen','آمدن','gehen','رفتن'],['lachen','خندیدن','weinen','گریه کردن'],['lieben','دوست داشتن','hassen','متنفر بودن'],['stark','قوی','schwach','ضعیف'],['interessant','جالب','langweilig','خسته‌کننده'],['pünktlich','سروقت','unpünktlich','بدقول']];
  let panel=root.querySelector('.zv-relations');
  if(!panel){panel=document.createElement('div');panel.className='panel zv-relations';root.appendChild(panel)}
  panel.innerHTML='<h2 class="section-title">مترادف‌ها و متضادها</h2><p class="muted tiny">یکی از دو گزینه را انتخاب کن تا فهرست مربوط نمایش داده شود.</p><div class="zv-tabs"><button type="button" data-zv-rel="syn" aria-pressed="true">مترادف‌ها</button><button type="button" data-zv-rel="ant" aria-pressed="false">متضادها</button></div><div id="zv-rel-list"></div>';
  const host=panel.querySelector('#zv-rel-list');
  function show(type){
   panel.querySelectorAll('[data-zv-rel]').forEach(b=>{b.classList.toggle('active',b.dataset.zvRel===type);b.setAttribute('aria-pressed',String(b.dataset.zvRel===type))});
   const rows=type==='syn'?syn:ant;
   host.innerHTML='<div class="zv-grid">'+rows.map(w=>'<article class="zv-pair"><div><b dir="ltr">'+esc(w[0])+'</b><span>'+esc(w[1])+'</span></div><small>'+(type==='syn'?'هم‌معنی با':'مخالف با')+'</small><div><b dir="ltr">'+esc(w[2])+'</b><span>'+esc(w[3])+'</span></div></article>').join('')+'</div>';
  }
  panel.addEventListener('click',e=>{const b=e.target.closest('[data-zv-rel]');if(b)show(b.dataset.zvRel)});
  show('syn');
 }
 if(!$('zv-content-style')){
  const st=document.createElement('style');st.id='zv-content-style';
  st.textContent='.topic-category-grid{display:grid!important;grid-template-columns:repeat(2,minmax(0,1fr));gap:9px;margin-top:12px}.topic-category{display:flex;flex-direction:column;justify-content:center;align-items:center;gap:4px;min-width:0;min-height:66px;padding:9px 6px;border:1px solid var(--line);border-radius:12px;background:var(--bg);color:var(--text);font:inherit;text-align:center}.topic-category span{font-size:13px;font-weight:800;line-height:1.35}.topic-category small{font-size:10px;color:var(--muted)}.topic-category.active{border-color:var(--accent);background:var(--accent2);box-shadow:inset 0 0 0 1px var(--accent)}.topic-word-grid{grid-template-columns:repeat(auto-fit,minmax(190px,1fr))}.zv-tabs{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:9px;margin:12px 0}.zv-tabs button{min-height:46px;padding:9px;border:1px solid var(--line);border-radius:11px;background:var(--panel2);color:var(--text);font:inherit;font-weight:800}.zv-tabs button.active{border-color:var(--accent);background:var(--accent2)}.zv-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(190px,1fr));gap:9px}.zv-pair{display:flex;flex-direction:column;justify-content:center;gap:7px;min-height:118px;padding:12px;border:1px solid var(--line);border-radius:12px;background:var(--panel2)}.zv-pair>div{display:flex;flex-wrap:wrap;align-items:baseline;gap:8px}.zv-pair b{font-size:16px}.zv-pair small{color:var(--muted)}@media(max-width:360px){.topic-category-grid{gap:7px}.topic-category{min-height:62px;padding:7px 4px}}';
  document.head.appendChild(st);
 }
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start,{once:true});else start();
})();