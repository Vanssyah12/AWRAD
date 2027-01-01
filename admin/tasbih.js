/* Pengaturan Tasbih Digital pada tab Kelola Fitur */
(()=>{
 const KEY='awrad_tasbih_config_v1',get=()=>{try{return JSON.parse(localStorage.getItem(KEY))||{}}catch{return {}}};
 const defaults={enabled:true,defaultVisible:true,features:{
  'Awrad Assunniyyah':{enabled:true,defaultVisible:true,defaultTarget:0},
  'Wirid Salat':{enabled:true,defaultVisible:true,defaultTarget:0},
  'Doa Harian':{enabled:true,defaultVisible:true,defaultTarget:0},
  'Dalail':{enabled:false,defaultVisible:false,defaultTarget:0},
  'Panduan Bermasyarakat':{enabled:false,defaultVisible:false,defaultTarget:0},
  'Panduan':{enabled:false,defaultVisible:false,defaultTarget:0}
 }};
 const config=()=>{const s=get();return {...defaults,...s,features:{...defaults.features,...(s.features||{})}}};
 const categories=['Awrad Assunniyyah','Wirid Salat','Doa Harian','Dalail','Panduan Bermasyarakat'];
 function inject(){
  const title=document.getElementById('tabTitle'),host=document.getElementById('adminContent');
  if(!title||!host||title.textContent!=='Kelola Fitur'||host.querySelector('#tasbihAdminSettings'))return;
  const c=config(),superAdmin=document.getElementById('roleSelect')?.value==='super';
  const section=document.createElement('section');section.id='tasbihAdminSettings';section.className='tasbih-admin';
  section.innerHTML=`<h3>Tasbih Digital</h3><p class="muted">Atur ketersediaan penghitung, kondisi awal, dan target bawaan pada setiap fitur. Pengaturan ini berlaku untuk aplikasi yang menggunakan konfigurasi yang sama.</p>
  <label class="tasbih-admin-switch"><input type="checkbox" id="tasbihGlobal" ${c.enabled!==false?'checked':''} ${!superAdmin?'disabled':''}> Aktifkan Tasbih Digital secara keseluruhan</label>
  <div class="tasbih-admin-list">${categories.map((name,i)=>{const v=c.features[name]||{enabled:false,defaultVisible:false,defaultTarget:0};return `<div class="tasbih-admin-row"><b>${name}</b><label><input type="checkbox" data-tas-enabled="${name}" ${v.enabled?'checked':''} ${!superAdmin?'disabled':''}> Tersedia</label><label><input type="checkbox" data-tas-visible="${name}" ${v.defaultVisible?'checked':''} ${!superAdmin?'disabled':''}> Aktif bawaan</label><label>Target bawaan<input type="number" min="0" max="99999" inputmode="numeric" data-tas-target="${name}" value="${Number(v.defaultTarget)||''}" placeholder="Manual" ${!superAdmin?'disabled':''}></label></div>`}).join('')}</div>
  <p class="muted tiny">Target khusus per bacaan dapat diisi saat mengedit bacaan. Jika target khusus kosong dan target bawaan juga kosong, pengguna dapat menentukan hitungan sendiri.</p>
  ${superAdmin?'<button type="button" class="primary" id="saveTasbihAdmin">Simpan pengaturan tasbih</button>':'<p class="muted tiny">Hanya Super Admin yang dapat mengubah pengaturan ini.</p>'}`;
  host.append(section);
  section.querySelector('#saveTasbihAdmin')?.addEventListener('click',()=>{
   const next=config();next.enabled=section.querySelector('#tasbihGlobal').checked;
   categories.forEach(name=>{next.features[name]={enabled:!!section.querySelector(`[data-tas-enabled="${name}"]`).checked,defaultVisible:!!section.querySelector(`[data-tas-visible="${name}"]`).checked,defaultTarget:Math.max(0,parseInt(section.querySelector(`[data-tas-target="${name}"]`).value||'0',10)||0)}});
   try{localStorage.setItem(KEY,JSON.stringify(next));alert('Pengaturan Tasbih Digital disimpan. Muat ulang aplikasi untuk menerapkan perubahan.')}catch{alert('Penyimpanan browser penuh.')}
  });
 }
 new MutationObserver(inject).observe(document.getElementById('adminContent')||document.body,{childList:true,subtree:true});
 document.addEventListener('click',()=>setTimeout(inject,0));
 document.getElementById('roleSelect')?.addEventListener('change',()=>setTimeout(inject,0));
 setTimeout(inject,0);
})();
