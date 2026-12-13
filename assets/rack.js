// Orthographic rack. Draw only on resize, drag or a short transition.
(() => {
  const canvas = document.querySelector('canvas');
  const ctx = canvas.getContext('2d');
  const keys = [...document.querySelectorAll('[data-node]')];
  const links = [...document.querySelectorAll('[data-lab]')];
  const slugs = ['001-dns','002-vpn','004-nas'];
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let angle = -.58, selected = 0, frame, drag;
  let levels = [1,0,0];
  function render() {
    if (!ctx) return;
    const k = canvas.width/560;
    ctx.setTransform(k,0,0,k,0,0);
    ctx.clearRect(0,0,560,376);
    const c = Math.cos(angle), s = Math.sin(angle);
    function project(x,y,z) {
      return [280+x*c+z*s,187+y*.91+(z*c-x*s)*.405];
    }
    function polygon(points,fill,stroke) {
      ctx.beginPath();
      for (const p of points) ctx.lineTo(...project(...p));
      ctx.closePath();
      if (fill) {ctx.fillStyle=fill;ctx.fill()}
      if (stroke) {ctx.strokeStyle=stroke;ctx.lineWidth=.85;ctx.stroke()}
    }
    for(let n=-520;n<=520;n+=32){
      polygon([[n,114,-540],[n,114,540]],null,'#88cade19');
      polygon([[-540,114,n],[540,114,n]],null,'#88cade19');
    }
    function slab(y,w,d,h,top,side,front,edge) {
      const v = s<0 ? w : -w;
      polygon([[v,y,-d],[v,y,d],[v,y+h,d],[v,y+h,-d]],side,edge);
      polygon([[-w,y,d],[w,y,d],[w,y+h,d],[-w,y+h,d]],front,edge);
      polygon([[-w,y,-d],[w,y,-d],[w,y,d],[-w,y,d]],top,edge);
    }
    slab(96,167,101,9,'#203446','#101923','#101923','#52718a');
    slab(91,167,101,5,'#142332','#408e9d','#408e9d','#6eb9bf');
    for(let i=2;i>=0;i--){
      const a=levels[i], y=-89+61*i-a*12, w=141+a*12, d=79;
      const accent=i===1?'#ffad73':'#73efe0';
      const edge=a>.5 ? accent : '#66859d';
      const grad=ctx.createLinearGradient(160,70,400,220);
      grad.addColorStop(0,'#a8becc');grad.addColorStop(1,'#445b72');
      slab(y,w,d,43,grad,'#293f53','#132231',edge);
      const v=s<0?w:-w;
      for(let t=-60;t<48;t+=6)
        polygon([[v,y+12,t],[v,y+12,t+3],[v,y+34,t+3],[v,y+34,t]],'#112131');
      for(let t=-60;t<61;t+=7)
        polygon([[-w+16,y,t],[-w+58,y,t],[-w+58,y,t+2],[-w+16,y,t+2]],'#24394899');
      const origin=project(-w,y,d);
      ctx.save();
      ctx.transform(c,-s*.405,0,.91,...origin);
      ctx.fillStyle='#0a121e';ctx.fillRect(8,6,2*w-16,31);
      ctx.fillStyle=accent;ctx.fillRect(0,0,4,43);
      ctx.font='bold 15px monospace';ctx.fillText(['DNS','VPN','NAS'][i],19,27);
      for(let j=0;j<6;j++){
        const x=71+j*25;
        ctx.fillStyle='#688196';ctx.fillRect(x,13,20,17);
        ctx.fillStyle='#101722';ctx.fillRect(x+2,15,16,13);
        ctx.fillStyle='#d7ab64';
        for(let q=0;q<6;q++)ctx.fillRect(x+4+q*2,23,1,4);
        ctx.fillStyle=j%3===i?accent:'#35505f';ctx.fillRect(x,9,6,2);
      }
      ctx.shadowBlur=10*a;ctx.shadowColor=accent;
      ctx.fillStyle=accent;ctx.beginPath();ctx.arc(2*w-27,21,5,0,Math.PI*2);ctx.fill();
      ctx.restore();
      if(i===0){
        ctx.save();ctx.transform(c,-s*.405,s,c*.405,...project(-29,y,13));
        ctx.fillStyle='#142b3e';ctx.font='bold 54px monospace';ctx.fillText('>_',0,0);ctx.restore();
      }
    }
  }
  function move(target,index) {
    cancelAnimationFrame(frame);
    const start=performance.now(), from=angle, old=levels;
    function step(time){
      const t=reduced.matches?1:Math.min(1,(time-start)/380);
      const ease=1-(1-t)**3;
      angle=from+(target-from)*ease;
      levels=old.map((v,j)=>v+(Number(index===j)-v)*ease);
      render();
      if(t<1) frame=requestAnimationFrame(step);
    }
    frame=requestAnimationFrame(step);
  }
  function select(i,animate=true) {
    selected=i;
    keys.forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)));
    links.forEach(link=>link.hidden=!link.dataset.lab.includes(slugs[i]));
    if(animate)move([-.58,.52,-.32][i],i);
  }
  keys.forEach((b,i)=>b.onclick=()=>select(i));
  document.querySelector('#rotate').onclick=()=>move(angle < 0 ? .64 : -.64,selected);
  canvas.onpointerdown=e=>{
    cancelAnimationFrame(frame);
    canvas.setPointerCapture(e.pointerId);drag={x:e.clientX,angle};
  };
  canvas.onpointermove=e=>{
    if(!drag)return;
    angle=Math.max(-1.05,Math.min(1.05,drag.angle+(e.clientX-drag.x)*.009));
    render();
  };
  canvas.onlostpointercapture=()=>{drag=null;move(angle,selected)};
  select(0,false);
  new ResizeObserver(()=>{
    const width=Math.round(canvas.clientWidth*Math.min(devicePixelRatio,2));
    if(!width)return;
    canvas.width=width;canvas.height=Math.round(width*376/560);
    render();
  }).observe(canvas);
})();
