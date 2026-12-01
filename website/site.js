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
