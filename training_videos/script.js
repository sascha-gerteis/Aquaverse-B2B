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

  document.getElementById('year').textContent = new Date().getFullYear();

  // ---- Helpers FIRST (avoid hoist surprises) ----
  function slug(s){return String(s).toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/(^-|-$)/g,'');}
  function escapeHtml(s){return String(s).replace(/[&<>"']/g, m=> ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;','\'':'&#39;'}[m]));}
  function escapeRegExp(s){return String(s).replace(/[.*+?^${}()|[\]\\]/g,'\\$&');}
  function highlight(s, term){ if(!term) return escapeHtml(s); const re = new RegExp('(' + escapeRegExp(term) + ')','ig'); return escapeHtml(s).replace(re,'<mark>$1</mark>'); }
  function ph(text){ const svg = `<svg xmlns='http://www.w3.org/2000/svg' width='800' height='450'><defs><linearGradient id='g' x1='0' y1='0' x2='0' y2='1'><stop offset='0%' stop-color='#111'/><stop offset='100%' stop-color='#222'/></linearGradient></defs><rect width='100%' height='100%' fill='url(#g)'/><text x='50%' y='50%' dominant-baseline='middle' text-anchor='middle' font-family='Arial' font-size='28' fill='#ddd'>${String(text).replace(/</g,'&lt;')}</text></svg>`; return 'data:image/svg+xml;utf8,'+encodeURIComponent(svg); }
  function downloadCSV(rows, filename){ const csv = rows.map(r=>r.map(x=>`"${String(x).replace(/"/g,'""')}"`).join(',')).join('\n'); const blob = new Blob([csv],{type:'text/csv'}); const url=URL.createObjectURL(blob); const a=document.createElement('a'); a.href=url; a.download=filename; a.click(); URL.revokeObjectURL(url); }

  // ---- Mock data (replace URLs with real ones when ready) ----
  const VIDEOS = [
    {id:'onb-101', title:'Partner Onboarding 101', category:'Onboarding', level:'Beginner', duration:8, date:'2025-05-10', lang:'en', captions:true, series:'Onboarding Basics', provider:'youtube', src:'https://www.youtube.com/embed/VIDEOID1', poster:ph('Onboarding 101'), desc:'Overview of Aquaverse partner program, portals, and where to find things.', transcript:`Welcome to Aquaverse...\nIn this video we cover: program overview, account setup, and your next steps.`, chapters:[{t:0, label:'Intro'},{t:90,label:'Accounts'},{t:240,label:'Next steps'}], resources:[{label:'Partner Welcome Pack (PDF)', href:'#'},{label:'Account Setup Guide', href:'/knowledge.html#a:guide-onboarding'}], tags:['getting-started','accounts']},
    {id:'ops-scan', title:'Gate Scanning & Ticket Validation', category:'Operations', level:'Beginner', duration:12, date:'2025-03-22', lang:'en', captions:true, series:'Gate Operations', provider:'vimeo', src:'https://player.vimeo.com/video/123456789', poster:ph('Gate Scanning'), desc:'How to scan tickets at the gate, handle invalid QR codes, and manual lookups.', transcript:'Scanning basics... troubleshooting unreadable codes...', chapters:[{t:0,label:'Scanner setup'},{t:120,label:'QR validation'},{t:480,label:'Manual override'}], resources:[{label:'Scanner Quickstart', href:'#'},{label:'Troubleshooting', href:'/knowledge.html#a:guide-troubleshoot'}], tags:['gate','qr','ops']},
    {id:'ops-refunds', title:'Refunds, Reissues & Chargebacks', category:'Operations', level:'Intermediate', duration:10, date:'2025-02-04', lang:'en', captions:false, series:'Operations Finance', provider:'youtube', src:'https://www.youtube.com/embed/VIDEOID2', poster:ph('Refunds'), desc:'Policies and workflows for refunds, partial reissues, and chargeback responses.', transcript:'Refund policies differ by channel...', resources:[{label:'Refund Policy', href:'/commission-terms.html#refunds'}], tags:['refunds','policy']},
    {id:'api-auth', title:'API Authentication & Rate Limits', category:'API', level:'Intermediate', duration:11, date:'2025-01-15', lang:'en', captions:true, series:'API Core', provider:'youtube', src:'https://www.youtube.com/embed/VIDEOID3', poster:ph('API Auth'), desc:'Client credentials, rotating secrets, and handling 429 with Retry-After.', transcript:'Use client credentials flow...', resources:[{label:'API Docs', href:'/docs.html'},{label:'Status page', href:'/status.html'}], tags:['api','security','rate-limit']},
    {id:'api-webhooks', title:'Webhooks & Signature Verification', category:'API', level:'Advanced', duration:9, date:'2025-04-07', lang:'en', captions:true, series:'API Core', provider:'vimeo', src:'https://player.vimeo.com/video/987654321', poster:ph('Webhooks'), desc:'Receive order.created and order.refunded with HMAC signatures.', transcript:'Each webhook includes X-Aqua-Signature...', resources:[{label:'Webhook Guide', href:'/docs.html#webhooks'}], tags:['webhooks','security']},
    {id:'mkt-brand', title:'Brand & Asset Usage (Canto)', category:'Marketing', level:'Beginner', duration:6, date:'2025-06-02', lang:'en', captions:true, series:'Marketing Basics', provider:'youtube', src:'https://www.youtube.com/embed/VIDEOID4', poster:ph('Brand Usage'), desc:'Approved logos, co-branding rules, and where to find assets.', transcript:'Use only approved marks...', resources:[{label:'Media Room', href:'/media.html'}], tags:['brand','media','canto']},
    {id:'mkt-content', title:'How to Promote Seasonal Events', category:'Marketing', level:'Intermediate', duration:7, date:'2025-03-01', lang:'en', captions:false, series:'Marketing Ops', provider:'youtube', src:'https://www.youtube.com/embed/VIDEOID5', poster:ph('Seasonal Marketing'), desc:'Messaging guidelines and sample campaigns for seasonal releases.', transcript:'Plan 6 weeks ahead...', resources:[{label:'Sample Ads', href:'/media.html'}], tags:['marketing','campaigns']},
    {id:'safety-ops', title:'Safety Briefing for Event Leads', category:'Safety', level:'Intermediate', duration:9, date:'2025-02-20', lang:'en', captions:true, series:'Safety & Compliance', provider:'youtube', src:'https://www.youtube.com/embed/VIDEOID6', poster:ph('Safety Briefing'), desc:'Emergency procedures, incident reporting, and guest safety checkpoints.', transcript:'In an emergency, follow...', resources:[{label:'Incident Report Template', href:'#'}], tags:['safety','incident']},
    {id:'pos-config', title:'POS Configuration & Daily Checks', category:'Operations', level:'Advanced', duration:10, date:'2025-05-28', lang:'en', captions:false, series:'Gate Operations', provider:'youtube', src:'https://www.youtube.com/embed/VIDEOID7', poster:ph('POS Config'), desc:'Configure daily ticket SKUs, sync schedules, and settlement checks.', transcript:'Before opening...', resources:[{label:'Ticket Catalog', href:'/catalog.html'}], tags:['pos','ops']},
    {id:'api-products', title:'Products & Availability API', category:'API', level:'Intermediate', duration:8, date:'2025-07-14', lang:'en', captions:true, series:'API Core', provider:'youtube', src:'https://www.youtube.com/embed/VIDEOID8', poster:ph('Products API'), desc:'Query products, calendars, and time slots for availability and pricing.', transcript:'Use /v1/products...', resources:[{label:'API Docs: Products', href:'/docs.html#products'}], tags:['api','catalog']},
    {id:'hq-ethics', title:'Partner Code of Conduct', category:'Onboarding', level:'Beginner', duration:5, date:'2025-01-05', lang:'en', captions:true, series:'Onboarding Basics', provider:'youtube', src:'https://www.youtube.com/embed/VIDEOID9', poster:ph('Code of Conduct'), desc:'Expected partner behavior and anti-corruption guidelines.', transcript:'We expect integrity...', resources:[{label:'Commission & Terms', href:'/commission-terms.html'}], tags:['conduct']},
    {id:'scan-advanced', title:'Advanced Scanning: Edge Cases', category:'Operations', level:'Advanced', duration:12, date:'2025-06-18', lang:'en', captions:false, series:'Gate Operations', provider:'youtube', src:'https://www.youtube.com/embed/VIDEOID10', poster:ph('Advanced Scanning'), desc:'Handling duplicates, time-window mismatches, and offline fallback.', transcript:'If duplicate detected...', resources:[{label:'Troubleshooting', href:'/knowledge.html#a:guide-troubleshoot'}], tags:['gate','edge-cases']}
  ];

  const CATEGORIES = ['Onboarding','Operations','API','Marketing','Safety'];
  const LEVELS = ['Beginner','Intermediate','Advanced'];
  const DURATIONS = [
    {id:'lt7', label:'< 7 min', test:v=>v.duration<7},
    {id:'7to10', label:'7–10 min', test:v=>v.duration>=7 && v.duration<=10},
    {id:'gt10', label:'> 10 min', test:v=>v.duration>10}
  ];
  const SERIES = ['Onboarding Basics','Gate Operations','Operations Finance','API Core','Marketing Basics','Marketing Ops','Safety & Compliance'];
  const LANGS = ['en'];

  // ---- Elements ----
  const player = document.getElementById('player');
  const vTitle = document.getElementById('vTitle');
  const vMeta = document.getElementById('vMeta');
  const vDesc = document.getElementById('vDesc');
  const vTranscript = document.getElementById('vTranscript');
  const vResources = document.getElementById('vResources');
  const vChapters = document.getElementById('vChapters');
  const markBtn = document.getElementById('markComplete');
  const openBtn = document.getElementById('openExternal');
  const linkBtn = document.getElementById('copyLink');
  const dlBtn = document.getElementById('dlTranscript');
  const badge = document.getElementById('progressBadge');

  const q = document.getElementById('q');
  const clear = document.getElementById('clear');
  const cats = document.getElementById('cats');
  const levels = document.getElementById('levels');
  const dur = document.getElementById('dur');
  const series = document.getElementById('series');
  const langs = document.getElementById('langs');
  const misc = document.getElementById('misc');
  const catalog = document.getElementById('catalog');
  const empty = document.getElementById('empty');
  const count = document.getElementById('count');
  const inTranscript = document.getElementById('inTranscript');
  const onlyFav = document.getElementById('onlyFav');
  const sortSel = document.getElementById('sort');

  // ---- Local storage keys ----
  const KEY_PROGRESS = 'av_training_progress_v2';
  const KEY_FAV = 'av_training_favs_v1';
  const KEY_VIEW = 'av_training_saved_view_v1';

  let progress = JSON.parse(localStorage.getItem(KEY_PROGRESS) || '{}');
  let favs = new Set(JSON.parse(localStorage.getItem(KEY_FAV) || '[]'));

  function saveProgress(){ localStorage.setItem(KEY_PROGRESS, JSON.stringify(progress)); updateBadge(); }
  function saveFavs(){ localStorage.setItem(KEY_FAV, JSON.stringify([...favs])); }
  function updateBadge(){ const total = VIDEOS.length; const done = Object.values(progress).filter(Boolean).length; badge.textContent = `${done}/${total} complete`; }
  updateBadge();

  document.getElementById('exportProgress').addEventListener('click', ()=>{
    const rows = [['id','title','complete']].concat(VIDEOS.map(v=>[v.id,v.title, progress[v.id]?'yes':'no']));
    downloadCSV(rows, 'aquaverse_training_progress.csv');
  });
  document.getElementById('exportView').addEventListener('click', ()=>{
    const view = currentList().map(v=>[v.id,v.title,v.category,v.level,v.duration+'m',v.date,v.series,v.lang, v.captions?'yes':'no']);
    downloadCSV([['id','title','category','level','duration','date','series','lang','captions']].concat(view), 'aquaverse_training_view.csv');
  });
  document.getElementById('resetProgress').addEventListener('click', ()=>{ if(confirm('Reset progress?')){ progress={}; saveProgress(); renderCatalog(); }});

  document.getElementById('saveView').addEventListener('click', ()=>{
    const state = getState(); localStorage.setItem(KEY_VIEW, JSON.stringify(state)); toast('View saved');
  });
  document.getElementById('loadView').addEventListener('click', ()=>{
    const s = JSON.parse(localStorage.getItem(KEY_VIEW)||'null'); if(!s){ toast('No saved view'); return; } setState(s); toast('View loaded');
  });
  document.getElementById('resetAll').addEventListener('click', ()=>{ clearAll(); renderCatalog(); });

  // ---- Chip factories ----
  function mkChip(text, group){ const b = document.createElement('button'); b.className='chip'; b.type='button'; b.textContent=text; b.setAttribute('data-group',group); b.setAttribute('aria-pressed','false'); b.addEventListener('click',()=>{ b.setAttribute('aria-pressed', b.getAttribute('aria-pressed')==='true'?'false':'true'); renderCatalog();}); return b; }
  CATEGORIES.forEach(c=> cats.appendChild(mkChip(c,'cat')));
  LEVELS.forEach(l=> levels.appendChild(mkChip(l,'lvl')));
  DURATIONS.forEach(d=>{ const b = mkChip(d.label,'dur'); b.dataset.did=d.id; dur.appendChild(b); });
  SERIES.forEach(s=> series.appendChild(mkChip(s,'series')));
  LANGS.forEach(l=> langs.appendChild(mkChip(l,'lang')));
  [['Captions','captions'],['API','tag:api'],['Gate','tag:gate'],['Refunds','tag:refunds']].forEach(([label,val])=>{ const b = mkChip(label,'misc'); b.dataset.val=val; misc.appendChild(b); });

  // Learning paths
  document.querySelectorAll('[data-path]').forEach(b=> b.addEventListener('click', ()=> applyPath(b.dataset.path)));
  function applyPath(id){
    clearAll();
    if(id==='new'){ toggleChips(cats,['Onboarding']); toggleChips(levels,['Beginner']); }
    if(id==='dev'){ toggleChips(cats,['API']); toggleChips(levels,['Intermediate','Advanced']); }
    if(id==='ops'){ toggleChips(cats,['Operations','Safety']); }
    if(id==='mkt'){ toggleChips(cats,['Marketing']); }
    renderCatalog();
  }

  function toggleChips(container, labels){ [...container.querySelectorAll('.chip')].forEach(ch=> ch.setAttribute('aria-pressed', labels.includes(ch.textContent)?'true':'false')); }

  // Search & filters
  q.addEventListener('input', renderCatalog);
  clear.addEventListener('click', ()=>{ q.value=''; renderCatalog(); q.focus(); });
  inTranscript.addEventListener('change', renderCatalog);
  onlyFav.addEventListener('change', renderCatalog);
  sortSel.addEventListener('change', renderCatalog);

  function activeChips(group){ return [...document.querySelectorAll(`.chip[data-group="${group}"][aria-pressed="true"]`)].map(b=>b.textContent); }
  function activeDur(){ return [...document.querySelectorAll('.chip[data-group="dur"][aria-pressed="true"]')].map(b=>b.dataset.did); }
  function activeMisc(){ return [...document.querySelectorAll('.chip[data-group="misc"][aria-pressed="true"]')].map(b=>b.dataset.val); }

  function currentList(){
    let list = [...VIDEOS];
    // Search
    const term = q.value.trim().toLowerCase();
    if(term){ list = list.filter(v=> (v.title+' '+v.desc+' '+(v.tags||[]).join(' ') + (inTranscript.checked? ' '+(v.transcript||'') : '')).toLowerCase().includes(term)); }
    // Chips
    const catsOn = activeChips('cat'); if(catsOn.length){ list = list.filter(v=> catsOn.includes(v.category)); }
    const lvlsOn = activeChips('lvl'); if(lvlsOn.length){ list = list.filter(v=> lvlsOn.includes(v.level)); }
    const dursOn = activeDur(); if(dursOn.length){ list = list.filter(v=> dursOn.some(id=> DURATIONS.find(d=>d.id===id).test(v))); }
    const seriesOn = activeChips('series'); if(seriesOn.length){ list = list.filter(v=> seriesOn.includes(v.series)); }
    const langsOn = activeChips('lang'); if(langsOn.length){ list = list.filter(v=> langsOn.includes(v.lang)); }
    const miscOn = activeMisc();
    if(miscOn.includes('captions')) list = list.filter(v=> v.captions);
    miscOn.filter(x=>x.startsWith('tag:')).forEach(key=>{ const t=key.slice(4); list = list.filter(v=> (v.tags||[]).includes(t)); });
    if(onlyFav.checked) list = list.filter(v=> favs.has(v.id));
    // Sort
    const s = sortSel.value;
    list.sort((a,b)=>{
      if(s==='date_desc') return (b.date>a.date)-(b.date<a.date);
      if(s==='title_asc') return a.title.localeCompare(b.title);
      if(s==='duration_asc') return a.duration-b.duration;
      if(s==='duration_desc') return b.duration-a.duration;
      return 0;
    });
    return list;
  }

  function renderCatalog(){
    const list = currentList();
    count.textContent = `${list.length} videos`;
    catalog.innerHTML = list.map(v=> card(v, q.value.trim())).join('');
    empty.style.display = list.length? 'none':'block';
    // Bind events
    catalog.querySelectorAll('[data-id]').forEach(el=>{
      el.addEventListener('click', ()=> load(el.dataset.id, true));
      el.addEventListener('keydown', (e)=>{ if(e.key==='Enter' || e.key===' '){ e.preventDefault(); load(el.dataset.id, true); }});
    });
  }

  function card(v, term){
    const done = !!progress[v.id];
    const fav = favs.has(v.id);
    const title = term? highlight(v.title, term) : escapeHtml(v.title);
    const desc = term? highlight(v.desc, term) : escapeHtml(v.desc);
    return `<article class="vcard" role="listitem" tabindex="0" data-id="${v.id}" aria-label="Play ${escapeHtml(v.title)}">
      <div class="thumb"><img alt="" src="${v.poster}" /></div>
      <div class="vbody">
        <h4 class="break">${title}</h4>
        <div class="vmeta"><span>${v.category}</span><span>• ${v.level}</span><span>• ${v.duration}m</span><span>• ${v.date}</span></div>
        <div class="muted break" style="font-size:12px">${desc}</div>
      </div>
      <div class="vactions">
        <button class="btn" data-fav="${v.id}" aria-pressed="${fav?'true':'false'}">${fav?'★ Favorited':'☆ Favorite'}</button>
        <span class="badge" ${done? 'style="background:#ecfeff;border-color:#a5f3fc"':''}>${done?'Completed':'Not started'}</span>
        <button class="btn" data-copyid="${v.id}">Copy link</button>
      </div>
    </article>`;
  }

  // Favorites & copy link (event delegation)
  catalog.addEventListener('click', (e)=>{
    const favBtn = e.target.closest('[data-fav]');
    if(favBtn){ e.stopPropagation(); const id=favBtn.getAttribute('data-fav'); if(favs.has(id)) favs.delete(id); else favs.add(id); saveFavs(); renderCatalog(); return; }
    const copyBtn = e.target.closest('[data-copyid]');
    if(copyBtn){ e.stopPropagation(); const id=copyBtn.getAttribute('data-copyid'); copyDeepLink(id); return; }
  });

  // ---- Player ----
  function load(id, scroll){
    const v = VIDEOS.find(x=>x.id===id); if(!v) return;
    player.innerHTML = '';
    const el = document.createElement('iframe'); el.setAttribute('allow','autoplay; fullscreen'); el.setAttribute('title', v.title); el.src = v.src; player.appendChild(el);
    vTitle.textContent = v.title;
    vMeta.innerHTML = `<span class="badge">${v.category}</span> <span class="badge">${v.level}</span> <span class="badge">${v.duration} min</span> <span class="badge">${v.date}</span> ${v.captions? '<span class="badge">CC</span>':''}`;
    vDesc.textContent = v.desc||'';
    vTranscript.textContent = v.transcript||'';
    vResources.innerHTML = (v.resources||[]).map(r=>`<li class="break"><a href="${r.href}" target="_blank" rel="noopener">${escapeHtml(r.label)}</a></li>`).join('');
    vChapters.innerHTML = (v.chapters||[]).map(c=>`<li>${c.label} — <button class="btn" data-seek="${c.t}" data-vid="${v.id}">${fmtTime(c.t)}</button></li>`).join('');
    markBtn.disabled=false; openBtn.disabled=false; linkBtn.disabled=false; dlBtn.disabled=false;
    markBtn.setAttribute('aria-disabled','false'); openBtn.setAttribute('aria-disabled','false'); linkBtn.setAttribute('aria-disabled','false'); dlBtn.setAttribute('aria-disabled','false');
    markBtn.onclick = ()=>{ progress[v.id] = true; saveProgress(); renderCatalog(); };
    openBtn.onclick = ()=> window.open(v.src, '_blank','noopener');
    linkBtn.onclick = ()=> copyDeepLink(v.id);
    dlBtn.onclick = ()=> downloadTranscript(v);
    history.replaceState(null,'', location.pathname + '#v=' + encodeURIComponent(v.id));
    if(scroll){ player.scrollIntoView({behavior:'smooth', block:'start'}); }
  }

  // Chapter seek delegation
  document.getElementById('vChapters').addEventListener('click', (e)=>{
    const b = e.target.closest('[data-seek]'); if(!b) return; const t = Number(b.getAttribute('data-seek')); const id = b.getAttribute('data-vid'); seek(id, t);
  });

  function fmtTime(s){ const m=Math.floor(s/60), ss=s%60; return `${m}:${String(ss).padStart(2,'0')}`; }
  function seek(id, t){ const v = VIDEOS.find(x=>x.id===id); if(!v) return; const f = player.querySelector('iframe'); if(!f) return; if(v.provider==='youtube'){ f.src = v.src + `?start=${t}&autoplay=1`; } else if(v.provider==='vimeo'){ f.src = v.src + `#t=${t}s`; } }

  function copyDeepLink(id){ const origin = (location.origin && location.origin!=='null')? location.origin : ''; const url = origin + location.pathname + '#v=' + encodeURIComponent(id); navigator.clipboard.writeText(url).then(()=> toast('Link copied')); }
  function downloadTranscript(v){ const blob = new Blob([v.title + '\n\n' + (v.transcript||'')], {type:'text/plain'}); const url = URL.createObjectURL(blob); const a = document.createElement('a'); a.href=url; a.download = slug(v.title) + '_transcript.txt'; a.click(); URL.revokeObjectURL(url); }

  // ---- State share (hash) ----
  function getState(){
    return {
      q:q.value, inTr:inTranscript.checked, fav:onlyFav.checked, sort:sortSel.value,
      cats: activeChips('cat'), lvls: activeChips('lvl'), durs: activeDur(), ser: activeChips('series'), langs: activeChips('lang'), misc: activeMisc()
    };
  }
  function setState(s){
    q.value = s.q||''; inTranscript.checked=!!s.inTr; onlyFav.checked=!!s.fav; sortSel.value=s.sort||'date_desc';
    toggleChips(cats, s.cats||[]); toggleChips(levels, s.lvls||[]);
    [...dur.querySelectorAll('.chip')].forEach(ch=> ch.setAttribute('aria-pressed', (s.durs||[]).includes(ch.dataset.did)?'true':'false'));
    toggleChips(series, s.ser||[]); toggleChips(langs, s.langs||[]);
    [...misc.querySelectorAll('.chip')].forEach(ch=> ch.setAttribute('aria-pressed', (s.misc||[]).includes(ch.dataset.val)?'true':'false'));
  }
  function clearAll(){ setState({q:'',inTr:false,fav:false,sort:'date_desc',cats:[],lvls:[],durs:[],ser:[],langs:[],misc:[]}); }

  // Initialize
  function renderAll(){ renderCatalog(); const id = (location.hash.match(/v=([^&]+)/)||[])[1]; if(id){ load(decodeURIComponent(id)); } else if(VIDEOS[0]){ load(VIDEOS[0].id); } }
  renderAll();

  // Keyboard shortcuts
  document.addEventListener('keydown', (e)=>{
    if(e.key==='/'){ e.preventDefault(); q.focus(); return; }
    if(['j','J','k','K','f','F'].includes(e.key)){
      const list = [...document.querySelectorAll('#catalog [data-id]')].map(el=> el.getAttribute('data-id'));
      const id = (location.hash.match(/v=([^&]+)/)||[])[1] || VIDEOS[0].id;
      const i = Math.max(0, list.indexOf(id));
      if(e.key.toLowerCase()==='f'){ if(id){ if(favs.has(id)) favs.delete(id); else favs.add(id); saveFavs(); renderCatalog(); } return; }
      const next = (e.key.toLowerCase()==='j') ? Math.max(0, i-1) : Math.min(list.length-1, i+1);
      if(list[next]) load(list[next], true);
    }
  });

  // Accessibility: announce result count on changes (already aria-live on #count)

  // Toast helper
  let toastEl; function toast(msg){ if(!toastEl){ toastEl=document.createElement('div'); toastEl.style.cssText='position:fixed;bottom:24px;left:50%;transform:translateX(-50%);background:#0f172a;color:#fff;padding:10px 14px;border-radius:10px;box-shadow:var(--shadow);z-index:100;opacity:0;transition:.2s'; document.body.appendChild(toastEl); } toastEl.textContent=msg; toastEl.style.opacity='1'; setTimeout(()=>toastEl.style.opacity='0',1200); }