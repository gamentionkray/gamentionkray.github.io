/* Living Ink: one pool of drops that keeps rearranging itself into whatever is on screen.
   The words stay in the HTML. If WebGL is missing, the page simply shows its normal heading and photo. */
(()=>{
'use strict';
const canvas=document.querySelector('.ink-canvas'),main=document.querySelector('.livingink');if(!canvas||!main)return;
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],root=document.documentElement;
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
const gl=canvas.getContext('webgl',{alpha:true,antialias:false,premultipliedAlpha:true});
if(!gl){root.classList.add('no-ink');return;}

/* ---------- drawing the drops ---------- */
const compile=(type,src)=>{const s=gl.createShader(type);gl.shaderSource(s,src);gl.compileShader(s);return s;};
const prog=gl.createProgram();
gl.attachShader(prog,compile(gl.VERTEX_SHADER,'attribute vec2 p;attribute vec2 a;uniform vec2 r;uniform float d;varying float c;void main(){gl_Position=vec4(p/r*2.-1.,0,1);gl_Position.y*=-1.;gl_PointSize=a.x*d;c=a.y;}'));
gl.attachShader(prog,compile(gl.FRAGMENT_SHADER,'precision mediump float;uniform vec3 i;uniform vec3 k;varying float c;void main(){float l=length(gl_PointCoord-.5);float m=1.-smoothstep(.34,.5,l);gl_FragColor=vec4(mix(i,k,c)*m,m);}'));
gl.linkProgram(prog);gl.useProgram(prog);
const at=n=>gl.getAttribLocation(prog,n),un=n=>gl.getUniformLocation(prog,n);
gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);
const small=innerWidth<800,N=small?17000:44000;
const pos=new Float32Array(N*2),vel=new Float32Array(N*2),goal=new Float32Array(N*2),look=new Float32Array(N*2),tint=new Float32Array(N),seed=new Float32Array(N);
for(let i=0;i<N;i++){seed[i]=Math.random();pos[i*2]=Math.random()*innerWidth;pos[i*2+1]=Math.random()*innerHeight;look[i*2]=(small?1.35:1.55)+Math.random()*(small?.8:1.05);}
const pb=gl.createBuffer(),lb=gl.createBuffer();
const bind=(b,n,data)=>{gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,data,gl.DYNAMIC_DRAW);gl.enableVertexAttribArray(at(n));gl.vertexAttribPointer(at(n),2,gl.FLOAT,false,0,0);};
let W=0,H=0,dpr=1,night=false;
const ink=()=>night?[.93,.95,1]:[.05,.075,.19],spot=()=>night?[1,.52,.4]:[.86,.2,.1];
function size(){W=innerWidth;H=innerHeight;dpr=Math.min(devicePixelRatio||1,2);canvas.width=W*dpr;canvas.height=H*dpr;gl.viewport(0,0,canvas.width,canvas.height);}
function draw(){
 gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT);gl.uniform2f(un('r'),W,H);gl.uniform1f(un('d'),dpr);gl.uniform3fv(un('i'),ink());gl.uniform3fv(un('k'),spot());
 bind(pb,'p',pos);bind(lb,'a',look);gl.drawArrays(gl.POINTS,0,N);
}

/* ---------- what the ink can become ---------- */
const face=new Image();face.decoding='async';
// Figures are pictures in one strip: dark becomes ink, red becomes the accent drops.
const art=new Image(),FIG=['cue','nexus','ems','pulse','mailcraft','sftp','talentscan','cap'];art.decoding='async';
function figure(c,kind,w,h){
 if(!art.naturalWidth)return;
 const s=Math.round(Math.min(w,h)*.96),t=document.createElement('canvas');t.width=t.height=s;const g=t.getContext('2d',{willReadFrequently:true});g.drawImage(art,FIG.indexOf(kind)*480,0,480,480,0,0,s,s);
 const d=g.getImageData(0,0,s,s),q=d.data;for(let i=0;i<q.length;i+=4){const red=q[i]-q[i+2]>70,v=255-(q[i+1]*.7+q[i+2]*.3);q[i]=red?255:0;q[i+1]=q[i+2]=0;q[i+3]=v<24?0:Math.min(255,v*1.1);}g.putImageData(d,0,0);c.drawImage(t,(w-s)/2,(h-s)/2);
}
const DISPLAY='"bricolage-grotesque"',HAND='"krishna-hand"';
function word(c,w,h,text,font,weight){let s=h*.8;c.font=`${weight} ${s}px ${font}`;const m=c.measureText(text).width;s=Math.min(s,s*w*.96/m);c.font=`${weight} ${s}px ${font}`;const b=c.measureText(text);c.fillText(text,(w-b.width)/2,h/2+(b.actualBoundingBoxAscent-b.actualBoundingBoxDescent)/2);}
function portrait(c,x,y,w,h){
 if(!face.naturalWidth)return;
 const t=document.createElement('canvas');t.width=Math.max(1,Math.round(w));t.height=Math.max(1,Math.round(h));const g=t.getContext('2d',{willReadFrequently:true});g.drawImage(face,0,0,t.width,t.height);
 const d=g.getImageData(0,0,t.width,t.height),q=d.data;for(let i=0;i<q.length;i+=4){const v=q[i+(night?1:0)];q[i]=q[i+1]=q[i+2]=0;q[i+3]=v;}g.putImageData(d,0,0);c.drawImage(t,x,y);
}
function paint(key,slot,w,h,c){
 const colour=r=>{c.fillStyle=c.strokeStyle=r?'#f00':'#000';};colour(0);
 const [kind,arg]=key.split(/:(.*)/s);
 if(kind==='hero'){
  const o=slot.getBoundingClientRect(),f=$('.ink-hero .portrait').getBoundingClientRect();portrait(c,f.x-o.x,f.y-o.y,f.width,f.height);
  const st=getComputedStyle($('.ink-hero h1'));c.font=`${st.fontWeight} ${st.fontSize} ${st.fontFamily}`;c.letterSpacing=st.letterSpacing==='normal'?'0px':st.letterSpacing;
  $$('.ink-hero h1 span').forEach(s=>{const r=s.getBoundingClientRect(),m=c.measureText('K');c.fillText(s.textContent,r.x-o.x,r.y-o.y+(r.height-m.fontBoundingBoxAscent-m.fontBoundingBoxDescent)/2+m.fontBoundingBoxAscent);});
 }else if(kind==='year'||kind==='word')word(c,w,h,arg,DISPLAY,800);
 else if(kind==='sign'){word(c,w,h*.86,'Krishna',HAND,400);colour(1);c.lineWidth=Math.max(4,w*.009);c.lineCap='round';c.beginPath();c.moveTo(w*.2,h*.86);c.bezierCurveTo(w*.4,h*.78,w*.6,h*.94,w*.82,h*.8);c.stroke();}
 else figure(c,kind,w,h);
}
const cache=new Map();
// Spread the drops evenly over the drawing, like a printer placing dots.
function shape(key,slot){
 const r=slot.getBoundingClientRect(),w=Math.max(2,Math.round(r.width)),h=Math.max(2,Math.round(r.height)),id=`${key}|${w}|${h}|${night}`;if(cache.has(id))return cache.get(id);
 const t=document.createElement('canvas');t.width=w;t.height=h;const c=t.getContext('2d',{willReadFrequently:true});paint(key,slot,w,h,c);
 const px=c.getImageData(0,0,w,h).data,err=new Float32Array(w*h+w+2);let sum=0;for(let i=3;i<px.length;i+=4)sum+=px[i];sum/=255;
 const s=Math.min(1,N/Math.max(sum,1)),list=[];
 for(let y=0;y<h;y++){const rtl=y&1;for(let q=0;q<w;q++){const x=rtl?w-1-q:q,i=y*w+x,v=px[i*4+3]/255*s+err[i],on=v>=.5?1:0;if(on)list.push(i);const e=v-on,d=rtl?-1:1;if(!px[i*4+3]&&!on)continue;if(x+d>=0&&x+d<w)err[i+d]+=e*7/16;if(x-d>=0&&x-d<w)err[i+w-d]+=e*3/16;err[i+w]+=e*5/16;if(x+d>=0&&x+d<w)err[i+w+d]+=e/16;}}
 const out=new Float32Array(N*3),n=list.length||1;for(let i=n-1;i>0;i--){const j=Math.random()*(i+1)|0;[list[i],list[j]]=[list[j],list[i]];}
 for(let i=0;i<N;i++){const o=list[i%n]||0,far=i>=n?1.5:.7;out[i*3]=o%w+.5+(Math.random()-.5)*far;out[i*3+1]=(o/w|0)+.5+(Math.random()-.5)*far;out[i*3+2]=px[o*4]>128?1:0;}
 if(cache.size>14)cache.delete(cache.keys().next().value);cache.set(id,out);return out;
}
// Pair drops with nearby targets so the ink flows across instead of exploding.
const BINS=192,rank=(value,out)=>{const count=new Uint32Array(BINS+1),b=new Uint8Array(N);for(let i=0;i<N;i++){b[i]=Math.max(0,Math.min(BINS-1,value(i)*BINS|0));count[b[i]+1]++;}for(let i=0;i<BINS;i++)count[i+1]+=count[i];for(let i=0;i<N;i++)out[count[b[i]]++]=i;return out;};
const ia=new Uint32Array(N),ib=new Uint32Array(N);
let slot=null,key='',ox=0,oy=0;
function become(k,s,instant){
 key=k;slot=s;const pts=shape(k,s),r=s.getBoundingClientRect();ox=r.x;oy=r.y;
 rank(i=>pos[i*2]/W*.75+Math.random()*.25,ia);rank(i=>pts[i*3]/r.width*.75+Math.random()*.25,ib);
 for(let j=0;j<N;j++){const a=ia[j],b=ib[j]*3;goal[a*2]=pts[b];goal[a*2+1]=pts[b+1];tint[a]=pts[b+2];}
 if(instant)settle();
}
function settle(){for(let i=0;i<N;i++){pos[i*2]=ox+goal[i*2];pos[i*2+1]=oy+goal[i*2+1];vel[i*2]=vel[i*2+1]=0;look[i*2+1]=tint[i];}}

/* ---------- movement ---------- */
let mx=-1e4,my=-1e4,held=false,still=reduced,spill=0,t=0,last=0,raf=0,burst=0;
function step(dy){
 t+=.016;const spilling=spill>0;if(spilling)spill--;
 for(let i=0,j=0;i<N;i++,j+=2){
  let x=pos[j],y=pos[j+1]+dy*.92,vx=vel[j],vy=vel[j+1];const s=seed[i];
  if(spilling){vy+=.55+s*.35;vx+=(s-.5)*.12;const floor=H-3-s*s*34;if(y>floor){y=floor;vy*=-.22;vx*=.9;}vx*=.99;x+=vx;y+=vy;}
  else{
   const gx=ox+goal[j]+Math.sin(t*1.3+s*40)*.55,gy=oy+goal[j+1]+Math.cos(t*1.1+s*57)*.55,dx=gx-x,dyy=gy-y,far=Math.min(1,(Math.abs(dx)+Math.abs(dyy))/160),k=.012+s*.026;
   const a=Math.sin(x*.0061+t*.7)*2.1+Math.cos(y*.0073-t*.5)*2.1;
   vx+=dx*k+Math.cos(a)*far*.85;vy+=dyy*k+Math.sin(a)*far*.85;
   const px=x-mx,py=y-my,d2=px*px+py*py;
   if(held){if(d2<90000&&d2>1){const d=Math.sqrt(d2),f=(1-d/300)*2.6;vx-=px/d*f+py/d*f*.7;vy-=py/d*f-px/d*f*.7;}}
   else if(burst&&d2<90000){const d=Math.sqrt(d2)+1,f=(1-d/300)*34;vx+=px/d*f*(.4+s);vy+=py/d*f*(.4+s);}
   else if(d2<8100){const d=Math.sqrt(d2)+.1,f=(1-d/90)*3.4;vx+=px/d*f;vy+=py/d*f;}
   vx*=.845;vy*=.845;x+=vx;y+=vy;
  }
  pos[j]=x;pos[j+1]=y;vel[j]=vx;vel[j+1]=vy;look[j+1]+=(tint[i]-look[j+1])*.06;
 }
 burst=0;
}
const chosen={word:'word:TypeScript'};
function current(){
 let best=null,score=1e9;const mid=H*.5;
 for(const s of $$('.scene')){const r=s.getBoundingClientRect(),d=r.top<=mid&&r.bottom>=mid?0:Math.min(Math.abs(r.top-mid),Math.abs(r.bottom-mid));if(d<score){score=d;best=s;}}
 const k=best.dataset.scene;
 return k==='year'?['year:'+best.dataset.year,$('.ink-pin .slot')]:[k==='word'?chosen.word:k,best.querySelector('.slot')];
}
let ready=false,scrolled=0;
function frame(now){
 raf=0;if(!ready)return;
 const [k,s]=current(),r=s.getBoundingClientRect();let dy=0;
 if(k!==key||s!==slot){dy=scrolled-scrollY;become(k,s,still);}else{dy=r.y-oy;ox=r.x;oy=r.y;}
 scrolled=scrollY;
 if(still)settle();else{const n=Math.min(2,Math.max(1,Math.round((now-last)/16.7)));for(let i=0;i<n;i++)step(i?0:dy);}
 last=now;draw();if(!still&&!document.hidden)queue();
}
const queue=()=>{if(!raf)raf=requestAnimationFrame(frame);};
addEventListener('scroll',queue,{passive:true});
document.addEventListener('visibilitychange',queue);
addEventListener('pointermove',e=>{mx=e.clientX;my=e.clientY;},{passive:true});
document.addEventListener('pointerleave',()=>{mx=my=-1e4;});
addEventListener('pointerdown',e=>{if(e.target.closest('a,button,input,portfolio-theme-picker'))return;mx=e.clientX;my=e.clientY;held=e.pointerType==='mouse';if(!held)burst=1;},{passive:true});
const up=e=>{if(held)burst=1;held=false;if(e.pointerType!=='mouse')setTimeout(()=>{mx=my=-1e4;},60);};
addEventListener('pointerup',up,{passive:true});addEventListener('pointercancel',up,{passive:true});
let wait=0;addEventListener('resize',()=>{clearTimeout(wait);wait=setTimeout(()=>{if(innerWidth===W&&Math.abs(innerHeight-H)<120)return;size();cache.clear();key='';queue();},160);});
document.addEventListener('click',e=>{
 const b=e.target.closest('[data-ink-word],[data-ink-act]');if(!b)return;
 if(b.dataset.inkWord){chosen.word='word:'+b.dataset.inkWord;$$('[data-ink-word]').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));if(innerWidth<900)$('#skills .slot').scrollIntoView({block:'center',behavior:reduced?'instant':'smooth'});}
 if(b.dataset.inkAct==='spill'){if(still){still=false;$('[data-ink-act=still]').setAttribute('aria-pressed','false');}spill=95;}
 if(b.dataset.inkAct==='still'){still=!still;b.setAttribute('aria-pressed',String(still));}
 if(b.dataset.inkAct==='night'){night=!night;root.classList.toggle('night',night);b.setAttribute('aria-pressed',String(night));key='';}
 queue();
});
face.src=canvas.dataset.face;art.src='assets/art/livingink/figures.webp?v=e68fef34';art.decode().catch(()=>{}).then(()=>{cache.clear();key='';queue();});
Promise.all([face.decode().catch(()=>{}),document.fonts.load(`800 80px ${DISPLAY}`),document.fonts.load(`80px ${HAND}`)]).then(()=>{
 size();try{const [k,s]=current();become(k,s,still);}catch{root.classList.add('no-ink');return;}
 ready=true;scrolled=scrollY;root.classList.add('inked');queue();
});
canvas.addEventListener('webglcontextlost',()=>{ready=false;root.classList.remove('inked');root.classList.add('no-ink');});
})();
