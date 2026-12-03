/* Zuno emergency interaction recovery.
   Loaded only when the main navigation/search initialization did not finish. */
(function(){
'use strict';
if(window.__zunoMainHandlersReady)return;
if(window.__zunoRecoveryLoaded)return;
window.__zunoRecoveryLoaded=true;
const $=id=>document.getElementById(id);
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const norm=s=>String(s||'').toLocaleLowerCase('de-DE').normalize('NFKC').replace(/[\u064B-\u065F\u0670]/g,'').replace(/[يى]/g,'ی').replace(/ك/g,'ک').replace(/[\s\u00a0]+/g,' ').trim();
const globalInput=$('globalWordSearch'),suggestions=$('globalSearchSuggestions');
function closeMenu(){
 const menu=$('sidebar'),button=$('menuBtn');if(!menu||!button)return;
 menu.classList.remove('open');button.setAttribute('aria-expanded','false');button.setAttribute('aria-label','باز کردن منو');button.textContent='☰';
}
function showPage(name){
 const target=$('page-'+name);if(!target)return;
 document.querySelectorAll('.page').forEach(p=>p.classList.add('hidden'));
 target.classList.remove('hidden');
 document.querySelectorAll('.nav button[data-page]').forEach(b=>b.classList.toggle('active',b.dataset.page===name));
 const back=$('topBackBtn');if(back)back.classList.toggle('hidden',name==='home');
 closeMenu();
}
function entries(){
 const all=[];
 try{if(typeof words!=='undefined'&&Array.isArray(words))all.push(...words);}catch(_){}
 try{if(typeof zunoTriLexData!=='undefined'&&Array.isArray(zunoTriLexData))all.push(...zunoTriLexData);}catch(_){}
 try{if(typeof zunoExpandedVocabulary!=='undefined'&&Array.isArray(zunoExpandedVocabulary))all.push(...zunoExpandedVocabulary);}catch(_){}
 const seen=new Set();
 return all.filter(w=>Array.isArray(w)&&w[0]&&!seen.has(norm(w[0]))&&seen.add(norm(w[0])));
}
function matches(q){
 const n=norm(q);if(!n)return [];
 const all=entries().filter(w=>{
  const level=String(w[6]||'').trim().toUpperCase(),lesson=String(w[10]||'').trim();
  if(level!=='A1'&&!/^Lektion\s+(?:[1-9]|1[0-2])$/i.test(lesson))return false;
  return [w[0],w[1],w[2],w[3],w[7],w[8]].some(v=>norm(v).includes(n));
 });
 all.sort((a,b)=>{
  const ax=norm(a[0])===n||norm(a[1])===n||norm(a[2])===n?0:1;
  const bx=norm(b[0])===n||norm(b[1])===n||norm(b[2])===n?0:1;
  return ax-bx;
 });
 return all.slice(0,20);
}
function fallbackRender(q){
 const host=$('dictResults');if(!host)return;
 const found=matches(q);
 if(!found.length){host.innerHTML='<div class="empty">واژه‌ای پیدا نشد. املای آلمانی یا معنی فارسی/انگلیسی را بررسی کن.</div>';return;}
 host.innerHTML='<div class="grid2">'+found.map(w=>{
  const article=['der','die','das','جمع'].includes(w[4])?w[4]:'—';
  const plural=w[9]||'—';
  return '<article class="result"><strong dir="ltr">'+esc(w[0])+'</strong><div>'+esc(w[1]||'')+'</div><small>English: '+esc(w[2]||'—')+'</small><div class="tiny muted">تلفظ: '+esc(w[3]||'—')+' · آرتیکل: '+esc(article)+' · جمع: <span class="plural" dir="ltr">'+esc(plural)+'</span></div>'+(w[7]?'<div class="dict-examples"><b dir="ltr">'+esc(w[7])+'</b>'+(w[8]?'<div>'+esc(w[8])+'</div>':'')+'</div>':'')+'</article>';
 }).join('')+'</div>';
}
function runSearch(value){
 const q=String(value||'').trim();if(!q){if(globalInput)globalInput.focus();return;}
 showPage('dictionary');
 const input=$('dictSearch');if(input)input.value=q;
 if(suggestions){suggestions.classList.add('hidden');suggestions.innerHTML='';}
 try{if(typeof searchDict==='function'){searchDict();return;}}catch(_){}
 fallbackRender(q);
}
function renderSuggestions(){
 if(!globalInput||!suggestions)return;
 const q=globalInput.value.trim();if(!q){suggestions.classList.add('hidden');suggestions.innerHTML='';return;}
 const found=matches(q).slice(0,8);
 suggestions.innerHTML=found.length?found.map((w,i)=>'<button type="button" class="global-suggestion" data-zuno-recovery-index="'+i+'"><strong dir="ltr">'+esc(w[0])+'</strong><small>'+esc(w[1]||'')+'</small></button>').join(''):'<div class="global-suggestion"><small>برای جستجوی کامل Enter بزن.</small></div>';
 suggestions._zunoRecoveryMatches=found;suggestions.classList.remove('hidden');
}
document.addEventListener('click',e=>{
 const languageFlag=e.target.closest('.language-flag');
 if(languageFlag){e.preventDefault();e.stopImmediatePropagation();setRecoveryLanguage(languageFlag.dataset.uiLang);return;}
 const languageTrigger=e.target.closest('#topLanguageTrigger');
 if(languageTrigger){e.preventDefault();e.stopImmediatePropagation();const menu=$('topLanguageMenu');if(menu){const opening=menu.classList.contains('hidden');menu.classList.toggle('hidden',!opening);languageTrigger.setAttribute('aria-expanded',String(opening));}return;}
 const menuButton=e.target.closest('#menuBtn');
 if(menuButton){e.preventDefault();e.stopImmediatePropagation();const menu=$('sidebar');if(menu){const open=!menu.classList.contains('open');menu.classList.toggle('open',open);menuButton.setAttribute('aria-expanded',String(open));menuButton.setAttribute('aria-label',open?'بستن منو':'باز کردن منو');menuButton.textContent=open?'✕':'☰';}return;}
 const nav=e.target.closest('.nav button[data-page],[data-go]');
 if(nav){e.preventDefault();e.stopImmediatePropagation();showPage(nav.dataset.page||nav.dataset.go);return;}
 const searchButton=e.target.closest('#globalSearchButton');
 if(searchButton){e.preventDefault();e.stopImmediatePropagation();runSearch(globalInput&&globalInput.value);return;}
 const clear=e.target.closest('#globalSearchClear');
 if(clear){e.preventDefault();e.stopImmediatePropagation();if(globalInput)globalInput.value='';if(suggestions){suggestions.innerHTML='';suggestions.classList.add('hidden');}return;}
 const pick=e.target.closest('[data-zuno-recovery-index]');
 if(pick&&suggestions){e.preventDefault();e.stopImmediatePropagation();const w=suggestions._zunoRecoveryMatches&&suggestions._zunoRecoveryMatches[Number(pick.dataset.zunoRecoveryIndex)];if(w)runSearch(w[0]);return;}
 const back=e.target.closest('#topBackBtn');
 if(back){e.preventDefault();e.stopImmediatePropagation();showPage('home');}
},true);
document.addEventListener('submit',e=>{if(e.target&&e.target.id==='globalSearchForm'){e.preventDefault();e.stopImmediatePropagation();runSearch(globalInput&&globalInput.value);}},true);
if(globalInput){
 globalInput.addEventListener('input',renderSuggestions);
 globalInput.addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();e.stopImmediatePropagation();runSearch(globalInput.value);}if(e.key==='Escape'&&suggestions)suggestions.classList.add('hidden');});
}
document.addEventListener('click',e=>{if(suggestions&&!e.target.closest('#globalSearchForm'))suggestions.classList.add('hidden');});
const theme=$('themeBtn');
if(theme)theme.addEventListener('click',()=>{const root=document.documentElement;root.dataset.theme=root.dataset.theme==='light'?'dark':'light';});
function setRecoveryLanguage(value){
 const lang=['fa','en','de'].includes(value)?value:'fa';
 try{uiLang=lang;prefs.uiLang=lang;save();}catch(_){}
 try{localStorage.setItem('md_ui_language_chosen','1');}catch(_){}
 document.documentElement.lang=lang;document.documentElement.dir=lang==='fa'?'rtl':'ltr';
 const mainSelect=$('interfaceLanguage'),topSelect=$('topInterfaceLanguage');
 if(mainSelect)mainSelect.value=lang;if(topSelect)topSelect.value=lang;
 document.querySelectorAll('.language-flag').forEach(b=>b.classList.toggle('active',b.dataset.uiLang===lang));
 try{if(typeof applyInterfaceLanguage==='function')applyInterfaceLanguage();}catch(_){}
 const code=$('topLanguageCode');if(code)code.textContent=lang.toUpperCase();
 const menu=$('topLanguageMenu');if(menu)menu.classList.add('hidden');
 const trigger=$('topLanguageTrigger');if(trigger)trigger.setAttribute('aria-expanded','false');
}
document.addEventListener('change',e=>{
 if(!e.target)return;
 if(e.target.id==='interfaceLanguage'||e.target.id==='topInterfaceLanguage')setRecoveryLanguage(e.target.value);
 if(e.target.id==='settingsLanguage'){const target=$('languageSelect');if(target){target.value=e.target.value;target.dispatchEvent(new Event('change'));}}
 if(e.target.id==='languageSelect'){try{lang=e.target.value;prefs.lang=lang;save();}catch(_){}dictionarySearch();}
},true);
window.addEventListener('error',()=>{});

/* Core feature recovery: only runs when the main initializer did not finish. */
function dictionarySearch(value){
 const input=$('dictSearch'),host=$('dictResults');
 if(!input||!host)return;
 if(value!==undefined)input.value=String(value);
 const q=input.value.trim();
 showPage('dictionary');
 if(!q){host.innerHTML='<div class="empty">برای دیدن معنی، یک واژه را جستجو کن.</div>';return;}
 try{if(typeof searchDict==='function'){searchDict();return;}}catch(_){}
 const n=norm(q),found=entries().filter(w=>[w[0],w[1],w[2],w[3],w[7],w[8],w[9]].some(v=>norm(v).includes(n)));
 if(!found.length){host.innerHTML='<div class="empty">واژه‌ای پیدا نشد.</div>';return;}
 host.innerHTML='<div class="grid2">'+found.slice(0,30).map(w=>'<article class="result"><strong dir="ltr">'+esc(w[0])+'</strong><div>'+esc(w[1]||'')+'</div><small>English: '+esc(w[2]||'—')+'</small><div class="tiny muted">تلفظ: '+esc(w[3]||'—')+' · آرتیکل: '+esc(w[4]||'—')+' · جمع: '+esc(w[9]||'—')+'</div>'+(w[7]?'<div class="dict-examples"><b dir="ltr">'+esc(w[7])+'</b>'+(w[8]?'<div>'+esc(w[8])+'</div>':'')+'</div>':'')+'</article>').join('')+'</div>';
}
function conjugateVerb(){
 const input=$('verbInput'),out=$('verbOutput');if(!input||!out)return;
 const v=norm(input.value).replace(/\s+/g,'');
 if(!v){out.innerHTML='<div class="empty">لطفاً مصدر فعل را وارد کن؛ مثل machen یا sein.</div>';return;}
 try{if(typeof conj==='function'){conj();if(out.innerHTML||out.textContent)return;}}catch(_){}
 let forms=null;
 try{if(typeof irregular!=='undefined'&&irregular[v])forms=irregular[v];}catch(_){}
 try{if(!forms&&typeof regularVerbs!=='undefined'&&regularVerbs.includes(v)&&typeof regularForms==='function')forms=regularForms(v);}catch(_){}
 if(!forms||forms.length!==6){out.innerHTML='<div class="result">این فعل در فهرست صرف موجود نیست. املای مصدر را بررسی کن.</div>';return;}
 const persons=['ich','du','er / sie / es','wir','ihr','sie / Sie'];
 out.innerHTML='<div class="verb-detail"><h3 dir="ltr">'+esc(v)+'</h3><h4>Präsens · زمان حال</h4><div class="past-table-wrap"><table class="past-table"><tbody>'+forms.map((x,i)=>'<tr><th dir="ltr">'+persons[i]+'</th><td dir="ltr">'+esc(x)+'</td></tr>').join('')+'</tbody></table></div></div>';
}
document.addEventListener('input',e=>{
 if(e.target&&e.target.id==='dictSearch')dictionarySearch();
 if(e.target&&e.target.id==='verbInput'){try{if(typeof renderVerbInputSuggestions==='function')renderVerbInputSuggestions();}catch(_){}}
 if(e.target&&e.target.id==='verbLibrarySearch'){try{if(typeof renderVerbLibrary==='function')renderVerbLibrary();}catch(_){}}
},true);
document.addEventListener('keydown',e=>{
 if(e.key!=='Enter')return;
 if(e.target&&e.target.id==='dictSearch'){e.preventDefault();e.stopImmediatePropagation();dictionarySearch();}
 if(e.target&&e.target.id==='verbInput'){e.preventDefault();e.stopImmediatePropagation();conjugateVerb();}
 if(e.target&&e.target.id==='globalWordSearch'){e.preventDefault();e.stopImmediatePropagation();dictionarySearch(e.target.value);}
},true);
document.addEventListener('click',e=>{
 const t=e.target;if(!t||!t.closest)return;
 if(t.closest('#conjugate')){e.preventDefault();e.stopImmediatePropagation();conjugateVerb();return;}
 if(t.closest('#dictSearchClear')){e.preventDefault();e.stopImmediatePropagation();const d=$('dictSearch');if(d){d.value='';dictionarySearch('');d.focus();}return;}
 const picked=t.closest('[data-dict-suggestion]');
 if(picked){e.preventDefault();e.stopImmediatePropagation();const h=$('dictResults'),w=h&&h._suggestions&&h._suggestions[Number(picked.dataset.dictSuggestion)];if(w)dictionarySearch(w[0]);return;}
 const vb=t.closest('[data-verb-suggest],[data-verb]');
 if(vb){const v=vb.dataset.verbSuggest||vb.dataset.verb;if(v){const input=$('verbInput');if(input)input.value=v;const meaning=$('verbMeaning');if(meaning&&typeof verbMeanings!=='undefined')meaning.value=verbMeanings[v]||'';conjugateVerb();}}
},true);
$('dictSearch')?.addEventListener('change',e=>dictionarySearch(e.target.value));
$('conjugate')?.addEventListener('click',conjugateVerb);
$('verbInput')?.addEventListener('change',conjugateVerb);

window.__zunoRecoveryActive=true;
})();