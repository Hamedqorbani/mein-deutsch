/* Zuno dictionary relations: compact synonym/antonym information shown inside each searched entry. */
(function(){
'use strict';
if(window.__zunoDictionaryRelationsLoaded)return;
window.__zunoDictionaryRelationsLoaded=true;
const relations=Object.create(null);
const add=(kind,a,fa,b,fb)=>[[a,fa,b,fb],[b,fb,a,fa]].forEach(([word,meaning,related,relatedMeaning])=>{
 const key=word.toLocaleLowerCase('de-DE');
 if(!relations[key])relations[key]={synonyms:[],antonyms:[]};
 const relatedKey=related.toLocaleLowerCase('de-DE');
 if(!relations[key][kind].some(item=>item.word.toLocaleLowerCase('de-DE')===relatedKey))relations[key][kind].push({word:related,fa:relatedMeaning});
});
const syn=(a,fa,b,fb)=>add('synonyms',a,fa,b,fb),ant=(a,fa,b,fb)=>add('antonyms',a,fa,b,fb);
[
['beginnen','شروع کردن','anfangen','آغاز کردن'],['sprechen','صحبت کردن','reden','حرف زدن'],
['schauen','نگاه کردن','sehen','دیدن'],['schön','زیبا','hübsch','قشنگ'],
['schnell','سریع','rasch','تند'],['gut','خوب','prima','عالی'],
['froh','خوشحال','glücklich','شاد'],['fragen','پرسیدن','sich erkundigen','پرس‌وجو کردن'],
['helfen','کمک کردن','unterstützen','پشتیبانی کردن'],['wohnen','ساکن بودن','leben','زندگی کردن'],
['bekommen','دریافت کردن','erhalten','گرفتن'],['Freund','دوست (مرد)','Kumpel','رفیق'],
['Ende','پایان','Schluss','تمامی'],
['Arbeit','کار','Tätigkeit','فعالیت شغلی'],
['Auto','ماشین','Pkw','خودروی سواری'],['Wohnung','آپارتمان','Apartment','واحد مسکونی'],
['Zimmer','اتاق','Raum','فضا / اتاق'],
['Lehrerin','معلم زن','Dozentin','مدرس زن']
].forEach(x=>syn(...x));
[
['gut','خوب','schlecht','بد'],['groß','بزرگ','klein','کوچک'],['alt','پیر؛ قدیمی','jung','جوان'],
['neu','نو؛ جدید','alt','قدیمی'],['schnell','سریع','langsam','آهسته'],['teuer','گران','billig','ارزان'],
['warm','گرم','kalt','سرد'],['heiß','داغ','kühl','خنک'],['hell','روشن','dunkel','تاریک'],
['laut','بلند؛ پرسروصدا','leise','آرام؛ کم‌صدا'],['lang','بلند؛ طولانی','kurz','کوتاه'],
['hoch','بلند؛ مرتفع','niedrig','پایین'],['leicht','آسان؛ سبک','schwer','سخت؛ سنگین'],
['einfach','ساده','kompliziert','پیچیده'],['richtig','درست','falsch','غلط'],
['sauber','تمیز','schmutzig','کثیف'],['voll','پر','leer','خالی'],['offen','باز','geschlossen','بسته'],
['früh','زود','spät','دیر'],['gesund','سالم','krank','بیمار'],['stark','قوی','schwach','ضعیف'],
['freundlich','مهربان','unfreundlich','نامهربان'],['glücklich','خوشحال','traurig','غمگین'],
['interessant','جالب','langweilig','خسته‌کننده'],['fleißig','کوشا','faul','تنبل'],
['trocken','خشک','nass','خیس'],['hart','سفت؛ سخت','weich','نرم'],['breit','پهن','schmal','باریک'],
['dick','چاق؛ ضخیم','dünn','لاغر؛ نازک'],['viel','زیاد','wenig','کم'],['nah','نزدیک','fern','دور'],
['reich','ثروتمند','arm','فقیر'],['öffnen','باز کردن','schließen','بستن'],
['kaufen','خریدن','verkaufen','فروختن'],['geben','دادن','nehmen','گرفتن'],
['kommen','آمدن','gehen','رفتن'],['anfangen','شروع کردن','aufhören','متوقف کردن'],
['einsteigen','سوار شدن','aussteigen','پیاده شدن'],['gewinnen','برنده شدن','verlieren','باختن'],
['lachen','خندیدن','weinen','گریه کردن'],['lieben','دوست داشتن','hassen','متنفر بودن'],
['einschalten','روشن کردن','ausschalten','خاموش کردن']
].forEach(x=>ant(...x));

/* Additional relations for the expanded everyday vocabulary */
[


['reden','حرف زدن','sprechen','صحبت کردن'],
['erzählen','تعریف کردن','berichten','گزارش دادن'],
['kaufen','خریدن','erwerben','تهیه کردن'],
['bezahlen','پرداخت کردن','begleichen','تسویه کردن'],
['suchen','جستجو کردن','nach etwas schauen','دنبال چیزی گشتن'],
['finden','پیدا کردن','entdecken','کشف کردن'],
['helfen','کمک کردن','beistehen','یاری کردن'],
['wichtig','مهم','bedeutsam','بااهمیت'],
['nett','خوش‌برخورد','freundlich','مهربان'],
['ruhig','آرام','still','ساکت'],
['müde','خسته','erschöpft','ازپاافتاده'],
['schwierig','دشوار','kompliziert','پیچیده'],
['einfach','ساده','leicht','آسان'],
['schön','زیبا','hübsch','قشنگ'],
['schnell','سریع','rasch','تند'],
['langsam','آهسته','gemächlich','با‌آرامش'],
['billig','ارزان','preiswert','مقرون‌به‌صرفه'],
['kaputt','خراب','defekt','معیوب'],
['sauber','تمیز','rein','پاک'],
['krank','بیمار','nicht gesund','ناسالم'],
['glücklich','خوشحال','froh','شاد'],
['traurig','غمگین','betrübt','اندوهگین'],
['beginnen','شروع کردن','anfangen','آغاز کردن'],
['enden','تمام شدن','aufhören','متوقف شدن'],


['aufräumen','مرتب کردن','ordnen','سامان دادن'],
['aufwachen','بیدار شدن','wach werden','از خواب بیدار شدن']
].forEach(x=>syn(...x));
[
['sauber','تمیز','dreckig','چرک'],
['gesund','سالم','ungesund','ناسالم'],
['müde','خسته','munter','سرحال'],
['zufrieden','راضی','unzufrieden','ناراضی'],
['höflich','مودب','unhöflich','بی‌ادب'],
['möglich','ممکن','unmöglich','غیرممکن'],
['sicher','امن','gefährlich','خطرناک'],
['kostenlos','رایگان','kostenpflichtig','پولی'],
['ordentlich','مرتب','chaotisch','آشفته'],
['bequem','راحت','unbequem','ناراحت'],
['bekannt','آشنا؛ معروف','unbekannt','ناشناخته'],
['pünktlich','سروقت','unpünktlich','بدقول'],
['fertig','آماده؛ تمام‌شده','unfertig','ناتمام'],
['frei','آزاد؛ خالی','besetzt','اشغال'],
['hell','روشن','finster','تاریک'],
['bunt','رنگارنگ','farblos','بی‌رنگ'],
['nah','نزدیک','weit','دور'],
['oben','بالا','unten','پایین'],
['links','چپ','rechts','راست'],
['immer','همیشه','nie','هرگز'],
['oft','اغلب','selten','به‌ندرت'],
['zusammen','باهم','getrennt','جدا'],
['drinnen','داخل','draußen','بیرون'],
['einsteigen','سوار شدن','aussteigen','پیاده شدن'],
['anmachen','روشن کردن','ausmachen','خاموش کردن'],
['öffnen','باز کردن','schließen','بستن'],
['gewinnen','برنده شدن','verlieren','باختن'],
['lachen','خندیدن','weinen','گریه کردن'],
['lieben','دوست داشتن','hassen','متنفر بودن'],
['aufwachen','بیدار شدن','einschlafen','به خواب رفتن']
].forEach(x=>ant(...x));


/* Curated A1 expansion: common, context-appropriate word relations. */
[
 ['toll','عالی','super','فوق‌العاده'],
 ['prima','عالی','toll','عالی'],
 ['lecker','خوشمزه','köstlich','بسیار خوشمزه'],
 ['kaputt','خراب','defekt','معیوب'],
 ['benutzen','استفاده کردن','verwenden','به‌کار بردن'],
 ['brauchen','نیاز داشتن','benötigen','احتیاج داشتن'],
 ['bekommen','دریافت کردن','kriegen','گرفتن (محاوره‌ای)'],
 ['gucken','نگاه کردن','schauen','تماشا کردن'],
 ['anschauen','تماشا کردن','ansehen','نگاه کردن'],
 ['korrekt','درست','richtig','صحیح'],
 ['unrichtig','نادرست','falsch','غلط'],
 ['preiswert','مقرون‌به‌صرفه','günstig','مناسب از نظر قیمت'],
 ['daheim','در خانه','zu Hause','در منزل'],
 ['Anfang','آغاز','Beginn','شروع'],
 ['Schluss','پایان','Ende','انتها'],
 ['Rad','دوچرخه','Fahrrad','دوچرخه'],
 ['Handy','موبایل','Mobiltelefon','تلفن همراه'],
 ['Hilfe','کمک','Unterstützung','پشتیبانی'],
 ['Ferien','تعطیلات','Urlaub','مرخصی؛ تعطیلات']
].forEach(x=>syn(...x));
[
 ['günstig','ارزان؛ مناسب','teuer','گران'],
 ['böse','بدجنس؛ عصبانی','lieb','مهربان'],
 ['wach','بیدار','schläfrig','خواب‌آلود'],
 ['tief','عمیق؛ گود','flach','کم‌عمق؛ صاف'],
 ['draußen','بیرون','drinnen','داخل'],
 ['vorne','جلو','hinten','عقب'],
 ['vorher','قبل از آن','nachher','بعد از آن'],
 ['abfahren','حرکت کردن (وسیله نقلیه)','ankommen','رسیدن'],
 ['ausziehen','درآوردن لباس','anziehen','پوشیدن لباس'],
 ['zumachen','بستن','aufmachen','باز کردن'],
 ['einpacken','بسته‌بندی کردن','auspacken','از بسته بیرون آوردن'],
 ['einschalten','روشن کردن','ausschalten','خاموش کردن'],
 ['einladen','دعوت کردن','ausladen','بار را خالی کردن'],
 ['sitzen','نشسته بودن','stehen','ایستاده بودن'],
 ['antworten','پاسخ دادن','fragen','پرسیدن'],
 ['vergessen','فراموش کردن','sich erinnern','به یاد آوردن'],
 ['verlieren','گم کردن؛ باختن','finden','پیدا کردن'],
 ['schenken','هدیه دادن','bekommen','هدیه گرفتن؛ دریافت کردن']
].forEach(x=>ant(...x));

const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const norm=s=>String(s||'').toLocaleLowerCase('de-DE').replace(/^(der|die|das)\s+/,'').trim();
function currentLanguage(){
 const value=document.body&&document.body.dataset&&document.body.dataset.uiLanguage;
 return value==='de'||value==='en'?value:'fa';
}
const englishMeaningIndex=new Map();
function buildEnglishMeaningIndex(){
 englishMeaningIndex.clear();
 const entries=window.__zunoWordsForRelations||[];
 for(const entry of entries){
  if(!entry||!entry[0]||!entry[2]||!/[A-Za-z]/.test(String(entry[2])))continue;
  const key=norm(entry[0]);
  if(!englishMeaningIndex.has(key))englishMeaningIndex.set(key,String(entry[2]));
 }
}
function englishMeaning(word){
 return englishMeaningIndex.get(norm(word))||'';
}
function render(node){
 const index=Number(node.dataset.dictRelations),entry=window.__zunoWordsForRelations&&window.__zunoWordsForRelations[index],word=node.dataset.dictWord||(entry?entry[0]:'');
 const data=relations[norm(word)]||{synonyms:[],antonyms:[]};
 const language=currentLanguage();
 const labels=language==='de'
  ?{synonyms:'Synonyme',antonyms:'Antonyme',empty:'Keine passenden Einträge für dieses Wort gespeichert.'}
  :language==='en'
   ?{synonyms:'Synonyms',antonyms:'Antonyms',empty:'No common, reliable entries are available for this word.'}
   :{synonyms:'مترادف‌ها',antonyms:'متضادها',empty:'مورد رایج و دقیقی برای این واژه ثبت نشده است.'};
 const list=items=>items.length
  ?'<div class="zuno-relation-items">'+items.map(x=>{
    const meaning=language==='fa'?x.fa:language==='en'?englishMeaning(x.word):'';
    const small=meaning?'<small dir="'+(language==='fa'?'rtl':'ltr')+'">'+esc(meaning)+'</small>':'';
    return '<span class="zuno-relation-chip"><b dir="ltr">'+esc(x.word)+'</b>'+small+'</span>';
   }).join('')+'</div>'
  :'<div class="zuno-relation-empty">'+esc(labels.empty)+'</div>';
 node.innerHTML='<div class="zuno-rel-block"><b>'+labels.synonyms+'</b>'+list(data.synonyms)+'</div><div class="zuno-rel-block"><b>'+labels.antonyms+'</b>'+list(data.antonyms)+'</div>';
 node.dataset.relationsLanguage=language;
 node.dataset.relationsRendered='1';
}
function init(){
 const root=document.getElementById('dictResults');if(!root)return;
 try{window.__zunoWordsForRelations=words;}catch(_){}buildEnglishMeaningIndex();
 const refresh=(force=false)=>root.querySelectorAll('[data-dict-relations]').forEach(node=>{
  if(force||node.dataset.relationsRendered!=='1'||node.dataset.relationsLanguage!==currentLanguage())render(node);
 });
 refresh(true);
 // Observe only direct result-list replacement. Watching the full subtree
 // also observes each rendered relation panel's own innerHTML updates.
 new MutationObserver(()=>refresh()).observe(root,{childList:true});
 new MutationObserver(records=>{
  if(records.some(record=>record.attributeName==='data-ui-language'))refresh(true);
 }).observe(document.body,{attributes:true,attributeFilter:['data-ui-language']});
}
const style=document.createElement('style');
style.textContent='.dict-relations{margin:10px 0 8px;padding:10px 0;border-top:1px solid var(--line);border-bottom:1px solid var(--line)}.zuno-rel-block+.zuno-rel-block{margin-top:10px}.zuno-rel-block>b{display:block;font-size:13px;margin-bottom:6px}.zuno-relation-items{display:flex;flex-wrap:wrap;gap:6px}.zuno-relation-chip{display:inline-flex;flex-direction:column;gap:1px;padding:5px 9px;border:1px solid var(--line);border-radius:9px;background:var(--panel2);max-width:100%}.zuno-relation-chip b{font-size:13px}.zuno-relation-chip small{font-size:11px;color:var(--muted)}.zuno-relation-empty{font-size:12px;color:var(--muted);padding:4px 0}';
document.head.appendChild(style);
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
})();