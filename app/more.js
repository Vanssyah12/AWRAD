(()=>{const get=k=>{try{return JSON.parse(localStorage.getItem(k))}catch{return null}},look=()=>get('awrad_publish_v1')||get('awrad_published_v1')?.look||{},$=id=>document.getElementById(id);
// audio per bacaan
const base=openReader;openReader=(id,mode)=>{base(id,mode);const src=(look().audio||{})[id],page=$('readerPage');if(!src||!page||!/^(https:\/\/|audio\/)/.test(src))return;
const box=document.createElement('div');box.className='audio-box';const a=document.createElement('audio');a.controls=true;a.preload='none';a.src=src;box.append(a);
if(src.startsWith('audio/')&&window.caches){const b=document.createElement('button');b.type='button';b.className='ghost';b.textContent='Simpan untuk offline';box.append(b);
caches.open('awrad-audio').then(c=>c.match(src)).then(hit=>{if(hit)b.textContent='Tersimpan untuk offline'});
b.onclick=async()=>{b.textContent='Mengunduh...';try{const c=await caches.open('awrad-audio');await c.add(src);b.textContent='Tersimpan untuk offline'}catch{b.textContent='Gagal mengunduh. Coba lagi'}}}
page.before(box)};
// pengingat lewat kalender HP
try{const old=JSON.parse(localStorage.getItem(REMINDERS)||'[]');if(old.some(x=>x.enabled))localStorage.setItem(REMINDERS,JSON.stringify(old.map(x=>({...x,enabled:false}))))}catch{}
showReminderSettings=()=>{panel.innerHTML='<div class="panel-head"><h2>Pengingat Dzikir</h2><button class="ghost" id="closeReminder">Tutup</button></div>';$('closeReminder').onclick=()=>panel.hidden=true;const sec=document.createElement('section');sec.id='calBox';
sec.innerHTML='<p>Jadwal disimpan di kalender HP, jadi tetap berbunyi walaupun aplikasi ditutup.</p><label>Waktu baca<select id="calName"><option value="04:45">Setelah Subuh</option><option value="18:15">Setelah Maghrib</option><option value="21:00">Sebelum tidur</option></select></label><label>Jam<input type="time" id="calTime" value="04:45"></label><button type="button" class="primary" id="calGoogle">Simpan ke Google Calendar</button><button type="button" class="ghost" id="calIcs">Kalender iPhone / lainnya</button>';
panel.append(sec);$('calName').onchange=e=>$('calTime').value=e.target.value;
const info=()=>{const[h,m]=($('calTime').value||'').split(':').map(Number);if(Number.isNaN(h)||m===undefined)return null;const d=new Date();d.setHours(h,m,0,0);const f=x=>`${x.getFullYear()}${String(x.getMonth()+1).padStart(2,'0')}${String(x.getDate()).padStart(2,'0')}T${String(x.getHours()).padStart(2,'0')}${String(x.getMinutes()).padStart(2,'0')}00`;return{title:'Baca Awrad ('+$('calName').selectedOptions[0].text+')',start:f(d),end:f(new Date(+d+9e5))}};
$('calGoogle').onclick=()=>{const i=info();if(i)window.open(`https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(i.title)}&dates=${i.start}/${i.end}&recur=RRULE:FREQ%3DDAILY`,'_blank','noopener')};
$('calIcs').onclick=()=>{const i=info();if(!i)return;const ics=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Awrad Assunniyyah//ID','BEGIN:VEVENT',`UID:awrad-${i.start}@awrad`,`DTSTAMP:${new Date().toISOString().replace(/[-:]|\.\d+/g,'')}`,`DTSTART:${i.start}`,`DTEND:${i.end}`,'RRULE:FREQ=DAILY',`SUMMARY:${i.title}`,'BEGIN:VALARM','ACTION:DISPLAY',`DESCRIPTION:${i.title}`,'TRIGGER:PT0M','END:VALARM','END:VEVENT','END:VCALENDAR'].join('\r\n');
const l=document.createElement('a');l.href=URL.createObjectURL(new Blob([ics],{type:'text/calendar'}));l.download='pengingat-awrad.ics';l.click()}}
// penghitung pengunjung (GoatCounter), hanya jika diisi admin
const code=look().goat;if(/^[a-z0-9-]{2,}$/i.test(code||'')&&navigator.onLine&&location.hostname!=='localhost')new Image().src=`https://${code}.goatcounter.com/count?p=/app&t=Aplikasi&rnd=${Math.random().toString(36).slice(2)}`;
})();
// hasil pencarian tepat di bawah kolom pencarian
(()=>{const input=document.getElementById('searchInput'),wrap=document.querySelector('.search-wrap');if(!input||!wrap)return;
const home=document.createComment('tempat panel');panel.before(home);const back=()=>{if(home.nextSibling!==panel)home.after(panel)};
input.addEventListener('input',()=>{if(!input.value.trim()){panel.hidden=true;back();return}const first=wrap.nextElementSibling!==panel;if(first)wrap.after(panel);panel.hidden=false;if(first)wrap.scrollIntoView({block:'start'})});
document.addEventListener('click',e=>{if(e.target.closest('.menu-card,#startReading,#savedNav,#resumeBtn'))back()},true)})();
