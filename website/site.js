(function(){
  var KEY='vivanet-theme', root=document.documentElement;
  function apply(t){ root.setAttribute('data-theme',t);
    document.querySelectorAll('.theme button').forEach(function(b){ b.setAttribute('aria-pressed', String(b.dataset.set===t)); }); }
  var saved=null; try{ saved=localStorage.getItem(KEY); }catch(e){}
  apply(saved || 'light');
  document.addEventListener('click',function(e){ var b=e.target.closest('.theme button'); if(!b) return;
    apply(b.dataset.set); try{ localStorage.setItem(KEY,b.dataset.set); }catch(err){} });
  var f=document.getElementById('enquiry');
  if(f) f.addEventListener('submit',function(e){ e.preventDefault(); var d=new FormData(f);
    var body='Name: '+d.get('name')+'\nOrganisation: '+d.get('org')+'\nEmail: '+d.get('email')+'\nPhone: '+d.get('phone')+'\nService: '+d.get('service')+'\n\n'+d.get('message');
    location.href='mailto:info@vivanetsolutions.com?subject='+encodeURIComponent('Site survey request: '+d.get('service'))+'&body='+encodeURIComponent(body);
    var s=document.getElementById('sent'); if(s) s.hidden=false; });
})();

(function(){
  var box=document.querySelector('[data-showcase]'); if(!box) return;
  var stage=box.querySelector('.sc-stage'), copy=box.querySelector('.sc-copy'), tabs=[].slice.call(box.querySelectorAll('.sc-tabs button'));
  var pauseBtn=box.querySelector('.sc-pause'), data=JSON.parse(box.querySelector('script[type="application/json"]').textContent);
  var reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches, DUR=5500, i=0, timer=null, paused=reduce, hover=false;
  box.style.setProperty('--sc-dur', DUR+'ms');
  function show(n){ i=(n+data.length)%data.length; var d=data[i];
    stage.innerHTML='<svg viewBox="0 0 560 400" role="img" aria-label="'+d.label.replace(/"/g,'&quot;')+'">'+document.getElementById('sc-svg-'+i).content.querySelector('svg').innerHTML+'</svg>';
    stage.style.animation='none'; void stage.offsetWidth; stage.style.animation='';
    copy.innerHTML='<p class="k">0'+(i+1)+' / 06 · WHAT WE DO</p><h2>'+d.title+'</h2><p>'+d.line+'</p><a href="'+d.href+'">Explore '+d.title+' →</a>';
    tabs.forEach(function(b,k){ b.setAttribute('aria-selected', String(k===i)); b.tabIndex = k===i?0:-1;
      var f=b.querySelector('.fill'); f.style.animation='none'; void f.offsetWidth; f.style.animation=''; });
    schedule(); }
  function schedule(){ clearTimeout(timer); if(!paused && !hover) timer=setTimeout(function(){ show(i+1); }, DUR); }
  function setPaused(p){ paused=p; box.classList.toggle('sc-paused',p); pauseBtn.textContent=p?'Play':'Pause'; pauseBtn.setAttribute('aria-pressed',String(p)); schedule(); }
  tabs.forEach(function(b,k){ b.addEventListener('click',function(){ show(k); });
    b.addEventListener('keydown',function(e){ if(e.key==='ArrowRight'||e.key==='ArrowLeft'){ e.preventDefault(); show(k+(e.key==='ArrowRight'?1:-1)); tabs[i].focus(); } }); });
  pauseBtn.addEventListener('click',function(){ setPaused(!paused); });
  box.addEventListener('mouseenter',function(){ hover=true; box.classList.add('sc-paused'); clearTimeout(timer); });
  box.addEventListener('mouseleave',function(){ hover=false; if(!paused) box.classList.remove('sc-paused'); show(i); });
  setPaused(paused); show(0);
})();
