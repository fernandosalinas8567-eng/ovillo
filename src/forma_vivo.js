
// ---------- en la página: tu línea se dibuja hasta ser geometría, cambia a otra y vuelve a ser línea ----------
const VIVAS=['estrella','eslabones','torsion','rectas','cuerpo','abrazo','caracola','cuerdas'],SOLAS=['eslabones','abrazo']; // SOLAS: no saben qué hacer con una segunda línea
const Fo={k:0,s0:0,orden:[]},DURA=4.7,RECOGE=1.15,TURNO=['melocoton','tinta','uva'],BLANCA=Array(15).fill(1);
const barajaL=(L,r)=>{for(let i=L.length-1;i>0;i--){const j=r.i(0,i);[L[i],L[j]]=[L[j],L[i]]}return L};
// el orden sale de tu línea: dos de las doce nuevas por cada una de las primeras. viejo: el de los enlaces de antes
function empieza_(viejo){const s=seres.reduce((a,b)=>(a*31+b.s)%999983,7),r=azar(s),una=seres.length<2,V=VIVAS.filter(n=>una||!SOLAS.includes(n)),A=barajaL(V.slice(0,4),r),B=barajaL(V.slice(4),r);Fo.orden=[];while(A.length||B.length){if(A.length)Fo.orden.push(A.shift());for(let i=0;i<2&&B.length;i++)Fo.orden.push(B.shift())}
  if(!viejo&&una){const N=barajaL(NIETAS.slice(),r),W=Fo.orden;Fo.orden=[];while(N.length||W.length)Fo.orden.push(...N.splice(0,2),...W.splice(0,1))}if(!viejo){const W=seres.length>4?[]:Fo.orden;Fo.orden=[];do Fo.orden.push('brota','brota','brota',...W.splice(0,1));while(W.length)}Fo.s0=s;Fo.k=0}
// a cada línea le sientan bien unas y otras no: la que no pasa el examen se salta
function trazar_(ley){const H=seres.map(b=>b.H1);H.N=seres.N;const n=Fo.orden.length;let F=null;for(let i=0;i<n;i++){const l=ley||Fo.orden[Fo.k%n],s=Fo.s0+Fo.k*17;F=l==='brota'?formaBrota(H,s):formaDe(H,s,l);if(ley||!NIETAS.includes(l)||Examen.vale(F))break;F=null;Fo.k++}if(!F)return false;
  const a=Z.fo,pal=pal_(TURNO[Fo.k%3]),M=F.B?[]:[cuerpoT(F,{pal,fino:F.grueso*1.55}),...F.H.map(h=>({...lineaT(fina(h),1,{pal}),suelto:false}))];let vieja=null;if(a&&a.F.B){vieja=[];vieja.B={F:a.F,pal:a.pal,x:a.x}}else if(a){vieja=[a.M[0]];a.M.shift();const f0=a.formaV;vieja[0].desde=f0===undefined?1:f0;sueltaMallas(a)}
  const nr=radioX(H);Z.fo={F,traza:true,dura:F.B?VB:DURA,g0:Z.gt,g1:F.mira===undefined?null:F.mira+TAU*Math.round((Z.gt-F.mira)/TAU),lin:nr,x:0,q:0,pal,pal0:a?a.pal:null,fase:a?a.fase:0,M,vieja,antes:a?a.F:null,cen0:Z.cen,r0:Z.r,n0:Z.nie||26,z0:Z.zo||4,c0:Z.ct};Z.pan=[0,0,0];Z.zuT=1;return true}
function escenaTrazo(o,E){const e=o.x*o.dura,f=o.x>=1?1:Math.min(1,.02+Math.pow(e/4.2,1.05));o.formaV=f;
  // lo de antes se recoge en tu línea
  const w=1-liso(e/RECOGE);if(o.vieja&&o.vieja.B){const v=o.vieja.B;if(w>.02&&!o.vuelve)momentoB(v,E,w*v.x,0);else o.vieja=null}else if(o.vieja){if(w>.02&&!o.vuelve){o.vieja[0].forma=Math.min(.9999,o.vieja[0].desde*w);E.push(o.vieja[0])}else{for(const m of o.vieja){gl.deleteBuffer(m.m.b);gl.deleteVertexArray(m.m.v)}o.vieja=null}}
  // la primera vez, los trazos sueltos vuelven a la línea de la que salieron
  if((!o.antes||o.vuelve)&&w>.02)for(const b of seres){const T=[];escenaSer(b,Z.t,T,false);T.forEach((m,i)=>{if(!i){tira([m]);return}if(m.compas){m.color=mezcla(BL,m.color,w);m.sinhalo=true}else m.forma=Math.min(m.forma,w);E.push(m)})}
  if(o.F.B)return escenaBrota(o,E,e);const[c,...L]=o.M;c.forma=f;c.fase=o.fase;if(f>.03)E.push(c);const k=o.vuelve?null:o.pal0,q=liso(e/RECOGE);L.forEach((m,j)=>{const mia=FUERTES[seres[j]?seres[j].n%4:0];m.fase=o.fase;m.pal=o.pal.slice(0,12).concat(mezcla(k?k.slice(12):mia,o.pal.slice(12),q));E.push(m)})}
// la nueva: nace suelta, se ordena, se abre en abanico hasta cerrarse y ya no para de moverse
function escenaBrota(o,E,e){const med=Z.fm?1-liso(Z.fm.p/.9):1;o.v=o.vuelve||o.x<1?0:Math.min(1,(o.v||0)+.012);momentoB(o,E,o.vuelve?liso(o.x/.9):o.x>=1?1:Math.max(0,e-.35)/(VB-.35),o.v*med,o.claro||0)}
function forma_(k,ley){if(!seres.length||seres.some(b=>!b.V)||Z.med||Z.nueve||Z.nv||Z.fm)return false;if(!Z.fo)asienta_();if(!Z.fo){empieza_(k!==undefined&&!ley);Z.lin={t:Z.t,r:Z.rt};Z.inc=0;Z.zu=1}else if(Z.fo.vuelve)return false;if(k!==undefined)Fo.k=k;const ok=trazar_(ley);if(ok){Fo.k++;if(ley||k!==undefined){const v=Fo.k;empieza_();Fo.k=v}}return ok}
function deshace_(){const o=Z.fo;if(!o||o.vuelve||Z.fm)return;Object.assign(o,{vuelve:true,x:Math.min(o.x,.9),q:0,cen0:radioX(seres.map(b=>b.H1)).c,r0:Z.lin.r,n0:26,z0:4,c0:0})}
function quita_(){sueltaFm();if(Z.fo){sueltaMallas(Z.fo);Z.fo=null;Z.zu=Z.zuT=1;Z.pan=[0,0,0];Z.r=Z.rt;Z.ct=0;Z.cen=seres.length?radioX(seres.map(b=>b.H1)).c:[0,0,0];for(const b of seres)b.hist=[]}}
function cuadroForma(dt,W,H){const o=Z.fo,F=[];o.fase+=.035*dt;if(o.vuelve)o.x=Math.max(0,o.x-dt/2.2);if(!o.vuelve&&!o.libre&&o.g1!==null&&o.x<1)Z.gt=giraA(o.g0,o.g1,liso(o.x*1.25));camaraForma(o,dt,W,H);Z.ct+=Z.inc||0;Z.ct=Math.max(-1.5,Math.min(1.5,Z.ct));
  Z.zu+=((Z.zuT||1)-Z.zu)*Math.min(1,dt*9);const pie=52*DPR/H*liso(o.x*1.15)*Math.min(1,Z.zu);Z.r*=1+pie;Z.cen=mas(mas(Z.cen,base(camDe(Z.g,Z.c,Z.r,0)).y,-pie*Z.r/2.15),Z.pan||[0,0,0]);const vu=o.vuelo;if(vu){vu.q=Math.min(1,vu.q+dt/2.6);const q=liso(vu.q);Z.cen=mezcla(Z.cen,vu.u.F.c,q);Z.r=giraA(Z.r,2.15*1.2*Math.max(1,H/W)*vu.u.F.R,q)*(1+.35*Math.sin(Math.PI*q))}
  const cam=camDe(Z.g,Z.c,Z.r,0),vp=[0,0,W,H];o.claro=0;if(vu){const b=base(cam),a=resta(o.F.c,cam.p),m=resta(vu.u.F.c,cam.p),da=punto(a,b.d),dm=punto(m,b.d);let y=1-liso((da/o.F.R-.4)/1.1);if(da>0&&dm>0){const p=a.map((x,i)=>x/da-m[i]/dm),l=largo(resta(p,por(b.d,punto(p,b.d))));y=Math.max(y,1-liso((l/(o.F.R/da+vu.u.F.R/dm)-.7)/.35))}o.claro=.93*y*liso(vu.q*3)}escenaForma(o,F);pinta(cam,Z.t,F,null,vp,Z.nie*Math.max(1,Z.zu),Z.zo);tira(F);
  // cuando ya está ordenada, despiertan las demás
  if(o.F.B&&o.x>=.62&&!o.vuelve&&!vu&&!Z.quieto)creceUni(o.F);o.uni=Math.max(0,Math.min(1,(o.uni===undefined?(Un.L.some(u=>u.F===o.F)?1:0):o.uni)+dt*(o.vuelve||!o.F.B?-1.4:o.x>.62||o.lleg?.7:-1)));if(Un.L.length)escenaUni(cam,o.uni,vp,o.F,vu&&vu.u);
  if(vu&&vu.q>=1)llega_(vu.u);if(o.vuelve&&o.x<=0){quita_();tiraUni()}}
// volar a otra: al llegar, esa es la tuya, y la tuya se queda flotando donde estaba
function llega_(u){const o=Z.fo;if(o.F.B&&!Un.L.some(v=>v.F===o.F))Un.L.push({F:o.F,pal:o.pal,G:mallaU(o.F,o.pal),nace:-99,h:seres.slice()});seres.length=0;(u.h||u.F.H.map((H,j)=>serDe(H,j))).forEach(b=>seres.push(b));if(!u.h){u.h=seres.slice();seres.N=u.F.X.N}else seres.N=u.F.X.N;const l=radioX(seres.map(b=>b.H1));Z.lin={t:Z.t,r:2.15*1.6*l.R};Z.fo={...o,F:u.F,pal:u.pal,pal0:null,x:1,q:9,v:0,M:[],vieja:null,antes:u.F,cen0:l.c,r0:Z.lin.r,c0:0,vuelo:null,uni:1,lleg:true,g1:null};Z.pan=[0,0,0];Z.zu=Z.zuT=1;Z.inc=Z.ct-Z.fo.F.vista;empieza_();if(window.alLlegar)alLlegar()}
function dxfForma(F){const L=[];for(const H of miasF(F))L.push(['TU_LINEA',1,H]);for(const l of F.L)L.push([l.e?'BORDES':'RECTAS',l.k?3:7,l.p]);return L}

// ---------- lo que dibujas: se guarda tal cual, sin que nada se mueva hasta que paras ----------
function serDe(H,n){return{H,H0:H,H1:H,n,s:semillaDe(H),V:[],G:Array(NG).fill([]),quieta:true,t0:Z.t,color:FUERTES[0]}}
// p en la hoja; B, la hoja en el espacio
function trazoDe(P,k){let l=0;for(let i=1;i<P.length;i++)l+=largo(resta(P[i],P[i-1]));
  if(l<k){const c=P[0],r=k*.55;P=Array.from({length:PG+1},(_,i)=>[c[0]+r*Math.cos(TAU*i/PG),c[1]+r*Math.sin(TAU*i/PG),0])} // un toque es un punto
  return reparteL(alisa(reparteL(P,PG),2),PG)}
function guardaTrazo(P,k){const B=base(camDe(Z.g,Z.c,Z.r,0)),al=p=>[0,1,2].map(c=>Z.cen[c]+p[0]*B.x[c]+p[1]*B.y[c]-p[2]*B.d[c]),h=trazoDe(P,k),b=serDe(h.map(al),seres.length);b.hondo=l=>reparteL(alisa(hondura(regular(h)),5),PG).map(al);b.N=B.d.map(x=>-x);seres.push(b);return b}
// al empezar: una línea sola gana fondo, sin cambiar vista de frente; un dibujo se queda en su hoja
function asienta_(){if(seres.length&&seres[0].quieta&&seres[0].N)seres.N=seres[0].N;if(seres.length===1&&seres[0].hondo){const b=seres[0];if(regular(b.H1).length>7)b.H=b.H1=b.hondo();b.hondo=null}for(const b of seres){b.hondo=null;if(b.quieta)b.H=b.H1=b.H1.map(p=>p.map(x=>Math.round(x*1000)/1000))}if(seres.N)seres.N=uni3(seres.N.map(x=>Math.round(x*1000)/1000))}
