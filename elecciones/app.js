'use strict';
const $=id=>document.getElementById(id);
const el=(tag,text)=>{const n=document.createElement(tag);if(text)n.textContent=text;return n;};
function link(title,url){try{const u=new URL(url);if(u.protocol!=='https:')return el('span',title);const a=el('a',title);a.href=u.href;a.target='_blank';a.rel='noopener noreferrer';return a;}catch{return el('span',title);}}
function list(id,rows,render){if(!Array.isArray(rows)||!rows.length)return;$(id).replaceChildren(...rows.map(render));}
function card(x){const a=el('article');a.append(el('h3',x.title),el('p',x.summary||''));if(x.url)a.append(link(x.source||'Fuente original',x.url));return a;}
function render(d){if(d.official_date&&d.official_source&&/^\d{4}-\d{2}-\d{2}$/.test(d.official_date)){const date=new Date(d.official_date+'T12:00:00Z');if(!Number.isNaN(date.valueOf()))$('date').replaceChildren(el('span',new Intl.DateTimeFormat('es-ES',{dateStyle:'long',timeZone:'Atlantic/Canary'}).format(date)+' · '),link('Fuente oficial',d.official_source));}
list('history',d.history,x=>{const a=card(x);a.prepend(el('time',x.year));return a;});list('faq',d.faq,x=>{const a=el('details');a.append(el('summary',x.question),el('p',x.answer),link(x.source,x.url));return a;});list('documents',d.documents,x=>link(x.title,x.url));
for(const [id,rows] of [['candidates',d.candidates],['agenda',d.agenda],['results',d.results],['actions',d.actions]])list(id,rows,card);}
async function load(){try{const r=await fetch('./data.json',{cache:'no-store'});if(!r.ok)throw Error();render(await r.json());$('status').textContent='';}catch{$('status').textContent='No se ha podido cargar la documentación. Comprueba la conexión.';}}
load();let promptEvent;window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();promptEvent=e;$('install').hidden=false;});$('install').onclick=async()=>{if(promptEvent){await promptEvent.prompt();promptEvent=null;$('install').hidden=true;}};if('serviceWorker'in navigator)navigator.serviceWorker.register('./sw.js',{updateViaCache:'none'}).catch(()=>{});
