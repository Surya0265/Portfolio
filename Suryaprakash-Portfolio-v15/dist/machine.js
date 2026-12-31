// A small bespoke workstation. World axes are right, up and toward the viewer.
function workstation() {
 const {cos,sin,PI,hypot,sqrt,abs,pow}=Math, TAU=PI*2;
 let data=[],indexes=[],frame=(v)=>v;
 const add=(a,b)=>a.map((x,i)=>x+b[i]),sub=(a,b)=>a.map((x,i)=>x-b[i]),mul=(a,s)=>a.map(x=>x*s),
 cross=([a,b,c],[d,e,f])=>[b*f-c*e,c*d-a*f,a*e-b*d],unit=a=>mul(a,1/hypot(...a));
 function yaw([x,y,z],angle){return [x*cos(angle)+z*sin(angle),y,z*cos(angle)-x*sin(angle)]}
 function vertex(v,n,mat,type){
   const k=data.length/10;
   data.push(...frame(v,false),...frame(n,true),...mat,type);return k
 }
 function join(a,b,closed=true){
   for(let i=0;i<a.length-(closed?0:1);i++){
    const j=(i+1)%a.length;
    indexes.push(a[i],a[j],b[j],a[i],b[i],b[j]);
   }
 }
 // Panels are lofted from a succession of radiused outlines.
 function rim(w,h,r,segments,fn){
   const row=[];
   for(let i=0;i<4;i++)for(let j=0;j<=segments;j++){
    const a=(i+j/segments)*PI/2,u=cos(a),v=sin(a);
    row.push(fn((i===0||i===3?1:-1)*(w*.5-r)+u*r,(i<2?1:-1)*(h*.5-r)+v*r,u,v));
   }
   return row;
 }
 function loft(pos,loops,mat,type=0,q=6,caps=true){
   let last;
   loops.forEach(([w,h,r,z,n,m],k)=>{
    const row=rim(w,h,r,q,(x,y,u,v)=>vertex(add(pos,[x,y,z]),unit([u*n,v*n,m]),mat,type));
    if(last)join(last,row);
    if(caps&&(k===0||k===loops.length-1)){
     const p=vertex(add(pos,[0,0,z]),[0,0,k===0?-1:1],mat,type);
     row.forEach((n,i)=>indexes.push(p,n,row[(i+1)%row.length]));
    }
    last=row;
   })
 }
 function block(x,y,z,w,h,d,r,mat,type=0,edge=r,quality=4){
   const bevel=Math.min(edge,d*.495,r*.997),loops=[];
   const steps=quality>4?5:quality>=3?3:2;
   for(let side of [-1,1])for(let i=0;i<=steps;i++){
    const theta=(i/steps+(side===1?0:-1))*PI/2, shrink=bevel*(1-cos(theta));
    loops.push([w-2*shrink,h-2*shrink,r-shrink,(d/2-bevel)*side+bevel*sin(theta),cos(theta),sin(theta)]);
   }
   loft([x,y,z],loops,mat,type,quality)
 }
 function tube(path,r,mat,count=10){
   let prev,u=[0,1,0];
   for(let i=0;i<path.length;i++){
    const v=unit(sub(path[Math.min(i+1,path.length-1)],path[Math.max(0,i-1)]));
    let a=unit(cross(u,v));u=unit(cross(v,a));
    let row=Array.from({length:count},(_,j)=>{
     const angle=j*TAU/count,n=add(mul(u,cos(angle)),mul(a,sin(angle)));
     return vertex(add(path[i],mul(n,r)),n,mat,4)
    });
    if(prev)join(prev,row);prev=row;
   }
 }
 function wire(nodes,r,mat){
  let path=[];
  for(let i=0;i<nodes.length-1;i++){
   let a=nodes[Math.max(0,i-1)],b=nodes[i],c=nodes[i+1],d=nodes[Math.min(i+2,nodes.length-1)];
   for(let j=0;j<14;j++){
    let t=j/14; path.push(a.map((v,k)=>.5*((2*b[k])+(-v+c[k])*t+(2*v-5*b[k]+4*c[k]-d[k])*t*t+(-v+3*b[k]-3*c[k]+d[k])*t**3)))
   }
  }
  tube(path,r,mat)
 }
 const shell=[.855,.833,.776],rimCol=[.927,.904,.842],mid=[.62,.592,.535],dark=[.18,.185,.181],black=[.065,.06,.052],orange=[1,.265,.035],silver=[.51,.52,.51];
 const crtY=2.66,front=1.26;
 // Feet, plinth, rear enclosure, vent cover and gasket.
 for(let x of [-1.54,1.54])for(let z of [-1.25,.72])block(x,.085,z,.47,.17,.4,.054,black);
 block(0,.24,-.26,3.85,.27,2.76,.07,mid);
 block(0,.41,-.26,3.8,.17,2.68,.035,black);
 block(0,2.36,-.69,4.08,3.9,2.91,.28,shell,1,.22,8);
 block(0,2.35,-2.11,3.45,3.26,.46,.25,mid,1,.13,6);
 block(0,2.36,.726,4.1,3.94,.25,.238,black,1,.09);
 block(0,2.36,1,4.23,4.02,.52,.245,rimCol,1,.102,10);
 // Recessed screen surround, graphite rubber reveal and convex glass.
 const panel=[
  [3.726,2.782,.315,.001,0,1],[3.68,2.736,.3,.019,-.4,1],[3.62,2.676,.289,.032,-.22,1],
  [3.558,2.614,.27,.032,.23,1],[3.49,2.546,.252,.019,-.45,1],
  [3.41,2.466,.235,.002,-.65,.85]
 ];
 loft([0,crtY,front],panel,rimCol,2,12,false);
 block(0,crtY,front+.012,3.44,2.51,.026,.26,dark,2,.012,12);
 const glass=[];
 for(let i=0;i<=25;i++){
   const k=1-i/25.01;
   glass.push([3.334*k,2.398*k,.266*k,.032+.153*(1-k*k),.205*k,1]);
 }
 loft([0,crtY,front],glass,black,3,13,false);
 // Lower front. Two inset media slots and small power key.
 block(0,1.125,front+.001,3.84,.018,.006,.006,mid);
 block(1.025,.841,front+.003,1.48,.196,.024,.05,mid);
 block(1.025,.846,front+.017,1.416,.134,.019,.033,dark);
 block(1.025,.854,front+.026,1.35,.058,.005,.02,black);
 block(1.503,.637,front+.008,.37,.084,.048,.022,mid);
 block(.46,.652,front+.008,.123,.038,.025,.015,orange,5);
 block(-1.544,.819,front+.005,.513,.357,.028,.055,mid);
 block(-1.544,.819,front+.029,.432,.281,.091,.043,orange);
 block(-1.544,.819,front+.077,.032,.146,.007,.012,rimCol);
 for(let i=0;i<9;i++)block(-1.079+.113*i,.824,front+.006,.047,.283,.015,.021,dark,6,.005,2);
 // Slotted cooling vents on each side.
 for(let side of [-1,1]){
  frame=(p,n)=>yaw(p,PI/2*side);
  for(let i=0;i<18;i++){
   block(-.748+side*.925+.088*i,3.83,2.041,.044,.402,.012,.02,dark,6,.004,2);
   block(-.748+side*.925+.088*i,.855,2.041,.044,.36,.012,.02,dark,6,.004,2)
  }
  frame=v=>v;
 }
 // Ports and fan slots on the rear service cover.
 for(let j=0;j<13;j++)block(0,2+j*.116,-2.348,1.93,.059,.024,.027,dark,6,.006,2);
 block(0,1.255,-2.35,2.55,.48,.065,.068,dark);
 for(let j=0;j<5;j++)block(-.95+.47*j,1.255,-2.396,.32,.2,.055,.038,j===0?orange:black);
 // Top grooves.
 frame=([x,y,z])=>[x,z,-y];
 for(let i=0;i<29;i++)block(-1.536+i*.109,1.453,4.309,.052,.734,.013,.02,dark,6,.004,2);
 frame=v=>v;
 // Cable strain relief and extended cord beside the mouse.
 wire([[1.55,.64,-1.07],[2.39,.145,-1.32],[3.07,.075,-1.2],[3.52,.074,-.65],[3.45,.073,-.13],[3.06,.075,.36],[2.68,.085,1.07],[2.74,.12,1.77]],.042,dark);
 wire([[-1.88,.78,-1.09],[-2.54,.12,-.75],[-2.785,.07,-.12],[-2.63,.07,.49],[-2.13,.106,.91],[-1.7,.13,1.55]],.045,dark);
 // Keyboard pitched up toward the rear.
 const boardOrigin=[-.28,.205,2.36],angle=.06;
 frame=([x,y,z],n)=>add(n?[0,0,0]:boardOrigin,yaw([x,z*cos(.061)+y*sin(.061),-y*cos(.061)+z*sin(.061)],angle));
 block(0,0,-.056,4.746,1.67,.157,.107,mid,7,.056,5);
 block(0,0,.037,4.835,1.75,.182,.126,shell,7,.072,6);
 block(0,0,.132,4.597,1.49,.024,.07,dark,7,.012);
 const rows=[[1,1,1,1,1,1,1,1,1,1,1,1,1,1,2],[1.5,1,1,1,1,1,1,1,1,1,1,1,1,1,1.5],[1.8,1,1,1,1,1,1,1,1,1,1,1,1,2.2],[2.2,1,1,1,1,1,1,1,1,1,1,1,2.8],[1.5,1.5,1.25,6,1.25,1.5,1,1,1]];
 rows.forEach((keys,j)=>{
   const pitch=4.54/keys.reduce((a,b)=>a+b),y=.575-j*.287;
   let x=-2.27;
   keys.forEach((key,i)=>{
    const w=pitch*key-.019,cx=x+pitch*key/2,
     col=(i===0&&j===0)||(i===keys.length-1&&j===2)?orange:(key>1&&key<5||j===4&&key===1)?mid:rimCol;
    loft([cx,y,.143],[[w,.266,.024,0,1,0],[w-.026,.235,.026,.103,.995,.15],[w-.042,.223,.026,.127,.6,.8],[w-.076,.189,.019,.139,0,1]],col,8,2);
    if(key!==6){
     const ink=col===orange?rimCol:dark;
     const serial=j*14+i;
     const pattern=[0x5B6D,0x799F,0x73C7,0x79CF,0x1E5B,0x2B6F,0x775D,0x4927,0x7BED,0x79EF,0x57DA,0x6DAA,0x33D7,0x6BEA,0x4DA7,0x2B52];
     const bits=pattern[serial%pattern.length];
     for(let t=0;t<15;t++)if(bits&(1<<t)){
      let X=cx+((t%3)-1)*.012,Y=y+(Math.floor(t/3)-2)*.012;
      const row=[[X-.006,Y-.006],[X+.006,Y-.006],[X+.006,Y+.006],[X-.006,Y+.006]].map(([x,y])=>vertex([x,y,.284],[0,0,1],ink,9));
      indexes.push(row[0],row[1],row[2],row[0],row[2],row[3])
     }
    }
    x+=pitch*key
   })
 });
 frame=([x,y,z],n)=>add(n?[0,0,0]:[2.86,.115,2.26],yaw([x,z,-y],-.11));
 block(0,0,0,.813,1.228,.202,.245,dark,0,.085,8);
 loft([0,0,0],[[.82,1.23,.245,.042,1,0],[.837,1.222,.245,.12,1,.15],[.811,1.192,.24,.21,.79,.5],[.757,1.1,.227,.27,.61,.75],[.66,.95,.225,.312,.38,.92],[.49,.7,.19,.347,.2,.98],[.24,.33,.1,.366,.08,1]],shell,0,9);
 block(0,.23,.36,.129,.279,.036,.055,dark);
 block(0,.23,.388,.086,.196,.05,.042,orange);
 frame=v=>v;
 return {data:new Float32Array(data),indices:new Uint32Array(indexes)}
}
const vertexSource=`#version 300 es
in vec3 position;
in vec3 normal;
in vec3 albedo;
in float material;
out vec3 p;
out vec3 n;
out vec3 color;
flat out int kind;
uniform vec4 camera;
uniform vec4 aim;
uniform float aspect;
void main(){
  p=position;n=normal;color=albedo;kind=int(material+.5);
  float a=camera.x,b=camera.y,c=cos(a),s=sin(a);
  vec3 v=p-aim.xyz;
  vec3 r=vec3(c*v.x-s*v.z,v.y,c*v.z+s*v.x);
  vec3 f=vec3(r.x,cos(b)*r.y-sin(b)*r.z,sin(b)*r.y+cos(b)*r.z);
  float depth=camera.z-f.z;
  gl_Position=vec4(f.xy*vec2(camera.w/aspect,camera.w),depth*1.003-.13,depth);
}`;
const fragmentSource=`#version 300 es
precision highp float;
precision highp int;
in vec3 p;
in vec3 n;
in vec3 color;
flat in int kind;
uniform vec4 camera;
uniform vec4 aim;
uniform vec3 display;
out vec4 frag;
float box(vec2 v,vec2 r,float radius){
  vec2 d=abs(v)-r+radius;
  return length(max(d,0.0))+min(max(d.x,d.y),0.)-radius;
}
float hash(vec2 u){return fract(52.982*fract(dot(u,vec2(.06711,.00583))));}
float disk(vec2 a,float r){return 1.-smoothstep(r-.035,r+.035,length(a));}
float mask(vec2 q,vec2 b,float rad){return 1.-smoothstep(-.02,.02,box(q,b,rad));}
float contact(vec2 q,vec2 halfDim,float radius,float softness){
 return 1.-smoothstep(-softness,softness,box(q,halfDim,radius));
}
void main(){
  float a=camera.x,b=camera.y;
  vec3 eye=vec3(sin(a)*cos(b),sin(b),cos(a)*cos(b))*camera.z+aim.xyz;
  vec3 N=normalize(n),V=normalize(eye-p),L=normalize(vec3(-.6,.83,.45));
  vec3 R=reflect(-V,N);
  float grain=hash(gl_FragCoord.xy)-.5;
  if(kind==10){
   vec2 x=p.xz;
   float s=0.;
   s+=.14*contact(x-vec2(1.,-.9),vec2(2.4,2.12),1.35,1.35);
   s+=.22*contact(x-vec2(.38,-.34),vec2(2.16,1.69),.42,.78);
   s+=.44*contact(x-vec2(.1,-.19),vec2(1.94,1.42),.17,.34);
   vec2 k=x-vec2(-.28,2.36);k=mat2(.998,.06,-.06,.998)*k;
   s+=.18*contact(k-vec2(.13,-.08),vec2(2.45,.86),.28,.45);
   s+=.45*contact(k,vec2(2.38,.84),.15,.155);
   s+=.51*contact(x-vec2(2.9,2.2),vec2(.39,.61),.31,.2)+.14*contact(x-vec2(3.02,2.19),vec2(.5,.65),.32,.44);
   vec2 wire=vec2(length((x-vec2(2.72,-.55))*vec2(1.,1.03))-.804,length((x-vec2(-2.01,-.07))*vec2(1.,.9))-.784);
   s+=.22*exp(-abs(wire.x)*12.)*smoothstep(2.62,3.,x.x)+.2*exp(-abs(wire.y)*13.)*smoothstep(2.,2.6,-x.x);
   frag=vec4(.102,.076,.046,min(s,.84));return;
  }
  if(kind==3){
   vec2 q=(p.xy-vec2(0,2.66))/vec2(1.663,1.20);
   vec2 pixel=q*vec2(14.,10.);
   vec2 g=floor(pixel);
   vec2 uv=fract(pixel);
   float grid=mask(uv-.5,vec2(.461),.028);
   vec2 look=vec2(display.x,display.y);
   vec2 e=g+.5-look;
   float eyes=mask(vec2(abs(e.x)-3.,e.y-3.),vec2(1.,mix(2.,.58,display.z)),.12);
   float mouth=mask(vec2(abs(g.x+.5)-4.,g.y+2.),vec2(1,1),.2)
              +mask(vec2(abs(g.x+.5)-3.,g.y+3.),vec2(1,1),.2)
              +mask(vec2(g.x+.5,g.y+4.),vec2(3,1),.2);
   float face=min(eyes+mouth,1.)*grid;
   float glow=exp(-.32*length(vec2(abs(pixel.x)-3.,pixel.y-2.)))+.7*exp(-.5*length(vec2(pixel.x,pixel.y+3.)));
   vec3 col=vec3(.057,.066,.065)+vec3(.042,.053,.053)*max(0.,1.-dot(q,q)*.54);
   col+=vec3(1.,.28,.04)*glow*.13;
   col+=vec3(1.,.262,.022)*face;
   col+=.006*sin(500.*q.y)+.009*grid;
   col*=1.-.63*smoothstep(.78,1.05,max(abs(q.x),abs(q.y)));
   col+=vec3(.46,.52,.57)*smoothstep(.01,.37,R.y)*.24;
   col+=smoothstep(.8,.87,q.y+q.x*-.14)*.075;
   col+=.08*smoothstep(.88,.95,-q.x+.21*q.y);
   col+=pow(1.-clamp(dot(N,V),0.,1.),3.)*.18;
   frag=vec4(col+grain*.015,1.);return;
  }
  float nl=dot(N,L);
  float faceAO=1.-.2*exp(-max(.0,p.y)*2.25);
  float occ=faceAO;
  if(kind==1){
   occ*=1.-.22*exp(-abs(p.z-.74)*11.)*smoothstep(1.7,2.04,abs(p.x));
   occ*=1.-.23*exp(-abs(p.y-.43)*14.);
   occ*=1.-.25*exp(-abs(p.y-.3)*2.9);
  }
  if(kind==2)occ*=.65+.29*abs(N.z);
  if(kind==7)occ*=.92;
  if(kind==8)occ*=.6+.4*smoothstep(.284,.49,p.y);
  if(kind==6)occ=.64;
  float broad=.48+.15*max(N.y,0.)+.32*max(nl,0.)+.13*max(0.,N.z)+.12*max(0.,N.x);
  float edge=pow(max(dot(N,normalize(L+V)),0.),22.)*.125+pow(max(0.,dot(N,normalize(vec3(.7,.24,-.56)+V))),46.)*.24;
  vec3 c=color*broad*vec3(1.04,1.035,1.025);
  c+=vec3(1.,.975,.935)*edge+.08*max(0.,N.y);
  c+=.072*pow(1.-clamp(dot(N,V),0.,1.),4.);
  if(kind==1){
    float stripe=smoothstep(.0,.45,N.x)*.06*smoothstep(-.5,1.9,p.z);
    c+=.054*(p.y-1.7)/3.-stripe;
    if(N.x>.98&&p.z<.32&&p.z>-.38&&p.y>1.54&&p.y<1.93){
      vec2 pt=vec2((.32-p.z)/.7, (1.93-p.y)/.39);
      c=vec3(.23,.219,.2);
      if(pt.x<.32&&pt.y>.18&&pt.y<.82&&pt.x>.08)c=vec3(.97,.27,.06);
      if(pt.x>.39&&pt.x<.9&&pt.y<.8&&pt.y>.2&&fract(pt.x*30.)>.38)c=vec3(.73,.69,.63);
    }
  }
  c*=occ;
  c+=grain*.043;
  if(kind==5)c=vec3(1.,.29,.014);
  frag=vec4(c,1.);
}`;
function buildStation(){
 const {data,indices}=workstation();
 const ds=new Float32Array(data.length+40),idx=new Uint32Array(indices.length+6);
 const n=data.length/10;ds.set(data);idx.set(indices);
 for(let i=0;i<4;i++)ds.set([i===0||i===3?-6:6,0,i<2?-6:6,0,1,0,1,1,1,10],data.length+i*10)
 idx.set([n,n+1,n+2,n,n+2,n+3],indices.length)
 return {ds,idx}
}
function paddingFor(p){return 1+Math.min(3.75*p,2.95)}
function shot(p,angle=.51,pitch=.33){
  const blend=(a,b,t)=>a+(b-a)*t;
  const straighten=1-(1-p)**2;
  return [angle*(1-straighten),pitch*(1-straighten),16.5*Math.pow(.231,p),4.65*(1+.36*p*p)/paddingFor(p),0,blend(1.58,2.66,straighten),blend(.4,1.44,straighten)]
}
if(typeof module!=='undefined')module.exports={vertexSource,fragmentSource,buildStation,shot}

// Live GPU renderer. Only the view matrix and CRT uniforms change between frames.
function liveView(canvas) {
 const gl=canvas.getContext('webgl2',{alpha:true,antialias:true,premultipliedAlpha:true,powerPreference:'low-power'});
 if(!gl)return null;
 const program=gl.createProgram();
 for(const [type,src] of [[gl.VERTEX_SHADER,vertexSource],[gl.FRAGMENT_SHADER,fragmentSource]]){
  const shader=gl.createShader(type);gl.shaderSource(shader,src);gl.compileShader(shader);
  if(!gl.getShaderParameter(shader,gl.COMPILE_STATUS))return null;
  gl.attachShader(program,shader)
 }
 gl.linkProgram(program);if(!gl.getProgramParameter(program,gl.LINK_STATUS))return null;
 gl.useProgram(program);
 const {ds,idx}=buildStation();
 for(const [type,buf] of [[gl.ARRAY_BUFFER,ds],[gl.ELEMENT_ARRAY_BUFFER,idx]]){
   gl.bindBuffer(type,gl.createBuffer());gl.bufferData(type,buf,gl.STATIC_DRAW)
 }
 ;['position','normal','albedo','material'].forEach((attr,i)=>{
  const loc=gl.getAttribLocation(program,attr);
  gl.vertexAttribPointer(loc,i===3?1:3,gl.FLOAT,false,40,i*12);gl.enableVertexAttribArray(loc)
 });
 const [view,aim,aspect,display]=['camera','aim','aspect','display'].map(u=>gl.getUniformLocation(program,u));
 gl.enable(gl.DEPTH_TEST);gl.enable(gl.BLEND);
 gl.blendFuncSeparate(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA,gl.ONE,gl.ONE_MINUS_SRC_ALPHA);
 gl.clearColor(0,0,0,0);
 return (p,yaw,pitch,dx,dy,blink)=>{
   const [a,b,d,f,x,y,z]=shot(p,yaw,pitch);
   gl.viewport(0,0,canvas.width,canvas.height);
   gl.uniform4f(view,a,b,d,f);gl.uniform4f(aim,x,y,z,1);
   gl.uniform1f(aspect,canvas.width/canvas.height);gl.uniform3f(display,dx,dy,blink);
   gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
   gl.drawElements(gl.TRIANGLES,idx.length,gl.UNSIGNED_INT,0)
 }
}
