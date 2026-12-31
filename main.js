const $=q=>document.querySelector(q),motion=matchMedia('(prefers-reduced-motion: reduce)'),mobile=matchMedia('(max-width:740px),(max-aspect-ratio:1/1)');
function menu(open){$('header').classList.toggle('open',open);$('.menu').setAttribute('aria-expanded',open);$('.menu').textContent=open?'Close':'Menu'}
$('header').onclick=e=>menu(e.target===$('.menu')&&!$('header').classList.contains('open'));
addEventListener('keydown',e=>{if(e.key==='Escape'&&$('header').classList.contains('open')){menu(false);$('.menu').focus({preventScroll:true})}});
let px=0,py=0;addEventListener('pointermove',e=>{if(e.pointerType==='touch')return;px=e.clientX/innerWidth-.5;py=e.clientY/innerHeight-.5});
let smooth;
function scrolling(){
 smooth?.destroy();smooth=undefined;
 if(!motion.matches&&window.Lenis)smooth=new Lenis({autoRaf:true,lerp:.092,smoothWheel:true,syncTouch:false,anchors:true})
}
motion.addEventListener('change',scrolling);scrolling()
addEventListener('scroll',()=>{if(scrollY>100&&$('header').classList.contains('open'))menu(false)},{passive:true});
const clock=new Intl.DateTimeFormat('en-GB',{timeZone:'Asia/Kolkata',hour:'2-digit',minute:'2-digit',second:'2-digit'});
function tick(){$('#localTime').textContent=clock.format(new Date())+' IST'}
tick();setInterval(tick,1000);
const all=q=>[...document.querySelectorAll(q)];
let letter=0;
all('h1 span').forEach(line=>{
 const value=line.textContent;
 line.replaceChildren(...[...value].map(ch=>{
  const b=document.createElement('b');
  b.textContent=ch===' '?'\u00a0':ch;

  b.style.setProperty('--i',letter++);return b;
 }));
});
function fitTitle(){
 const title=$('h1'),word=title.firstElementChild;
 const edge=parseFloat(getComputedStyle($('header')).left);
 title.style.setProperty('--stretch',(document.documentElement.clientWidth-1.9*edge)/word.offsetWidth);
}
document.fonts.ready.then(fitTitle);addEventListener('resize',fitTitle);fitTitle();
all('.copy,.expand dl').forEach(g=>[...g.children].forEach((el,i)=>el.style.setProperty('--j',i)));
all('nav a').forEach((a,i)=>a.style.setProperty('--order',i));
document.addEventListener('click',e=>{if(!e.target.closest('header'))menu(false)});
let selected=0;
let settling;
function cancelSettle(){clearTimeout(settling)}
for(const type of ['wheel','touchstart','pointerdown','keydown'])addEventListener(type,cancelSettle,{passive:true});
const buttons=all('.skill>button');
function accessibility(){buttons.forEach(button=>button.nextElementSibling.inert=button.getAttribute('aria-expanded')!=='true')}
accessibility();
buttons.forEach((button,i)=>button.onclick=()=>{
 const expanded=button.getAttribute('aria-expanded')==='true';
 const collapse=buttons.slice(0,i).reduce((height,b)=>height+b.nextElementSibling.getBoundingClientRect().height,0);
 const top=button.getBoundingClientRect().top-collapse;
 buttons.forEach(b=>b.setAttribute('aria-expanded',false));
 button.setAttribute('aria-expanded',!expanded);selected=i;accessibility();
 if(!expanded&&(top<24||top>innerHeight*.48)){
  const target=scrollY+top-Math.min(88,innerHeight*.09);
  if(smooth)smooth.scrollTo(target,{duration:.58,easing:t=>1-Math.pow(1-t,4)});
  else window.scrollTo(0,target);
 }
 if(!expanded&&!motion.matches)settling=setTimeout(()=>{
   const y=button.getBoundingClientRect().top;
   if(y<16||y>innerHeight*.58){
     const target=scrollY+y-Math.min(88,innerHeight*.09);
     if(smooth)smooth.scrollTo(target,{duration:.36});
     else window.scrollTo(0,target);
   }
 },640);
 if(motion.matches)window.dispatchEvent(new Event('resize'));
});
$('#copy').onclick=async function(){
 const link=$('.mail a');
 try{await navigator.clipboard.writeText(link.textContent);this.textContent='Copied'}
 catch{
 const range=document.createRange();range.selectNodeContents(link);const sel=getSelection();sel.removeAllRanges();sel.addRange(range);
 this.textContent=document.execCommand('copy')?'Copied':'Email selected'
 }
 setTimeout(()=>this.textContent='Copy email',1800);
};
const io=new IntersectionObserver(es=>es.forEach(e=>{
 if(e.isIntersecting){e.target.classList.remove('waiting');io.unobserve(e.target)}
}),{rootMargin:'0px 0px 4px'});
function stage(el,i){
 el.style.setProperty('--delay',Math.min(i,6)*75+'ms');
 el.classList.add('reveal','waiting');io.observe(el)
}
all('.sectionhead,.rail,.history li,.split>div,details,footer,.bottom').forEach(group=>{
 const items=[...group.children].filter(x=>!x.matches('.dot,aside,.sunset,.bottom'));
 items.flatMap(el=>el.matches('.roleHistory')?[...el.children]:[el]).forEach(stage)
});
all('.gameBar,.gameField,#gameInstructions').forEach(stage);
all('.split>h2,.skill').forEach((el,i)=>stage(el,i%3));
all('details').forEach(el=>el.addEventListener('toggle',scheduleTrack));
const reader=$('#reader'),readerBody=$('.readerContent');
let returnTarget;
all('[data-case]').forEach(button=>button.addEventListener('click',()=>{
 returnTarget=button;
 const template=document.getElementById('study-'+button.dataset.case);
 readerBody.replaceChildren(template.content.cloneNode(true));
 all('.readerContent .caseBody>*,.readerContent .flow li').forEach((node,i)=>node.style.setProperty('--order',i));
 smooth?.stop();
 reader.showModal();
 reader.scrollTop=0;
}));
function dismiss(){
 if(!reader.open)return;
 if(motion.matches||!reader.animate){reader.close();return}
 const exit=reader.animate([{transform:'translateX(0)'},{transform:'translateX(100%)'}],{duration:280,easing:'cubic-bezier(.47,0,.75,.36)'});
 exit.onfinish=()=>reader.close();
}
reader.querySelector('button').onclick=dismiss;
reader.addEventListener('cancel',e=>{e.preventDefault();dismiss()});
reader.addEventListener('click',e=>{
 if(e.target===reader&&e.clientX<reader.getBoundingClientRect().left)dismiss()
});
reader.addEventListener('close',()=>{
 readerBody.replaceChildren();
 smooth?.start();
 returnTarget?.focus({preventScroll:true});
});
const historyList=$('.history'),milestones=all('.history li'),jumpLinks=all('.jump a');
let latest=-1,scheduled=false;
function trackTimeline(){
 scheduled=false;
 const b=historyList.getBoundingClientRect();
 const focus=innerHeight*.47;
 const distance=focus-b.top;
 const progress=Math.min(1,Math.max(0,distance/b.height));
 historyList.style.setProperty('--track',progress);
 let i=0;
 milestones.forEach((el,n)=>{if(el.offsetTop<=distance+3)i=n});
 if(latest===i)return;
 latest=i;
 milestones.forEach((el,n)=>{
   el.classList.toggle('current',n===i);
   el.classList.toggle('past',n<=i)
 });
 const which=i<2?0:i<5?1:2;
 jumpLinks.forEach((el,n)=>{
   el.classList.toggle('active',which===n);
   if(n===which)el.setAttribute('aria-current','step');else el.removeAttribute('aria-current')
 })
}
function scheduleTrack(){if(!scheduled){scheduled=true;requestAnimationFrame(trackTimeline)}}
addEventListener('scroll',scheduleTrack,{passive:true});
addEventListener('resize',scheduleTrack);
new ResizeObserver(scheduleTrack).observe(document.body);
trackTimeline();
