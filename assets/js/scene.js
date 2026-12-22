/* Living scenes: a painting with a depth map gets real parallax, and can cross-fade to a second light.
   <div class="scene" data-depth="x.webp" [data-alt="y.webp" data-when="body.night"] [data-fx="rain|water|embers|snow"] [data-line=".6"] [data-move="1"]><img ...></div>
   Without WebGL, JavaScript or motion the plain <img> stays. */
(()=>{
'use strict';
const calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
const FX={rain:1,water:2,embers:3,snow:4};
const VS='attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}';
const FS=`precision highp float;uniform sampler2D A,B,Z;uniform vec2 res,look,img,pos;uniform float t,k,fx,line,calm;
float h(vec2 p){p=fract(p*vec2(123.34,345.45));p+=dot(p,p+34.345);return fract(p.x*p.y);}
float drops(vec2 f,float n,float v){vec2 p=vec2(f.x*n+f.y*n*.14,f.y*3.);float c=floor(p.x),r=h(vec2(c,n)),y=fract(p.y*.5-t*v*(.8+r*.5)+r*7.);return smoothstep(.5,0.,abs(fract(p.x)-.5)*2.6)*smoothstep(0.,.06,y)*smoothstep(.16,.06,y)*step(.5,r);}
float dots(vec2 f,float n,vec2 v,float s){vec2 p=f*n+v*t;vec2 c=floor(p),g=fract(p)-.5;float r=h(c);vec2 o=vec2(h(c+3.1),h(c+7.7))-.5;return smoothstep(s*(.4+r),0.,length(g-o*.7))*step(.55,r);}
void main(){vec2 f=gl_FragCoord.xy/res;f.y=1.-f.y;float ra=res.x/res.y,ri=img.x/img.y;vec2 s=ra<ri?vec2(ra/ri,1.):vec2(1.,ri/ra);
vec2 uv=(1.-s)*pos+f*s;uv=(uv-.5)/1.05+.5;vec2 q=uv;for(int i=0;i<6;i++)q=uv+look*(texture2D(Z,q).r-.35);
float z=texture2D(Z,q).r;
if(fx>1.5&&fx<2.5){float w=smoothstep(line,line+.05,q.y)*(1.-calm);q+=w*(q.y-line)*vec2(sin(q.y*140.-t*1.7+sin(q.x*21.)*1.5)*.006,sin(q.x*30.+t*1.1)*.003);}
vec3 c=mix(texture2D(A,q).rgb,texture2D(B,q).rgb,k);
if(calm<.5){vec2 g=vec2(f.x*ra,f.y);
if(fx>.5&&fx<1.5)c+=vec3(.7,.82,1.)*(drops(f,70.*ra*.6,1.5)*.16+drops(f+.3,36.*ra*.6,1.9)*.26);
if(fx>2.5&&fx<3.5)c+=vec3(1.,.5,.16)*(dots(g,9.,vec2(.1,.55),.07)+dots(g+.37,5.,vec2(-.12,.8),.06)*1.2)*(.55+.45*sin(t*3.+g.x*9.));
if(fx>3.5)c=mix(c,vec3(1.),.8*min(1.,dots(g,14.,vec2(.2,-.5),.09)+dots(g+.4,8.,vec2(.3,-.9),.08)));}
gl_FragColor=vec4(c,1.);}`;
const load=src=>new Promise((ok,no)=>{const i=new Image();i.onload=()=>ok(i);i.onerror=no;i.src=src;});
for(const box of document.querySelectorAll('.scene[data-depth]')){
 const base=box.querySelector('img'),d=box.dataset,view=document.createElement('canvas');let gl,U={},raf=0,seen=false,started=false,k=0,px=0,py=0,tx=0,ty=0,last=0,alt=!d.alt,busy=false;
 view.setAttribute('aria-hidden','true');view.className='scene-view';
 const on=()=>d.when?!!document.querySelector(d.when):false,force=()=>d.mix!==undefined?+d.mix:on()?1:0;
 const tex=(n,im)=>{const x=gl.createTexture();gl.activeTexture(gl.TEXTURE0+n);gl.bindTexture(gl.TEXTURE_2D,x);for(const [a,b] of [[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE],[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR]])gl.texParameteri(gl.TEXTURE_2D,a,b);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,im);};
 async function start(){if(started)return;started=true;try{
  await base.decode?.().catch(()=>{});const [a,z]=await Promise.all([load(base.currentSrc||base.src),load(d.depth)]);
  gl=view.getContext('webgl',{antialias:false,alpha:false});if(!gl)return;const p=gl.createProgram();
  for(const [t,src] of [[gl.VERTEX_SHADER,VS],[gl.FRAGMENT_SHADER,FS]]){const s=gl.createShader(t);gl.shaderSource(s,src);gl.compileShader(s);if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(s));gl.attachShader(p,s);}
  gl.linkProgram(p);gl.useProgram(p);gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);const l=gl.getAttribLocation(p,'a');gl.enableVertexAttribArray(l);gl.vertexAttribPointer(l,2,gl.FLOAT,false,0,0);
  for(const n of ['A','B','Z','res','look','img','pos','t','k','fx','line','calm'])U[n]=gl.getUniformLocation(p,n);['A','B','Z'].forEach((n,i)=>gl.uniform1i(U[n],i));tex(0,a);tex(1,a);tex(2,z);
  gl.uniform2f(U.img,a.width,a.height);gl.uniform1f(U.fx,FX[d.fx]||0);gl.uniform1f(U.line,+(d.line||.6));gl.uniform1f(U.calm,calm?1:0);
  base.after(view);wake();}catch(e){gl=null;console.warn('Scene stays still:',e.message);}}
 async function second(){if(alt||busy)return;busy=true;try{tex(1,await load(d.alt));alt=true;}catch{}busy=false;wake();}
 function draw(now){raf=0;if(!gl||!seen||document.hidden)return;const dt=Math.min(.05,(now-last)/1000);last=now;const want=force();if(want&&!alt)second();
  k+=((alt?want:0)-k)*(calm?1:Math.min(1,dt*3));px+=(tx-px)*Math.min(1,dt*3.5);py+=(ty-py)*Math.min(1,dt*3.5);
  const r=box.getBoundingClientRect(),q=Math.min(devicePixelRatio||1,1.5),w=Math.max(1,Math.round(r.width*q)),h=Math.max(1,Math.round(r.height*q));if(view.width!==w||view.height!==h){view.width=w;view.height=h;gl.viewport(0,0,w,h);}
  const o=getComputedStyle(base).objectPosition.split(' ').map(v=>parseFloat(v)/100),m=+(d.move||1),y=calm?0:Math.max(-1,Math.min(1,r.top/innerHeight));
  gl.uniform2f(U.res,w,h);gl.uniform2f(U.pos,o[0],o[1]);gl.uniform2f(U.look,calm?0:(-px*.034+Math.sin(now*.00023)*.005)*m,calm?0:(-py*.018-y*.02)*m);gl.uniform1f(U.t,(now/1000)%1000);gl.uniform1f(U.k,k*k*(3-2*k));gl.drawArrays(gl.TRIANGLES,0,3);
  if(!calm)raf=requestAnimationFrame(draw);}
 const wake=()=>{if(!raf&&gl)raf=requestAnimationFrame(draw);};
 if(matchMedia('(hover:hover)').matches)addEventListener('pointermove',e=>{tx=e.clientX/innerWidth-.5;ty=e.clientY/innerHeight-.5;},{passive:true});
 new IntersectionObserver(e=>{seen=e[0].isIntersecting;if(seen){start();wake();}},{rootMargin:'200px'}).observe(box);
 view.addEventListener('webglcontextlost',e=>{e.preventDefault();gl=null;view.remove();});
 document.addEventListener('visibilitychange',wake);addEventListener('resize',wake);new MutationObserver(wake).observe(box,{attributes:true});for(const n of [document.documentElement,document.body])new MutationObserver(wake).observe(n,{attributes:true,attributeFilter:['class']});
}
})();
