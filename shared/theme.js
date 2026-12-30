(()=>{const K='awrad_theme_v1',q=matchMedia('(prefers-color-scheme: dark)');
const saved=()=>{try{return JSON.parse(localStorage.getItem(K))}catch{return null}};
const apply=()=>{const t=saved()||(q.matches?'dark':'light');document.documentElement.dataset.theme=t;const b=document.querySelector('.theme-btn');if(b)b.textContent=t==='dark'?'Mode terang':'Mode gelap';};
apply();q.addEventListener('change',apply);addEventListener('storage',apply);
addEventListener('DOMContentLoaded',()=>{const bar=document.querySelector('.topbar');if(!bar)return;const b=document.createElement('button');b.type='button';b.className='theme-btn';
b.onclick=()=>{try{localStorage.setItem(K,JSON.stringify(document.documentElement.dataset.theme==='dark'?'light':'dark'))}catch{}apply();};
bar.insertBefore(b,bar.children[1]||null);apply();});})();
