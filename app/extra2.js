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
const hz=el('button','<span class="hz-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"><path d="M12 6C9.500 4 6 4 3 5v14c3-1 6.500-1 9 1 2.500-2 6-2 9-1V5c-3-1-6.500-1-9 1zM12 6v14"/></svg></span><span class="hz-text"><span class="hz-title">Baca Hizib Assunniyyah</span><small>Bacaan utama pesantren</small></span><span class="hz-go" aria-hidden="true">›</span>','hizib-card');hz.id='hizibBtn';hz.onclick=()=>{if(!getData().some(x=>x.id==='hizib'))return;panel.hidden=false;openReader('hizib');panel.scrollIntoView()};document.querySelector('.search-wrap').before(hz);
// tasbih digital
if(!look().hideTasbih){let n=+get('awrad_tasbih_v1')||0;const t=el('section','<h2>Tasbih Digital</h2><button type="button" class="primary" id="tasbihBtn"></button><button type="button" class="ghost" id="tasbihReset">Ulangi dari nol</button>','tasbih');main.append(t);
const draw=()=>{$('tasbihBtn').textContent=n;try{localStorage.setItem('awrad_tasbih_v1',n)}catch{}};$('tasbihBtn').onclick=()=>{n++;draw()};$('tasbihReset').onclick=()=>{if(confirm('Kembalikan tasbih ke nol?')){n=0;draw()}};draw()}
main.append(el('nav','<a href="bantuan.html">Bantuan</a> · <a href="privasi.html">Kebijakan Privasi</a>','foot'));
})();
// panduan hanya berisi petunjuk, tanpa alat baca
(()=>{const base=openReader;openReader=(id,mode)=>{const before=localStorage.getItem('awrad_last_v1');base(id,mode);const item=getData().find(x=>x.id===id),page=document.getElementById('readerPage');if(!page||item?.category!=='Panduan')return;
panel.querySelectorAll('.reader-settings,.reader-title .muted,.reader-title .tag,#readerFavorite,#fullBtn,.counter,.parts').forEach(x=>x.remove());panel.classList.remove('full');
const p=document.createElement('p');p.style.whiteSpace='pre-line';p.textContent=[item.translation,item.body].filter(Boolean).join('\n\n')||'Panduan belum tersedia.';page.className='guide-page';page.replaceChildren(p);
if(before)localStorage.setItem('awrad_last_v1',before);else localStorage.removeItem('awrad_last_v1')}})();
