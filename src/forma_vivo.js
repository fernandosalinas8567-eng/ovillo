
// ---------- en la página: tu línea se dibuja hasta ser geometría, cambia a otra y vuelve a ser línea ----------
const VIVAS=['estrella','eslabones','torsion','rectas','cuerpo','abrazo','caracola','cuerdas'],SOLAS=['eslabones','abrazo']; // SOLAS: no saben qué hacer con una segunda línea
const Fo={k:0,s0:0,orden:[]},DURA=4.7,RECOGE=1.15,TURNO=['melocoton','tinta','uva'],BLANCA=Array(15).fill(1);
const barajaL=(L,r)=>{for(let i=L.length-1;i>0;i--){const j=r.i(0,i);[L[i],L[j]]=[L[j],L[i]]}return L};
// el orden sale de tu línea: dos de las doce nuevas por cada una de las primeras. viejo: el de los enlaces de antes
function empieza_(viejo){const s=seres.reduce((a,b)=>(a*31+b.s)%999983,7),r=azar(s),una=seres.length<2,V=VIVAS.filter(n=>una||!SOLAS.includes(n)),A=barajaL(V.slice(0,4),r),B=barajaL(V.slice(4),r);Fo.orden=[];while(A.length||B.length){if(A.length)Fo.orden.push(A.shift());for(let i=0;i<2&&B.length;i++)Fo.orden.push(B.shift())}
  if(!viejo&&una){const N=barajaL(NIETAS.slice(),r),W=Fo.orden;Fo.orden=[];while(N.length||W.length)Fo.orden.push(...N.splice(0,2),...W.splice(0,1))}Fo.s0=s;Fo.k=0}
// a cada línea le sientan bien unas y otras no: la que no pasa el examen se salta
function trazar_(ley){const H=seres.map(b=>b.H1),n=Fo.orden.length;let F=null;for(let i=0;i<n;i++){const l=ley||Fo.orden[Fo.k%n],s=Fo.s0+Fo.k*17;F=formaDe(H,s,l);if(ley||!NIETAS.includes(l)||Examen.vale(F))break;F=null;Fo.k++}if(!F)return false;
  const a=Z.fo,pal=pal_(TURNO[Fo.k%3]),M=[cuerpoT(F,{pal,fino:F.grueso*1.55}),...F.H.map(h=>({...lineaT(fina(h),1,{pal}),suelto:false}))];let vieja=null;if(a){vieja=[a.M[0]];a.M.shift();const f0=a.formaV;vieja[0].desde=f0===undefined?1:f0;sueltaMallas(a)}
  Z.fo={F,traza:true,dura:DURA,x:0,q:0,pal,pal0:a?a.pal:null,fase:a?a.fase:0,M,vieja,antes:a?a.F:null,cen0:Z.cen,r0:Z.r,n0:Z.nie||26,z0:Z.zo||4,c0:Z.ct};return true}
function escenaTrazo(o,E){const e=o.x*DURA,f=o.x>=1?1:Math.min(1,.02+Math.pow(e/4.2,1.05));o.formaV=f;
  // lo de antes se recoge en tu línea
  const w=1-liso(e/RECOGE);if(o.vieja){if(w>.02&&!o.vuelve){o.vieja[0].forma=Math.min(.9999,o.vieja[0].desde*w);E.push(o.vieja[0])}else{for(const m of o.vieja){gl.deleteBuffer(m.m.b);gl.deleteVertexArray(m.m.v)}o.vieja=null}}
  // la primera vez, los trazos sueltos vuelven a la línea de la que salieron
  if((!o.antes||o.vuelve)&&w>.02)for(const b of seres){const T=[];escenaSer(b,Z.t,T,false);T.forEach((m,i)=>{if(!i){tira([m]);return}if(m.compas){m.color=mezcla(BL,m.color,w);m.sinhalo=true}else m.forma=Math.min(m.forma,w);E.push(m)})}
  const[c,...L]=o.M;c.forma=f;c.fase=o.fase;if(f>.03)E.push(c);const k=o.vuelve?null:o.pal0,q=liso(e/RECOGE);L.forEach((m,j)=>{const mia=FUERTES[seres[j]?seres[j].n%4:0];m.fase=o.fase;m.pal=o.pal.slice(0,12).concat(mezcla(k?k.slice(12):mia,o.pal.slice(12),q));E.push(m)})}
function forma_(k,ley){if(!seres.length||seres.some(b=>!b.V)||Z.med||Z.nueve||Z.fm)return false;if(!Z.fo){empieza_(k!==undefined&&!ley);Z.lin={t:Z.t,r:Z.rt};Z.inc=0;Z.zu=1}else if(Z.fo.vuelve)return false;if(k!==undefined)Fo.k=k;const ok=trazar_(ley);if(ok){Fo.k++;if(ley||k!==undefined){const v=Fo.k;empieza_();Fo.k=v}}return ok}
function deshace_(){const o=Z.fo;if(!o||o.vuelve||Z.fm)return;Object.assign(o,{vuelve:true,x:Math.min(o.x,.9),q:0,cen0:[0,0,0],r0:Z.lin.r,n0:26,z0:4,c0:0})}
function quita_(){sueltaFm();if(Z.fo){sueltaMallas(Z.fo);Z.fo=null;Z.zu=1;Z.r=Z.rt;Z.ct=0;Z.cen=[0,0,0];for(const b of seres)b.hist=[]}}
function cuadroForma(dt,W,H){const o=Z.fo,F=[];o.fase+=.035*dt;if(o.vuelve)o.x=Math.max(0,o.x-dt/2.2);camaraForma(o,dt,W,H);Z.ct+=Z.inc||0;const pie=52*DPR/H*liso(o.x*1.15);Z.r*=1+pie;Z.cen=mas(Z.cen,base(camDe(Z.g,Z.c,Z.r,0)).y,-pie*Z.r/2.15);const cam=camDe(Z.g,Z.c,Z.r,0);escenaForma(o,F);pinta(cam,Z.t,F,null,[0,0,W,H],Z.nie,Z.zo);tira(F);if(o.vuelve&&o.x<=0)quita_()}
function dxfForma(F){const L=[];seres.forEach((b,j)=>L.push(['TU_LINEA',1,b.H1]));for(const l of F.L)L.push([l.e?'BORDES':'RECTAS',l.k?3:7,l.p]);return L}
