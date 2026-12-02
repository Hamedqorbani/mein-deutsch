/* Zuno hard repair: dictionary suggestion selection + independent verb conjugator. */
(function(){
'use strict';
const $=id=>document.getElementById(id);
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const norm=s=>String(s||'').toLocaleLowerCase('de-DE').normalize('NFKC').trim().replace(/\s+/g,' ');
function initDictionary(){
 const input=$('dictSearch'),host=$('dictResults'); if(!input||!host)return;
 function showWord(w){
  if(!w)return;
  if(typeof dictEntry==='function') host.innerHTML='<div class="grid2">'+dictEntry(w)+'</div>';
  else host.innerHTML='<div class="result"><b dir="ltr">'+esc(w[0])+'</b><p>'+esc(w[1])+'</p><small>تلفظ: '+esc(w[3]||'—')+'</small></div>';
  host.scrollIntoView({behavior:'smooth',block:'nearest'});
 }
 function run(){
  const q=norm(input.value);
  if(!q){host.innerHTML='<div class="empty">واژه آلمانی یا معنی فارسی را وارد کن.</div>';return;}
  if(typeof words==='undefined'||!Array.isArray(words)){host.innerHTML='<div class="empty">واژه‌نامه بارگذاری نشده است.</div>';return;}
  const matches=words.filter(w=>Array.isArray(w)&&[w[0],w[1],w[2],w[3]].some(v=>norm(v).includes(q)));
  const exact=matches.filter(w=>[w[0],w[1],w[2]].some(v=>norm(v)===q));
  if(exact.length){host.innerHTML='<div class="grid2">'+exact.slice(0,8).map(w=>dictEntry(w)).join('')+'</div>';return;}
  const list=matches.slice(0,12);
  host._zunoMatches=list;
  host.innerHTML=list.length?'<div class="dict-suggestions"><small class="muted">نتایج پیدا شده — برای باز کردن معنی روی واژه بزن:</small><div style="display:grid;gap:8px;margin-top:8px">'+list.map((w,i)=>'<button type="button" class="btn" data-zuno-dict="'+i+'" style="text-align:right"><b dir="ltr">'+esc(w[0])+'</b> · '+esc(w[1]||w[2]||'')+'</button>').join('')+'</div></div>':'<div class="empty">واژه‌ای پیدا نشد.</div>';
 }
 input.addEventListener('input',run);
 input.addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();run();}});
 host.addEventListener('click',e=>{const b=e.target.closest('[data-zuno-dict]');if(!b)return;showWord(host._zunoMatches&&host._zunoMatches[Number(b.dataset.zunoDict)]);});
 const clear=$('dictSearchClear');if(clear)clear.addEventListener('click',()=>{input.value='';run();input.focus();});
 // Override page navigation's dictionary refresh with this same search.
 window.zunoDictionarySearch=run;
}
const irregular={
 sein:{p:['bin','bist','ist','sind','seid','sind'],past:'war',part:'gewesen',aux:'sein'},
 haben:{p:['habe','hast','hat','haben','habt','haben'],past:'hatte',part:'gehabt'},
 werden:{p:['werde','wirst','wird','werden','werdet','werden'],past:'wurde',part:'geworden',aux:'sein'},
 gehen:{p:['gehe','gehst','geht','gehen','geht','gehen'],past:'ging',part:'gegangen',aux:'sein'},
 kommen:{p:['komme','kommst','kommt','kommen','kommt','kommen'],past:'kam',part:'gekommen',aux:'sein'},
 fahren:{p:['fahre','fährst','fährt','fahren','fahrt','fahren'],past:'fuhr',part:'gefahren',aux:'sein'},
 essen:{p:['esse','isst','isst','essen','esst','essen'],past:'aß',part:'gegessen'},
 trinken:{p:['trinke','trinkst','trinkt','trinken','trinkt','trinken'],past:'trank',part:'getrunken'},
 sprechen:{p:['spreche','sprichst','spricht','sprechen','sprecht','sprechen'],past:'sprach',part:'gesprochen'},
 lesen:{p:['lese','liest','liest','lesen','lest','lesen'],past:'las',part:'gelesen'},
 sehen:{p:['sehe','siehst','sieht','sehen','seht','sehen'],past:'sah',part:'gesehen'},
 nehmen:{p:['nehme','nimmst','nimmt','nehmen','nehmt','nehmen'],past:'nahm',part:'genommen'},
 geben:{p:['gebe','gibst','gibt','geben','gebt','geben'],past:'gab',part:'gegeben'},
 helfen:{p:['helfe','hilfst','hilft','helfen','helft','helfen'],past:'half',part:'geholfen'},
 schlafen:{p:['schlafe','schläfst','schläft','schlafen','schlaft','schlafen'],past:'schlief',part:'geschlafen'},
 schreiben:{p:['schreibe','schreibst','schreibt','schreiben','schreibt','schreiben'],past:'schrieb',part:'geschrieben'},
 finden:{p:['finde','findest','findet','finden','findet','finden'],past:'fand',part:'gefunden'},
 bleiben:{p:['bleibe','bleibst','bleibt','bleiben','bleibt','bleiben'],past:'blieb',part:'geblieben',aux:'sein'},
 heißen:{p:['heiße','heißt','heißt','heißen','heißt','heißen'],past:'hieß',part:'geheißen'},
 können:{p:['kann','kannst','kann','können','könnt','können'],past:'konnte',part:'gekonnt'},
 müssen:{p:['muss','musst','muss','müssen','müsst','müssen'],past:'musste',part:'gemusst'},
 wollen:{p:['will','willst','will','wollen','wollt','wollen'],past:'wollte',part:'gewollt'},
 dürfen:{p:['darf','darfst','darf','dürfen','dürft','dürfen'],past:'durfte',part:'gedurft'},
 mögen:{p:['mag','magst','mag','mögen','mögt','mögen'],past:'mochte',part:'gemocht'}
};
const meanings={machen:'انجام دادن',lernen:'یاد گرفتن',wohnen:'ساکن بودن',arbeiten:'کار کردن',spielen:'بازی کردن',kaufen:'خریدن',fragen:'پرسیدن',sagen:'گفتن',hören:'گوش دادن',kochen:'آشپزی کردن',brauchen:'نیاز داشتن',suchen:'جستجو کردن',öffnen:'باز کردن',antworten:'پاسخ دادن',reisen:'سفر کردن',tanzen:'رقصیدن',leben:'زندگی کردن',studieren:'تحصیل کردن',telefonieren:'تلفن زدن'};
function regular(v){
 const stem=v.slice(0,-2),e=/[td]$/.test(stem),base=stem+(e?'e':'');
 const p=[stem+'e',base+'st',base+'t',stem+'en',base+'t',stem+'en'];
 const past=stem+(e?'ete':'te');
 const inseparable=/^(be|emp|ent|er|ge|miss|ver|zer)/.test(v);
 const part=v.endsWith('ieren')||inseparable?stem+'t':'ge'+stem+(e?'et':'t');
 return {p,past,part,aux:v==='reisen'?'sein':'haben'};
}
function conjugate(){
 const input=$('verbInput'),out=$('verbOutput');if(!input||!out)return;
 const v=norm(input.value).replace(/\s+/g,'');
 if(!v){out.innerHTML='<div class="result">لطفاً مصدر فعل را وارد کن؛ مثلاً <b dir="ltr">machen</b>.</div>';return;}
 if(v==='möchten'){out.innerHTML='<div class="result"><b dir="ltr">möchten</b> شکل مؤدبانهٔ <b dir="ltr">mögen</b> است؛ برای صرف گذشته فعل <b dir="ltr">mögen</b> را جستجو کن.</div>';return;}
 const d=irregular[v]||regular(v);
 const persons=['ich','du','er / sie / es','wir','ihr','sie / Sie'];
 const pastForms=[d.past,d.past+(d.past.endsWith('te')?'st':'st'),d.past,d.past+(d.past.endsWith('te')?'n':'en'),d.past+(d.past.endsWith('te')?'t':'t'),d.past+(d.past.endsWith('te')?'n':'en')];
 const aux=d.aux||'haben',auxForms=aux==='sein'?['bin','bist','ist','sind','seid','sind']:['habe','hast','hat','haben','habt','haben'];
 const table=(title,vals)=>'<h4 style="margin:14px 0 7px">'+title+'</h4><div class="past-table-wrap"><table class="past-table"><tbody>'+persons.map((p,i)=>'<tr><th dir="ltr">'+p+'</th><td dir="ltr">'+esc(vals[i])+'</td></tr>').join('')+'</tbody></table></div>';
 const perfekt=auxForms.map(a=>a+' '+d.part);
 const meaning=$('verbMeaning');if(meaning&&!meaning.value)meaning.value=meanings[v]||'';
 out.innerHTML='<div class="verb-detail"><div class="verb-detail-head"><h3 dir="ltr">'+esc(v)+'</h3><span class="chip">'+(irregular[v]?'بی‌قاعده / نامنظم':'قاعده‌مند')+'</span></div><p>معنی: '+esc((meaning&&meaning.value)||meanings[v]||'در حال تکمیل')+'</p><p class="muted tiny">مصدر: <b dir="ltr">'+esc(v)+'</b> · گذشته: <b dir="ltr">'+esc(d.past)+'</b> · Partizip II: <b dir="ltr">'+esc(d.part)+'</b> · فعل کمکی: <b dir="ltr">'+aux+'</b></p>'+table('Präsens · زمان حال',d.p)+table('Perfekt · زمان کامل',perfekt)+table('Präteritum · گذشته ساده',pastForms)+'<p class="muted tiny">نکته: برای فعل‌های قاعده‌مند، صرف به‌صورت خودکار ساخته می‌شود؛ فعل‌های بی‌قاعدهٔ پرکاربرد با شکل‌های ویژه ثبت شده‌اند.</p></div>';
}
function initVerbs(){
 const input=$('verbInput'),button=$('conjugate'),suggest=$('verbInputSuggestions'),library=$('verbLibraryList');
 if(!input||!button)return;
 button.addEventListener('click',e=>{e.preventDefault();e.stopImmediatePropagation();conjugate();},true);
 input.addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();e.stopImmediatePropagation();conjugate();}},true);
 if(suggest)suggest.addEventListener('click',e=>{const b=e.target.closest('[data-verb-suggest]');if(!b)return;e.stopImmediatePropagation();input.value=b.dataset.verbSuggest;suggest.hidden=true;conjugate();},true);
 if(library)library.addEventListener('click',e=>{const b=e.target.closest('[data-verb]');if(!b)return;e.stopImmediatePropagation();input.value=b.dataset.verb;const m=$('verbMeaning');if(m)m.value=meanings[input.value]||'';conjugate();},true);
}
function init(){initDictionary();initVerbs();}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
})();