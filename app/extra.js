(()=>{const $=id=>document.getElementById(id),get=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))??d}catch{return d}},set=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch{}};
const LAST='awrad_last_v1',COUNT='awrad_counter_v1';let current=null;
// 4.13: pencarian Arab dengan atau tanpa harakat
const norm=t=>String(t||'').toLowerCase().replace(/[\u0610-\u061A\u064B-\u065F\u0670\u06D6-\u06ED\u0640]/g,'').replace(/[أإآٱ]/g,'ا');
$('searchInput').addEventListener('input',e=>{const q=norm(e.target.value.trim());if(!q)return;
const hits=getData().filter(x=>norm([x.title,x.category,x.arabic,x.translation,x.body].join(' ')).includes(q));
panel.innerHTML='<div class="panel-head"><h2>Hasil pencarian</h2></div>'+(hits.map(x=>`<article class="reading"><span class="tag">${escapeHtml(x.category)}</span><h3>${escapeHtml(x.title)}</h3><p class="arabic" dir="rtl">${escapeHtml(x.arabic||'')}</p><p>${escapeHtml(x.translation||'')}</p><button class="primary open-reader" data-id="${escapeHtml(x.id)}">Buka bacaan</button></article>`).join('')||'<p class="muted">Tidak ditemukan.</p>');
panel.querySelectorAll('.open-reader').forEach(b=>b.onclick=()=>openReader(b.dataset.id));});
// 3.11 posisi terakhir, 3.13 layar penuh, 4.6-4.7 penghitung
const base=openReader;openReader=(id,mode)=>{const keep=current===id&&panel.classList.contains('full');base(id,mode);if(!$('readerPage'))return;current=id;panel.classList.toggle('full',keep);
const full=document.createElement('button');full.className='ghost';full.id='fullBtn';const label=()=>full.textContent=panel.classList.contains('full')?'Keluar layar penuh':'Layar penuh';full.onclick=()=>{panel.classList.toggle('full');label()};label();$('readerBack').after(full);
// Penghitung lama digantikan panel Tasbih Digital opsional.
const old=get(LAST,null);set(LAST,{id,offset:old&&old.id===id?old.offset:0});};
addEventListener('scroll',()=>{const p=$('readerPage');if(current&&p&&!panel.hidden&&!panel.classList.contains('full'))set(LAST,{id:current,offset:Math.max(0,-p.getBoundingClientRect().top)})},{passive:true});
new MutationObserver(()=>{if(!$('readerPage'))panel.classList.remove('full')}).observe(panel,{childList:true});
// satu tombol "Lanjutkan membaca" di kartu utama
const resume=document.createElement('button');resume.type='button';resume.id='resumeBtn';resume.className='ghost resume-reading';
const lastItem=()=>{const last=get(LAST,null),item=last&&getData().find(x=>x.id===last.id);return item?{last,item}:null};
const refresh=()=>{const r=lastItem();resume.hidden=!r;if(r)resume.textContent='Lanjutkan membaca: '+r.item.title};
resume.onclick=()=>{const r=lastItem();if(!r)return;const o=r.last.offset;openReader(r.item.id);setTimeout(()=>{if(o&&$('readerPage'))scrollTo(0,$('readerPage').getBoundingClientRect().top+scrollY+o)},700)};
document.querySelector('.featured-copy').append(resume);refresh();
new MutationObserver(()=>setTimeout(refresh)).observe(panel,{childList:true});
// 8.15 status koneksi
const net=document.createElement('p');net.id='netStatus';net.setAttribute('role','status');net.textContent='Anda sedang offline. Bacaan yang tersimpan tetap bisa dibuka.';document.querySelector('main').prepend(net);
const online=()=>net.hidden=navigator.onLine;addEventListener('online',online);addEventListener('offline',online);online();
// 8.4 tombol pasang
let ask;addEventListener('beforeinstallprompt',e=>{e.preventDefault();ask=e;$('installBtn').hidden=false});
$('installBtn').onclick=async()=>{if(!ask)return;ask.prompt();await ask.userChoice;ask=null;$('installBtn').hidden=true};
})();
