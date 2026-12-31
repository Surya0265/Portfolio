(()=>{
const {PI,min,max,pow,abs,sin,cos,exp}=Math, tau=2*PI,clamp=v=>max(0,min(v,1)),
 ease=v=>clamp(v)**2*(3-2*clamp(v)),between=(n,a,b)=>ease((n-a)/(b-a));
let t=0,last=performance.now(),frame,still=motion.matches,X=0,Y=0;
const hero=$('.hero'),rig=$('.machine'),glCanvas=$('#model'),poster=$('.machine img'),heading=$('h1'),
 portrait=$('.portrait'),sides=all('.profile,.stamp,.herofoot'),curtain=$('.passage'),hello=$('.passage span');
const scrollBar=$('.progress'),work=$('#work'),stage=$('.stage');
const stacked=matchMedia('(max-width:1000px),(max-height:660px),(max-aspect-ratio:6/5),(prefers-reduced-motion:reduce)');
const cards=all('.slides article'),picks=all('[data-pick]'),art=all('.artwork');
work.style.setProperty('--projects',cards.length);
let cached=false,H,W,travel,dollyScale,shiftX,shiftY,renderer=null,scale,grab=null,angle=0,angleTarget=0,spin=null,tilt=0;
function fallback(){
 cached=true;
 // Length-prefixed WebP sequences are only transferred when WebGL is unavailable.
 const frames={},keys=new Map();
 const blinkImage=new Image();blinkImage.src='blink.webp';
 let current='a0',rotation;
 const warm=key=>{
   if(!frames[key]||keys.has(key))return;
   const img=new Image();
   img.src=frames[key];keys.set(key,img);
   if(keys.size>14)keys.delete(keys.keys().next().value);
 };
 async function sequence(file,prefix,first){
   const r=await fetch(file+'.bin');if(!r.ok)throw Error(file);
   const payload=await r.arrayBuffer(),view=new DataView(payload);
   for(let n=0;n<payload.byteLength;first++){
     const length=view.getUint32(n,true);n+=4;
     frames[prefix+first]=URL.createObjectURL(new Blob([new Uint8Array(payload,n,length)],{type:'image/webp'}));
     n+=length;
   }
   for(let i=1;i<=3;i++)warm(prefix+i);
   if(still)draw(performance.now());
 }
 function enableRotation(){rotation??=sequence('turntable','a',-45).catch(()=>{rotation=null})}
 if(!motion.matches){
   sequence('dolly','z',1).catch(()=>{});
   enableRotation()
 }
 return (p,yaw,dx,dy,blink)=>{
   const idx=p>0?Math.round(44*p):((Math.round((yaw-.51)/tau*90)%90+135)%90)-45;
   const prefix=p>0?'z':'a';
   const key=idx?prefix+idx:blink>.5&&blinkImage.naturalWidth?'blink':'a0';
   if(key===current)return;
   if(!idx){poster.src=key==='blink'?blinkImage.src:'workstation.webp';current=key;return}
   if(prefix==='a'&&!rotation)enableRotation();
   if(!frames[key])return;
   poster.src=frames[key];current=key;
   for(let i=1;i<=3;i++){warm(prefix+(idx+i));warm(prefix+(idx-i))}
 }
}
function startModel(){
 try{renderer=liveView(glCanvas)}catch{renderer=null}
 if(renderer){cached=false;poster.style.visibility='hidden';glCanvas.style.display='block'}
 else {poster.style.visibility='visible';glCanvas.style.display='none';renderer=fallback()}
}
glCanvas.addEventListener('webglcontextlost',e=>{
 e.preventDefault();poster.style.visibility='visible';glCanvas.style.display='none';renderer=fallback()
});
glCanvas.addEventListener('webglcontextrestored',()=>{glCanvas.style.display='';startModel();measure()});
startModel();
const wrap=v=>v-tau*Math.round(v/tau);
function turn(v){
 angleTarget=v;rig.setAttribute('aria-valuenow',Math.round(((v%tau)+tau)%tau*360/tau)%360);
 if(still){angle=v;draw(performance.now())}
}
rig.onpointerdown=e=>{
 if(e.button!==0)return;
 spin=null;rig.setPointerCapture(e.pointerId);grab={x:e.clientX,y:e.clientY,angle};turn(angle)
};
rig.onpointermove=e=>{
 if(!grab)return;
 turn(grab.angle+(grab.x-e.clientX)*5.7/rig.offsetWidth);
 tilt=max(-.15,min(.34,(e.clientY-grab.y)*.002))
};
rig.onlostpointercapture=()=>{grab=null;tilt=0};
rig.onkeydown=e=>{
 if(!['ArrowLeft','ArrowRight','Home','End','ArrowUp','ArrowDown'].includes(e.key))return;
 e.preventDefault();spin=null;
 turn(e.key==='Home'?0:e.key==='End'?tau-.02:angleTarget+(/Left|Down/.test(e.key)?-1:1)*PI/9)
};
$('.stamp').onclick=()=>{
 if(still){turn(angleTarget+PI/4);return}
 spin={from:angle,to:angle-wrap(angle)+tau,start:t}
};
const entering=new IntersectionObserver(items=>items.forEach(item=>{
 if(!item.isIntersecting)return;
 const card=item.target.closest("article");
 card.classList.add('seen');
 entering.unobserve(item.target)
}),{rootMargin:"0px 0px 40px"});
all(".copy").forEach(c=>entering.observe(c));
let active=-1,selectedByClick=-1;
function show(i){
 if(active===i)return;
 active=i;
 cards.forEach((card,j)=>{
   card.classList.toggle('active',j===i);
   card.classList.toggle('future',j>i);
   card.inert=!stacked.matches&&j!==i;
   picks[j].setAttribute('aria-current',String(j===i))
 })
}
function goProject(i,instant=false){
 if(!cards[i])return;
 const y=stacked.matches?cards[i].getBoundingClientRect().top+scrollY:work.getBoundingClientRect().top+scrollY+(i+.5)*(work.offsetHeight-stage.offsetHeight)/cards.length;
 if(smooth){
   selectedByClick=i;
   smooth.scrollTo(y,{immediate:instant,duration:.76,onComplete:()=>{selectedByClick=-1}});
   if(instant||Math.abs(y-scrollY)<2)selectedByClick=-1;
 }
 else window.scrollTo({top:y,behavior:instant?'instant':'auto'})
}
picks.forEach((btn,i)=>btn.onclick=()=>goProject(i));
for(const event of ['touchstart','wheel','pointerdown','keydown','resize'])addEventListener(event,()=>{selectedByClick=-1},{passive:true});
all('a[href^="#project-"]').forEach(a=>a.addEventListener('click',e=>{e.preventDefault();e.stopPropagation();goProject(Number(a.hash.slice(9))-1)}));
function hash(){
 const m=location.hash.match(/^#project-([1-9][0-9]*)$/);
 if(m)goProject(Number(m[1])-1,true)
}
addEventListener('hashchange',hash);addEventListener('load',hash);
const cloud=$('#cloud').getContext('2d'),memory=$('#memory').getContext('2d');
let S;
function measure(){
 H=hero.clientHeight;W=hero.clientWidth;travel=hero.parentElement.offsetHeight-H;
 // Begin with a small computer beside the portrait. Move it to the optical centre
 // before the camera travels through the curved screen.
 shiftX=W*.5-rig.offsetLeft;
 shiftY=H*.5-rig.offsetTop;
 dollyScale=Math.max(1,min(.82*H,.84*W)/rig.offsetHeight);
 scale=min(2,devicePixelRatio);still=motion.matches;
 glCanvas.width=Math.round(min(1450,rig.offsetWidth*scale*min(3,dollyScale)));glCanvas.height=Math.round(glCanvas.width/1.45);
 S=cloud.canvas.clientWidth;cloud.canvas.width=cloud.canvas.height=Math.round(S*scale);cloud.setTransform(scale,0,0,scale,0,0);
 active=-1;show(0);draw(performance.now())
}
function opening(dt){
 let p=still?0:clamp(scrollY/max(1,travel)),focus=between(p,0,.39),cam=between(p,.29,.87),
  wipe=between(p,.74,.89),entry=still?1:1-pow(1-clamp(t/1.6),4);
 if(spin){
   let u=clamp((t-spin.start)/1.85);
   turn(spin.from+(spin.to-spin.from)*ease(u));
   if(u===1)spin=null
 }
 if(p>.012&&!grab){spin=null;angleTarget=angleTarget-wrap(angleTarget);rig.setAttribute('aria-valuenow','0')}
 angle+=(angleTarget-angle)*(1-exp(-dt*(grab?23:9)));
 const yaw=.51+wrap(angle)*(1-between(p,.0,.09))+(still||cached?0:sin(t*.59)*.045+X*.23)*(1-cam)+(.52*(1-entry)),
 pitch=.33+(still?0:sin(t*.67)*.013-Y*.105+tilt);
 if(wipe<1)renderer(cam,yaw,pitch,Math.round(X*2.3),-Math.round(Y*2.3),still?0:between(sin(t*1.8),.975,1));
 const exit=between(p,.01,.34),fade=between(p,.01,.14);
 const zoom = focus*(dollyScale-1)+1;
 const sampled=cached?Math.round(44*cam)/44:cam;
 const size=paddingFor(sampled)*Math.exp((cam-sampled)*1.77)*zoom;
 const panX=shiftX*focus,panY=shiftY*focus-Math.sin(focus*PI)*H*.044;
 rig.style.transform='translate3d('+panX+'px,'+panY+'px,0) scale('+size+')';
 heading.style.transform='translate3d('+((1-exit)*X*7)+'px,'+(-H*exit*.22)+'px,0) scale('+(1+exit*.1)+')';
 heading.style.opacity=1-between(p,.025,.26);
 const narrow=mobile.matches;
 const drift=narrow?0:-Y*5;
 portrait.style.transform='translate3d('+(-W*.36*exit-(narrow?0:X*9))+'px,'+(H*exit*(narrow?-.11:.17)+drift)+'px,0) scale('+(1+exit*.48)+')';
 if(narrow)hero.style.setProperty('--rule',1-fade);
 portrait.style.opacity=1-between(p,.055,.29);
 for(let el of sides){el.style.opacity=1-fade;el.inert=p>.14}
 rig.inert=p>.52;
 curtain.style.opacity=wipe;
 hello.style.width=(Math.round(between(p,.77,.958)*13)*.555+.15)+'em';
 hello.style.opacity=between(p,.77,.82);
}
function projects(){
 const r=work.getBoundingClientRect(),height=innerHeight;
 if(r.top>height||r.bottom<0)return;
 const prog=clamp(-r.top/max(1,r.height-stage.offsetHeight))*cards.length;
 const i=selectedByClick===-1?min(cards.length-1,Math.floor(prog)):selectedByClick;
 show(i);
 art.forEach((a,j)=>{
  let s=selectedByClick===-1?prog-j-.5:i-j;
  if(stacked.matches){
    let rect=a.parentNode.getBoundingClientRect();
    if(rect.bottom<0||rect.top>height)return;
    s=.5-(rect.top+rect.height*.5)/height;
  }else if(Math.abs(i-j)>1)return;
  if(still)s=0;
  const lean=still?0:sin(t*1.48+j);
  const flex=mobile.matches ? .45 : 1;
  a.style.transform='translate3d('+(-s*4)+'%,'+(lean*1.8-s*8)+'%,'+(-Math.abs(s)*155)+'px) rotateY('+(([7,-9,-12][j]??0)+(s*37+X*25)*flex)+'deg) rotateX('+((Y*-22+s*14)*flex+lean*3)+'deg) rotateZ('+(([0,4,-4][j]??0)+s*17*flex)+'deg)';
 })
}
 const total=2304;
 const forms=Array.from({length:7},()=>new Float32Array(total*3))
 for(let i=0;i<total;i++){
  let u=i%64/64*tau,v=Math.floor(i/64)/36*tau,b=PI*i/total;
  let l=1+.17*sin(7*b+3*u)*sin(b),s=.78+.24*cos(3*u)+.14*cos(v)
  const points=[
   [l*cos(u)*sin(b),l*sin(u)*sin(b),l*cos(b)],
   [( .77+.3*cos(v))*cos(u),(.77+.3*cos(v))*sin(u),.3*sin(v)+.17*sin(3*u)],
   [.83*cos(u),.83*sin(u),(i%3-1)*.66+.03*(Math.floor(i/64)%12)],
   [s*cos(2*u),s*sin(2*u),.42*sin(3*u)+.14*sin(v)],
   [cos(u)*(.84+.18*cos(6*u)),sin(u)*(.84+.18*cos(6*u)),.48*sin(v)],
   [(i%2?1:-1)*(.25+abs(sin(v))*.65),cos(v),.24*cos(u)],
   [cos(u)*sin(b),sin(u)*sin(b),cos(b)+.27*cos(6*u)*sin(b)]
  ]
  points.forEach((p,j)=>forms[j].set(p,i*3))
 }
 const state=forms[0].slice()
 function sculpture(dt){
  let c=cloud,target=forms[selected],mix=still?1:1-exp(-dt*4.8),a=t*.20+X*.68,d=.58+sin(t*.5)*.25+Y*.55;
  c.clearRect(0,0,S,S);c.save();c.translate(S*.5,S*.5);c.globalCompositeOperation='source-over'
  const ca=cos(a),sa=sin(a),cd=cos(d),sd=sin(d);
  for(let i=0;i<state.length;i+=3){
   for(let j=i;j<i+3;j++)state[j]+=(target[j]-state[j])*mix;
   let x=state[i],y=state[i+1],z=state[i+2],p=x*ca-z*sa,q=z*ca+x*sa,yy=y*cd+q*sd,zz=q*cd-y*sd
   let f=(S*.31)/(1-zz*.23),width=max(.82,S*.0037*(1+zz*.54))
   c.globalAlpha=clamp(.56+zz*.33);c.fillStyle=i%15===0?'#191816':zz>.55?'#d93d00':'#373631';c.fillRect(p*f,yy*f,width,width)
  }
  c.restore()
 }
// Six pixel illustrations, drawn onto the same low-resolution display.
const icons=[
 ['    #######    ','   #wwwwwww#   ','  #wwwwwwwww#  ',' #wrwrwrwrwrw# ',' #wwww#wwwwww# ',' #w#########w# ',' #w#wwwwwww#w# ',' #w#wrwrwrw#w# ',' #w#wwwwwww#w# ',' #w#ww###ww#w# ',' #w#ww#r#ww#w# ','###############'],
 ['      ###      ','    ##rrr##    ','  ##rrrrrrr##  ','##rrrrrrrrrrr##','#w##rrrrrrr##w#',' #ww##rrr##ww##','  ##ww###ww## #','  #r##www##r# #','  #rrr###rrr# #','  #rrrrrrrrr# r','   ##rrrrr##  r','     #####     '],
 ['  ###########  ',' #wwwwwwwwwww# ',' #w#########w# ',' #w#rr#####hw# ',' #w###r#####w# ',' #w##r######w# ',' #w#r##rrr##w# ',' #w#########w# ',' #wwwwwwwwwww# ',' #rrwwwww###w# ','  ###########  ','###############'],
 ['          ##   ','        ##r#  r','      ##wwr# r ',' #####wwwwr#   ','#wrr#wwwwwr# rr','#wrr#wwwwwr#   ',' #####wwwwr# r ','   #w###wwr#  r','   #ww# ##r#   ','    #w#   ##   ','    #ww#       ','     ##        '],
 ['  ###     ###  ',' #rrr#   #rrr# ',' #rrr#   #rrr# ','  ###     ###  ','   #       #   ','   #      ##   ','   #  ####     ','   ###         ','   #           ','  ###          ',' #rrr#         ','  ###          '],
 ['     #####     ','    #wwwww#    ','    #w###w#    ',' ############# ','#rrrrrrrrrrrrr#','#rrrrrrrrrrrrr#','#rrrrr###rrrrr#',' #####www##### ','#rrrrr###rrrrr#','#rrrrrrrrrrrrr#','#rrrrrrrrrrrrr#',' ############# ']
];
let lastIcon=-1,iconTime=0;
function animateMemory(){
 const r=memory.canvas.getBoundingClientRect();if(!r.width||r.top>innerHeight||r.bottom<0)return;
 if(lastIcon!==latest){iconTime=t;lastIcon=latest}
 const c=memory,grid=icons[max(latest,0)];
 c.clearRect(0,0,480,300);c.save();c.translate(185+X*16,139+Y*12+sin(t*1.7)*7);
 const tilt=still?0:sin(t*.84)*.14+X*.44;
 c.transform(cos(tilt),sin(tilt)*.2,0,1,0,0);
 for(let k=3;k>=0;k--)grid.forEach((row,y)=>[...row].forEach((v,x)=>{
  if(v===' ')return;const u=still?1:clamp((t-iconTime)*2.4-(12-y)*.045-x*.017);
  c.globalAlpha=u;c.fillStyle=k?'#a8a59b':v==='r'?'#ff5416':v==='w'?'#fffef9':'#191917';
  c.fillRect((x-7)*17+sin(tilt)*k*14,(y-5)*17+3*k-(1-u)**3*95,17.1,17.1)
 }));
 c.restore()
}
function draw(now){
 cancelAnimationFrame(frame);
 const dt=min(.08,max(.001,(now-last)/1000));last=now;
 if(!still)t+=dt;
 X=still?0:X+(px-X)*(1-exp(-dt*4));Y=still?0:Y+(py-Y)*(1-exp(-dt*4));
 scrollBar.style.transform='scaleX('+clamp(scrollY/(document.body.scrollHeight-innerHeight))+')';
 if(scrollY<H+travel+2)opening(dt);
 projects();
 const r=cloud.canvas.getBoundingClientRect();
 if(r.bottom>0&&r.top<innerHeight)sculpture(dt);
 animateMemory();
 if(!still&&!document.hidden&&!reader.open)frame=requestAnimationFrame(draw)
}
reader.addEventListener('close',()=>draw(performance.now()));
document.addEventListener('visibilitychange',()=>{if(!document.hidden)draw(performance.now())});
motion.addEventListener('change',measure);addEventListener('resize',measure);
addEventListener('scroll',()=>{if(still)draw(performance.now())},{passive:true});
document.fonts.ready.then(measure);measure();
})()
