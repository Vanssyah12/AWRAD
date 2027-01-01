/* Navigasi tombol kembali Android/iPhone dan browser. */
(()=>{
 const panel=document.getElementById('contentPanel');
 if(!panel||typeof window.openMenu!=='function'||typeof window.openReader!=='function')return;
 const KEY='awrad_nav_v1';
 let restoring=false;
 const state=()=>history.state&&history.state[KEY]?history.state[KEY]:{view:'home'};
 const push=(view,data={})=>{
  if(restoring)return;
  const next={ [KEY]:{view,...data} };
  const cur=state();
  if(cur.view===view&&((view==='home')||(view==='menu'&&cur.category===data.category)||(view==='reader'&&cur.id===data.id))){history.replaceState(next,'','');return;}
  history.pushState(next,'','');
 };
 if(!history.state||!history.state[KEY])history.replaceState({[KEY]:{view:'home'}},'','');
 // Sediakan satu entri riwayat agar perpindahan pertama selalu kembali ke beranda.
 history.pushState({[KEY]:{view:'home',sentinel:true}},'','');
 const baseMenu=window.openMenu;
 window.openMenu=function(name,category){const result=baseMenu.apply(this,arguments);push('menu',{name,category:category||name});return result;};
 const baseReader=window.openReader;
 window.openReader=function(id,mode){const result=baseReader.apply(this,arguments);if(document.getElementById('readerPage'))push('reader',{id,mode:mode||''});return result;};
 const goBack=()=>{if(history.length>1)history.back();else showHome();};
 document.addEventListener('click',e=>{
  const back=e.target.closest('#readerBack,#closePanel,#closeReminder');
  if(!back)return;
  e.preventDefault();e.stopImmediatePropagation();goBack();
 },true);
 function showHome(){panel.hidden=true;panel.innerHTML='';document.querySelectorAll('.bottom-nav a').forEach(a=>a.classList.toggle('active',a.getAttribute('href')==='./'));}
 function restore(s){
  restoring=true;
  try{
   if(!s||s.view==='home'){showHome();return;}
   if(s.view==='menu'){baseMenu(s.name||s.category||'Awrad Assunniyyah',s.category||s.name);return;}
   if(s.view==='reader'){baseReader(s.id,s.mode||undefined);return;}
   showHome();
  }finally{restoring=false;}
 }
 window.addEventListener('popstate',e=>{
  const s=e.state&&e.state[KEY];
  if(s){restore(s);return;}
  showHome();
 });
})();
