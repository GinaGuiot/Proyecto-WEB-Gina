
const G=["#ff9500","#dfff00","#00f51a","#087df5","#ef00d8","#ff080d"];
const GN=["Género A","Género B","Género C","Género D","Género E","Género F"];
const C={bg:"#000",ink:"#f2f0ec",gray:"#707070"};
const TAU=Math.PI*2;
const still=matchMedia("(prefers-reduced-motion: reduce)").matches;
function rng(s){return()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
const sm=x=>x*x*(3-2*x), cl=x=>Math.max(0,Math.min(1,x));
document.getElementById("key").innerHTML=G.map((c,i)=>`<span><i style="background:${c}"></i>${GN[i]}</span>`).join("");

function setup(id){
  const cv=document.getElementById(id),ctx=cv.getContext("2d");
  const o={cv,ctx,w:0,h:0};
  const fit=()=>{const d=Math.min(devicePixelRatio||1,2),w=cv.clientWidth,h=cv.clientHeight;
    o.w=w;o.h=h;cv.width=w*d;cv.height=h*d;ctx.setTransform(d,0,0,d,0,0)};
  fit();new ResizeObserver(fit).observe(cv);return o;
}

/* LOOP 1 · universo de artistas (24 s) */
const L1=setup("c1"),T1=24,R1=rng(7),tip=document.getElementById("tip");
const arts=Array.from({length:36},()=>({m:Math.pow(R1(),2.2),g:Math.floor(R1()*6),k:1+Math.floor(R1()*3),p:R1()*TAU,ph:R1()*TAU,x:0,y:0,r:0}))
  .sort((a,b)=>b.m-a.m);
arts.forEach((a,i)=>{a.name="Artista "+String(i+1).padStart(2,"0");a.min=Math.round(90+a.m*4200)});
let hover=-1;
function draw1(t){
  const {ctx,w,h}=L1;ctx.clearRect(0,0,w,h);
  const s=Math.min(w,h),cx=w/2,cy=h/2,step=s*0.075;
  arts.forEach((a,i)=>{
    const rr=step*Math.sqrt(i+.6)*1.12,ang=i*2.39996;
    const u=TAU*t/T1*a.k+a.p, dr=s*0.014;
    a.x=cx+Math.cos(ang)*rr+Math.cos(u)*dr; a.y=cy+Math.sin(ang)*rr*.82+Math.sin(u)*dr;
    a.r=(s*0.014+s*0.075*Math.sqrt(a.m))*(1+.05*Math.sin(TAU*t/T1*2+a.ph));
    ctx.beginPath();ctx.arc(a.x,a.y,a.r,0,TAU);ctx.fillStyle=G[a.g];
    ctx.globalAlpha=(hover<0||hover===i)?.95:.35;ctx.fill();ctx.globalAlpha=1;
    if(hover===i){ctx.lineWidth=2;ctx.strokeStyle=C.ink;ctx.stroke()}
  });
  if(hover>=0){const a=arts[hover];tip.style.left=a.x+"px";tip.style.top=(a.y-a.r)+"px"}
}
function pick(e){
  const r=L1.cv.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top;
  let f=-1;arts.forEach((a,i)=>{if(Math.hypot(x-a.x,y-a.y)<=a.r+3)f=i});
  if(f!==hover){hover=f;
    if(f<0){tip.style.opacity=0}else{const a=arts[f];
      tip.innerHTML=`<b>${a.name}</b><i style="background:${G[a.g]}"></i>${GN[a.g]}<br>${a.min.toLocaleString("es-ES")} min de escucha<em>ejemplo · clic para ver su historia</em>`;
      tip.style.opacity=1}
    L1.cv.style.cursor=f<0?"default":"pointer";
    if(still)draw1(6);
  }
}
L1.cv.addEventListener("pointermove",pick);
L1.cv.addEventListener("pointerdown",pick);
L1.cv.addEventListener("pointerleave",()=>{hover=-1;tip.style.opacity=0;if(still)draw1(6)});

/* LOOP 2 · una década de escuchas (36 s) */
const L2=setup("c2"),T2=36,R2=rng(21);
const years=[2018,2019,2020,2021,2022,2023,2024,2025,2026];
const hrs=[12,37,52,64,88,120,95,70,45]; // ejemplo
const rings=years.map((y,i)=>({y,dir:i%2?-1:1,k:1+(i%2),p:R2()*TAU,
  dots:Array.from({length:10+Math.round(hrs[i]/6)},()=>({a:R2()*TAU,s:.4+R2()*.6,g:Math.floor(R2()*6)}))}));
let hover2=-1,pinned2=-1,shown2=-2;
const info2=document.getElementById("info2");
function render2(){
  const i=pinned2>=0?pinned2:hover2;
  if(i===shown2)return;shown2=i;
  if(i<0){info2.classList.remove("on");return}
  const g=rings[i],n=g.dots.length,cnt=GN.map((_,k)=>g.dots.filter(d=>d.g===k).length),top=cnt.indexOf(Math.max(...cnt));
  info2.innerHTML=`<span class="y">${g.y}</span><dl><dt>Escucha</dt><dd>${hrs[i]} h</dd><dt>Artistas</dt><dd>${n}</dd><dt>Género principal</dt><dd><span style="color:${G[top]}">●</span> ${GN[top]}</dd></dl><div class="mix" aria-hidden="true">${cnt.map((c,k)=>c?`<i style="width:${100*c/n}%;background:${G[k]}"></i>`:"").join("")}</div><em>Reparto por género · ejemplo</em>`;
  info2.classList.add("on");
}
function pick2(e,click){
  const r=L2.cv.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top;
  const d=Math.hypot(x-L2.w/2,y-L2.h/2),tol=Math.max(10,Math.min(L2.w,L2.h)*.022);
  let f=-1,best=1e9;rings.forEach((g,i)=>{const k=Math.abs(d-(g.R||0));if(k<=tol&&k<best){best=k;f=i}});
  if(click){pinned2=(f===pinned2)?-1:f}
  if(click||e.pointerType==="mouse")hover2=f;
  L2.cv.style.cursor=f<0?"default":"pointer";
  render2();if(still)draw2(24);
}
L2.cv.addEventListener("pointermove",e=>{if(e.pointerType==="mouse")pick2(e,false)});
L2.cv.addEventListener("pointerdown",e=>pick2(e,true));
L2.cv.addEventListener("pointerleave",()=>{hover2=-1;render2();if(still)draw2(24)});

function draw2(t){
  const {ctx,w,h}=L2;ctx.clearRect(0,0,w,h);
  const ai=pinned2>=0?pinned2:hover2;
  const s=Math.min(w,h),cx=w/2,cy=h/2,n=rings.length;
  const ph=(t%T2)/T2, fade=1-sm(cl((ph-.94)/.06)), pos=ph/.94*n;
  const cur=Math.min(n-1,Math.floor(pos));
  rings.forEach((g,i)=>{
    const R=s*(.14+.34*i/(n-1));
    g.R=R;
    const foc=ai===i,lit=foc?1:sm(cl(pos-i))*fade,dim=(ai>=0&&!foc)?.4:1;
    ctx.globalAlpha=dim;
    ctx.beginPath();ctx.arc(cx,cy,R,0,TAU);ctx.lineWidth=foc?3:(i===cur?1.5:1);
    ctx.strokeStyle=foc||(ai<0&&i===cur&&fade>.5)?C.ink:`rgba(112,112,112,${.25+.35*lit})`;ctx.stroke();
    g.dots.forEach(d=>{
      const a=d.a+g.p+g.dir*TAU*t/T2*g.k;
      const r=s*.007+s*.012*d.s*hrs[i]/120;
      ctx.beginPath();ctx.arc(cx+Math.cos(a)*R,cy+Math.sin(a)*R,r,0,TAU);
      ctx.fillStyle=lit>.5?G[d.g]:C.gray;ctx.globalAlpha=(lit>.5?1:.5)*dim;ctx.fill();ctx.globalAlpha=dim;
    });
    ctx.globalAlpha=1;
  });
  ctx.fillStyle=C.ink;ctx.textAlign="center";ctx.textBaseline="middle";
  ctx.font=`${Math.round(s*.065)}px "Instrument Serif",Georgia,serif`;
  ctx.globalAlpha=ai>=0?1:.4+.6*fade;ctx.fillText(years[ai>=0?ai:cur],cx,cy);ctx.globalAlpha=1;
}

/* LOOP 3 · mapa de géneros (24 s) */
const L3=setup("c3"),T3=24,tip3=document.getElementById("tip3");
const mixHex=(c,t,a)=>{const p=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16));const x=p(c),y=p(t);return"rgb("+x.map((v,i)=>Math.round(v+(y[i]-v)*a)).join(",")+")"};
const gen=GN.map((n,g)=>({n,min:0,cnt:0,k:1+(g%3),ph:g*1.7,x:0,y:0,w:0,h:0}));
arts.forEach(a=>{gen[a.g].min+=a.min;gen[a.g].cnt++});
const totAll=gen.reduce((s,o)=>s+o.min,0),maxGen=Math.max(...gen.map(o=>o.min));
let hover3=-1,lay3k="";
const byGen=GN.map((_,g)=>arts.filter(a=>a.g===g));
/* coloca los seis géneros como círculos que no se pisan, ajustados a la zona libre */
function layout3(w,h){
  const k=w+"x"+h;if(lay3k===k)return;lay3k=k;
  const wide=w>=700,Rg=wide?{x:w*.08,y:h*.07,w:w*.84,h:h*.86}:{x:w*.05,y:h*.06,w:w*.9,h:h*.46};
  const P=gen.map((o,i)=>({r:.3+.7*Math.sqrt(o.min/maxGen),x:Math.cos(i*1.1+.4)*1.2,y:Math.sin(i*1.1+.4)*1.2}));
  for(let it=0;it<400;it++)for(let i=0;i<6;i++){
    P[i].x*=.995;P[i].y*=.995;
    for(let j=i+1;j<6;j++){
      const dx=P[j].x-P[i].x,dy=P[j].y-P[i].y,d=Math.hypot(dx,dy)||.01,m=P[i].r+P[j].r+.06;
      if(d<m){const f=(m-d)/2/d;P[i].x-=dx*f;P[i].y-=dy*f;P[j].x+=dx*f;P[j].y+=dy*f}
    }
  }
  let x0=1e9,x1=-1e9,y0=1e9,y1=-1e9;
  P.forEach(p=>{x0=Math.min(x0,p.x-p.r);x1=Math.max(x1,p.x+p.r);y0=Math.min(y0,p.y-p.r);y1=Math.max(y1,p.y+p.r)});
  const sc=Math.min(Rg.w/(x1-x0),Rg.h/(y1-y0))*.94,ox=Rg.x+Rg.w/2-(x0+x1)/2*sc,oy=Rg.y+Rg.h/2-(y0+y1)/2*sc;
  P.forEach((p,i)=>{gen[i].bx=ox+p.x*sc;gen[i].by=oy+p.y*sc;gen[i].br=p.r*sc});
}
function draw3(t){
  const {ctx,w,h}=L3;ctx.clearRect(0,0,w,h);layout3(w,h);
  ctx.textAlign="center";ctx.textBaseline="middle";
  gen.forEach((o,i)=>{
    o.x=o.bx+Math.sin(TAU*t/T3*o.k+o.ph)*o.br*.04;o.y=o.by+Math.cos(TAU*t/T3*o.k+o.ph)*o.br*.04;
    const br=o.br*(1+.025*Math.sin(TAU*t/T3*2+o.ph)),dim=(hover3>=0&&hover3!==i)?.3:1;o.r=br;
    for(let q=0;q<2;q++){
      const u=(t/T3*2+q*.5+i*.13)%1;
      ctx.beginPath();ctx.arc(o.x,o.y,br*(1+.35*u),0,TAU);ctx.strokeStyle=G[i];ctx.lineWidth=1.2;ctx.globalAlpha=dim*.4*(1-u);ctx.stroke();
    }
    ctx.globalAlpha=dim;
    const gr=ctx.createRadialGradient(o.x-br*.3,o.y-br*.35,br*.1,o.x,o.y,br);
    gr.addColorStop(0,mixHex(G[i],"#ffffff",.25));gr.addColorStop(.55,G[i]);gr.addColorStop(1,mixHex(G[i],"#000000",.28));
    ctx.beginPath();ctx.arc(o.x,o.y,br,0,TAU);ctx.fillStyle=gr;ctx.fill();
    if(hover3===i){ctx.lineWidth=2;ctx.strokeStyle=C.ink;ctx.stroke()}
    const ar=byGen[i],n=ar.length,spin=TAU*t/T3*(i%2?-1:1),lt=mixHex(G[i],"#ffffff",.55),dk=mixHex(G[i],"#000000",.35);
    ar.forEach((a,j)=>{
      const rr=br*(.4+.4*Math.sqrt((j+.5)/n)),an=j*2.39996+spin,dr=Math.min(br*.14,br*(.04+.1*Math.sqrt(a.m)));
      ctx.beginPath();ctx.arc(o.x+Math.cos(an)*rr,o.y+Math.sin(an)*rr,dr,0,TAU);ctx.fillStyle=lt;ctx.fill();ctx.lineWidth=1;ctx.strokeStyle=dk;ctx.stroke();
    });
    ctx.fillStyle="#282828";ctx.font=Math.round(br*.26)+'px "Instrument Serif",Georgia,serif';
    ctx.fillText(Math.round(100*o.min/totAll)+" %",o.x,o.y);
  });
  ctx.globalAlpha=1;
  if(hover3>=0){const o=gen[hover3];tip3.style.left=o.x+"px";tip3.style.top=(o.y-o.r)+"px"}
}
function pick3(e){
  const r=L3.cv.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top;
  let f=-1;gen.forEach((o,i)=>{if(o.r&&Math.hypot(x-o.x,y-o.y)<=o.r)f=i});
  if(f!==hover3){hover3=f;
    if(f<0){tip3.style.opacity=0}else{const o=gen[f];
      tip3.innerHTML=`<b>${o.n}</b><i style="background:${G[f]}"></i>${o.cnt} artistas<br>${o.min.toLocaleString("es-ES")} min · ${Math.round(100*o.min/totAll)} % de la escucha<em>ejemplo</em>`;
      tip3.style.opacity=1}
    L3.cv.style.cursor=f<0?"default":"pointer";
    if(still)draw3(0);
  }
}
L3.cv.addEventListener("pointermove",pick3);
L3.cv.addEventListener("pointerdown",pick3);
L3.cv.addEventListener("pointerleave",()=>{hover3=-1;tip3.style.opacity=0;if(still)draw3(0)});

/* HISTORIA DE UN ARTISTA · se abre al hacer clic en un círculo y también se recorre con el scroll */
const D1=setup("d1"),D2=setup("d2"),D3=setup("d3");
const artistEl=document.getElementById("artist"),aStory=document.getElementById("aStory"),aPin=document.getElementById("aPin");
const aPanels=[...document.querySelectorAll(".a-panel")],aIntro=document.getElementById("aIntro"),aTitles=document.getElementById("aTitles"),aCopy=document.getElementById("aCopy"),aHint=document.getElementById("aHint");
const aTitleSpans=[...aTitles.children];
const aNum=document.getElementById("aNum"),aTitle=document.getElementById("aTitle"),aDesc=document.getElementById("aDesc"),aNote=document.getElementById("aNote");
let cur=null,aStories=[],aLast=-2,aQueued=false,aOv=1;
function artistData(i){
  const a=arts[i],r=rng(100+i*13),start=Math.floor(r()*6);
  const w=years.map((y,k)=>k<start?0:(.3+r())*(1+(k-start)*.18)),sw=w.reduce((s,v)=>s+v,0);
  const ym=w.map(v=>Math.round(a.min*v/sw)),plays=Math.round(a.min/3.4);
  const sg=[1,.62,.41,.3,.2].map(v=>v*(.75+r()*.5)).sort((x,y)=>y-x),st=sg.reduce((s,v)=>s+v,0);
  const songs=sg.map((v,k)=>({n:"Canción "+(k+1),p:Math.max(1,Math.round(plays*.7*v/st))}));
  const pk=Math.floor(r()*24);
  const hw=Array.from({length:24},(_,hr)=>{const d=Math.min(Math.abs(hr-pk),24-Math.abs(hr-pk));return Math.exp(-d*d/18)*(.6+r()*.6)+.05});
  return{a,i,ym,plays,songs,hw,start,best:ym.indexOf(Math.max(...ym)),peak:hw.indexOf(Math.max(...hw))};
}
function openArtist(i){
  cur=artistData(i);const a=cur.a,f=n=>n.toLocaleString("es-ES"),note="Datos de ejemplo · se generan hasta tener la exportación real de Spotify.";
  hover=-1;tip.style.opacity=0;
  document.getElementById("aName").textContent=a.name;
  document.getElementById("aGenre").innerHTML=`<i style="background:${G[a.g]}"></i>${GN[a.g]} · ${Math.round(100*a.min/gen[a.g].min)} % de mi escucha en este género`;
  document.getElementById("aFacts").textContent=`${f(a.min)} min · ${f(cur.plays)} reproducciones · puesto ${cur.i+1} de ${arts.length}`;
  aStories=[
    {number:"HISTORIA 01 / 03",title:"Mis años con "+a.name,description:`Lo escucho desde ${years[cur.start]}. Mi año con más escucha fue ${years[cur.best]}, con ${f(cur.ym[cur.best])} min.`,note},
    {number:"HISTORIA 02 / 03",title:"Las canciones que más suenan",description:`La más reproducida suma ${f(cur.songs[0].p)} reproducciones. El tamaño de cada círculo es el número de veces que suena.`,note},
    {number:"HISTORIA 03 / 03",title:"A qué hora lo escucho",description:`Suena sobre todo a las ${cur.peak} h. Cada barra es una hora del día.`,note}
  ];
  aLast=-2;
  artistEl.classList.add("on");artistEl.inert=false;artistEl.setAttribute("aria-hidden","false");artistEl.scrollTop=0;
  document.documentElement.style.overflow="hidden";
  artistEl.focus({preventScroll:true});
  updateArtist();
}
function closeArtist(){
  cur=null;aOv=1;artistEl.classList.remove("on");artistEl.inert=true;artistEl.setAttribute("aria-hidden","true");
  document.documentElement.style.overflow="";
  requestStoryUpdate();
}
artistEl.addEventListener("click",e=>{if(e.target.closest("#aIntro,#aCopy,#aTitles,#aHint"))return;closeArtist()});
addEventListener("keydown",e=>{if(e.key==="Escape"&&cur)closeArtist()});
L1.cv.addEventListener("click",e=>{pick(e);if(hover>=0)openArtist(hover)});

/* mismo recorrido por scroll que las composiciones principales, pero dentro de la historia */
/* composiciones apiladas en vertical: se conectan de arriba abajo */
function aOverviewLayout(index,w,h,mobile){
  return mobile?{x:0,y:h*.12+(index-1)*h*.21,s:.2,o:.96}:{x:-w*.14,y:(index-1)*h*.30,s:.27,o:.96};
}
function aStateLayout(state,index,w,h){
  if(index===state)return{x:0,y:0,s:1,o:1};
  return{x:0,y:index<state?-h*.4:h*.4,s:.19,o:0};
}
function updateArtist(){
  aQueued=false;if(!cur)return;
  const travel=Math.max(1,aStory.offsetHeight-aPin.clientHeight),progress=clamp01(artistEl.scrollTop/travel);
  const w=aPin.clientWidth,h=aPin.clientHeight,mobile=w<700;
  const introEnd=.105,expandEnd=.18;
  let route=0,expand=0;
  if(progress>introEnd){expand=clamp01((progress-introEnd)/(expandEnd-introEnd));route=clamp01((progress-expandEnd)/(1-expandEnd))*2}
  aOv=progress<=introEnd?1:(progress<expandEnd?1-(still?(expand<.5?0:1):smooth(expand)):0);
  const nearest=progress<=introEnd?-1:Math.min(2,Math.round(route));
  if(nearest!==aLast){
    aLast=nearest;
    if(nearest<0){aCopy.style.opacity="0"}
    else{const st=aStories[nearest];aNum.textContent=st.number;aTitle.textContent=st.title;aDesc.textContent=st.description;aNote.textContent=st.note;aCopy.style.opacity="1"}
  }
  aIntro.style.opacity=String(1-clamp01((progress-.035)/.10));
  aTitles.style.opacity=String(1-clamp01((progress-.055)/.10));
  aHint.style.opacity=String(1-clamp01((progress-.075)/.035));
  const L=[];
  aPanels.forEach((panel,index)=>{
    let lay;
    if(progress<=introEnd){lay=aOverviewLayout(index,w,h,mobile)}
    else if(progress<expandEnd){
      const from=aOverviewLayout(index,w,h,mobile),to=aStateLayout(0,index,w,h),t=still?(expand<.5?0:1):smooth(expand);
      lay={x:mix(from.x,to.x,t),y:mix(from.y,to.y,t),s:mix(from.s,to.s,t),o:mix(from.o,to.o,t)};
      if(index===0)lay.o=smooth(clamp01((expand-.48)/.48));else lay.o=1-smooth(clamp01((expand-.04)/.38));
    }else{
      const state=Math.min(1,Math.floor(route)),fr=route-state,toState=Math.min(2,state+1),t=still?(fr<.5?0:1):smooth(fr);
      const from=aStateLayout(state,index,w,h),to=aStateLayout(toState,index,w,h);
      lay={x:mix(from.x,to.x,t),y:mix(from.y,to.y,t),s:mix(from.s,to.s,t),o:mix(from.o,to.o,t)};
      const act=state,next=act+1;
      if(fr>0){if(index===act)lay.o=1-smooth(clamp01((fr-.12)/.38));else if(index===next)lay.o=smooth(clamp01((fr-.55)/.38));else lay.o=0}
      else lay.o=index===act?1:0;
    }
    L.push(lay);
    panel.style.transform="translate3d("+lay.x+"px,"+lay.y+"px,0) scale("+lay.s+")";
    panel.style.opacity=String(lay.o);panel.setAttribute("aria-hidden",String(lay.o<.02));panel.style.zIndex=String(Math.round(lay.s*10)+1);
  });
  aTitleSpans.forEach((sp,i)=>{sp.style.left=(w/2+L[i].x+L[i].s*w/2+14)+"px";sp.style.top=(h/2+L[i].y)+"px"});
  if(still)drawD(0);
}
artistEl.addEventListener("scroll",()=>{if(!aQueued){aQueued=true;requestAnimationFrame(updateArtist)}},{passive:true});
addEventListener("resize",()=>{if(cur)updateArtist()});

/* zona donde se dibuja cada composición: a un lado (para dejar sitio al texto) y centrada en la vista conjunta */
function aRegion(w,h){
  const wide=w>=700,f=wide?{x:w*.05,y:h*.1,w:w*.57,h:h*.8}:{x:w*.06,y:h*.1,w:w*.88,h:h*.44},c={x:w*.1,y:h*.12,w:w*.8,h:h*.76};
  return{x:mix(f.x,c.x,aOv),y:mix(f.y,c.y,aOv),w:mix(f.w,c.w,aOv),h:mix(f.h,c.h,aOv)};
}
function drawD(t){
  if(!cur)return;
  const col=G[cur.a.g],lo=mixHex(col,"#000000",.22),hi=mixHex(col,"#ffffff",.12),FF='"Instrument Serif",Georgia,serif';
  {
    const {ctx,w,h}=D1;ctx.clearRect(0,0,w,h);const R=aRegion(w,h);
    const n=years.length,fs=Math.round(Math.max(13,Math.min(22,R.w/34))),base=R.y+R.h-fs*2,maxH=R.h-fs*4,bw=Math.min(90,R.w/(n*1.4)),gap=Math.min((R.w-n*bw)/(n-1),bw*.9),sx=R.x+(R.w-(n*bw+(n-1)*gap))/2,mx=Math.max(...cur.ym);
    ctx.strokeStyle="rgba(112,112,112,.6)";ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(sx-bw*.3,base+.5);ctx.lineTo(sx+n*bw+(n-1)*gap+bw*.3,base+.5);ctx.stroke();
    ctx.textAlign="center";ctx.font=fs+"px "+FF;
    cur.ym.forEach((v,k)=>{
      const x=sx+k*(bw+gap);
      ctx.fillStyle=C.gray;ctx.textBaseline="top";ctx.fillText(bw>34?String(years[k]):"’"+String(years[k]).slice(2),x+bw/2,base+fs*.6);
      if(!v){ctx.fillRect(x,base-2,bw,2);return}
      const hh=Math.max(6,maxH*v/mx)*(1+.03*Math.sin(TAU*t/T3+k)),y=base-hh;
      const gr=ctx.createLinearGradient(x,0,x+bw,0);gr.addColorStop(0,lo);gr.addColorStop(.35,col);gr.addColorStop(1,hi);
      ctx.fillStyle=gr;ctx.beginPath();ctx.roundRect(x,y,bw,hh,[bw*.28,bw*.28,bw*.04,bw*.04]);ctx.fill();
      if(k===cur.best){ctx.fillStyle=C.ink;ctx.textBaseline="bottom";ctx.fillText(v.toLocaleString("es-ES")+" min",x+bw/2,y-8)}
    });
  }
  {
    const {ctx,w,h}=D2;ctx.clearRect(0,0,w,h);const R=aRegion(w,h);
    const sg=cur.songs,mx=sg[0].p,fs=Math.round(Math.max(13,Math.min(22,R.w/34))),maxR=Math.min(R.h*.3,R.w*.2),rs=sg.map(s=>maxR*Math.sqrt(s.p/mx)),sp=10;
    const total=rs.reduce((s,r)=>s+2*r,0)+(sg.length-1)*sp,k=Math.min(1,R.w/total);
    let x=R.x+(R.w-total*k)/2;ctx.textAlign="center";
    sg.forEach((s,j)=>{
      const r=rs[j]*k,cx=x+r,cy=R.y+R.h*.4+Math.sin(TAU*t/T3*(1+j%3)+j)*R.h*.025,cell=2*r+sp*k;x+=cell;
      ctx.beginPath();ctx.arc(cx,cy,r,0,TAU);ctx.fillStyle=col;ctx.globalAlpha=1-j*.1;ctx.fill();ctx.globalAlpha=1;
      ctx.textBaseline="top";ctx.fillStyle=C.ink;ctx.font=fs+"px "+FF;ctx.fillText(String(s.p),cx,R.y+R.h*.78);
      ctx.fillStyle=C.gray;ctx.font=Math.round(fs*.85)+"px "+FF;ctx.fillText(cell>fs*5?s.n:String(j+1),cx,R.y+R.h*.78+fs*1.3);
    });
  }
  {
    const {ctx,w,h}=D3;ctx.clearRect(0,0,w,h);const R=aRegion(w,h);
    const m=Math.min(R.w,R.h),cx=R.x+R.w/2,cy=R.y+R.h/2,R0=m*.17,Rm=m*.36,mx=Math.max(...cur.hw);
    ctx.lineCap="round";ctx.lineWidth=Math.max(3,m*.03);
    cur.hw.forEach((v,k)=>{
      const a=-Math.PI/2+k/24*TAU,Ln=(R0+(Rm-R0)*v/mx)*(1+.025*Math.sin(TAU*t/T3*2+k));
      ctx.strokeStyle=col;ctx.globalAlpha=k===cur.peak?1:.4+.45*v/mx;
      ctx.beginPath();ctx.moveTo(cx+Math.cos(a)*R0,cy+Math.sin(a)*R0);ctx.lineTo(cx+Math.cos(a)*Ln,cy+Math.sin(a)*Ln);ctx.stroke();
    });
    ctx.globalAlpha=1;ctx.textAlign="center";ctx.textBaseline="middle";
    ctx.fillStyle=C.ink;ctx.font=Math.round(m*.1)+"px "+FF;ctx.fillText(cur.peak+" h",cx,cy);
    ctx.fillStyle=C.gray;ctx.font=Math.round(Math.max(12,m*.04))+"px "+FF;
    [0,6,12,18].forEach(hr=>{const a=-Math.PI/2+hr/24*TAU;ctx.fillText(hr+" h",cx+Math.cos(a)*(Rm+m*.09),cy+Math.sin(a)*(Rm+m*.09))});
  }
}

function frame(ms){const t=ms/1000;draw1(t);draw2(t);draw3(t);drawD(t);requestAnimationFrame(frame)}
if(still){const go=()=>{draw1(6);draw2(24);draw3(0)};go();addEventListener("resize",go);document.fonts.ready.then(go)}
else requestAnimationFrame(frame);

/* El scroll transforma la vista conjunta en una secuencia de composiciones a pantalla completa. */
const story=document.querySelector(".visual-story");
const pin=document.getElementById("storyPin");
const panels=[...document.querySelectorAll(".visual-panel")];
const overview=document.getElementById("overviewIntro");
const overviewTitles=document.getElementById("overviewTitles");
const copy=document.getElementById("storyCopy");
const scrollHint=document.getElementById("scrollHint");
const connector=document.getElementById("connector");
const connectionSvg=document.getElementById("connections");
const storyNumber=document.getElementById("storyNumber");
const storyTitle=document.getElementById("storyTitle");
const storyDescription=document.getElementById("storyDescription");
const storyNote=document.getElementById("storyNote");
const storyPrompt=document.getElementById("storyPrompt");
const stories=[
  {number:"COMPOSICIÓN 01 / 03",title:"Un universo de artistas",description:"Cada círculo es un artista. Explora su nombre, género y minutos de escucha, y haz clic en uno para abrir su historia.",note:"Datos de ejemplo · la exportación real de Spotify aún está pendiente."},
  {number:"COMPOSICIÓN 02 / 03",title:"Anillos por año",description:"Cada anillo es un año. Pasa el ratón o haz clic en uno para abrir toda la información de ese año.",note:"Visualización provisional · periodo y valores por validar."},
  {number:"COMPOSICIÓN 03 / 03",title:"Un mapa de géneros",description:"Cada círculo grande es un género y su tamaño, el tiempo que le dedico. Los círculos claros de dentro son sus artistas.",note:"Datos de ejemplo · calculados con los artistas de ejemplo de la composición 01."}
];
let lastStory=-2, scrollQueued=false;
const mix=(a,b,t)=>a+(b-a)*t;
function clamp01(v){return Math.max(0,Math.min(1,v))}
function smooth(t){return t*t*(3-2*t)}
function overviewLayout(index,w,h,mobile){
  const scale=mobile ? .27 : .29;
  return{x:(index-1)*w*.315,y:0,s:scale,o:.96};
}
function stateLayout(state,index,w,h){
  if(index===state)return{x:0,y:0,s:1,o:1};
  return{x:index<state?-w*.39:w*.39,y:0,s:.19,o:0};
}
function curveBetween(a,b){
  const bend=Math.max(42,Math.abs(b.x-a.x)*.22);
  const direction=b.x>=a.x?1:-1;
  return "M "+a.x+" "+a.y+" C "+(a.x+direction*bend)+" "+(a.y-bend*.7)+", "+(b.x-direction*bend)+" "+(b.y-bend*.7)+", "+b.x+" "+b.y;
}
function updateStory(){
  scrollQueued=false;
  const rect=story.getBoundingClientRect();
  const travel=Math.max(1,story.offsetHeight-pin.clientHeight);
  const progress=clamp01(-rect.top/travel);
  const entry=clamp01(progress/.055);
  const route=clamp01((progress-.055)/.945)*3;
  const active=Math.min(2,Math.floor(route));
  const localActive=progress>=1?1:route-active;
  const current=stories[active];
  if(active!==lastStory){
    lastStory=active;
    storyNumber.textContent=current.number;
    storyTitle.textContent=current.title;
    storyDescription.textContent=current.description;
    storyNote.textContent=current.note;
  }
  overview.style.opacity="0";
  overviewTitles.style.opacity="0";
  storyPrompt.style.opacity=String(1-smooth(entry));
  scrollHint.style.opacity=String(1-smooth(clamp01((localActive-.03)/.12)));
  panels.forEach((panel,index)=>{
    const local=route-index;
    let scale=.16,opacity=0;
    if(local>=0&&local<=1){
      const grow=smooth(clamp01(local/.66));
      const exit=index===2&&progress>=1?0:smooth(clamp01((local-.87)/.13));
      scale=.16+.84*grow;
      opacity=(index===0?entry:1)*(1-exit);
    }
    const interactive=index===active&&local>=0&&local<.97;
    panel.style.transform="translate3d(0,0,0) scale("+scale+")";
    panel.style.opacity=String(opacity);
    panel.style.zIndex=String(index===active?10:1);
    panel.setAttribute("aria-hidden",String(opacity<.02));
    panel.classList.toggle("is-current",interactive);
  });
  const copyIn=smooth(clamp01(localActive/.12))*entry;
  const copyOut=active===2&&progress>=1?1:1-smooth(clamp01((localActive-.82)/.12));
  copy.style.opacity=String(copyIn*copyOut);
  connector.setAttribute("d","");
}
function requestStoryUpdate(){
  if(!scrollQueued){scrollQueued=true;requestAnimationFrame(updateStory)}
}
addEventListener("scroll",requestStoryUpdate,{passive:true});
addEventListener("resize",requestStoryUpdate);
requestStoryUpdate();


/* INTRO · universo de formas superpuestas */
const introScene=document.getElementById("inicio");
const introCanvas=document.getElementById("introCanvas");
const introCtx=introCanvas.getContext("2d");
const introLogo=document.getElementById("introLogo");
const enterPrompt=document.getElementById("enterPrompt");
const introPalette=["#ff9500","#dfff00","#00f51a","#087df5","#ef00d8","#ff080d","#f2f0ec"];
const introRand=rng(391),unitRows=[
  {y:-.34,n:3},{y:-.22,n:5},{y:-.10,n:6},{y:.02,n:7},{y:.14,n:6},{y:.26,n:5},{y:.38,n:3}
];
const introShapes=[];
unitRows.forEach((row,ri)=>Array.from({length:row.n},(_,j)=>{
  introShapes.push({
    x:(j-(row.n-1)/2)*.12+(introRand()-.5)*.018,y:row.y+(introRand()-.5)*.025,
    r:.073+introRand()*.022,color:introPalette[(ri+j)%6],phase:introRand()*TAU,
    speed:.18+introRand()*.34,shape:(ri+j)%4,alpha:.6+introRand()*.3,
    delay:.45+Math.abs(row.y)*1.45+introRand()*.25
  });
}));
for(let i=0;i<42;i++){
  const angle=introRand()*TAU,rad=Math.sqrt(introRand());
  introShapes.push({
    x:Math.cos(angle)*rad*.53,y:Math.sin(angle)*rad*.43,
    r:.012+introRand()*.035,color:introPalette[i%introPalette.length],phase:introRand()*TAU,
    speed:.25+introRand()*.65,shape:i%4,alpha:.35+introRand()*.45,
    delay:.7+introRand()*1.5
  });
}
let introPointer=null,introHasLeft=window.scrollY>window.innerHeight*.48;
const introStart=performance.now();
function fitIntro(){
  const d=Math.min(devicePixelRatio||1,2),w=introCanvas.clientWidth,h=introCanvas.clientHeight;
  introCanvas.width=Math.round(w*d);introCanvas.height=Math.round(h*d);
  introCtx.setTransform(d,0,0,d,0,0);
}
new ResizeObserver(fitIntro).observe(introCanvas);
fitIntro();
introScene.addEventListener("pointermove",e=>{
  const r=introScene.getBoundingClientRect();
  introPointer={x:e.clientX-r.left,y:e.clientY-r.top};
});
introScene.addEventListener("pointerleave",()=>introPointer=null);
function drawIntro(ms){
  const t=(ms-introStart)/1000;
  const returning=introHasLeft&&window.scrollY<window.innerHeight*.18;
  const away=window.scrollY>window.innerHeight*.48;
  if(away)introHasLeft=true;
  document.body.classList.toggle("show-header",away);
  introScene.classList.toggle("returning",returning);
  const w=introCanvas.clientWidth,h=introCanvas.clientHeight,unit=Math.min(w,h);
  let shapeAlpha=0,logoAlpha=0,sceneTime=t,prompt=false,freeze=false;
  if(returning){
    shapeAlpha=1;logoAlpha=1;sceneTime=ms/1000;prompt=true;
  }else if(still){
    if(t<3.8){shapeAlpha=1;logoAlpha=1;sceneTime=0;freeze=true}
    else if(t<4.5){shapeAlpha=1-smooth(clamp01((t-3.8)/.7));logoAlpha=shapeAlpha;sceneTime=0;freeze=true}
    else{prompt=t>6.5}
  }else{
    if(t>=.45&&t<6.6){
      logoAlpha=t<5.9?1:1-smooth(clamp01((t-5.9)/.7));
      shapeAlpha=t<.8?0:smooth(clamp01((t-.8)/2.3))*(t<5.9?1:1-smooth(clamp01((t-5.9)/.7)));
      freeze=t>=3.9&&t<5.9;
      if(freeze)sceneTime=3.9;
    }
    prompt=t>=9;
  }
  enterPrompt.classList.toggle("visible",prompt);
  introLogo.style.opacity=String(logoAlpha);
  introLogo.classList.toggle("still",freeze||returning);
  if(returning){
    introLogo.style.transform="translate3d(-50%,-50%,0) scale(1)";
  }else if(t<3.9&&!still&&t>=.45){
    const p=smooth(clamp01((t-.45)/3.45));
    const drift=(1-p);
    const bob=Math.sin(t*2.4)*7*drift;
    const turn=Math.sin(t*1.8)*3.5*drift;
    const scale=.9+.1*p+.012*Math.sin(t*2.2)*drift;
    introLogo.style.transform="translate3d(-50%,calc(-50% + "+bob+"px),0) rotate("+turn+"deg) scale("+scale+")";
  }else{
    introLogo.style.transform="translate3d(-50%,-50%,0) scale(1)";
  }
  introCtx.clearRect(0,0,w,h);
  if(shapeAlpha>.005){
    const beat=still&&!returning ? .5 : .5+.5*Math.sin(sceneTime*TAU*(96/60));
    introCtx.globalCompositeOperation="screen";
    introShapes.forEach((p,i)=>{
      const appear=freeze?1:smooth(clamp01((sceneTime-p.delay)/.7));
      if(appear<=.001)return;
      const parallax=introPointer&&!freeze?((introPointer.x-w/2)/w)*unit*.035:0;
      const wave=freeze?0:Math.sin(sceneTime*p.speed+p.phase)*unit*.012;
      const x=w/2+p.x*unit+parallax+wave;
      const y=h*.5+p.y*unit+(freeze?0:Math.cos(sceneTime*p.speed*.78+p.phase)*unit*.014);
      const pull=introPointer&&!freeze?Math.exp(-Math.hypot(introPointer.x-x,introPointer.y-y)/Math.max(90,unit*.3))*.055:0;
      const px=x+(introPointer?introPointer.x-x:0)*pull;
      const py=y+(introPointer?introPointer.y-y:0)*pull;
      const pulse=1+beat*.1*Math.sin(p.phase+i*.13);
      const r=unit*p.r*pulse*appear;
      introCtx.globalAlpha=p.alpha*shapeAlpha;
      introCtx.fillStyle=p.color;introCtx.strokeStyle=p.color;
      if(p.shape===0){
        const grad=introCtx.createRadialGradient(px-r*.28,py-r*.32,1,px,py,r);
        grad.addColorStop(0,p.color);grad.addColorStop(.76,p.color);grad.addColorStop(1,"rgba(40,40,40,0)");
        introCtx.fillStyle=grad;introCtx.beginPath();introCtx.arc(px,py,r,0,TAU);introCtx.fill();
      }else if(p.shape===1){
        introCtx.lineWidth=Math.max(1,unit*.0025);
        introCtx.beginPath();introCtx.ellipse(px,py,r*1.12,r*.8,p.phase+sceneTime*p.speed*.08,0,TAU);introCtx.stroke();
      }else if(p.shape===2){
        introCtx.beginPath();introCtx.moveTo(px,py-r);introCtx.bezierCurveTo(px+r*.9,py-r*.65,px+r,py+r*.25,px,py+r);introCtx.bezierCurveTo(px-r,py+r*.25,px-r*.9,py-r*.65,px,py-r);introCtx.fill();
      }else{
        introCtx.save();introCtx.translate(px,py);introCtx.rotate(p.phase+sceneTime*p.speed*.08);
        introCtx.beginPath();introCtx.roundRect(-r*1.25,-r*.52,r*2.5,r*1.04,r*.5);introCtx.fill();introCtx.restore();
      }
    });
    introCtx.globalCompositeOperation="source-over";
  }
  introCtx.globalAlpha=1;
  requestAnimationFrame(drawIntro);
}
requestAnimationFrame(drawIntro);
