(()=>{const get=k=>{try{return JSON.parse(localStorage.getItem(k))}catch{return null}},look=()=>get('awrad_publish_v1')||get('awrad_published_v1')?.look||{};
const run=()=>{const save=document.getElementById('saveLook');if(!save||document.getElementById('moreBox'))return;const s=look(),box=document.createElement('div');box.id='moreBox';box.className='atur';
box.innerHTML='<h3>Audio bacaan</h3><p>Unggah MP3 ke folder <b>app/audio</b> di GitHub, lalu isi: audio/namafile.mp3</p><div id="audioList" class="atur"></div><h3>Pengunjung</h3><label>Kode situs GoatCounter (contoh: awrad)<input type="text" id="goat"></label><a id="goatLink" target="_blank" rel="noopener">Lihat jumlah pengunjung</a>';
save.before(box);(get('awrad_content_v1')||[]).filter(x=>!/^Panduan/.test(x.category)).forEach(x=>{const l=document.createElement('label');l.textContent=x.title;const i=document.createElement('input');i.type='text';i.dataset.audio=x.id;i.value=(s.audio||{})[x.id]||'';i.placeholder='(tanpa audio)';l.append(i);box.querySelector('#audioList').append(l)});
const g=box.querySelector('#goat'),link=box.querySelector('#goatLink'),upd=()=>{const v=g.value.trim();link.hidden=!/^[a-z0-9-]{2,}$/i.test(v);link.href=`https://${v}.goatcounter.com`};g.value=s.goat||'';g.oninput=upd;upd()};
new MutationObserver(run).observe(document.body,{childList:true,subtree:true});run()})();
// jumlah pengunjung di Dashboard
(()=>{const get=k=>{try{return JSON.parse(localStorage.getItem(k))}catch{return null}};
const run=()=>{const stat=document.querySelector('#adminContent .admin-stat');if(!stat||document.getElementById('visitors'))return;const code=(get('awrad_publish_v1')||get('awrad_published_v1')?.look||{}).goat||'';
const box=document.createElement('section');box.id='visitors';box.innerHTML='<h3>Pengunjung aplikasi</h3><div class="visit-grid"></div><p class="muted" id="visitMsg"></p>';document.getElementById('adminContent').prepend(box);const msg=box.querySelector('#visitMsg'),grid=box.querySelector('.visit-grid');
if(!/^[a-z0-9-]{2,}$/i.test(code))return msg.textContent='Isi kode situs GoatCounter di Tampilan & Terbitkan, lalu Simpan tampilan.';
const day=n=>{const d=new Date(Date.now()-n*864e5);return`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`};
msg.textContent='Perkiraan. Angka bisa terlambat diperbarui.';
[['Hari ini','?start='+day(0)],['7 hari','?start='+day(6)],['30 hari','?start='+day(29)],['Semua','']].forEach(([label,q])=>{const c=document.createElement('div');c.className='visit';c.innerHTML=`<b>…</b><span>${label}</span>`;grid.append(c);const b=c.querySelector('b');
fetch(`https://${code}.goatcounter.com/counter/TOTAL.json${q}`).then(r=>{if(r.status===404)return{count:'0'};if(!r.ok)throw r.status;return r.json()}).then(j=>b.textContent=j.count).catch(err=>{b.textContent='-';msg.textContent=err===403?'Aktifkan "Allow adding visitor counts on your website" di pengaturan GoatCounter.':'Angka belum bisa diambil. Periksa internet dan kode situs.'})})};
new MutationObserver(run).observe(document.body,{childList:true,subtree:true});run()})();
