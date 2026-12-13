'use strict';
const Catalogue = (() => {
 const labels={wide:'Widescreen',motion:'Smooth Motion',sound:'Sound',view:'Sharper 3D',distance:'Draw distance',cheats:'Cheats',controls:'Controls'};
 const machineNames={st:'Atari ST',amiga:'Amiga',spectrum:'ZX Spectrum',c64:'Commodore 64',cpc:'Amstrad CPC',md:'Mega Drive / Genesis',sms:'Master System',gg:'Game Gear',sg:'SG-1000',nes:'NES',snes:'SNES',ps1:'PlayStation'};
 const normalize=s=>String(s).normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
 const number=(v,fallback)=>/^\d+$/.test(String(v))?Math.max(1,Math.min(1000000,Number(v))):fallback;
 function readState(search,defaultSystem='all'){const p=new URLSearchParams(search),system=p.get('system');return {system:system==='all'||Object.hasOwn(machineNames,system)?system:defaultSystem,q:(p.get('q')||'').slice(0,200),features:[...new Set((p.get('features')||'').split(',').filter(x=>Object.hasOwn(labels,x)))],scope:p.get('scope')==='enhanced'?'enhanced':'all',sort:['az','za','new','old'].includes(p.get('sort'))?p.get('sort'):'az',size:[12,24,48].includes(Number(p.get('size')))?Number(p.get('size')):12,page:number(p.get('page'),1),game:p.get('game')||''};}
 function query(games,state){
  const terms=normalize(state.q).split(/\s+/).filter(Boolean);
  const matches=games.filter(g=>{
   if(state.system&&state.system!=='all'&&(g.system||'st')!==state.system)return false;
   if(state.scope!=='all'&&!g.enhanced)return false;
   if(!state.features.every(f=>g.features.includes(f)))return false;
   if(!terms.length)return true;
   const hay=normalize([g.title,g.year,g.publisher,...g.aliases,...g.features.map(f=>labels[f]),...g.editions.flatMap(e=>[e.name,...(e.diskNames||[]),...(e.mediaFiles||[]).map(file=>file.name),...e.options.flatMap(o=>[o.name,o.help]),...e.cheats.flatMap(o=>[o.name,o.help])])].join(' '));
   return terms.every(t=>hay.includes(t));
  }).sort((a,b)=>{const title=a.title.localeCompare(b.title,undefined,{numeric:true,sensitivity:'base'});if(state.sort==='za')return -title;if(state.sort==='new'||state.sort==='old'){const ay=Number(a.year)||0,by=Number(b.year)||0;return (state.sort==='new'?by-ay:ay-by)||title;}return title;});
  const pages=Math.max(1,Math.ceil(matches.length/state.size)),page=Math.min(Math.max(1,state.page),pages),start=(page-1)*state.size;
  return {rows:matches.slice(start,start+state.size),total:matches.length,pages,page,start};
 }
 function params(s,defaultSystem='all'){const p=new URLSearchParams();if(s.system&&s.system!==defaultSystem)p.set('system',s.system);if(s.q)p.set('q',s.q);if(s.features.length)p.set('features',s.features.join(','));if(s.scope==='enhanced')p.set('scope','enhanced');if(s.sort!=='az')p.set('sort',s.sort);if(s.size!==12)p.set('size',s.size);if(s.page>1)p.set('page',s.page);if(s.game)p.set('game',s.game);return p.toString();}
 return {labels,machineNames,readState,query,params};
})();
if(typeof module!=='undefined'&&module.exports)module.exports=Catalogue;
if(typeof document!=='undefined')(() => {
 if(!document.getElementById('catalogue-results'))return;
 const games=SemaTorCatalogueData;
 const defaultSystem='all';

 for(const game of games){const names=game.editions.flatMap(e=>e.options.map(o=>o.name.toUpperCase()));const tags=new Set(game.features);if(names.some(n=>n==='SMOOTH MOTION'))tags.add('motion');if(names.some(n=>/^RENDER RESOLUTION|^ANTI-ALIASING/.test(n)))tags.add('view');if(names.some(n=>/^DRAW DISTANCE/.test(n)))tags.add('distance');if(names.some(n=>/^(MOUSE SENSITIVITY|INVERT Y|KEYBOARD MODE|DIRECT POINT|DIRECT PADDLE|LIGHT GUN)/.test(n)))tags.add('controls');game.features=[...tags];}
 const $=id=>document.getElementById(id),el=(tag,text,cls)=>{const e=document.createElement(tag);if(text!==undefined)e.textContent=text;if(cls)e.className=cls;return e;};
 let state=Catalogue.readState(location.search,defaultSystem),returnFocus=null,activeGame='';
 const filterPanel=$('catalogue-filter-panel'), narrowFilters=matchMedia('(max-width: 740px)');
 function openFiltersForViewport(){filterPanel.open=!narrowFilters.matches||state.features.length>0;}
 narrowFilters.addEventListener('change',openFiltersForViewport);
 openFiltersForViewport();
 const {machineNames}=Catalogue;
 const systems=[...document.querySelectorAll('[data-system]')];
 const dialog=$('game-detail'),results=$('catalogue-results'),features=[...document.querySelectorAll('[data-feature]')];
 function stateURL(hash=location.hash||''){const p=Catalogue.params(state,defaultSystem);return location.pathname+(p?'?'+p:'')+hash;}
 function url(push=false){
  try{history[push?'pushState':'replaceState'](null,'',stateURL());}
  catch(error){if(location.protocol!=='file:')throw error;}
 }
 function badge(f){return el('span',Catalogue.labels[f],'feature-pill '+f);}
 function sync(){
  const selected=state.features.length,activeFilters=$('catalogue-active-filters');
  activeFilters.hidden=!selected;
  activeFilters.textContent=selected+' selected';
  $('catalogue-system').value=state.system;
  $('catalogue-search').value=state.q;$('catalogue-scope').value=state.scope;$('catalogue-sort').value=state.sort;$('catalogue-size').value=String(state.size);
  for(const b of systems){b.setAttribute('aria-pressed',String(state.system===b.dataset.system));const count=games.filter(g=>(b.dataset.system==='all'||g.system===b.dataset.system)&&(state.scope==='all'||g.enhanced)).length;b.querySelector('b').textContent=count||'';}
  for(const b of features){b.setAttribute('aria-pressed',String(state.features.includes(b.dataset.feature)));b.querySelector('span').textContent=games.filter(g=>(state.system==='all'||g.system===state.system)&&(state.scope==='all'||g.enhanced)&&g.features.includes(b.dataset.feature)).length;}
 }
 function showDetail(id,trigger){
  const g=games.find(g=>g.id===id);if(!g){state.game='';if(dialog.open)dialog.close();document.body.classList.remove('detail-open');return;}
  if(activeGame===id&&dialog.open)return;activeGame=id;
  const body=$('detail-body');body.replaceChildren();
  body.append(el('p',[machineNames[g.system].toUpperCase(),g.year,g.publisher].filter(Boolean).join(' / '),'detail-meta'));
  const title=el('h2',g.title);title.id='detail-title';body.append(title);
  const badges=el('div',undefined,'detail-badges');for(const f of g.features)badges.append(badge(f));body.append(badges);
  body.append(el('p',g.editions.length+' shipped '+(g.editions.length===1?'profile':'profiles')+'. Options depend on the identified game edition and may vary by game mode or level.','detail-note'));
  const links=el('div',undefined,'detail-links');
  if(g.guide){const a=el('a','Read the game guide ↗','guide-link');a.href=g.guide;links.append(a);}
  if(g.achievements){
   const a=el('a','View achievements ↗','guide-link');
   a.href='../achievements/?'+new URLSearchParams({system:g.system,game:g.achievements});
   links.append(a);
  }
  if(links.childElementCount)body.append(links);
  function optionList(items){
   const groups=new Map();
   for(const o of items){const family=o.name.match(/^(MOUSE SENSITIVITY|RENDER RESOLUTION|ANTI-ALIASING|DRAW DISTANCE|WIDESCREEN)(?:\s|$)/i);const key=family?family[1].toUpperCase():o.name;if(!groups.has(key))groups.set(key,[]);groups.get(key).push(o);}
   const ul=el('ul',undefined,'detail-options');
   for(const [name,choices] of groups){const li=el('li'),o=choices[0];
    if(choices.length>1){const detail=el('details');detail.append(el('summary',name+' · '+choices.length+' entries'));if(o.help)detail.append(el('p',o.help));const list=el('ul',undefined,'option-choices');for(const choice of choices){const item=el('li');item.append(el('strong',choice.name));if(choice.help&&choice.help!==o.help)item.append(el('p',choice.help));list.append(item);}detail.append(list);li.append(detail);}
    else if(o.help){const detail=el('details');detail.append(el('summary',o.name),el('p',o.help));li.append(detail);}else li.append(el('strong',o.name));ul.append(li);
   }return ul;
  }
  function mediaDetails(edition){
   const section=el('section',undefined,'edition-media');
   const files=edition.mediaFiles||[],names=edition.diskNames||[];
   if(files.length){
    section.append(el('h3',g.system==='st'||g.system==='amiga'?'Supported disk images':'Recorded media filenames'));
    const list=el('ul');
    for(const file of files){
     const item=el('li');item.append(el('code',file.name));
     const hash=el('details');hash.append(el('summary',file.kind),el('code',file.digest));item.append(hash);list.append(item);
    }
    section.append(list);
   }
   if(names.length){
    section.append(el('h3','Documented disk names'));
    const list=el('ul');for(const name of names)list.append(el('li',name));section.append(list);
   }
   if(!files.length&&!names.length)section.append(el('p','No media filename is recorded for this edition.'));
   return section;
  }
  for(const [i,edition] of g.editions.entries()){
   const section=el(g.editions.length>1?'details':'section',undefined,'edition-detail');
   if(g.editions.length>1){section.append(el('summary',edition.name));section.open=i===0;}else section.append(el('h3',edition.name));
   section.append(mediaDetails(edition));
   if(edition.options.length)section.append(el('h3','Available options'));
   if(edition.options.length)section.append(optionList(edition.options));else section.append(el('p','No game-specific enhancements are listed for this edition. Shared SemaTor settings are still available.'));
   if(edition.cheats.length){const cheats=el('div',undefined,'detail-cheats');cheats.append(el('h3','Optional cheats'),optionList(edition.cheats));section.append(cheats);}
   body.append(section);
  }
  $('detail-status').textContent='';
  if(!dialog.open){returnFocus=trigger||document.activeElement;dialog.showModal();}document.body.classList.add('detail-open');dialog.scrollTop=0;$('detail-close').focus({preventScroll:true});
 }
 function render(write=true){
  const r=Catalogue.query(games,state);state.page=r.page;sync();results.replaceChildren();
  for(const g of r.rows){
   const card=el('li',undefined,'game-card machine-'+g.system);
   const top=el('div',undefined,'card-top');top.append(el('span',machineNames[g.system].toUpperCase(),'machine-label'),el('span',g.year,'card-year'));card.append(top);
   const heading=el('h3'),button=el('button',g.title,'game-title');button.type='button';button.setAttribute('aria-haspopup','dialog');button.addEventListener('click',e=>openGame(g.id,e.currentTarget));heading.append(button);card.append(heading);
   if(g.publisher)card.append(el('p',g.publisher,'card-publisher'));
   const badges=el('div',undefined,'card-badges');for(const f of Object.keys(Catalogue.labels))if(g.features.includes(f))badges.append(badge(f));
   if(!g.features.length)badges.append(el('span',g.enhanced?'Game-specific options':'Original experience','feature-pill neutral'));card.append(badges);
   const foot=el('div',undefined,'card-footer');foot.append(el('span',g.editions.length+' '+(g.editions.length===1?'edition':'editions')));
   const open=el('button',g.system==='st'||g.system==='amiga'?'Disks & options ↗':'Editions & options ↗','card-explore');open.type='button';open.setAttribute('aria-label','View '+g.title+' editions and options');open.setAttribute('aria-haspopup','dialog');open.addEventListener('click',e=>openGame(g.id,e.currentTarget));foot.append(open);card.append(foot);results.append(card);
  }
  $('catalogue-count').textContent=r.total?`${r.start+1}–${r.start+r.rows.length} of ${r.total} ${r.total===1?'game':'games'}`:'0 games';
  $('catalogue-empty').hidden=!!r.total;document.querySelector('.game-table-wrap').hidden=!r.total;
  $('catalogue-reset').hidden=!state.q&&!state.features.length&&state.system===defaultSystem&&state.scope==='all'&&state.sort==='az';
  $('page-prev').disabled=r.page<=1;$('page-next').disabled=r.page>=r.pages;
  const picker=$('catalogue-page');picker.replaceChildren();for(let i=1;i<=r.pages;i++){const o=el('option',String(i));o.value=String(i);picker.append(o);}picker.value=String(r.page);picker.disabled=!r.total;$('page-total').textContent='of '+r.pages;
  if(state.game)showDetail(state.game);else if(dialog.open){dialog.close();document.body.classList.remove('detail-open');}
  if(write)url();
 }
 function openGame(id,trigger){state.game=id;showDetail(id,trigger);url(true);}
 function closeDetail(){document.body.classList.remove('detail-open');state.game='';activeGame='';if(dialog.open)dialog.close();url();if(returnFocus&&returnFocus.isConnected)returnFocus.focus({preventScroll:true});}
 function changed(){state.page=1;state.game='';render();}
 function reset(){state={...Catalogue.readState('',defaultSystem),size:state.size};render();$('catalogue-search').focus();}
 function pageChanged(page){state.page=page;state.game='';render();document.querySelector('.result-bar').scrollIntoView({block:'start',behavior:'instant'});}
 $('catalogue-system').addEventListener('change',e=>{state.system=e.target.value;changed();});
 $('catalogue-search').addEventListener('input',e=>{state.q=e.target.value.slice(0,200);changed();});
 for(const b of systems)b.addEventListener('click',()=>{state.system=b.dataset.system;changed();});
 for(const b of features)b.addEventListener('click',()=>{const f=b.dataset.feature;state.features=state.features.includes(f)?state.features.filter(x=>x!==f):[...state.features,f];changed();});
 $('catalogue-scope').addEventListener('change',e=>{state.scope=e.target.value;changed();});$('catalogue-sort').addEventListener('change',e=>{state.sort=e.target.value;changed();});$('catalogue-size').addEventListener('change',e=>{state.size=Number(e.target.value);changed();});
 $('catalogue-reset').addEventListener('click',reset);$('empty-reset').addEventListener('click',reset);
 $('page-prev').addEventListener('click',()=>pageChanged(state.page-1));$('page-next').addEventListener('click',()=>pageChanged(state.page+1));$('catalogue-page').addEventListener('change',e=>pageChanged(Number(e.target.value)));
 $('detail-close').addEventListener('click',closeDetail);dialog.addEventListener('cancel',e=>{e.preventDefault();closeDetail();});dialog.addEventListener('click',e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)closeDetail();}});
 $('detail-share').addEventListener('click',async()=>{try{await navigator.clipboard.writeText(new URL(stateURL('#games'),location.href).href);$('detail-status').textContent='Link copied';}catch{$('detail-status').textContent='Copy this page’s address to share this game.';}});
 window.addEventListener('popstate',()=>{state=Catalogue.readState(location.search,defaultSystem);openFiltersForViewport();render(false);});
 document.addEventListener('keydown',e=>{if(e.key==='/'&&!dialog.open&&!e.ctrlKey&&!e.metaKey&&!e.altKey&&!/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName)&&!document.activeElement.isContentEditable){e.preventDefault();$('catalogue-search').focus();}});
 for(const b of document.querySelectorAll('[data-layout]'))b.addEventListener('click',()=>{results.classList.toggle('compact',b.dataset.layout==='compact');for(const sibling of document.querySelectorAll('[data-layout]'))sibling.setAttribute('aria-pressed',String(sibling===b));});
 $('enhanced-total').textContent=games.length+' profiled games · '+games.filter(g=>g.enhanced).length+' with enhancements';render();
})();
