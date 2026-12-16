/* Clickable preacher names (flag link_preacher_names). Links a sermon's preacher to preachers.html#<slug> on pages drawn by JavaScript. */
(function(){
var M={"g":{"Pastor Phil Stevenson":"phil-stevenson","Pastor Caden Tarrell":"caden-tarrell","Chris Huffines":"chris-huffines","Adam Christiansen":"adam-christiansen","Phil Assink":"phil-assink","Paul Estabrook":"paul-estabrook","Edie Kwan":"edie-kwan","John Faley":"john-faley","Jeff Allen":"jeff-allen","Chris Ahlm":"chris-ahlm","Pastor James Shank":"james-shank","Pastor Mark Daily":"mark-daily","Mark Daily":"mark-daily","Pastor Gary Westra":"gary-westra","Andrew Jarvis":"andrew-jarvis","Todd Mikolyski":"todd-mikolyski","Pastor Jon Austin":"jon-austin","Reverend Larry Baar":"larry-baar","Pastor Larry Baar":"larry-baar","Pastor Doug Slachter":"doug-slachter","Pastor Douglas Slachter":"douglas-slachter","Pastor Kevin Bailey":"kevin-bailey","Pastor Vinnie Hanke":"vinnie-hanke","Pastor Chuck Kleinhesselink":"chuck-kleinhesselink","Pastor Chuck Kleinhesslink":"chuck-kleinhesslink","Pastor Jim Visbeek":"jim-visbeek","Jim Visbeek":"jim-visbeek","Chad VanRy":"chad-vanry","Chad Van Ry":"chad-vanry","Pastor Chad Van Ry":"chad-vanry","Pastor Charles Klienhesselink":"charles-klienhesselink","Pastor Matt Wohlford":"matt-wohlford","Matt Wohlford":"matt-wohlford","Ben Keller":"ben-keller","Pastor Ben Keller":"ben-keller","Pastor Charles Kleinhesselink":"charles-kleinhesselink","Pastor Tad Southard":"tad-southard","Pastor Jim VanBeek":"jim-vanbeek","Rev. John Haas":"john-haas","Reverend John Haas":"john-haas","Pastor John Haas":"john-haas","John Haas":"john-haas","Pastor Rob Baddeley":"rob-baddeley","Pastor Matthew Wohlford":"matthew-wohlford","Matthew Wohlford":"matthew-wohlford","Rev. Matthew Wohlford":"matthew-wohlford","Pastor Jon Opgenorth":"jon-opgenorth","Pastor Nathan Gibbs":"nathan-gibbs","Pastor Matthew Wolhford":"matthew-wolhford","Pastor John Hass":"john-hass","Rich Bosman":"rich-bosman","Pastor Rich Bosman":"rich-bosman","Pastor Ken Van Kooten":"ken-van-kooten","Pastor Ken Van":"ken-van","Pastor Gerald Rutgers":"gerald-rutgers","Allen Likkel":"allen-likkel","Pastor Mattthew Wohlford":"mattthew-wohlford","Pastor John Hoss":"john-hoss","Pastor Marcus Roskamp":"marcus-roskamp","Pastor Bernie Dykstra":"bernie-dykstra","Pastor Bob Smith":"bob-smith","Pastor Charles Kleinhesslink":"charles-kleinhesslink","Pastor John Barry":"john-barry","Pastor Rodney DeJager":"rodney-dejager","James Harleman":"james-harleman","Pastor James Harleman":"james-harleman","Jonathan Schultz":"jonathan-schultz","Elder Jonathan Schultz":"jonathan-schultz","Lincoln Keller":"lincoln-keller","Andrew Edmonds":"andrew-edmonds","Mark Sanders":"mark-sanders","Immortal Invisible":"immortal-invisible","Holy Holy Holy":"holy-holy-holy","We Will Glorify":"we-will-glorify","Marla Housekeeper":"marla-housekeeper","Bob VanderPol":"bob-vanderpol","Come Ye Sinners":"come-ye-sinners","The First Noel":"the-first-noel","The Risen Christ":"the-risen-christ","Viva Voce":"viva-voce","Jake Dahlberg":"jake-dahlberg","Kat Harleman":"kat-harleman","Amazing Grace":"amazing-grace","La La Land":"la-la-land","In Christ Alone":"in-christ-alone","James Rayment":"james-rayment","Silent Night":"silent-night","We Three Kings":"we-three-kings","Coventry Carol":"coventry-carol","Wexford Carol":"wexford-carol","God Bless America":"god-bless-america","Jump Shout":"jump-shout","Nofo Moliga":"nofo-moliga","Congregational Hymn":"congregational-hymn","Sam Vance":"sam-vance","Jacob Tedrow":"jacob-tedrow","Seth Bishop":"seth-bishop","Chris Carter":"chris-carter","New Doxology":"new-doxology","Tell The World":"tell-the-world","George Keller":"george-keller","Pastor Adam Dow":"adam-dow","Pastor Brian Stuart":"brian-stuart","Pastor Ian Scott":"ian-scott","Pastor Adam Down":"adam-down","Dr. Geoffrey Hartt":"geoffrey-hartt","Dr. Neff Memorial":"neff-memorial","Pastor Brian Hope":"brian-hope","Pastor Jeff Ludington":"jeff-ludington","Pastor Kyle Nesbitt":"kyle-nesbitt","Pastor Brandon Lochridge":"brandon-lochridge","Dr. Kevin Deyoung":"kevin-deyoung","Dr. Geoff Thomas":"geoff-thomas","Pastor Steve Hart":"steve-hart","Pastor Brett Vriesman":"brett-vriesman","Pastor Chuck Swaboda":"chuck-swaboda","Pastor Chuck Swoboda":"chuck-swoboda","Chuck Swoboda":"chuck-swoboda","Pastor Brian Vriesman":"brian-vriesman","Brian Vriesman":"brian-vriesman","Pastor Greg Alderman":"greg-alderman","Greg Alderman":"greg-alderman","Pastor Chuck's Class":"chuck-s-class","Pastor Devon Rook":"devon-rook","Pastor Chuck's Wednesday Bible":"chuck-s-wednesday-bible","Devin Rook":"devin-rook","Reverend Bob Abel":"bob-abel","Dr. Felix Theonugraha":"felix-theonugraha","Dr. Tim Brown":"tim-brown","Pastor Greg Selmon":"greg-selmon"},"c":{"New Life Community Church":{"Pastor James":"james-new-life-community-church","Pastor Gary":"gary-new-life-community-church","Pastor Chuck":"chuck-new-life-community-church"},"Refuge Church":{"Pastor James":"james-refuge-church"},"Victory Christian Fellowship":{"Pastor Adam":"adam-victory-christian-fellowship","Pastor Jim":"jim-victory-christian-fellowship","Pastor Andrew":"andrew-victory-christian-fellowship","Pastor Bryan":"bryan-victory-christian-fellowship","Pastor Shawn":"shawn-victory-christian-fellowship","Pastor Weeda":"weeda-victory-christian-fellowship"},"Valley Life Community Church":{"Pastor Vinnie":"vinnie-valley-life-community-church","Pastor Brandon":"brandon-valley-life-community-church","Pastor Tom":"tom-valley-life-community-church","Pastor Kevin":"kevin-valley-life-community-church"},"Twin Falls Reformed Church":{"Pastor Chuck":"chuck-twin-falls-reformed-church","Pastor Brett":"brett-twin-falls-reformed-church","Pastor Chuxc":"chuxc-twin-falls-reformed-church","Pastor Brian":"brian-twin-falls-reformed-church"}},"n":["First Reformed Church (Lynden)","Faith Community Church","New Life Community Church","East Valley Church","Nooksack Valley Reformed Church","Refuge Church","Victory Christian Fellowship","Valley Life Community Church","Twin Falls Reformed Church"]},G=M.g,C=M.c;
var BASE=/\/(churches|songs|s)\/[^\/]*$/.test(location.pathname)?'../':'';
function slug(church,name){name=String(name||'').replace(/\s+/g,' ').trim();if(!name)return '';var V=[name,name.replace(/\u2019/g,"'"),name.replace(/'/g,'\u2019')];for(var i=0;i<V.length;i++){var nm=V[i];if(church&&C[church]&&C[church][nm])return C[church][nm];if(G[nm])return G[nm];}return '';}
function mk(sl,text){var a=document.createElement('a');a.className='plink';a.href=BASE+'preachers.html#'+sl;a.textContent=text;
  a.addEventListener('click',function(e){e.stopPropagation();});return a;}
function h1(){var t=document.querySelector('header h1');return t?t.textContent.trim():'';}
function churchOf(elm){
  var card=elm.closest?elm.closest('.rc,tr,li'):null;
  if(card){var c=card.querySelector('.rch,td.church');if(c&&c.textContent.trim())return c.textContent.trim();
    var sm=card.querySelector('small');if(sm){var ps=sm.textContent.split(' \u00b7 ');if(ps.length>=3)return ps[1].trim();}
    var g=card.closest('details.calgrp');if(g){var sb=g.querySelector('summary b');if(sb)return sb.textContent.trim();}}
  var d=elm.closest?elm.closest('details.ser'):null;
  if(d){var h=d.previousElementSibling;while(h&&h.tagName!=='H2')h=h.previousElementSibling;if(h)return h.textContent.trim();}
  if(/\/churches\/[^\/]*$/.test(location.pathname))return h1();
  return '';}
function linkRm(d){
  if(d.querySelector('a.plink')||d.className!=='rm')return;
  var f=d.firstChild;if(!f||f.nodeType!==3)return;
  var v=f.nodeValue,name,pre='';
  if(v.indexOf('Pastor: ')===0){pre='Pastor: ';name=v.slice(8);}
  else{name=v;var cut=name.indexOf(' \u00b7 ');if(cut>=0)name=name.slice(0,cut);}
  if(!name.trim())return;
  var sl=slug(churchOf(d),name);if(!sl)return;
  var rest=v.slice(pre.length+name.length),a=mk(sl,name);
  f.nodeValue=pre;
  if(rest){var rn=document.createTextNode(rest);d.insertBefore(rn,f.nextSibling);d.insertBefore(a,rn);}else d.insertBefore(a,f.nextSibling);
}
function linkTd(td){if(td.querySelector('a.plink'))return;var name=td.textContent;if(!name.trim()||td.childNodes.length!==1)return;
  var tr=td.parentNode,c=tr.querySelector?tr.querySelector('td.church'):null;var sl=slug(c?c.textContent.trim():'',name);if(!sl)return;
  td.textContent='';td.appendChild(mk(sl,name));}
function linkTail(elm,needChurch){
  if(elm.querySelector('a.plink')||elm.querySelector('a[href*="preachers.html#"]'))return;
  var last=elm.lastChild;if(!last||last.nodeType!==3)return;var v=last.nodeValue,i=v.lastIndexOf(' \u00b7 ');if(i<0)return;
  var name=v.slice(i+3);if(!name.trim())return;
  var ch='';if(needChurch){var a0=elm.querySelector('a[href*="churches/"]');ch=a0?a0.textContent.trim():'';}else ch=churchOf(elm);
  var sl=slug(ch,name);if(!sl)return;last.nodeValue=v.slice(0,i+3);elm.appendChild(mk(sl,name));}
function scan(root){if(!root||!root.querySelectorAll)return;var n,i;
  n=root.querySelectorAll('td.pastor');for(i=0;i<n.length;i++)linkTd(n[i]);
  n=root.querySelectorAll('div.rm');for(i=0;i<n.length;i++)linkRm(n[i]);
  n=root.querySelectorAll('ul.sgx li small');for(i=0;i<n.length;i++)linkTail(n[i],false);
  n=root.querySelectorAll('p.meta');for(i=0;i<n.length;i++)linkTail(n[i],true);}
var pend=false;function later(){if(pend)return;pend=true;setTimeout(function(){pend=false;try{scan(document);}catch(e){}},0);}
function start(){var st=document.createElement('style');
  st.textContent='a.plink{color:var(--link);text-decoration:underline;text-decoration-style:dotted;text-underline-offset:2px;-webkit-tap-highlight-color:rgba(128,128,128,.25)}a.plink:hover,a.plink:focus-visible{text-decoration-style:solid}';
  (document.head||document.documentElement).appendChild(st);
  try{scan(document);}catch(e){}
  if(window.MutationObserver)new MutationObserver(function(ms){for(var i=0;i<ms.length;i++){var a=ms[i].addedNodes;for(var j=0;j<a.length;j++){if(a[j].nodeType===1&&!(a[j].classList&&a[j].classList.contains('plink'))){later();return;}}}}).observe(document.body,{childList:true,subtree:true});}
function reveal(){if(!/preachers\.html$/.test(location.pathname)||!location.hash||location.hash.length<2)return;setTimeout(function(){var v=document.getElementById('view'),h=v&&v.querySelector('h2');
  if(!h||!/\u2014/.test(h.textContent))return;var r=h.getBoundingClientRect();if(r.top>window.innerHeight*0.4||r.top<0){try{h.scrollIntoView({block:'start'});window.scrollBy(0,-12);}catch(e){h.scrollIntoView();}}
  h.style.scrollMarginTop='12px';h.style.background='var(--soft)';h.style.borderRadius='8px';h.style.padding='4px 8px';h.style.marginLeft='-8px';h.setAttribute('tabindex','-1');},60);}
window.addEventListener('hashchange',reveal);
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',function(){start();reveal();});else{start();reveal();}
})();
