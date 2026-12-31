// Byte Run — the little desktop from the opening scene, after hours.
(() => {
  'use strict';
  const root = document.querySelector('#arcade');
  const find = q => root.querySelector(q);
  const screen = find('.runScreen'), canvas = find('canvas'), ctx = canvas.getContext('2d');
  const pauseButton = find('.runPause'), scoreText = find('#runScore'), bestText = find('#runBest');
  const message = find('.runMessage'), action = find('.runAction span'), status = find('.runStatus');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const H = 120, floor = 101, ink = '#211829', light = '#fff7d7';
  const { round, sin, cos, max, min, PI } = Math;
  const box = (c, x, y, w, h, color) => {
    c.fillStyle = color;
    c.fillRect(round(x), round(y), w, h);
  };
  const dot = (x, y, w, h, color) => box(ctx, x, y, w, h, color);
  const sheet = (w, h) => {
    const layer = document.createElement('canvas');
    layer.width = w;
    layer.height = h;
    return layer.getContext('2d');
  };
  let W, heroX, sky, hills, skyline, street;
  let mode = 'ready', seen = false, frame = 0, last = 0;
  let age = 0, clock = 0, distance = 0, height = 0, velocity = 0, buffer = 0;
  let score = 0, best = 0, previousBest = 0, nextBug = 0, stride = 0;
  let bugs = [], coins = [], particles = [];
  // Keep old time-based records separate from coin-only scores.
  const saveKey = 'surya.byte-run.bestCoins';
  try { best = Number(localStorage.getItem(saveKey)) || 0; } catch {}
  const digits = n => String(n).padStart(4, '0');
  bestText.textContent = digits(best);

  // Prepaint the sunset and seamless parallax strips only when the field resizes.
  function landscape() {
    let seed = 63;
    const random = n => {
      seed = (1664525 * seed + 1013904223) >>> 0;
      return Math.floor(n * seed / 4294967296);
    };
    const back = sheet(W, H);
    const skyColors = ['#7164bc','#b176ba','#e58097','#ff9773','#ffb45d','#ffdf8b','#fff1aa'];
    for (let y = 0; y < floor; y++) {
      const p = min(5.98, y / 12);
      const i = Math.floor(p);
      const rgb = [1,3,5].map(k => {
        const a = parseInt(skyColors[i].slice(k,k+2),16);
        const b = parseInt(skyColors[i+1].slice(k,k+2),16);
        return round(a + (b-a) * (p-i));
      });
      box(back, 0, y, W, 1, 'rgb(' + rgb.join(',') + ')');
    }
    const sunX = round(W * (W < 228 ? .806 : .742));
    const glow = back.createRadialGradient(sunX,42,11,sunX,42,57);
    glow.addColorStop(0,'#fff282ae');
    glow.addColorStop(1,'#ffb83a00');
    back.fillStyle = glow;
    back.fillRect(0, 0, W, 83);
    for (let y = -21; y <= 21; y++) {
      const r = round(Math.sqrt(441-y*y));
      if (y < 6 || (y % 5 !== 0 && (y < 14 || y % 5 !== 1)))
        box(back, sunX-r, 42+y, 2*r+1, 1, y<5?'#fffbc4':'#ffe687');
    }
    for (let i=0; i<W/9; i++) {
      const x=random(W),y=random(22)+2;
      box(back,x,y,1,1,'#fff6d699');
      if (i%9===0) {
        box(back,x-1,y,3,1,'#ffffea99');
        box(back,x,y-1,1,3,'#ffffea99');
      }
    }
    for (let i=0; i<W/17; i++) {
      const x=random(W+24)-20, y=9+random(46);
      if (Math.abs(sunX-x)<34 && y>19 && y<47) continue;
      const color=y<26?'#ffb4ad77':'#ffe5a68a';
      const w=7+random(25);
      box(back,x,y,w,1,color);
      box(back,x+4,y-1,round(w*.53),1,color);
      if(i%2) box(back,x+8,y-2,round(w*.23),1,color);
      box(back,x-6,y+2,random(11)+2,1,color);
    }
    sky = back.canvas;

    const span = max(W+32, 528);
    function mountains(base, amplitude, tint, rim, phase) {
      const layer = sheet(span,H);
      let prev=base;
      for(let x=0; x<span; x++) {
        const a = x * 2*PI/span;
        const elevation = .57*sin(4*a+phase)+.28*sin(9*a+phase*3)+.13*sin(23*a)+.06*sin(47*a);
        const y=round(base+elevation*amplitude+random(2));
        box(layer,x,y,1,floor-y,tint);
        if(y<prev)box(layer,x,y,1,1+random(3),rim);
        prev=y;
      }
      return layer.canvas;
    }
    hills = [mountains(59,13,'#e48770','#ffb16d',1.75),mountains(69,16,'#b15b6c','#d87269',3)];
    const town = sheet(span,H);
    for(let x=-2; x<span;) {
      const w=5+random(13), y=69+random(18);
      const lit=['#ffae65','#f78866','#ca6770'];
      const shade = random(2) ? '#804561':'#8d4c63';
      box(town,x,y,w,floor-y,shade);
      box(town,x+2,y-2,random(w-3)+1,2,shade);
      if (random(4)===1) {
        box(town,x+3,y-9,1,9,shade);
        box(town,x+3,y-10,1,1,'#ffdc7b');
      }
      for(let j=y+2; j<94; j+=4) {
        for(let k=2; k<w-1; k+=3) if(random(4))
          box(town,x+k,j,random(2)+1,2,lit[random(3)]);
      }
      x+=w+random(3);
    }
    skyline=town.canvas;
    const near=sheet(span,H);
    const dark='#463053', mid='#533558';
    for (let x=0;x<span;) {
      const w=12+random(15),y=82+random(11);
      const color = random(2) ? dark:mid;
      box(near,x,y,w,floor-y,color);
      box(near,x+3,y-3,5+random(6),3,color);
      box(near,x,y,w,1,'#61385a');
      if(random(3)===0){
        box(near,x+4,y-9,1,9,color);
        box(near,x+1,y-8,7,1,color);
        box(near,x+2,y-6,5,1,color);
      }
      for(let j=y+3;j<99;j+=4)
        for(let k=2;k<w-2;k+=4) if(random(3))
          box(near,x+k,j,2,2,random(2) ? '#c5676a':'#f89b60');
      x+=w;
    }
    // Palms, street lights and overhead cables along the rooftop.
    for(let x=13; x<span-14; x+=86+random(50)) {
      const y=59+random(15), lean=random(2) ? 1:-1;
      for(let j=0;j<35;j++) box(near,x+lean*j*.13,y+j,2,1,dark);
      for(const side of [-1,1]) {
        for(let k=0;k<3;k++) {
          const reach= k===1?12:8;
          for(let j=0;j<reach;j++) {
            const yy=y-j*(1.65-k*.67)+j*j*.123;
            box(near,x+side*j,yy,1,j>2&&j%3?3:2,dark);
          }
        }
      }
    }
    for(let x=49;x<span-20;x+=122) {
      box(near,x,67,2,27,dark);
      box(near,x-3,69,8,1,dark);
      box(near,x-1,66,4,1,dark);
      for(let j=0;j<122;j++) {
        box(near,x+j,69+10*sin(PI*j/122),1,1,dark);
        box(near,x+j,71+12*sin(PI*j/122),1,1,dark);
      }
    }
    street=near.canvas;
  }
  function strip(image,shift) {
    const x = -round(shift % image.width);
    ctx.drawImage(image,x,0);
    if(x+image.width<W)ctx.drawImage(image,x+image.width,0);
  }
  function background() {
    ctx.drawImage(sky,0,0);
    for (let i=0;i<3;i++) {
      const x=round((W*.17+clock*4+i*8)%(W+24))-6, y=22+(i===1?0:5)+sin(clock*1.8+i);
      const flap=sin(clock*5+i)>.1?-1:1;
      dot(x,y,2,1,'#593559');
      dot(x-2,y+flap,2,1,'#593559');
      dot(x+2,y+flap,2,1,'#593559');
    }
    strip(hills[0],distance*.042);
    strip(hills[1],distance*.095);
    strip(skyline,distance*.17);
    strip(street,distance*.34);
    dot(0,floor,W,19,ink);
    dot(0,floor,W,1,'#ffe49b');
    dot(0,floor+1,W,2,'#da805d');
    dot(0,floor+4,W,1,'#684055');
    for(let x=-round(distance%28);x<W;x+=28) {
      dot(x,floor+1,1,4,ink);
      dot(x+2,floor+3,15,1,'#8a4c50');
      dot(x+13,floor+5,1,4,'#50334f');
      dot(x+4,floor+9,22,1,'#392840');
      dot(x+26,floor+8,1,1,'#392840');
      dot(x,floor+13,7,1,'#392840');
    }
    for(let x=6-round(distance%84);x<W;x+=84){
      dot(x,floor+8,6,1,'#ff6131');
      dot(x+9,floor+8,1,1,'#ffb15f');
    }
  }

  const palette = {
    '#':ink, w:light, g:'#d3bda0', s:'#977774', k:'#352a3e', o:'#ff6126', y:'#ffbf4a',
    r:'#df3230', d:'#932337', a:'#ff8c41'
  };
  function sprite(rows) {
    const c=sheet(rows[0].length,rows.length);
    rows.forEach((row,y)=>[...row].forEach((p,x)=>{
      if(palette[p])box(c,x,y,1,1,palette[p]);
    }));
    return c.canvas;
  }
  const monitor=sprite([
    '..#################..',
    '.#wwwwwwwwwwwwwwwww#.',
    '#gggwwwwwwwwwwwwwwww#',
    '#gggww#############w#',
    '#gsgw#kkkkkkkkkkkk#g#',
    '#gsgw#k###########sg#',
    '#gsgw#k###########sg#',
    '#gggw#k###########sg#',
    '#gggw#k###########sg#',
    '#gggw#k###########sg#',
    '#gggw#k###########sg#',
    '#gggw#k###########sg#',
    '#gsgw#k###########sg#',
    '#gsgw#k###########sg#',
    '#gsgw#k###########sg#',
    '#gsgwwsssssssssssswg#',
    '#gggwwwwwwwwwwwwwwwg#',
    '#sssgggggggggg##gorg#',
    '.###################.'
  ]);
  const bug=sprite([
    '..##..........##..',
    '...##........##...',
    '....##########....',
    '...#aaaaaoooor#...',
    '..#aoooooooorrd#..',
    '..#o##oooooo##d#..',
    '###o###oooo###d###',
    '..#o#ww####ww#d#..',
    '..#r#ww####ww#d#..',
    '###rr########dd###',
    '..#drrrrrrrrdd#...',
    '...###########....'
  ]);
  const gold=sprite([
    '...#####...',
    '.##wwyyy##.',
    '.#wyyyaay#.',
    '#wyyaaayyo#',
    '#wyyawayyo#',
    '#wyyawayyo#',
    '#yyyawayyo#',
    '#yyyawayyo#',
    '#oyyaaayyo#',
    '.oyyyyyyo#.',
    '.##ooooo##.',
    '...#####...'
  ]);
  function runner() {
    const moving=mode==='running' || mode==='paused';
    const airborne=height>0;
    const step=sin(distance*.19);
    const foot=round(floor-height);
    const bounce=airborne ? 0 : moving ? round(Math.abs(step)*2) : round(1+sin(clock*4));
    const x=heroX-10, y=foot-25-bounce;
    const stride=airborne ? 4 : moving ? round(step*4):0;
    dot(heroX-11,floor-1,23,2,'#2e1d36b0');
    for (const side of [-1,1]) {
      const leg=x+(side<0?4:14), dx=stride*side;
      const lift=airborne?1:moving&&dx<0?2:0;
      const shoe=foot-4-lift;
      dot(leg,y+18,3,shoe-y-16,ink);
      dot(min(leg,leg+dx),shoe-1,3+Math.abs(dx),2,ink);
      dot(leg+dx-1,shoe,6,4,ink);
      dot(leg+dx-2,shoe+1,8,3,ink);
      dot(leg+dx,shoe+1,4,1,'#ff6429');
      dot(leg+dx-1,shoe+2,6,1,light);
    }
    // A loose power cord trails the monitor.
    for(let i=0;i<8;i++)dot(x-i,y+14+sin(clock*6-i*.7)*1.6,1,2,ink);
    dot(x-10,y+13+sin(clock*6-5)*1.6,4,4,ink);
    ctx.drawImage(monitor,x,y);
    const face=airborne?'#ffbf4a':'#ff6429';
    if(mode==='over'){
      for(const a of [9,15])for(let i=-1;i<=1;i++){
        dot(x+a+i,y+8+i,1,1,'#ff6738');
        dot(x+a+i,y+8-i,1,1,'#ff6738');
      }
      dot(x+10,y+12,5,1,face);
    } else {
      const blink=clock%3.8>3.64?1:3;
      dot(x+9,y+10-blink,2,blink,face);
      dot(x+14,y+10-blink,2,blink,face);
      dot(x+9,y+11,1,1,face);
      dot(x+15,y+11,1,1,face);
      dot(x+10,y+12,5,1,face);
    }
  }
  function drawBug(item) {
    const x=round(item.x)-9, pedal=sin(18*clock)>0?1:-1;
    dot(x-1,floor-1,20,2,'#2c1a34ab');
    for(const i of [3,8,13]) {
      dot(x+i,floor-4,2,4,ink);
      dot(x+i+pedal,floor-2,2,2,ink);
    }
    ctx.drawImage(bug,x,floor-15+(pedal>0?1:0));
  }
  function drawCoin(coin,i) {
    const w=round(4+7*Math.abs(cos(clock*3.2-i*.55)));
    const x=round(coin.x),y=round(coin.y+sin(clock*4+i)*1.4);
    ctx.drawImage(gold,x-Math.floor(w/2),y-6,w,12);
    if ((clock+i*.8)%2<.35) {
      dot(x+5,y-10,1,5,light);
      dot(x+4,y-9,3,3,light);
      dot(x+3,y-8,5,1,light);
    }
  }
  function draw() {
    ctx.imageSmoothingEnabled=false;
    background();
    for (const b of bugs) drawBug(b);
    coins.forEach(drawCoin);
    for(const p of particles)dot(p.x,p.y,p.size,p.size,p.color);
    runner();
  }
  function burst(x,y,color,n) {
    if(reduce.matches)return;
    for(let i=0;i<n;i++) particles.push({
      x,y,dx:(Math.random()-.6)*64,dy:-Math.random()*62,life:.15+Math.random()*.25,
      color:i%3?color:light,size:1+i%2
    });
  }
  function preview() {
    bugs=[{x:round(W*.59)}];
    coins=[-1,0,1].map(i=>({x:round(W*.36)+i*16,y:66+5*i*i}));
    if(W>245) {
      coins.push({x:W*.81,y:84},{x:W*.81+17,y:84},{x:W*.81+34,y:84});
      if(W>350)bugs.push({x:round(W*.945)});
    }
  }
  const baseSpeed = () => min(135, W*.17+65);
  const speed = () => baseSpeed() * (1 + min(.58,age*.011));
  function resize() {
    const w = max(144,round(H*screen.clientWidth/max(1,screen.clientHeight)));
    if (W===w) return;
    const oldX = heroX, oldSpeed = speed();
    W=w;
    heroX=round(W*.145)+3;
    canvas.width=W;
    canvas.height=H;
    if (mode==='ready') preview();
    else {
      if(mode==='running')pause();
      // Preserve time to the next obstacle across portrait/landscape changes.
      const project=x=>heroX+(x-oldX)*speed()/oldSpeed;
      for(const item of [...coins,...bugs,...particles])item.x=project(item.x);
      nextBug=project(nextBug);
    }
    landscape();
    draw();
  }
  // Spacing is measured in seconds of running time, so the route stays
  // jumpable as the pace increases. Coins trace the safe arc above a bug.
  function addBugs() {
    const pace=speed();
    while(nextBug<W+pace*.4) {
      bugs.push({x:nextBug});
      if(stride%3!==1) {
        for(let i=-1;i<=1;i++)coins.push({x:nextBug+i*pace*.16,y:46+8*i*i});
      } else {
        coins.push({x:nextBug+pace*.62,y:85},{x:nextBug+pace*.79,y:85});
      }
      nextBug+=pace*(1.25+Math.random()*.62);
      stride++;
    }
  }
  function setMode(state) {
    mode=state;
    root.dataset.mode=mode;
    pauseButton.hidden=mode!=='running';
    const label={ready:'Play game',running:'Jump',paused:'Resume',over:'Play again'}[mode];
    action.textContent=label;
    screen.setAttribute('aria-label',mode==='ready'?'Play Byte Run':label);
    message.textContent=mode==='paused'?'Paused':mode==='over'?(score>previousBest?'New best!':'Game over'):'';
    status.textContent=mode==='over'?'Game over. Score '+score+'. Best '+best+'.':
      mode==='paused'?'Game paused.':mode==='running'?'Running. Press Space to jump and P to pause.':'';
  }
  function play() {
    age=distance=height=velocity=buffer=score=stride=0;
    previousBest=best;
    scoreText.textContent=digits(0);
    particles=[];bugs=[];
    nextBug=heroX+baseSpeed()*1.95;
    coins=[.48,.67,.86].map(t=>({x:heroX+t*baseSpeed(),y:85}));
    addBugs();
    setMode('running');
  }
  function pause() {
    if(mode!=='running')return;
    const focused=document.activeElement===pauseButton;
    rememberBest();
    setMode('paused');
    if(focused)screen.focus({preventScroll:true});
    stop();
    draw();
  }
  function rememberBest() {
    if(score>previousBest) {
      try{localStorage.setItem(saveKey,String(best))}catch{}
    }
  }
  function finish() {
    rememberBest();
    setMode('over');
  }
  function update(dt) {
    age+=dt;
    const shift=speed()*dt;
    distance+=shift;
    nextBug-=shift;
    if (buffer>0 && height===0) {
      velocity=215;
      buffer=0;
      burst(heroX-4,floor-2,'#ffae5e',6);
    }
    buffer=max(0,buffer-dt);
    if (velocity || height) {
      height+=velocity*dt-275*dt*dt;
      velocity-=550*dt;
      if(height<=0) {
        height=velocity=0;
        burst(heroX-2,floor-1,'#ffc679',5);
      }
    }
    for (const p of particles) {
      p.x+=p.dx*dt-shift*.45;
      p.y+=p.dy*dt;
      p.dy+=174*dt;
      p.life-=dt;
    }
    particles=particles.filter(p=>p.life>0);
    for(const b of bugs)b.x-=shift;
    for(const coin of coins) {
      coin.x-=shift;
      if(Math.abs(coin.x-heroX)<13 && Math.abs(coin.y-(floor-height-14))<16) {
        coin.taken=true;
        score++;
        scoreText.textContent=digits(score);
        if(score>best) {
          best=score;
          bestText.textContent=digits(best);
        }
        burst(coin.x,coin.y,'#ffce37',10);
      }
    }
    coins=coins.filter(c=>!c.taken && c.x>-10);
    bugs=bugs.filter(b=>b.x>-12);
    addBugs();
    if (height<12 && bugs.some(b=>Math.abs(b.x-heroX)<13)) finish();
  }

  // Only tick while the game is on screen. Substeps keep collision timing
  // consistent on slow phones, high refresh rate displays and long frames.
  function stop() {
    cancelAnimationFrame(frame);
    frame=0;
    last=0;
  }
  function animate(now) {
    frame=0;
    const dt=last ? min(.08,max(0,(now-last)/1000)) : 0;
    last=now;
    clock+=dt;
    if(mode==='running'){
      let remaining=dt;
      while(remaining>0 && mode==='running'){
        const step=min(remaining,1/120);
        update(step);
        remaining-=step;
      }
    }
    draw();
    schedule();
  }
  function schedule() {
    if(!seen || document.hidden || frame || (mode!=='running' && (mode!=='ready'||reduce.matches)))return;
    frame=requestAnimationFrame(animate);
  }
  function activate() {
    if(mode==='running'){
      if(!height || velocity<0)buffer=.11;
      return;
    }
    const rect=screen.getBoundingClientRect();
    if(rect.top<0 || rect.bottom>innerHeight) {
      const top=scrollY+rect.top-(innerHeight-rect.height)*.5;
      if(typeof smooth!=='undefined' && smooth)smooth.scrollTo(top,{immediate:true});
      else window.scrollTo({top,behavior:'instant'});
    }
    screen.focus({preventScroll:true});
    if(mode==='paused')setMode('running');
    else play();
    last=0;
    draw();
    schedule();
  }
  // Jump on contact, avoiding a second jump from the subsequent click.
  // Starting, resuming and replaying use native clicks so swiping past is safe.
  let handledPress=false;
  screen.addEventListener('pointerdown',e=>{
    if(e.button!==0 || !e.isPrimary)return;
    handledPress=mode==='running';
    if(handledPress)activate();
  });
  screen.addEventListener('pointercancel',()=>{handledPress=false;});
  screen.addEventListener('click',e=>{
    if(!handledPress || !e.detail)activate();
    handledPress=false;
  });
  pauseButton.addEventListener('click',pause);
  document.addEventListener('keydown',e=>{
    if(e.ctrlKey||e.altKey||e.metaKey||e.defaultPrevented)return;
    if(e.target!==screen && e.target!==pauseButton && e.target!==document.body)return;
    if(e.target===pauseButton && e.code==='Space')return;
    if(!seen)return;
    if(e.key==='Escape' && mode==='running'){
      e.preventDefault();pause();return;
    }
    if(e.code==='KeyP' && (mode==='running'||mode==='paused')){
      e.preventDefault();
      if(!e.repeat)mode==='running'?pause():activate();
      return;
    }
    if(e.code!=='Space' && e.code!=='ArrowUp')return;
    if(mode!=='running' && e.target!==screen){
      const rect=screen.getBoundingClientRect();
      if(rect.top<0 || rect.bottom>innerHeight || e.code==='ArrowUp')return;
    }
    e.preventDefault();
    if(!e.repeat)activate();
  });
  window.addEventListener('blur',pause);
  document.addEventListener('visibilitychange',()=>{
    if(document.hidden){pause();stop();}
    else schedule();
  });
  reduce.addEventListener('change',()=>{
    if(mode==='ready' && reduce.matches)stop();
    else schedule();
  });
  new IntersectionObserver(([entry])=>{
    seen=entry.isIntersecting;
    if(entry.intersectionRatio<.6)pause();
    if(!seen){
      stop();
      if(document.activeElement===screen)screen.blur();
    }
    else schedule();
  },{threshold:[0,.6,1]}).observe(screen);
  new ResizeObserver(resize).observe(screen);
  resize();
})();
