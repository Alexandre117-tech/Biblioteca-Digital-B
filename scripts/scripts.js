(function(){
  /* ─ YEAR ─ */
  document.getElementById('year').textContent = new Date().getFullYear();

  /* ─ COUNTDOWN ─ */
  var saved = sessionStorage.getItem('gx_cd');
  var end;
  if(saved){
    end = parseInt(saved,10);
  } else {
    end = Date.now() + 8*3600*1000;
    sessionStorage.setItem('gx_cd', end);
  }
  var elH = document.getElementById('cd-h');
  var elM = document.getElementById('cd-m');
  var elS = document.getElementById('cd-s');
  function pad(n){return String(n).padStart(2,'0')}
  function tick(){
    var diff = Math.max(0, end - Date.now());
    var h = Math.floor(diff/3600000);
    var m = Math.floor((diff%3600000)/60000);
    var s = Math.floor((diff%60000)/1000);
    elH.textContent = pad(h);
    elM.textContent = pad(m);
    elS.textContent = pad(s);
    document.getElementById('topbar-timer').textContent = pad(h)+':'+pad(m)+':'+pad(s);
  }
  tick();
  setInterval(tick, 1000);

  /* ─ FAQ ACCORDION ─ */
  document.querySelectorAll('.faq-q').forEach(function(btn){
    btn.addEventListener('click', function(){
      var expanded = this.getAttribute('aria-expanded') === 'true';
      document.querySelectorAll('.faq-q').forEach(function(b){
        b.setAttribute('aria-expanded','false');
        var a = document.getElementById(b.getAttribute('aria-controls'));
        if(a) a.classList.remove('open');
      });
      if(!expanded){
        this.setAttribute('aria-expanded','true');
        var panel = document.getElementById(this.getAttribute('aria-controls'));
        if(panel) panel.classList.add('open');
      }
    });
  });

  /* ─ SCROLL FADE IN ─ */
  var observer = new IntersectionObserver(function(entries){
    entries.forEach(function(e){
      if(e.isIntersecting){
        e.target.classList.add('visible');
        observer.unobserve(e.target);
      }
    });
  },{threshold:0.08});
  document.querySelectorAll('.fade-in').forEach(function(el){
    observer.observe(el);
  });
})();