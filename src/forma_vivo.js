
// ---------- en la página: tu línea forma una geometría, cambia a otra y vuelve a ser línea ----------
const VIVAS=['estrella','eslabones','torsion','rectas','cuerpo','abrazo','caracola','cuerdas'],SOLAS=['eslabones','abrazo']; // SOLAS: no saben qué hacer con una segunda línea
const Fo={k:0,s0:0,orden:[]};
function empieza_(){const s=seres.reduce((a,b)=>(a*31+b.s)%999983,7),r=azar(s),V=VIVAS.filter(n=>seres.length<2||!SOLAS.includes(n)),A=V.slice(0,4),B=V.slice(4);for(const L of[A,B])for(let i=L.length-1;i>0;i--){const j=r.i(0,i);[L[i],L[j]]=[L[j],L[i]]}Fo.orden=[];while(A.length||B.length){if(A.length)Fo.orden.push(A.shift());for(let i=0;i<2&&B.length;i++)Fo.orden.push(B.shift())}Fo.s0=s;Fo.k=0}
function forma_(k){if(!seres.length||seres.some(b=>!b.V)||Z.med||Z.nueve||Z.fm)return false;if(!Z.fo){empieza_();Z.lin={t:Z.t,r:Z.rt};Z.inc=0;Z.zu=1}else if(Z.fo.vuelve)return false;if(k!==undefined)Fo.k=k;const ok=junta_(Fo.s0+Fo.k*17,Fo.orden[Fo.k%Fo.orden.length]);if(ok)Fo.k++;return ok}
function deshace_(){const o=Z.fo;if(!o||o.vuelve||Z.fm)return;const F=o.F,s=F.s;sueltaMallas(o);Z.fo={F,G:viaje(seres.flatMap(b=>b.V),seres.flatMap(b=>b.V.map(()=>b.color)),F,s),x:Math.min(o.x,.999),q:0,em:.3*F.R,antes:null,cen0:[0,0,0],r0:Z.lin.r,n0:26,z0:4,c0:0,vuelve:true}}
function quita_(){sueltaFm();if(Z.fo){sueltaMallas(Z.fo);Z.fo=null;Z.zu=1;Z.r=Z.rt;Z.ct=0;Z.cen=[0,0,0];for(const b of seres)b.hist=[]}}
function cuadroForma(dt,W,H){const o=Z.fo,F=[];if(o.vuelve)o.x=Math.max(0,o.x-dt/VIAJE*2.3);camaraForma(o,dt,W,H);Z.ct+=Z.inc||0;const pie=52*DPR/H*liso(o.x*1.15);Z.r*=1+pie;Z.cen=mas(Z.cen,base(camDe(Z.g,Z.c,Z.r,0)).y,-pie*Z.r/2.15);const cam=camDe(Z.g,Z.c,Z.r,0);escenaForma(o,F);pinta(cam,Z.t,F,null,[0,0,W,H],Z.nie,Z.zo);tira(F);if(o.vuelve&&o.x<=0)quita_()}
function dxfForma(F){const L=[];seres.forEach((b,j)=>L.push(['TU_LINEA',1,b.H1]));for(const l of F.L)L.push([l.e?'BORDES':'RECTAS',l.k?3:7,l.p]);return L}
