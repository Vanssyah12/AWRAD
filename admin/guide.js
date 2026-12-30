(()=>{const run=()=>{const f=document.getElementById('editForm');if(!f||f.dataset.guide)return;f.dataset.guide=1;
const cat=f.elements.category,ar=f.elements.arabic,tr=f.elements.translation,body=f.elements.body;
// panduan lama: teks di kolom terjemahan dipindah ke isi panduan agar tidak hilang
if(cat.value==='Panduan'&&tr.value.trim()){body.value=[tr.value.trim(),body.value.trim()].filter(Boolean).join('\n\n');tr.value=''}
const apply=()=>{const g=cat.value==='Panduan';ar.closest('label').style.display=tr.closest('label').style.display=g?'none':'';body.closest('label').firstChild.textContent=g?'Isi panduan':'Keterangan / isi tambahan';body.rows=g?10:4};
cat.addEventListener('change',apply);apply()};
new MutationObserver(run).observe(document.body,{childList:true,subtree:true});run()})();
