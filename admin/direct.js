(()=>{const get=k=>{try{return JSON.parse(localStorage.getItem(k))}catch{return null}},tab=document.querySelector('[data-tab=atur]');
function add(){const box=document.querySelector('.atur');if(!box||document.getElementById('direct'))return;
const d=document.createElement('div');d.id='direct';d.className='atur';d.innerHTML='<h3>Terbitkan Sekarang (langsung ke internet)</h3><label>Alamat repository (tempat file aplikasi di GitHub), contoh: namaakun/awrad<input type="text" id="ghRepo" autocomplete="off"></label><label>Token (kunci rahasia dari GitHub; hilang saat tab ditutup)<input type="password" id="ghToken" autocomplete="off"></label><button class="primary" id="ghSend">Terbitkan Sekarang</button><p id="ghMsg" role="status"></p>';
box.prepend(d);const $=id=>document.getElementById(id);$('ghRepo').value=localStorage.getItem('awrad_repo_v1')||'';$('ghToken').value=sessionStorage.getItem('awrad_token')||'';
$('ghSend').onclick=async()=>{const repo=$('ghRepo').value.trim().replace(/^https:\/\/github\.com\//,'').replace(/(\.git)?\/?$/,''),token=$('ghToken').value.trim(),msg=t=>$('ghMsg').textContent=t;
if(!/^[\w.-]+\/[\w.-]+$/.test(repo)||!token)return msg('Isi alamat repository (namaakun/nama) dan token.');
const old=get('awrad_published_v1')||{},p={v:1,updated:new Date().toISOString(),content:get('awrad_content_v1')||old.content,menus:get('awrad_menu_config_v1')||old.menus,look:get('awrad_publish_v1')||old.look||{}};
const hizib=(p.content||[]).find(x=>x.id==='hizib');if(!hizib?.arabic?.trim()&&!confirm('Teks Arab Hizib masih kosong. Tetap terbitkan?'))return;
if(!confirm('Terbitkan ke semua pengguna? Pastikan teks sudah diperiksa.'))return;
const url=`https://api.github.com/repos/${repo}/contents/app/konten.json`,headers={Authorization:'Bearer '+token,Accept:'application/vnd.github+json'};$('ghSend').disabled=true;msg('Mengirim...');
try{const cur=await fetch(url,{headers,cache:'no-store'});if(!cur.ok&&cur.status!==404)throw cur.status;const sha=cur.ok?(await cur.json()).sha:undefined;
if(sha&&sha!==localStorage.getItem('awrad_sha_v1')&&!confirm('Di internet sudah ada isi yang berbeda dari terbitan terakhir perangkat ini. Kalau lanjut, isi itu ditimpa. Lanjut?')){msg('Dibatalkan.');return}
const text=JSON.stringify(p),b64=await new Promise(ok=>{const r=new FileReader();r.onload=()=>ok(r.result.split(',')[1]);r.readAsDataURL(new Blob([text]))});
const res=await fetch(url,{method:'PUT',headers,body:JSON.stringify({message:'Terbitkan konten',content:b64,sha})});if(!res.ok)throw res.status;
localStorage.setItem('awrad_sha_v1',(await res.json()).content.sha);localStorage.setItem('awrad_repo_v1',repo);sessionStorage.setItem('awrad_token',token);
const synced={};if(p.content)synced.awrad_content_v1=JSON.stringify(p.content);if(p.menus)synced.awrad_menu_config_v1=JSON.stringify(p.menus);localStorage.setItem('awrad_synced_v1',JSON.stringify(synced));localStorage.setItem('awrad_published_v1',text);
msg('Berhasil terkirim. Tunggu beberapa menit, lalu buka aplikasi saat online.')}
catch(e){msg(e===401?'Token salah atau kedaluwarsa.':e===403?'Token tidak punya izin menulis (Contents: Read and write).':e===404?'Repository tidak ditemukan atau token tidak diberi akses ke sana.':'Gagal terkirim. Cek internet lalu coba lagi.')}
finally{$('ghSend').disabled=false}}}
tab.addEventListener('click',add);add();})();
