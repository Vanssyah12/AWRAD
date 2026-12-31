(()=>{const G=['Panduan','Panduan Bermasyarakat'];const run=()=>{const f=document.getElementById('editForm'),wrap=document.getElementById('readingSegments');if(!f||!wrap||f.dataset.guide)return;f.dataset.guide=1;
const cat=f.elements.category,body=f.elements.body,areas=()=>[...wrap.querySelectorAll('textarea')];
const apply=()=>{const g=G.includes(cat.value);f.querySelectorAll('.notice,#readingSegments,.segment-actions,.bulk-pairs').forEach(x=>x.style.display=g?'none':'');body.closest('label').firstChild.textContent=g?'Isi panduan':'Keterangan / isi tambahan';body.rows=g?10:4};
// teks lama di kolom terjemahan dipindah ke isi panduan agar tidak hilang
if(G.includes(cat.value)){const old=areas().filter((_,i)=>i%2).map(a=>a.value.trim()).filter(Boolean);if(old.length){body.value=[...old,body.value.trim()].filter(Boolean).join('\n\n');areas().forEach(a=>a.value='')}}
cat.addEventListener('change',apply);apply()};
new MutationObserver(run).observe(document.body,{childList:true,subtree:true});run()})();
