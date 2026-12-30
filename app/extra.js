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
const box=document.createElement('div');box.className='counter';box.innerHTML='<button class="primary" id="countBtn"></button><label>Target <input id="countTarget" type="number" min="0" inputmode="numeric"></label><button class="ghost" id="countReset">Ulangi dari nol</button>';$('readerPage').after(box);
const all=get(COUNT,{}),c=all[id]||{n:0,target:0},draw=()=>{$('countBtn').textContent=`Hitung: ${c.n}${c.target?' / '+c.target:''}${c.target&&c.n>=c.target?' (tercapai)':''}`;all[id]=c;set(COUNT,all)};
$('countTarget').value=c.target||'';$('countBtn').onclick=()=>{c.n++;if(c.target&&c.n===c.target)navigator.vibrate?.(200);draw()};$('countTarget').oninput=e=>{c.target=Math.max(0,parseInt(e.target.value)||0);draw()};$('countReset').onclick=()=>{if(confirm('Kembalikan hitungan ke nol?')){c.n=0;draw()}};draw();
const old=get(LAST,null);set(LAST,{id,offset:old&&old.id===id?old.offset:0});};
addEventListener('scroll',()=>{const p=$('readerPage');if(current&&p&&!panel.hidden&&!panel.classList.contains('full'))set(LAST,{id:current,offset:Math.max(0,-p.getBoundingClientRect().top)})},{passive:true});
new MutationObserver(()=>{if(!$('readerPage'))panel.classList.remove('full')}).observe(panel,{childList:true});
const last=get(LAST,null),item=last&&getData().find(x=>x.id===last.id);
if(item){const b=document.createElement('button');b.id='resumeBtn';b.className='primary resume';b.textContent='Lanjutkan membaca: '+item.title;b.onclick=()=>{const o=last.offset;openReader(item.id);setTimeout(()=>{if(o)scrollTo(0,$('readerPage').getBoundingClientRect().top+scrollY+o)},700)};document.querySelector('.search-wrap').before(b);}
// 8.15 status koneksi
const net=document.createElement('p');net.id='netStatus';net.setAttribute('role','status');net.textContent='Anda sedang offline. Bacaan yang tersimpan tetap bisa dibuka.';document.querySelector('main').prepend(net);
const online=()=>net.hidden=navigator.onLine;addEventListener('online',online);addEventListener('offline',online);online();
// 8.4 tombol pasang
let ask;addEventListener('beforeinstallprompt',e=>{e.preventDefault();ask=e;$('installBtn').hidden=false});
$('installBtn').onclick=async()=>{if(!ask)return;ask.prompt();await ask.userChoice;ask=null;$('installBtn').hidden=true};
})();
