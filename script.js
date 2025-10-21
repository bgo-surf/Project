// script.js - theme toggle and small behaviors
(function(){
  const body = document.body;
  const btn = document.getElementById('themeToggle');
  const icon = document.getElementById('themeIcon');
  const stored = localStorage.getItem('site-theme');
  const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
  const initial = stored ? stored : (prefersDark ? 'dark' : 'light');
  setTheme(initial,false);

  btn.addEventListener('click',()=>{
    const next = body.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    setTheme(next,true);
  });
  function setTheme(theme,persist){
    body.setAttribute('data-theme',theme);
    if(theme==='dark'){ icon.textContent='🌙'; btn.setAttribute('aria-pressed','true'); }
    else { icon.textContent='🌞'; btn.setAttribute('aria-pressed','false'); }
    if(persist) localStorage.setItem('site-theme',theme);
  }

  // contact form demo
  const form = document.getElementById('contactForm');
  if(form){
    form.addEventListener('submit', function(e){
      e.preventDefault();
      alert('Formulário simulado: mensagem enviada. Obrigado, ' + (this.name.value||'visitante') + '!');
      this.reset();
    });
  }

})();
