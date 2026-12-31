(()=>{const K='awrad_menu_config_v1',skip=['guide','masyarakat','favorites','notes','search','reminders','reminder','offline'],skipCat=['Panduan','Panduan Bermasyarakat','Favorit','Catatan','Pencarian','Pengingat'];
const saved=()=>{try{return JSON.parse(localStorage.getItem(K))||[]}catch{return[]}};
const run=()=>{document.querySelectorAll('[data-enabled]').forEach(en=>{const id=en.dataset.enabled;if(en.dataset.modes)return;en.dataset.modes=1;const m=saved().find(x=>x.id===id)||{};
if(skip.includes(id)||skipCat.includes(m.category))return;const row=en.closest('.feature-row,tr,li')||en.parentElement.parentElement;const box=document.createElement('div');box.className='mode-opts';box.dataset.modeFor=id;
box.innerHTML=`<label><input type="checkbox" data-kitab ${m.noKitab?'':'checked'}> Mode Kitab</label><label><input type="checkbox" data-terjemah ${m.noTerjemah?'':'checked'}> Mode Terjemahan</label>`;box.querySelectorAll('input').forEach(i=>i.disabled=en.disabled);
// minimal satu mode tetap aktif
box.onchange=e=>{const all=[...box.querySelectorAll('input')];if(!all.some(i=>i.checked))all.find(i=>i!==e.target).checked=true};row.append(box)})};
document.addEventListener('click',e=>{if(!e.target.closest('#saveMenus'))return;const state=[...document.querySelectorAll('.mode-opts')].map(b=>[b.dataset.modeFor,!b.querySelector('[data-kitab]').checked,!b.querySelector('[data-terjemah]').checked]);
setTimeout(()=>{const menus=saved();state.forEach(([id,k,t])=>{const m=menus.find(x=>x.id===id);if(m){m.noKitab=k;m.noTerjemah=t}});if(menus.length)localStorage.setItem(K,JSON.stringify(menus))},0)},true);
new MutationObserver(run).observe(document.body,{childList:true,subtree:true});run()})();
