/* All photograph samples come from the original camp image. */
let stopMotion=()=>{};
function setupMotion(){
 stopMotion();
 const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
 const media=[...document.querySelectorAll('[data-parallax]')];
 const section=document.getElementById('map-story'),canvas=document.getElementById('map-canvas');
 let frame=0,active=true,drawMap=()=>false,observer,parallaxDirty=true;
 const clamp=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),ease=x=>x*x*(3-2*x);
 const update=()=>{frame=0;if(!active)return;if(!reduced&&parallaxDirty){parallaxDirty=false;media.forEach(el=>{
   const r=el.parentElement.getBoundingClientRect();const hero=el.classList.contains('hero-bg'),land=el.parentElement.classList.contains('landscape-band');
   const extra=el.parentElement.classList.contains("parallax-photo");const max=hero?118:land?128:extra?35:58;const amount=clamp((innerHeight/2-r.top-r.height/2)*(hero?.25:land?.24:.16),-max,max);
   if(r.bottom> -180&&r.top<innerHeight+180)el.style.setProperty('--parallax',amount+'px')
 })}if(drawMap())request()};
 const request=()=>{if(!frame&&active)frame=requestAnimationFrame(update)};
 if(!reduced&&'IntersectionObserver' in window){
   const groups=['.hero-editorial','.section-heading','.scripture-inner','.map-copy','.video-intro','.landscape-caption','.story-copy','.archive-teaser > div','.callout','.page-head','.feature-grid','.station-card','.page-photography','.archive-card','.mission-chapter','.mission-pair','.v7-diptych','.faq-group','.story-list li > div'];
   observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('motion-visible');observer.unobserve(e.target)}}),{threshold:.09});
   document.querySelectorAll(groups.join(',')).forEach(group=>[...group.children].forEach((el,i)=>{
     el.classList.add('motion-reveal');el.style.setProperty('--reveal-delay',Math.min(i,4)*105+'ms');observer.observe(el)
   }));
 }
 if(section&&canvas&&!reduced){
   const ctx=canvas.getContext('2d'),img=section.querySelector('.map-reveal'),pin=section.querySelector('.map-pin-label');
   const poly=[[.30,.02],[.35,.05],[.41,.025],[.49,.08],[.48,.17],[.56,.20],[.61,.15],[.70,.18],[.75,.25],[.86,.30],[.89,.41],[.81,.48],[.71,.49],[.65,.55],[.58,.51],[.55,.43],[.49,.47],[.47,.55],[.39,.54],[.39,.65],[.34,.73],[.37,.83],[.44,.85],[.43,.89],[.52,.91],[.63,.95],[.61,.99],[.54,.97],[.47,.94],[.39,.91],[.31,.85],[.30,.76],[.33,.67],[.34,.55],[.28,.48],[.25,.41],[.21,.35],[.24,.25],[.13,.18],[.17,.11],[.24,.10]];
   const inside=(x,y,polygon)=>{let b=false;for(let i=0,j=polygon.length-1;i<polygon.length;j=i++){const [a,c]=polygon[i],[d,e]=polygon[j];if((c>y)!=(e>y)&&x<(d-a)*(y-c)/(e-c)+a)b=!b}return b};
   // Spatial ordering keeps nearby particles together during the transition.
   const morton=(x,y)=>{let z=0,a=Math.round(x*1023),b=Math.round(y*1023);for(let k=0;k<10;k++)z|=((a>>k&1)<<(2*k))|((b>>k&1)<<(2*k+1));return z};
   const order=(a,b)=>morton(a[0],a[1])-morton(b[0],b[1]);
   const source=[];for(let y=.01;y<1;y+=.0078)for(let x=.10;x<.92;x+=.0078)if(inside(x,y,poly))source.push([x,y]);source.sort(order);
   // Approximate hand-traced foreground envelope: the upper wall stays out
   // of the particle portrait, then the complete unmodified photo emerges.
   const foreground=[[0,.40],[.025,.36],[.045,.30],[.10,.30],[.13,.39],[.21,.40],[.25,.26],[.29,.25],[.33,.33],[.39,.24],[.42,.23],[.45,.29],[.48,.24],[.52,.24],[.56,.35],[.60,.29],[.65,.21],[.69,.23],[.72,.38],[.77,.40],[.81,.30],[.86,.27],[.91,.35],[.96,.40],[1,.40],[1,1],[0,1]];
   let target=[],progress=0,lastW=0,lastH=0,lastP=-1,startedAt=null;
   const sample=()=>{if(!img.naturalWidth)return;try{
    const c=document.createElement('canvas');c.width=110;c.height=Math.round(110*img.naturalHeight/img.naturalWidth);const x=c.getContext('2d');x.drawImage(img,0,0,c.width,c.height);const d=x.getImageData(0,0,c.width,c.height).data;
    const points=[],edges=[];const lum=(i,j)=>{const k=(j*c.width+i)*4;return d[k]*.299+d[k+1]*.587+d[k+2]*.114};
    for(let j=1;j<c.height-1;j++)for(let i=1;i<c.width-1;i++){const u=(i+.5)/c.width,v=(j+.5)/c.height,k=(j*c.width+i)*4;if(inside(u,v,foreground)){const point=[u,v,d[k],d[k+1],d[k+2]];points.push(point);const gradient=Math.abs(lum(i+1,j)-lum(i-1,j))+Math.abs(lum(i,j+1)-lum(i,j-1));if(gradient>32)edges.push(point)}}
    if(edges.length>100){points.splice(0,points.length,...edges)}
    points.sort(order);lastP=-1;target=source.map((_,i)=>points[Math.min(points.length-1,Math.floor((i+.5)*points.length/source.length))]);request();
   }catch{section.classList.add('motion-off')}};
   img.complete?sample():img.addEventListener('load',sample,{once:true});
   img.addEventListener('error',()=>section.classList.add('motion-off'),{once:true});
   drawMap=()=>{
     if(section.classList.contains('motion-off'))return false;
     const stage=canvas.parentElement.getBoundingClientRect(),w=stage.width,h=stage.height;
     if(!w||!h)return false;
     const header=document.getElementById('header').getBoundingClientRect().height;
     const visible=Math.max(0,Math.min(stage.bottom,innerHeight)-Math.max(stage.top,header))/h;
     // Play once when the artwork is in view. No sticky scroll track or further scroll input.
     const now=performance.now(),duration=3500;
     if(startedAt===null&&visible>=.40&&target.length)startedAt=now;
     progress=startedAt===null?0:clamp((now-startedAt)/duration);
     const moving=startedAt!==null&&progress<1&&visible>0;
     if(visible===0&&lastP>=0)return false;
     if(lastP===progress&&lastW===w&&lastH===h&&target.length)return moving;lastP=progress;lastW=w;lastH=h;
     const dpr=Math.min(devicePixelRatio||1,2);if(canvas.width!==Math.round(w*dpr)||canvas.height!==Math.round(h*dpr)){canvas.width=Math.round(w*dpr);canvas.height=Math.round(h*dpr)}ctx.setTransform(dpr,0,0,dpr,0,0);ctx.clearRect(0,0,w,h);
     const m=ease(clamp((progress-.17)/.58)),reveal=ease(clamp((progress-.63)/.35));
     const ratio=img.naturalWidth/img.naturalHeight||1.35,tw=Math.min(w*.99,h*.96*ratio),th=tw/ratio,tx=(w-tw)/2,ty=(h-th)/2;
     Object.assign(img.style,{width:tw+'px',height:th+'px',left:tx+'px',top:ty+'px',opacity:target.length?reveal:0});
     const mh=Math.min(h*.91,w*1.32),mw=mh*.69,mx=(w-mw)/2,my=(h-mh)/2;
     pin.style.left=(mx+.42*mw+12)+'px';pin.style.top=(my+.06*mh)+'px';pin.style.opacity=1-ease(clamp((progress-.26)/.32));
     if(reveal>=.999&&target.length)return moving;
     const blend=target.length?m:0;
     ctx.globalAlpha=1-(target.length?reveal:0);
     const batches=new Map();
     for(let i=0;i<source.length;i++){
       const s=source[i],t=target[i]||[s[0],s[1],192,184,145],gold=Math.hypot(s[0]-.42,s[1]-.07)<.044;
       const cr=gold?245:192,cg=gold?194:184,cb=gold?111:145;
       const q=v=>Math.max(0,Math.min(255,Math.round(v/12)*12));
       const color='rgb('+q(cr+(t[2]-cr)*blend)+','+q(cg+(t[3]-cg)*blend)+','+q(cb+(t[4]-cb)*blend)+')';
       const arc=Math.sin(Math.PI*blend);const px=mx+s[0]*mw+(tx+t[0]*tw-mx-s[0]*mw)*blend+Math.sin(i*.071)*w*.055*arc,py=my+s[1]*mh+(ty+t[1]*th-my-s[1]*mh)*blend+Math.cos(i*.053)*h*.08*arc;
       const size=Math.max(1.2,Math.min(3.4,mh*.0045))*(1+blend*.45);let path=batches.get(color);if(!path){path=new Path2D();batches.set(color,path)}const rad=size*.48;path.moveTo(px+rad,py);path.arc(px,py,rad,0,Math.PI*2);
     }
     for(const [color,path] of batches){ctx.fillStyle=color;ctx.fill(path)}
     ctx.globalAlpha=1;return moving;
   };
 }else if(section)section.classList.add('motion-off');
 const onViewport=()=>{parallaxDirty=true;request()};
 addEventListener('scroll',onViewport,{passive:true});addEventListener('resize',onViewport);request();
 stopMotion=()=>{active=false;cancelAnimationFrame(frame);observer?.disconnect();removeEventListener('scroll',onViewport);removeEventListener('resize',onViewport)};
}
