'use strict';
const $=id=>document.getElementById(id);
const el=(tag,text)=>{const n=document.createElement(tag);if(text)n.textContent=text;return n;};
const allowed=['es','fr','ar'];
let lang='es', data=null, loadError=false, promptEvent;
try{const saved=localStorage.getItem('palmeras-election-language');if(allowed.includes(saved))lang=saved;}catch{}
const tr=text=>translations[lang]?.[text]??text;
const staticNodes=[];
const walker=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);
while(walker.nextNode()){const n=walker.currentNode, value=n.nodeValue.trim();if(value&&translations.fr[value])staticNodes.push([n,value]);}
const labels=[...document.querySelectorAll('[aria-label]')].map(n=>[n,n.getAttribute('aria-label')]);
const defaults=Object.fromEntries(['candidates','agenda','results','actions'].map(id=>[id,$(id).textContent.trim()]));
const defaultDate=$('date').textContent.trim();
function translated(tag,text){const n=el(tag,tr(text));if(lang!=='es'&&text&&!translations[lang]?.[text])n.lang='es';return n;}
function link(title,url){try{const u=new URL(url);if(u.protocol!=='https:')return translated('span',title);const a=translated('a',title);a.href=u.href;a.target='_blank';a.rel='noopener noreferrer';return a;}catch{return translated('span',title);}}
function list(id,rows,render){if(Array.isArray(rows)&&rows.length)$(id).replaceChildren(...rows.map(render));else $(id).replaceChildren(...(defaults[id]?[document.createTextNode(tr(defaults[id]))]:[]));}
function card(x){const a=el('article');a.append(translated('h3',x.title),translated('p',x.summary||''));if(x.url)a.append(link(x.source||'Fuente original',x.url));return a;}
function render(d){
$('date').textContent=tr(defaultDate);
if(d.official_date&&d.official_source&&/^\d{4}-\d{2}-\d{2}$/.test(d.official_date)){
 const date=new Date(d.official_date+'T12:00:00Z');
 if(!Number.isNaN(date.valueOf()))$('date').replaceChildren(el('span',new Intl.DateTimeFormat({es:'es-ES',fr:'fr-FR',ar:'ar'}[lang],{dateStyle:'long',timeZone:'Atlantic/Canary'}).format(date)+' · '),link('Fuente oficial',d.official_source));
}
list('history',d.history,x=>{const a=card(x);a.prepend(el('time',x.year));return a;});
list('faq',d.faq,x=>{const a=el('details');a.append(translated('summary',x.question),translated('p',x.answer),link(x.source,x.url));return a;});
list('documents',d.documents,x=>link(x.title,x.url));
for(const [id,rows] of [['candidates',d.candidates],['agenda',d.agenda],['results',d.results],['actions',d.actions]])list(id,rows,card);
}
function applyLanguage(next){
 lang=allowed.includes(next)?next:'es';
 document.documentElement.lang=lang;
 document.documentElement.dir=lang==='ar'?'rtl':'ltr';
 document.title=tr('Elecciones · UGT Palmeras');
 $('language').value=lang;
 for(const [node,original] of staticNodes)node.nodeValue=tr(original);
 for(const [node,original] of labels)node.setAttribute('aria-label',tr(original));
 $('translation-note').hidden=lang==='es';
 $('status').textContent=loadError?tr('No se ha podido cargar la documentación. Comprueba la conexión.'):'';
 render(data||{});
}
$('language').addEventListener('change',e=>{applyLanguage(e.target.value);try{localStorage.setItem('palmeras-election-language',lang);}catch{}});
applyLanguage(lang);
async function load(){try{const r=await fetch('./data.json',{cache:'no-store'});if(!r.ok)throw Error();data=await r.json();loadError=false;}catch{loadError=true;}applyLanguage(lang);}
load();
window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();promptEvent=e;$('install').hidden=false;});
$('install').onclick=async()=>{if(promptEvent){await promptEvent.prompt();promptEvent=null;$('install').hidden=true;}};
if('serviceWorker'in navigator)navigator.serviceWorker.register('./sw.js',{updateViaCache:'none'}).catch(()=>{});
