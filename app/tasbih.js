/* Tasbih Digital Awrad Assunniyyah — panel opsional per bacaan */
(()=>{
 const KEY='awrad_tasbih_counts_v2',USER='awrad_tasbih_user_v1',CFG='awrad_tasbih_config_v1',POS='awrad_tasbih_position_v1';
 const $=id=>document.getElementById(id);
 const read=(k,fallback)=>{try{return JSON.parse(localStorage.getItem(k))??fallback}catch{return fallback}};
 const write=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v));return true}catch{return false}};
 const defaults={enabled:true,defaultVisible:true,features:{
  'Awrad Assunniyyah':{enabled:true,defaultVisible:true,defaultTarget:0},
  'Wirid Salat':{enabled:true,defaultVisible:true,defaultTarget:0},
  'Doa Harian':{enabled:true,defaultVisible:true,defaultTarget:0},
  'Dalail':{enabled:false,defaultVisible:false,defaultTarget:0},
  'Panduan Bermasyarakat':{enabled:false,defaultVisible:false,defaultTarget:0},
  'Panduan':{enabled:false,defaultVisible:false,defaultTarget:0}
 }};
 let cfg={...defaults,...read(CFG,{})};cfg.features={...defaults.features,...(cfg.features||{})};
 const savedUser=read(USER,null);let user={enabled:true,display:'floating',...(savedUser||{})};let userInitialized=!!savedUser;
 let activeId=null,activeItem=null,panelEl=null,restoreBtn=null,drag=null;
 const counts=read(KEY,{});
 const legacy=read('awrad_counter_v1',{});
 const getFeature=item=>cfg.features[item?.category]||{enabled:false,defaultVisible:false,defaultTarget:0};
 const save=()=>write(KEY,counts);
 const current=()=>{if(!counts[activeId]){const old=legacy[activeId]||{};counts[activeId]={n:Number(old.n)||0,target:Number(old.target)||0}}return counts[activeId]};
 const effectiveTarget=()=>{const c=current(),itemTarget=Number(activeItem?.tasbihTarget)||0,featureTarget=Number(getFeature(activeItem).defaultTarget)||0;if(!c.target)c.target=itemTarget||featureTarget;return c.target};
 const isAvailable=item=>cfg.enabled!==false&&getFeature(item).enabled===true;
 const canShow=()=>isAvailable(activeItem);
 function saveUser(){write(USER,user)}
 function build(){
  if(panelEl)panelEl.remove();
  panelEl=document.createElement('section');panelEl.id='tasbihFloat';panelEl.className='tasbih-float';panelEl.setAttribute('aria-label','Tasbih digital');
  panelEl.innerHTML=`<div class="tasbih-head"><span><small>TASBIH DIGITAL</small><b id="tasbihTitle">Pengulangan bacaan</b></span><button type="button" class="tasbih-icon" id="tasbihMin" aria-label="Minimalkan">−</button><button type="button" class="tasbih-icon" id="tasbihClose" aria-label="Sembunyikan tasbih">×</button></div>
  <div class="tasbih-main"><div class="tasbih-count" id="tasbihCount">0</div><div class="tasbih-target" id="tasbihTargetLabel">Tanpa target</div><label class="tasbih-custom-target">Target <input id="tasbihCustomTarget" type="number" min="0" max="99999" inputmode="numeric" placeholder="Manual"></label><div class="tasbih-progress"><span id="tasbihProgress"></span></div>
  <div class="tasbih-actions"><button type="button" class="tasbih-add" id="tasbihAdd">+ Hitung</button><button type="button" class="tasbih-reset" id="tasbihReset">Reset</button></div></div>`;
  document.body.append(panelEl);
  const savedPos=read(POS,null);if(savedPos&&Number.isFinite(savedPos.left)&&Number.isFinite(savedPos.top)){panelEl.style.left=savedPos.left+'px';panelEl.style.top=savedPos.top+'px';panelEl.style.right='auto';panelEl.style.bottom='auto'}
  $('tasbihAdd').onclick=()=>{const c=current();c.n++;save();draw();if(c.target&&c.n===c.target){panelEl.classList.add('target-done');if(navigator.vibrate)navigator.vibrate(120)}};
  $('tasbihReset').onclick=()=>{if(confirm('Mulai ulang hitungan bacaan ini dari nol?')){current().n=0;save();draw()}};
  
  $('tasbihClose').onclick=()=>{user.enabled=false;saveUser();hide()};
  $('tasbihCustomTarget').addEventListener('change',e=>{current().target=Math.max(0,Math.min(99999,parseInt(e.target.value||'0',10)||0));save();draw()});
  $('tasbihMin').onclick=()=>setDisplay(user.display==='compact'?'floating':'compact');
  ['pointerdown','pointermove','pointerup','pointercancel'].forEach((t,i)=>panelEl.addEventListener(t,[startDrag,moveDrag,endDrag,endDrag][i]));
 }
 function draw(){
  if(!panelEl||!activeId)return;const c=current(),target=effectiveTarget(),n=c.n||0;
  $('tasbihTitle').textContent=activeItem?.title||'Pengulangan bacaan';
  $('tasbihCount').textContent=String(n);
  $('tasbihTargetLabel').textContent=target?(n>=target?`Target tercapai · ${n} / ${target}`:`Target ${target} kali · ${n} / ${target}`):'Target belum ditentukan';
  const input=$('tasbihCustomTarget');if(input&&document.activeElement!==input)input.value=target||'';
  $('tasbihProgress').style.width=target?Math.min(100,n/target*100)+'%':'0%';
  panelEl.classList.toggle('target-done',!!target&&n>=target);
  save();
 }
 function setDisplay(mode){
  user.display=mode;saveUser();if(!panelEl)return;
  panelEl.classList.toggle('is-compact',mode==='compact');
  $('tasbihMin').textContent=mode==='compact'?'+':'−';
  $('tasbihMin').setAttribute('aria-label',mode==='compact'?'Perbesar panel':'Minimalkan');
  $('tasbihMain')?.remove();
  const main=panelEl.querySelector('.tasbih-main');if(main)main.hidden=false;
 }
 function show(){
  if(!canShow())return;
  if(!panelEl)build();
  panelEl.hidden=false;panelEl.classList.remove('is-compact');
  setDisplay(user.display==='compact'?'compact':'floating');
  if(restoreBtn)restoreBtn.setAttribute('aria-pressed','true');
  draw();
  keepInside();
 }
 function hide(){if(panelEl)panelEl.hidden=true;if(restoreBtn)restoreBtn.setAttribute('aria-pressed','false')}
 function place(left,top){const x=Math.max(8,Math.min(innerWidth-panelEl.offsetWidth-8,left)),y=Math.max(8,Math.min(innerHeight-panelEl.offsetHeight-8,top));Object.assign(panelEl.style,{left:x+'px',top:y+'px',right:'auto',bottom:'auto'})}
 function keepInside(){if(panelEl&&!panelEl.hidden&&panelEl.style.top)place(panelEl.offsetLeft,panelEl.offsetTop)}
 function startDrag(e){if(e.target.closest('button,input,label'))return;drag={x:e.clientX,y:e.clientY,left:panelEl.offsetLeft,top:panelEl.offsetTop,moved:false};panelEl.setPointerCapture?.(e.pointerId)}
 function moveDrag(e){if(!drag)return;drag.moved=true;place(drag.left+e.clientX-drag.x,drag.top+e.clientY-drag.y)}
 function endDrag(){if(drag?.moved)write(POS,{left:panelEl.offsetLeft,top:panelEl.offsetTop});drag=null}
 addEventListener('resize',keepInside);
 const original=window.openReader;
 if(typeof original==='function')window.openReader=function(id,mode){
  original(id,mode);activeId=id;activeItem=(getData()||[]).find(x=>x.id===id)||null;
  if(!userInitialized){user.enabled=getFeature(activeItem).defaultVisible!==false;userInitialized=true;saveUser();}
  const toolbar=document.querySelector('#contentPanel .reader-toolbar');
  if(!activeItem||!toolbar||!canShow()){hide();return}
  if(!restoreBtn||!toolbar.contains(restoreBtn)){restoreBtn=document.createElement('button');restoreBtn.type='button';restoreBtn.id='tasbihToggle';restoreBtn.className='ghost tasbih-toggle';restoreBtn.textContent='Tasbih';restoreBtn.onclick=()=>{user.enabled=!user.enabled;saveUser();if(user.enabled)show();else hide()};toolbar.append(restoreBtn)}
  restoreBtn.hidden=false;
  if(user.enabled){show()}else hide();
 };
 // The close control hides only the current session; the toolbar button can restore it.
 const style=document.createElement('style');style.textContent='';
 document.head.append(style);
})();
