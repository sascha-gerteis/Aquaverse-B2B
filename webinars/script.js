  // Year
  document.getElementById('year').textContent = new Date().getFullYear();

  // Toast
  function toast(msg){
    let t=document.getElementById('toast');
    if(!t){
      t=document.createElement('div');
      t.id='toast';
      t.style.cssText='position:fixed;bottom:24px;left:50%;transform:translateX(-50%);background:#0f172a;color:#fff;padding:10px 14px;border-radius:10px;box-shadow:var(--shadow);z-index:100;opacity:0;transition:.2s';
      document.body.appendChild(t);
    }
    t.textContent=msg;
    t.style.opacity='1';
    setTimeout(()=>t.style.opacity='0',1400);
  }

  // TOC
  const toc=document.getElementById('toc');
  const sections=[...document.querySelectorAll('main section.card[id]')];
  sections.forEach(sec=>{
    const a=document.createElement('a');
    a.href='#'+sec.id;
    a.textContent=sec.querySelector('h2')?.textContent.trim()||sec.id;
    a.className='btn'; a.style.whiteSpace='nowrap';
    toc.appendChild(a);
  });

  // Timezone select
  const tzSel=document.getElementById('tzSel');
  const zones=['Asia/Bangkok','Europe/London','UTC','America/New_York'];
  zones.forEach(z=>{ const o=document.createElement('option'); o.value=o.textContent=z; tzSel.appendChild(o); });
  tzSel.value='Asia/Bangkok';

  // Helpers
  function formatInTZ(dateUTC, tz){
    return new Intl.DateTimeFormat(undefined,{
      weekday:'short', month:'short', day:'numeric', hour:'2-digit', minute:'2-digit', timeZone:tz
    }).format(new Date(dateUTC));
  }
  function countdown(dateUTC){
    const diff=+new Date(dateUTC)-Date.now(); if(diff<=0) return 'Starts soon';
    const d=Math.floor(diff/86400000); const h=Math.floor(diff%86400000/3600000); const m=Math.floor(diff%3600000/60000);
    return (d?d+'d ':'')+(h?h+'h ':'')+m+'m';
  }
  function makeICS(events){
    let ics='BEGIN:VCALENDAR\nVERSION:2.0\nPRODID:-//Aquaverse//Webinars//EN\n';
    events.forEach(ev=>{
      const start=new Date(ev.utc); const end=new Date(+start+ev.duration*60000);
      const fmt=x=>x.toISOString().replace(/[-:]/g,'').split('.')[0]+'Z';
      ics+=`BEGIN:VEVENT\nUID:${ev.id}@aquaverse\nDTSTAMP:${fmt(new Date)}\nDTSTART:${fmt(start)}\nDTEND:${fmt(end)}\nSUMMARY:${ev.title}\nDESCRIPTION:${ev.desc||''}\nLOCATION:Online\nEND:VEVENT\n`;
    });
    ics+='END:VCALENDAR';
    return new Blob([ics],{type:'text/calendar'});
  }
  function downloadBlob(blob, filename){
    const url=URL.createObjectURL(blob); const a=document.createElement('a'); a.href=url; a.download=filename; a.click(); URL.revokeObjectURL(url);
  }

  // Render cards
  const cards=[...document.querySelectorAll('.webinar')];
  function render(){
    const tz=tzSel.value;
    cards.forEach(c=>{
      const wDate=c.querySelector('.w-date');
      const wCount=c.querySelector('.w-count');
      wDate.textContent=formatInTZ(c.dataset.utc,tz);
      wCount.textContent=countdown(c.dataset.utc);
    });
  }
  render();
  setInterval(render,60000);

  // Filters
  const fTopic=document.getElementById('fTopic');
  const fLevel=document.getElementById('fLevel');
  const fLang=document.getElementById('fLang');
  const fDate=document.getElementById('fDate');
  const fSearch=document.getElementById('fSearch');
  const resCount=document.getElementById('resCount');

  function applyFilters(){
    const t=fTopic.value,l=fLevel.value,g=fLang.value,r=fDate.value,q=(fSearch.value||'').toLowerCase();
    const now=Date.now();
    let visible=0;
    cards.forEach(c=>{
      const start=+new Date(c.dataset.utc);
      const topicOK=!t||c.dataset.topic===t;
      const levelOK=!l||c.dataset.level===l;
      const langOK=!g||c.dataset.lang===g;
      let dateOK=start>now;
      if(r==='7') dateOK=start<=now+7*86400000;
      if(r==='30') dateOK=start<=now+30*86400000;
      const textOK=!q||c.innerText.toLowerCase().includes(q);
      const ok=topicOK&&levelOK&&langOK&&dateOK&&textOK;
      c.style.display=ok?'grid':'none';
      if(ok) visible++;
    });
    resCount.textContent=visible+' visible';
  }
  [fTopic,fLevel,fLang,fDate].forEach(el=>el.addEventListener('change',applyFilters));
  fSearch.addEventListener('input',()=>{clearTimeout(fSearch._t);fSearch._t=setTimeout(applyFilters,180)});
  tzSel.addEventListener('change',render);

  // Bulk ICS
  document.getElementById('dlICSVisible').addEventListener('click',()=>{
    const visible=cards.filter(c=>c.style.display!=='none');
    if(!visible.length){toast('No visible webinars');return;}
    const events=visible.map(c=>({id:c.dataset.id,title:c.querySelector('h3').textContent.trim(),utc:c.dataset.utc,duration:+c.dataset.dur,desc:c.querySelector('p').textContent.trim()}));
    downloadBlob(makeICS(events),'aquaverse_webinars.ics');
  });

  // Subscribe
  document.getElementById('subBtn').addEventListener('click',()=>{
    const email=(document.getElementById('subEmail').value||'').trim();
    if(!/.+@.+\..+/.test(email)){toast('Enter a valid email');return;}
    location.href=`mailto:training@aquaverse.com?subject=Subscribe%20webinars&body=${encodeURIComponent('Please subscribe '+email+' to webinar updates.')}`;
  });



       // Add click functionality for dropdowns
        document.querySelectorAll('.dropdown-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const dropdown = btn.closest('.dropdown');
                const isActive = dropdown.classList.contains('active');
                
                // Close all other dropdowns
                document.querySelectorAll('.dropdown').forEach(d => {
                    d.classList.remove('active');
                });
                
                // Toggle current dropdown
                if (!isActive) {
                    dropdown.classList.add('active');
                }
                
                e.stopPropagation();
            });
        });

        // Close dropdowns when clicking outside
        document.addEventListener('click', () => {
            document.querySelectorAll('.dropdown').forEach(d => {
                d.classList.remove('active');
            });
        });

        // Prevent dropdown from closing when clicking inside it
        document.querySelectorAll('.dropdown-menu').forEach(menu => {
            menu.addEventListener('click', (e) => {
                e.stopPropagation();
            });
        });