(() => {
  const canvas = document.querySelector('#stage canvas');
  const rotate = document.querySelector('#rotate');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const names = ['DNS','VPN','CORE','NAS'];
  const figure=canvas.closest('figure'),toggle=document.querySelector('#console-toggle');
  const terminal=document.createElement('div');
  terminal.id='terminal';
  terminal.hidden=true;
  terminal.innerHTML='<div class="title"><span>DEBIAN 13 / KVM</span><span></span></div><div class="out" role="log" aria-live="polite"></div><form><label for="command"></label><input id="command" autocomplete="off" autocapitalize="off" spellcheck="false" maxlength="96" enterkeyhint="send"><button aria-label="Enter">↵</button></form><div class="suggestions"></div>';
  figure.querySelector('.panel').append(terminal);
  const input=terminal.querySelector('input'), log=terminal.querySelector('.out');
  const english=()=>document.documentElement.lang==='en';
  const tr=(es,en)=>english()?en:es;
  const host=()=> 'debian-'+names[node].toLowerCase();
  const commands=[
    ['resolvectl status','getent hosts example.test'],
    ['wg show','ip addr show wg0'],
    ['systemctl status ssh','apt policy'],
    ['systemctl status smbd','ls /srv']
  ];
  const output=[
    ['Link 2 (ens3)\n  Current Scopes: DNS\n  DNS Servers: 192.0.2.53','192.0.2.42   example.test'],
    ['interface: wg0\n  listening port: 51820\npeer: demo\n  allowed ips: 10.8.0.2/32','3: wg0: <POINTOPOINT,UP>\n  inet 10.8.0.1/24 scope global wg0'],
    ['● ssh.service — OpenSSH server\n  Active: active (running)','500 https://deb.debian.org/debian trixie/main amd64 Packages'],
    ['● smbd.service — Samba SMB Daemon\n  Active: active (running)','samba/   compartido/']
  ];
  let node=0,opened=false,deploy=on=>{terminal.hidden=!on};
  const sessions=names.map(()=>[]);
  function prompt(){return 'anghelo@'+host()+':~$'}
  // Simulated guest inventory. No device information is read from the visitor.
  const machines=[
    ['AMD EPYC 9554',8,16,1.84,80,12,18],
    ['Intel Xeon Platinum 8480+',16,32,3.21,120,21,31],
    ['AMD EPYC 9654',32,64,8.68,256,43,47],
    ['AMD EPYC 9754',24,128,26.73,8192,2351,64]
  ];
  const boot=Date.now();
  const swirl=[
    '    .----.   ',
    '  /´     `-. ',
    ' /   .--.   |',
    '|   /    |  |',
    '|  |   .´  / ',
    '|   \\  `--´  ',
    ' \\   `-._    ',
    '  `-.        ',
    '     `--.    ',
    ''
  ];
  function fastfetch(){
    const [cpu,cores,ram,used,size,taken,days]=machines[node];
    const mins=days*1440+167+node*83+Math.floor((Date.now()-boot)/60000);
    const user='anghelo@'+host();
    if(figure.clientWidth<420)return [
      user,'─'.repeat(user.length),
      'OS: Debian 13 x86_64','Host: KVM / QEMU',
      'Kernel: 6.12.41-amd64',
      'Uptime: '+Math.floor(mins/1440)+'d '+Math.floor(mins%1440/60)+'h '+mins%60+'m',
      'Shell: bash 5.2',
      'CPU: '+cpu.replace('Intel Xeon Platinum','Xeon')+' ('+cores+')',
      'Memory: '+used.toFixed(1)+' / '+ram+' GiB',
      'Disk: '+taken+' / '+size+' GiB','palette'
    ].join('\n');
    return [
      user,'─'.repeat(user.length),
      'OS: Debian GNU/Linux 13 (trixie) x86_64',
      'Host: KVM / QEMU (Q35)',
      'Kernel: Linux 6.12.41+deb13-amd64',
      'Uptime: '+Math.floor(mins/1440)+' days, '+Math.floor(mins%1440/60)+' hours, '+mins%60+' mins',
      'Shell: bash 5.2',
      'CPU: '+cpu+' ('+cores+' vCPU)',
      'Memory: '+used.toFixed(2)+' GiB / '+ram+' GiB ('+Math.round(100*used/ram)+'%)',
      'Disk (/): '+taken+' GiB / '+size+' GiB · ext4',
      'palette'
    ].join('\n');
  }
  let pending;
  function renderEntry([cmd,result],animate){
    const fetchMode=cmd==='fastfetch'||cmd==='refresh';
    const line=document.createElement('b');
    line.textContent=prompt()+' '+cmd+'\n';
    const block=document.createElement('div');
    if(fetchMode)block.className='fetch';
    log.append(line,block);
    const rows=result.split('\n');
    let i=0;
    function next(){
      const text=rows[i];
      const row=document.createElement('div');
      if(fetchMode){
        const mark=document.createElement('span');
        mark.className='swirl';
        mark.setAttribute('aria-hidden','true');
        mark.textContent=swirl[i]||'';
        const value=document.createElement('span');
        if(text==='palette'){
          value.className='palette';
          for(const color of ['#596371','#ff6179','#b8ed72','#ffd479','#79acff','#dba4ff','#7fdfdb','#eff3f6']){
            const chip=document.createElement('i');
            chip.style.background=color;
            value.append(chip);
          }
        }else{
          const split=i<2?text.length:text.indexOf(':')+1;
          const key=document.createElement('strong');
          key.textContent=text.slice(0,split);
          value.append(key,document.createTextNode(text.slice(split)));
        }
        row.append(mark,value);
      }else row.textContent=text;
      block.append(row);
      i++;
    }
    if(!animate||reduced.matches||rows.length===1){
      while(i<rows.length)next();
      return;
    }
    log.setAttribute('aria-busy','true');
    function tick(){
      const follow=log.scrollHeight-log.clientHeight-log.scrollTop<8;
      next();
      if(follow)log.scrollTop=log.scrollHeight;
      if(i<rows.length)pending=setTimeout(tick,fetchMode?112:85);
      else log.removeAttribute('aria-busy');
    }
    tick();
  }
  function refresh(animate=false){
    clearTimeout(pending);
    log.removeAttribute('aria-busy');
    toggle.textContent=opened?tr('Cerrar consola','Close console'):tr('Consola KVM','KVM console');
    terminal.querySelector('.title span:last-child').textContent=tr('SIMULACIÓN','SIMULATION');
    terminal.querySelector('label').textContent=prompt();
    log.replaceChildren();
    if(!sessions[node].length&&!sessions[node].cleared)log.textContent=tr('Prueba un comando o escribe help.','Try a command or type help.');
    const history=sessions[node];
    history.forEach((entry,i)=>renderEntry(entry,animate===true&&i===history.length-1));
    log.scrollTop=log.scrollHeight;
    const options=terminal.querySelector('.suggestions');
    options.replaceChildren();
    for(const cmd of [commands[node][0],'fastfetch','help','clear']){
      const button=document.createElement('button');button.textContent=cmd;
      button.onclick=()=>run(cmd);options.append(button);
    }
  }
  function run(raw){
    const cmd=raw.toLowerCase().trim().replace(/\s+/g,' ');
    input.value='';
    if(!cmd)return;
    if(cmd==='exit'){toggle.click();return}
    const history=sessions[node];
    if(cmd==='clear'){history.length=0;history.cleared=true}
    else{
      const basic=new Map([
        ['whoami','anghelo'],['hostname',host()],['pwd','/home/anghelo'],
        ['ls','labs/  projects/'],
        ['about',tr('Jaren Bailon · Administración de servidores Linux','Jaren Bailon · Linux server administration')],
        ['labs',Array.from(document.querySelectorAll('.entry h3'),el=>el.textContent).join('\n')],
        ['projects','nobusy · nosleep · nodirt · nostray'],
        ['skills','Linux · Python · Bash · Git · Rust ('+tr('aprendiendo','learning')+')'],
        ['help',commands[node].join('  /  ')+'\nwhoami  hostname  pwd  ls  fastfetch  refresh\nabout  labs  projects  skills  clear  exit']
      ]);
      const result=(cmd==='fastfetch'||cmd==='refresh')?fastfetch():output[node][commands[node].indexOf(cmd)]??basic.get(cmd)??tr('Comando no disponible. Prueba help.','Unavailable command. Try help.');
      history.push([cmd,result]);if(history.length>30)history.shift();
    }
    refresh(true);
  }
  terminal.querySelector('form').onsubmit=e=>{e.preventDefault();run(input.value)};
  toggle.onclick=()=>{
    opened=!opened;
    figure.classList.toggle('online',opened);
    toggle.setAttribute('aria-expanded',String(opened));
    terminal.hidden=true;
    input.value='';
    refresh();deploy(opened);
    if(!opened)toggle.focus({preventScroll:true});
  };
  figure.addEventListener('keydown',e=>{if(e.key==='Escape'&&opened)toggle.click()});
  window.addEventListener('portfolio-lang',refresh);
  refresh();
  const urls = names.map((_,i)=>document.querySelector('.entry[href*="lab-00'+(i+1)+'-"]')?.href);
  let select = () => {};
  const h = React.createElement;
  function RackControls(){
    const [active,set] = React.useState(0);
    const [lang,translate] = React.useState(document.documentElement.lang);
    React.useEffect(()=>{
      const sync = ()=>translate(document.documentElement.lang);
      window.addEventListener('portfolio-lang',sync);
      return ()=>window.removeEventListener('portfolio-lang',sync);
    },[]);
    return h(React.Fragment,null,...names.map((name,index)=>h('button',{
      key:name,'data-node':index,'aria-pressed':active===index,
      onClick(){set(index);node=index;input.value="";refresh();select(index)}
    },name)),h('a',{href:urls[active]||'#labs','data-lab':active},lang==='en'?'Read lab ↗':'Abrir lab ↗'));
  }
  ReactDOM.createRoot(document.querySelector('#rack-nav')).render(h(RackControls));
  const T=window.THREE;
  let renderer;
  try {
    renderer=new T.WebGLRenderer({canvas,alpha:true,antialias:true,powerPreference:'low-power'});
  } catch {
    canvas.hidden=true;
    rotate.hidden=true;
    document.querySelector('.hint').hidden=true;
    const img=new Image();
    img.alt='Linux homelab';
    img.src=document.querySelector('#stage').dataset.poster || '/assets/rack-preview.webp';
    img.style.width='100%';
    document.querySelector('#stage').append(img);
    return;
  }
  const scene=new T.Scene(), camera=new T.OrthographicCamera(-4,4,3.07,-3.07,.1,70);
  camera.position.set(0,5.5,13);
  camera.lookAt(0,0,0);
  const group=parent=>{const g=new T.Group();parent.add(g);return g};
  const rack=group(scene), trays=[], rotors=[];
  const mat=(color,shine=24)=>new T.MeshPhongMaterial({color,shininess:shine,specular:0x393e43});
  const steel=mat(0x5c646a),dark=mat(0x1f2427),black=mat(0x090c10),silver=mat(0xabb5bc);
  const light=new T.MeshBasicMaterial({color:0xc0fa68});
  const green=mat(0x93cf36),white=mat(0xe8eddf);
  const boxGeo=new T.BoxGeometry(),disc=new T.CylinderGeometry(1,1,1,24);
  function place(parent,geo,material,x,y,z){
    const m=new T.Mesh(geo,material);m.position.set(x,y,z);parent.add(m);return m;
  }
  function box(parent,m,x,y,z,w,h,d){
    const obj=place(parent,boxGeo,m,x,y,z);obj.scale.set(w,h,d);return obj;
  }
  function round(parent,m,x,y,z,r,depth){
    const obj=place(parent,disc,m,x,y,z);obj.scale.set(r,depth,r);obj.rotation.x=Math.PI/2;return obj;
  }
  function texture(w,h,draw){
    const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'));
    const map=new T.CanvasTexture(c);map.anisotropy=4;return map;
  }
  const vent=new T.MeshPhongMaterial({map:texture(512,256,c=>{
    c.fillStyle='#444c52';c.fillRect(0,0,512,256);c.fillStyle='#090c0f';
    for(let j=0;j<26;j++)for(let i=0;i<43;i++){
      c.beginPath();c.arc(12*i+6*(j%2),j*10,4.9,0,7);c.fill();
    }
  })});
  const label=(parent,s,x,y,z,w,height)=>{
    const map=texture(384,96,c=>{
      c.fillStyle='#101414';c.fillRect(0,0,384,96);c.fillStyle='#c0fa68';
      c.font='bold 58px monospace';c.textAlign='center';c.fillText(s,192,68);
    });
    place(parent,new T.PlaneGeometry(w,height),new T.MeshBasicMaterial({map}),x,y,z);
  };
  function wire(parent,points,material,r){
    const curve=new T.CatmullRomCurve3(points.map(p=>new T.Vector3(...p)));
    place(parent,new T.TubeGeometry(curve,36,r,8,false),material,0,0,0);
  }
  // Local +Z faces the viewer at the back. The whole assembly travels with its tray.
  const contact=mat(0xc29b52),usb=mat(0x2070a6),rubber=mat(0x15181a,6);
  function rearPanel(tray,index,cable){
    const panel=group(tray);
    panel.rotation.y=Math.PI;
    panel.position.z=-1.34;
    box(panel,dark,0,0,.025,3.8,.62,.06);
    box(panel,steel,0,0,.064,3.65,.52,.03);
    // Power supply with IEC inlet and perforated exhaust.
    box(panel,black,-1.24,0,.09,1.1,.47,.04);
    box(panel,vent,-1.46,0,.122,.51,.38,.03);
    box(panel,steel,-.96,0,.13,.43,.34,.05);
    box(panel,black,-.96,0,.16,.35,.265,.025);
    for(const j of [-1,0,1])box(panel,silver,-.96+j*.096,j===0 ? .05:-.036,.187,.032,.105,.036);
    // Molded power plug with a ribbed strain relief.
    box(panel,rubber,-.96,0,.283,.326,.252,.24);
    box(panel,dark,-.96,0,.397,.282,.207,.06);
    round(panel,rubber,-.96,0,.471,.087,.132);
    for(let k=0;k<3;k++)round(panel,steel,-.96,0,.434+k*.036,.091-k*.006,.012);
    box(panel,light,-1.15,.183,.145,.062,.025,.025);
    // Stacked USB ports and a recessed serial connector.
    box(panel,black,-.055,0,.092,1.15,.45,.035);
    for(const y of [-.094,.094]){
      box(panel,silver,-.437,y,.121,.29,.14,.04);
      box(panel,black,-.437,y,.146,.25,.107,.025);
      box(panel,usb,-.437,y+.017,.166,.216,.037,.022);
    }
    box(panel,silver,.106,0,.12,.478,.25,.04);
    box(panel,black,.106,0,.15,.415,.194,.04);
    for(const j of [-1,1])round(panel,silver,.106+j*.315,0,.16,.048,.09);
    for(let j=0;j<9;j++)round(panel,contact,.106+(j%5)*.069-(j<5 ? .138:.1035),j<5 ? .042:-.042,.187,.015,.036);
    // Twin Ethernet jacks, one patched and one open.
    box(panel,black,.982,0,.1,.84,.45,.052);
    for(const center of [.824,1.18]){
      box(panel,silver,center,0,.148,.329,.31,.057);
      box(panel,black,center,0,.18,.269,.231,.025);
      box(panel,black,center,-.12,.187,.115,.055,.022);
      for(let j=0;j<8;j++)box(panel,contact,center+(j-3.5)*.028,.068,.197,.015,.054,.013);
      for(const j of [-1,1])box(panel,j===1&&center>1?light:steel,center+j*.091,.177,.16,.082,.028,.025);
    }
    box(panel,black,1.592,0,.1,.33,.45,.05);
    box(panel,vent,1.592,0,.135,.27,.35,.036);
    box(panel,cable,1.18,0,.27,.216,.17,.171);
    box(panel,black,1.18,-.095,.29,.117,.04,.155);
    round(panel,cable,1.18,0,.401,.081,.14);
    for(let n=0;n<3;n++)round(panel,rubber,1.18,0,.37+n*.039,.084,.016);
    label(panel,names[index],.11,-.187,.132,.39,.09);
    for(const x of [-1.84,1.84])round(panel,silver,x,0,.099,.038,.06);
    // Group repeated fittings by geometry and material to keep draw calls low.
    const batches=new Map();
    for(const m of [...panel.children]){
      if(m.geometry!==boxGeo && m.geometry!==disc)continue;
      const key=m.geometry.id+':'+m.material.id;
      if(!batches.has(key))batches.set(key,[]);
      batches.get(key).push(m);
    }
    for(const list of batches.values()){
      if(list.length<2)continue;
      const mesh=new T.InstancedMesh(list[0].geometry,list[0].material,list.length);
      list.forEach((m,j)=>{m.updateMatrix();mesh.setMatrixAt(j,m.matrix);panel.remove(m)});
      panel.add(mesh);
    }
  }
  // Footing, corner rails and vented top.
  box(rack,black,0,-1.86,0,4.6,.2,3.25);
  box(rack,light,0,-1.76,0,4.53,.035,3.17);
  box(rack,dark,0,-1.68,0,4.56,.13,3.21);
  for(const x of [-2.04,2.04])for(const z of [-1.35,1.35]){
    box(rack,steel,x,0,z,.18,3.34,.18);
    box(rack,black,x,0,z+.095,.09,3.23,.012);
    for(let j=-6;j<=6;j++)box(rack,steel,x,j*.25,z+.11,.05,.073,.02);
  }
  box(rack,dark,0,1.67,0,4.36,.16,3.03);
  box(rack,steel,0,1.76,0,4.32,.04,2.99);
  box(rack,black,0,1.79,0,4.02,.035,2.7);
  box(rack,vent,0,1.81,0,3.91,.018,2.58);
  for(const x of [-.94,.94]){
    const fan=group(rack);fan.position.set(x,1.83,0);fan.rotation.x=-Math.PI/2;
    round(fan,black,0,0,0,.84,.04);
    const rotor=group(fan); rotors.push(rotor);
    for(let j=0;j<9;j++){
      const g=group(rotor);g.rotation.z=j*Math.PI*2/9;
      const blade=round(g,steel,.42,0,.04,.32,.022);blade.scale.z=.126;blade.rotation.y=.31;
    }
    round(fan,dark,0,0,.074,.24,.08);
    for(const radius of [.3,.45,.6,.75,.81])place(fan,new T.TorusGeometry(radius,.014,6,44),radius===.81?light:dark,0,0,.122);
    for(let j=0;j<2;j++)box(fan,black,0,0,.13,.037,1.6,.03).rotation.z=.78+1.57*j;
    round(fan,light,0,0,.156,.084,.022);
    for(const dx of [-.745,.745])for(const dy of [-.745,.745]){
      round(fan,rubber,dx,dy,.028,.065,.038);
      round(fan,silver,dx,dy,.058,.042,.027);
      box(fan,black,dx,dy,.075,.052,.012,.009).rotation.z=.7;
    }
    // Two leads leave each shroud and run along the rear edge, clear of the blades.
    const z=x<0?-1.19:-.99;
    box(rack,rubber,x,1.87,-.865,.19,.105,.124);
    for(const offset of [-.032,.032]){
      wire(rack,[[x+offset,1.87,-.88],[x+offset,1.87,z+.065],
        [x+.18+offset,1.87,z+offset],[1.68,1.87,z+offset],[1.965,1.86,z+offset]],
        offset>0?dark:rubber,.026);
    }
    box(rack,steel,1.67,1.868,z,.059,.087,.168);
  }
  for(let i=0;i<4;i++){
    const tray=group(rack);trays.push(tray);tray.position.y=1.12-i*.74;
    box(tray,steel,0,0,0,3.8,.655,2.68);
    box(tray,dark,0,0,1.36,3.82,.64,.105);
    box(tray,vent,.33,0,1.423,2.87,.5,.024);
    box(tray,black,-1.39,0,1.44,.84,.5,.065);
    label(tray,names[i],-1.39,.04,1.482,.71,.233);
    box(tray,light,-1.4,-.15,1.49,.49,.018,.02);
    for(const x of [-1.83,1.83]){
      round(tray,silver,x,.21,1.433,.043,.042);
      round(tray,silver,x,-.21,1.433,.043,.042);
    }
    for(let j=0;j<6;j++){
      const x=-.78+j*.307;
      box(tray,steel,x,0,1.46,.27,.265,.06);
      box(tray,black,x,0,1.495,.213,.19,.02);
      box(tray,j%3===i%3?light:steel,x,.192,1.47,.09,.027,.042);
    }
    for(let j=0;j<3;j++){
      box(tray,black,1.015+j*.22,0,1.46,.165,.45,.11);
      box(tray,steel,1.015+j*.22,.02,1.53,.11,.26,.03);
      box(tray,light,1.015+j*.22,-.16,1.53,.07,.032,.04);
    }
    round(tray,light,1.68,0,1.46,.058,.048);
    for(const sign of [-1,1]){
      box(tray,vent,sign*1.911,0,0,.02,.5,2.38);
      box(tray,black,sign*1.93,0,-.77,.02,.52,.13);
    }
    const x=-.78+i*.307, cable=i%2?white:green;
    rearPanel(tray,i,cable);
    box(tray,cable,x,0,1.61,.17,.145,.24);
    round(tray,rubber,x,0,1.748,.069,.084);
    wire(tray,[[x,0,1.76],[x,-.08,1.97],[x-.42,-.32,2.13],[-2.14,-.34,1.99],
      [-2.58,-.16,1.24],[-2.53,0,-1.44],[-2.33,0,-2.09],[-1.81,0,-2.19],
      [-1.29,0,-2.09],[-1.18,0,-1.94],[-1.18,0,-1.79]],cable,.046);
  }
  // Sleeved loom with strain reliefs, retaining clips and a bottom connector.
  box(rack,rubber,2.022,1.845,-1.095,.294,.145,.477);
  box(rack,steel,2.13,1.83,-1.095,.067,.154,.47);
  box(rack,rubber,2.19,-1.55,-.486,.191,.214,.52);
  for(let i=0;i<4;i++){
    const z=i*.102-.153;
    wire(rack,[[2.14,1.84,-1.095+z],[2.36,1.78,-1.095+z],[2.475,1.53,-1.045+z],
      [2.475,.94,-.87+z],[2.475,.02,-.676+z],[2.475,-.96,-.486+z],
      [2.408,-1.408,-.486+z],[2.228,-1.55,-.486+z]],i===1?green:rubber,.047);
  }
  for(const [y,z] of [[.94,-.87],[.02,-.676],[-.96,-.486]]){
    box(rack,dark,2.32,y,z,.466,.099,.49);
    box(rack,steel,2.555,y,z,.03,.11,.49);
    for(const dz of [-.174,.174])box(rack,black,2.574,y,z+dz,.018,.048,.055);
  }
  // Rear power strip. Each cable has a fixed lower plug and a sliding upper plug.
  const jacket=mat(0x343940,14);
  box(rack,dark,1.22,-1.725,-1.728,2.05,.398,.26);
  box(rack,black,1.22,-1.725,-1.87,1.979,.332,.047);
  const cords=trays.map((tray,i)=>{
    const x=2.02-i*.337, y=tray.position.y;
    box(rack,steel,x,-1.725,-1.906,.296,.266,.043);
    box(rack,rubber,x,-1.725,-1.982,.234,.21,.137);
    round(rack,jacket,x,-1.725,-2.071,.082,.103);
    const bend=travel=>{
      const curve=new T.CatmullRomCurve3([
        [.96,y,-1.86+travel],[.96,y,-2.045+travel*.82],
        [1.01,y-.033,-2.205+travel*.24],
        [x,y-.198,-2.36],[x,-1.543,-2.36],
        [x,-1.69,-2.284],[x,-1.725,-2.108]
      ].map(p=>new T.Vector3(...p)));
      return new T.TubeGeometry(curve,48,.055,10,false);
    };
    // Interpolate the two poses without allocating geometry while dragging.
    const geometry=bend(0), extended=bend(.5);
    for(const attr of ['position','normal'])geometry.morphAttributes[attr]=[extended.attributes[attr]];
    const cord=place(rack,geometry,jacket,0,0,0);
    cord.material=jacket.clone();
    cord.material.morphTargets=true;
    cord.material.morphNormals=true;
    return cord;
  });
  box(rack,light,.739,-1.723,-1.918,.065,.15,.036);
  round(rack,steel,.466,-1.72,-1.915,.13,.074);
  round(rack,rubber,.466,-1.72,-2.003,.099,.164);
  wire(rack,[[.466,-1.72,-2.06],[.466,-1.72,-2.27],[.29,-1.72,-2.46],
    [-.02,-1.749,-2.53],[-.138,-1.84,-2.54],[-.138,-1.96,-2.54]],jacket,.073);
  for(const [material,radius,y] of [[steel,.245,-1.965],[black,.193,-1.936],[rubber,.129,-1.911]]){
    const collar=round(rack,material,-.138,y,-2.54,radius,.04);
    collar.rotation.x=0;
  }
  scene.add(new T.HemisphereLight(0xf5faff,0x969ba4,1.12));
  for(const [x,y,z,col,power] of [[3,7,5,0xffffff,.87],[-5,3,-4,0xccff76,1.4],[5,1,-4,0xc4defe,.61]]){
    const l=new T.DirectionalLight(col,power);l.position.set(x,y,z);scene.add(l);
  }
  // Sliding drawer and hinged screen, both articulated around the rear rail.
  const drawer=group(rack), lid=group(drawer);
  box(drawer,steel,0,0,1.22,4.14,.095,2.48);
  box(drawer,black,0,.055,1.22,4.01,.035,2.38);
  box(drawer,dark,0,0,2.46,4.19,.17,.09);
  box(drawer,silver,0,0,2.53,1.1,.057,.062);
  box(drawer,light,1.85,0,2.51,.11,.034,.015);
  const keyboard=texture(900,420,c=>{
    c.fillStyle='#252a31';c.fillRect(0,0,900,420);
    ['1234567890-=', 'QWERTYUIOP[]','ASDFGHJKL;','ZXCVBNM,./','    '].forEach((row,j)=>{
      const w=844/row.length;
      for(let i=0;i<row.length;i++){
        c.fillStyle='#090c10';c.fillRect(28+w*i,20+j*52,w-6,46);
        c.fillStyle='#d9dfe5';c.font='20px monospace';c.fillText(row[i],39+w*i,50+j*52);
      }
    });
    c.fillStyle='#535960';c.fillRect(310,292,280,114);
    c.fillStyle='#171e24';c.fillRect(314,296,272,106);
  });
  place(drawer,new T.PlaneGeometry(3.85,2.21),new T.MeshBasicMaterial({map:keyboard}),0,.084,1.23).rotation.x=-Math.PI/2;
  lid.position.y=.15;
  box(lid,dark,0,1.2,0,4.09,2.4,.088);
  box(lid,black,0,1.2,.05,3.97,2.29,.023);
  label(lid,'KVM',0,1.2,.07,.91,.24);
  for(const x of [-1.61,1.61]){
    box(drawer,steel,x,.126,0,.46,.16,.18);
    box(drawer,dark,x,-.06,-1.2,.136,.085,2.48);
  }
  let progress=0;
  const clamp=v=>Math.min(1,Math.max(0,v));
  const smooth=v=>{const t=clamp(v);return t*t*(3-2*t)};
  function pose(){
    const slide=smooth(progress/.58), fold=smooth((progress-.42)/.4), focus=smooth((progress-.62)/.38);
    drawer.position.set(0,-1.876,-.92+slide*4.45);
    drawer.visible=progress>.01;
    lid.rotation.x=Math.PI/2-fold*(Math.PI/2+.4);
    const wide=Math.sin(Math.PI*progress);
    camera.zoom=1-.33*wide+.77*focus;
    camera.updateProjectionMatrix();
    rack.position.y=.99*wide+2.29*focus;
  }
  let spin=-.57,active=0,frame,drag;
  const depths=[.5,0,0,0];
  function draw(){
    pose();rack.rotation.y=spin;
    trays.forEach((t,i)=>{
      t.position.z=depths[i];
      cords[i].morphTargetInfluences[0]=depths[i]*2;
    });
    renderer.render(scene,camera);
  }
  function animate(target){
    cancelAnimationFrame(frame);
    const start=performance.now(),from=spin,old=depths.slice();
    function tick(now){
      const t=reduced.matches?1:Math.min(1,(now-start)/620);
      const f=t*t*(3-2*t);
      rotors.forEach(r=>r.rotation.z=f*Math.PI*2);
      spin=from+(target-from)*f;
      depths.forEach((v,i)=>depths[i]=old[i]+((i===active ? .5 : 0)-old[i])*f);
      draw();
      if(t<1)frame=requestAnimationFrame(tick);
    }
    frame=requestAnimationFrame(tick);
  }
  deploy=on=>{
    cancelAnimationFrame(frame);
    drag=null;
    const start=performance.now(), initial=progress, yaw=spin%(Math.PI*2);
    const origin=yaw>Math.PI?yaw-Math.PI*2:yaw< -Math.PI?yaw+Math.PI*2:yaw;
    const old=depths.slice();
    function motion(now){
      const t=reduced.matches?1:clamp((now-start)/1150);
      progress=initial+(Number(on)-initial)*t;
      spin=origin+(on?-origin:[-.57,.36,-.26,.58][active]-origin)*smooth(on?t*2:(t-.48)*2);
      depths.forEach((v,i)=>depths[i]=old[i]+((!on&&i===active ? .5:0)-old[i])*smooth(t));
      draw();
      if(t<1)frame=requestAnimationFrame(motion);
      else if(on){
        terminal.hidden=false;log.scrollTop=log.scrollHeight;
        if(matchMedia('(pointer:fine)').matches)input.focus({preventScroll:true});
      }
    }
    frame=requestAnimationFrame(motion);
  };
  select=i=>{active=i;if(opened)return;if(progress){deploy(false);return}animate([-.57,.36,-.26,.58][i])};
  rotate.onclick=()=>!progress&&animate(spin+Math.PI/2);
  canvas.onpointerdown=e=>{
    if(progress||opened)return;
    cancelAnimationFrame(frame);canvas.setPointerCapture(e.pointerId);drag={x:e.clientX,spin};
  };
  canvas.onpointermove=e=>{
    if(!drag)return;
    spin=drag.spin+(e.clientX-drag.x)*.012;
    cancelAnimationFrame(frame);frame=requestAnimationFrame(draw);
  };
  canvas.onlostpointercapture=()=>{if(!drag)return;drag=null;animate(spin)};
  new ResizeObserver(()=>{
    const w=canvas.clientWidth;
    if(!w)return;
    renderer.setPixelRatio(Math.min(devicePixelRatio,1.65));
    renderer.setSize(w,w*460/600,false);
    draw();
  }).observe(canvas);
  if(!reduced.matches){spin=-.95;depths[0]=0;animate(-.57)}
  canvas.addEventListener('webglcontextrestored',draw);
})();
