(() => {
  const article=document.querySelector('.manual article');
  if(!article)return;
  const headings=[...article.querySelectorAll('h2')];
  const chapters=document.querySelector('#chapters');
  const details=chapters.querySelector('details');
  const compact=matchMedia('(max-width:920px)');
  details.open=!compact.matches;
  compact.addEventListener('change',()=>details.open=!compact.matches);
  const links=headings.map((section,i)=>{
    section.id ||= 'seccion-'+(i+1);
    const link=document.createElement('a');
    link.href='#'+section.id;
    link.dataset.n=String(i+1).padStart(2,'0');
    const title=section.cloneNode(true);
    title.querySelector('.step-num')?.remove();
    link.textContent=title.textContent.trim();
    link.addEventListener('click',()=>{if(compact.matches)details.open=false});
    chapters.querySelector('nav').append(link);
    return link;
  });
  chapters.hidden=!headings.length;
  for(const pre of article.querySelectorAll('pre')){
    const block=document.createElement('div'),bar=document.createElement('div');
    const title=document.createElement('span');
    const code=pre.querySelector('code');
    const type=(code?.className+' '+pre.parentElement.className).match(/language-([\w-]+)/)?.[1];
    const text=code?.textContent||'';
    const formats={bash:'Bash',ini:'systemd',text:'Consola',properties:'server.properties'};
    title.textContent=formats[type]||(/^\s*(sudo|lsblk|# .*\n(?:sudo|lsblk)|systemctl)/.test(text)?'Terminal':'Código');
    block.className='snippet';
    bar.className='toolbar';
    pre.before(block);
    bar.append(title);
    const button=pre.querySelector('.copy-btn');
    if(button)bar.append(button);
    block.append(bar,pre);
  }
  const progress=document.querySelector('#read-progress');
  const count=chapters.querySelector('summary span');
  let scheduled=false;
  function update(){
    scheduled=false;
    const limit=document.documentElement.scrollHeight-innerHeight;
    const ratio=limit>0?Math.max(0,Math.min(1,scrollY/limit)):1;
    progress.style.transform='scaleX('+ratio+')';
    let current=0;
    headings.forEach((el,i)=>{if(el.getBoundingClientRect().top<=innerHeight*.32||ratio>=.999)current=i});
    links.forEach((link,i)=>{
      if(i===current)link.setAttribute('aria-current','location');
      else link.removeAttribute('aria-current');
    });
    count.textContent=(current+1)+' / '+links.length;
  }
  function schedule(){if(!scheduled){scheduled=true;requestAnimationFrame(update)}}
  addEventListener('scroll',schedule,{passive:true});
  addEventListener('resize',schedule);
  update();
})();
