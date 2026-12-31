(()=>{const get=k=>{try{return JSON.parse(localStorage.getItem(k))}catch{return null}},look=()=>get('awrad_publish_v1')||get('awrad_published_v1')?.look||{},$=id=>document.getElementById(id);
// bagian Hizib: baris berawalan ## memulai bagian baru
const split=t=>{const out=[];t.split('\n').forEach(l=>{const m=l.match(/^\s*##\s*(.*)/);if(m)out.push({title:m[1],text:''});else{if(!out.length)out.push({title:'',text:''});out[out.length-1].text+=l+'\n'}});return out.filter(p=>p.title||p.text.trim())};
const pos={},base=openReader;openReader=(id,mode)=>{base(id,mode);const ar=$('readerArabic'),tr=$('readerTranslation'),item=getData().find(x=>x.id===id);if(!item||!$('readerPage')||Array.isArray(item.segments)&&item.segments.length)return;
const A=split(item.arabic||''),T=split(item.translation||''),n=Math.max(A.length,T.length);if(n<2)return;const nav=document.createElement('div');nav.className='parts';
nav.innerHTML='<button class="ghost" type="button">Sebelumnya</button><select aria-label="Pilih bagian"></select><button class="ghost" type="button">Berikutnya</button>';const[prev,next]=nav.querySelectorAll('button'),sel=nav.querySelector('select');
for(let i=0;i<n;i++)sel.add(new Option(A[i]?.title||T[i]?.title||'Bagian '+(i+1),i));
const show=i=>{pos[id]=i=Math.max(0,Math.min(n-1,i));sel.value=i;if(ar)ar.textContent=(A[i]?.text||'').trim();if(tr)tr.textContent=(T[i]?.text||'').trim();prev.disabled=!i;next.disabled=i===n-1};
prev.onclick=()=>show(pos[id]-1);next.onclick=()=>show(pos[id]+1);sel.onchange=()=>show(+sel.value);$('readerPage').before(nav);show(pos[id]||0)};
// menu Pencarian dan Catatan menuju kotaknya
document.addEventListener('click',e=>{const c=e.target.closest('.menu-card');const t=c&&{Pencarian:'searchInput',Catatan:'noteInput'}[c.dataset.category];if(!t)return;e.stopPropagation();e.preventDefault();panel.hidden=true;$(t).scrollIntoView({block:'center'});$(t).focus({preventScroll:true})},true);
const main=document.querySelector('.app-container'),el=(tag,html,cls)=>{const x=document.createElement(tag);x.innerHTML=html;if(cls)x.className=cls;return x};

// tasbih digital
if(!look().hideTasbih){let n=+get('awrad_tasbih_v1')||0;const t=el('section','<h2>Tasbih Digital</h2><button type="button" class="primary" id="tasbihBtn"></button><button type="button" class="ghost" id="tasbihReset">Ulangi dari nol</button>','tasbih');main.append(t);
const draw=()=>{$('tasbihBtn').textContent=n;try{localStorage.setItem('awrad_tasbih_v1',n)}catch{}};$('tasbihBtn').onclick=()=>{n++;draw()};$('tasbihReset').onclick=()=>{if(confirm('Kembalikan tasbih ke nol?')){n=0;draw()}};draw()}
main.append(el('nav','<a href="bantuan.html">Bantuan</a> · <a href="privasi.html">Kebijakan Privasi</a>','foot'));
})();
// panduan hanya berisi petunjuk, tanpa alat baca
(()=>{const base=openReader;openReader=(id,mode)=>{const before=localStorage.getItem('awrad_last_v1');base(id,mode);const item=getData().find(x=>x.id===id),page=document.getElementById('readerPage');if(!page||!['Panduan','Panduan Bermasyarakat'].includes(item?.category))return;
panel.querySelectorAll('.reader-settings,.reader-title .muted,.reader-title .tag,#readerFavorite,#fullBtn,.counter,.parts').forEach(x=>x.remove());panel.classList.remove('full');
const p=document.createElement('p');p.style.whiteSpace='pre-line';p.textContent=[item.translation,item.body].filter(Boolean).join('\n\n')||'Panduan belum tersedia.';page.className='guide-page';page.replaceChildren(p);
if(before)localStorage.setItem('awrad_last_v1',before);else localStorage.removeItem('awrad_last_v1')}})();
// tombol "Lanjutkan membaca" dan kartu pasang aplikasi
(()=>{const search=document.querySelector('.search-wrap'),book='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"><path d="M6 3h12v18l-6-4-6 4z"/></svg>';
const r=document.getElementById('resumeBtn');if(r){const title=r.textContent.replace(/^Lanjutkan membaca:\s*/,'');r.className='strip resume-card';r.innerHTML=`<span class="strip-icon" aria-hidden="true">${book}</span><span class="strip-text"><small>Lanjutkan membaca</small><b></b></span><span class="strip-go" aria-hidden="true">›</span>`;r.querySelector('b').textContent=title}
const installed=matchMedia('(display-mode: standalone)').matches||navigator.standalone===true;let closed=false;try{closed=sessionStorage.getItem('awrad_install_closed')==='1'}catch{}
if(installed||closed)return;const ua=navigator.userAgent,ios=/iphone|ipad|ipod/i.test(ua)||(/Macintosh/.test(ua)&&navigator.maxTouchPoints>1);
const card=document.createElement('section');card.id='installCard';card.innerHTML='<div class="install-row"><img src="icons/icon-192.png" alt="" width="48" height="48"><span class="strip-text"><b>Pasang di HP</b><small>Buka lebih cepat, bisa tanpa internet</small></span><button type="button" class="primary" id="installNow">Pasang</button></div><div id="installHelp" hidden></div><button type="button" id="installClose">Nanti saja</button>';
search.before(card);let ask=null;addEventListener('beforeinstallprompt',e=>{e.preventDefault();ask=e});addEventListener('appinstalled',()=>card.remove());
card.querySelector('#installNow').onclick=async()=>{if(ask){const a=ask;ask=null;a.prompt();await a.userChoice;return}const help=card.querySelector('#installHelp');help.hidden=false;
help.innerHTML=ios?'<ol><li>Buka halaman ini di <b>Safari</b>.</li><li>Tekan tombol <b>Bagikan</b> (kotak dengan panah ke atas).</li><li>Pilih <b>Tambah ke Layar Utama</b>, lalu <b>Tambah</b>.</li></ol>':'<ol><li>Buka halaman ini di <b>Chrome</b>, bukan dari dalam WhatsApp.</li><li>Tekan <b>titik tiga ⋮</b> di kanan atas.</li><li>Pilih <b>Instal aplikasi</b> atau <b>Tambahkan ke layar utama</b>.</li></ol>'};
card.querySelector('#installClose').onclick=()=>{try{sessionStorage.setItem('awrad_install_closed','1')}catch{}card.remove()}})();
// mode baca yang dimatikan admin, dan kolom saran di bagian bawah
(()=>{const get=k=>{try{return JSON.parse(localStorage.getItem(k))}catch{return null}},look=()=>get('awrad_publish_v1')||get('awrad_published_v1')?.look||{};
const base=openReader;openReader=(id,mode)=>{const item=getData().find(x=>x.id===id),m=(get('awrad_menu_config_v1')||[]).find(x=>x.category===item?.category)||{},only=m.noKitab&&!m.noTerjemah?'terjemahan':m.noTerjemah&&!m.noKitab?'kitab':null;base(id,only||mode);if(only)panel.querySelector('.mode-switch')?.remove()};
const foot=document.querySelector('.foot');if(!foot)return;const link=document.createElement('button');link.type='button';link.id='saranLink';link.textContent='Saran';foot.append(' · ',link);
const v=(look().saran||'').trim(),form=/^https:\/\//.test(v),wa=v.replace(/[\s+-]/g,'').replace(/^0/,'62'),ok=form||/^\d{9,15}$/.test(wa);
const box=document.createElement('section');box.id='saranBox';box.hidden=true;box.innerHTML='<h2>Saran</h2>'+(!ok?'<p>Pengiriman saran belum tersedia.</p>':(form?'':'<textarea rows="4" placeholder="Tulis saran Anda..." aria-label="Saran"></textarea>')+'<button type="button" class="primary">'+(form?'Isi formulir saran':'Kirim lewat WhatsApp')+'</button>');foot.after(box);
link.onclick=()=>{box.hidden=!box.hidden;if(!box.hidden)box.scrollIntoView({block:'center'})};
const send=box.querySelector('button');if(send)send.onclick=()=>{const t=box.querySelector('textarea');if(t&&!t.value.trim())return t.focus();window.open(form?v:`https://wa.me/${wa}?text=${encodeURIComponent('Saran Awrad Assunniyyah: '+t.value.trim())}`,'_blank','noopener')}})();
