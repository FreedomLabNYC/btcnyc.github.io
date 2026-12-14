(() => {
  const area = document.querySelector('.card-area');
  const face = area.querySelector('.card');
  const motion = matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)');
  let x = 0, y = 0, frame = 0;
  function paint() {
    face.style.transform = `perspective(640px) rotateY(${y}deg) rotateX(${x}deg)`;
  }
  let tx=0, ty=0, last=0, returning=false;
  function step(time){
    const dt=Math.max(0,Math.min(64,time-last));
    last=time;
    const gain=1-Math.exp(-dt/(returning?69:52));
    x+=(tx-x)*gain;
    y+=(ty-y)*gain;
    if(Math.max(Math.abs(tx-x),Math.abs(ty-y))<.02){
      x=tx; y=ty; frame=0;
    }else frame=requestAnimationFrame(step);
    paint();
  }
  function aim(a,b,rest=false){
    tx=a;ty=b;returning=rest;
    if(!frame){last=performance.now();frame=requestAnimationFrame(step)}
  }
  function reset(){if(x||y||frame)aim(0,0,true)}
  function clear(){cancelAnimationFrame(frame);frame=x=y=0;face.style.transform='none'}
  function track(e){
    if(!motion.matches || e.pointerType==='touch')return;
    const r=area.getBoundingClientRect();
    const u=(e.clientX-r.left)/r.width, v=(e.clientY-r.top)/r.height;
    if(u<0||v<0||u>1||v>1)return reset();
    aim(20-40*v,40*u-20);
  }
  for(const name of ['pointerenter','pointermove'])area.addEventListener(name,track,{passive:true});
  for(const name of ['pointerleave','pointercancel'])area.addEventListener(name,reset);
  window.addEventListener('blur',reset);
  document.body.addEventListener('scroll',reset,{passive:true});
  document.querySelector('nav').addEventListener('click',clear);
  motion.addEventListener('change',clear);
  window.addEventListener('resize',clear);
})();