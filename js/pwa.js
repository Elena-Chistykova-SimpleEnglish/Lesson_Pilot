(function(){
  let installPrompt=null;
  function label(){return document.documentElement.lang==='ru'?'Установить Lesson Planner':'Install Lesson Planner'}
  function show(){if(document.getElementById('install-lessonpilot')||matchMedia('(display-mode: standalone)').matches)return;const box=document.createElement('div');box.className='install-banner';box.id='install-lessonpilot';box.innerHTML=`<span>${document.documentElement.lang==='ru'?'Установите Lesson Planner как приложение':'Install Lesson Planner as an app'}</span><button class="btn primary">${label()}</button><button class="icon-button" aria-label="Close">×</button>`;box.querySelector('.primary').onclick=async()=>{if(installPrompt){installPrompt.prompt();await installPrompt.userChoice;installPrompt=null;box.remove()}else alert(document.documentElement.lang==='ru'?'Откройте меню браузера и выберите «Установить приложение».':'Open the browser menu and choose “Install app”.')};box.querySelector('.icon-button').onclick=()=>box.remove();document.body.appendChild(box)}
  addEventListener('beforeinstallprompt',e=>{e.preventDefault();installPrompt=e;show()});
  addEventListener('appinstalled',()=>document.getElementById('install-lessonpilot')?.remove());
  if('serviceWorker'in navigator&&location.protocol!=='file:')navigator.serviceWorker.register('./service-worker.js').catch(()=>{});
  addEventListener('load',()=>{if(!matchMedia('(display-mode: standalone)').matches&&location.protocol!=='file:')setTimeout(show,2500)});
})();
