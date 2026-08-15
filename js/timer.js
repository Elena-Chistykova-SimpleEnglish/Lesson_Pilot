(function(){
  let interval=null,lastTick=0;
  function stop(){if(interval){clearInterval(interval);interval=null}}
  function start(onTick){if(interval)return;lastTick=Date.now();interval=setInterval(()=>{const now=Date.now(),delta=Math.floor((now-lastTick)/1000);if(delta>0){lastTick+=delta*1000;onTick(delta)}},250)}
  window.LPTimer={start,stop,get running(){return !!interval}};
})();
