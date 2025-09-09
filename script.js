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

  (function(){
    // Year
    document.getElementById('sfYear').textContent = new Date().getFullYear();

    // Bangkok clock
    function updateBkk(){
      try{
        const f = new Intl.DateTimeFormat(undefined,{timeZone:'Asia/Bangkok',hour:'2-digit',minute:'2-digit'});
        document.getElementById('sfBkkTime').textContent = f.format(new Date());
      }catch(e){
        document.getElementById('sfBkkTime').textContent = '—:—';
      }
    }
    updateBkk(); setInterval(updateBkk, 60000);

    // Subscribe (demo; replace with your endpoint)
    const form = document.getElementById('sfSub');
    const msg  = document.getElementById('sfMsg');
    const KEY  = 'av_footer_sub_v2';
    form.addEventListener('submit', async (e)=>{
      e.preventDefault();
      const email = document.getElementById('sfEmail').value.trim();
      const ops   = document.getElementById('sfOps').checked;
      const news  = document.getElementById('sfNews').checked;
      if(!email){ return show('Enter your work email'); }
      try{
        const res = await fetch('/api/subscribe', {method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify({email, ops, news})});
        if(!res.ok) throw new Error('no backend');
        show('Subscribed!');
        form.reset();
      }catch{
        localStorage.setItem(KEY, JSON.stringify({email, ops, news, ts:Date.now()}));
        show('Subscribed (demo). Backend not connected.');
      }
    });
    function show(t){ msg.textContent=t; msg.style.display='inline-flex'; setTimeout(()=> msg.style.display='none', 3200); }

    // Language preference (demo)
    const LKEY='av_lang_pref_v2';
    const sfLang = document.getElementById('sfLang');
    const saved = localStorage.getItem(LKEY);
    if(saved){ try{ sfLang.value = JSON.parse(saved).lang || 'en'; }catch{} }
    sfLang.addEventListener('change', ()=>{
      localStorage.setItem(LKEY, JSON.stringify({lang: sfLang.value}));
      // Hook: trigger your i18n swap here
    });

    // Back to top
    document.getElementById('sfTop').addEventListener('click', ()=>{
      window.scrollTo({top:0, behavior:'smooth'});
    });

    // Optional live status color
    // document.getElementById('sfStatusText').textContent = 'Partial outage';
    // document.querySelector('.sf-dot').style.background = '#f59e0b';
  })();
    // dynamic year
    document.getElementById('year').textContent = new Date().getFullYear();

    // Code tabs
    const tabButtons = document.querySelectorAll('.tabbar button');
    const codeBlocks = {
      curl: document.getElementById('code-curl'),
      js: document.getElementById('code-js'),
      py: document.getElementById('code-py')
    };
    tabButtons.forEach(btn=>{
      btn.addEventListener('click',()=>{
        tabButtons.forEach(b=>b.classList.remove('active'));
        btn.classList.add('active');
        const key = btn.dataset.tab;
        Object.entries(codeBlocks).forEach(([k,el])=>{ el.style.display = (k===key)?'block':'none'; });
      });
    });

    // Learn tabs — swap labels
    const learnButtons = document.querySelectorAll('.ltabs button');
    const lessonLabels = document.querySelectorAll('[data-llabel]');
    const labelByKey = { park: 'Park basics', sales: 'Sales scripts', ops: 'Ops & safety' };
    learnButtons.forEach(btn=>{
      btn.addEventListener('click',()=>{
        learnButtons.forEach(b=>b.classList.remove('active'));
        btn.classList.add('active');
        const key = btn.dataset.ltab;
        lessonLabels.forEach(el=> el.textContent = labelByKey[key] );
      })
    });