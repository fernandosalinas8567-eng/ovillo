
// ---------- trazar: la geometría se dibuja en el orden en que nace de tu línea ----------
// Cada curva arranca en el punto más cercano por el que ya pasó otra; cada hilo sale de una curva y llega a la otra cuando la otra pasa.
const VUELTA=.86;
function traza(F){const cer=(a,b)=>largo(resta(a,b)),es=(p,h)=>{const n=p.length-1,m=h.length-1,w=(a,b)=>cer(a,b)<.02*F.R,v=w(p[0],h[0])&&w(p[n],h[m]),r=w(p[0],h[m])&&w(p[n],h[0]);return(v||r)&&w(p[n>>1],h[m>>1])},manos=F.H.length,C=[...F.H.map(p=>({p:fina(p)})),...F.L.filter(l=>l.e&&!F.H.some(h=>es(l.p,h)))],H=F.L.filter(l=>!l.e);
  const S=C.map(l=>{const s=[0];for(let k=1;k<l.p.length;k++)s.push(s[k-1]+cer(l.p[k],l.p[k-1]));return s}),med=S.map(s=>s[s.length-1]).sort((a,b)=>a-b)[C.length>>1]||1,q=C.map(l=>Array.from({length:9},(_,i)=>Math.round(i*(l.p.length-1)/8))),n=C.length,T=Array(n).fill(null),ini=Array(n).fill(1e9),de=Array(n).fill(0);for(let i=0;i<manos;i++)ini[i]=0; // lo que has dibujado va primero
  for(let v=0;v<n;v++){let b=-1;for(let i=0;i<n;i++)if(!T[i]&&(b<0||ini[i]<ini[b]))b=i;const vel=Math.max(med,S[b][S[b].length-1])/med;T[b]=S[b].map(s=>ini[b]+Math.abs(s-S[b][de[b]])/med/vel);
    for(let i=0;i<n;i++)if(!T[i])for(const a of q[b])for(const k of q[i]){const t=T[b][a]+cer(C[b].p[a],C[i].p[k])/med*2.4;if(t<ini[i]){ini[i]=t;de[i]=k}}}
  // en qué curva y en qué punto nace cada extremo de un hilo
  const cel=.05*F.R,G=new Map(),kk=p=>p.map(x=>Math.floor(x/cel));C.forEach((l,i)=>l.p.forEach((p,k)=>{const c=kk(p).join();if(!G.has(c))G.set(c,[]);G.get(c).push([i,k])}));
  const donde=p=>{const c=kk(p);let b=null,d=1e9;for(let x=-1;x<2;x++)for(let y=-1;y<2;y++)for(let z=-1;z<2;z++)for(const w of G.get([c[0]+x,c[1]+y,c[2]+z].join())||[]){const e=cer(C[w[0]].p[w[1]],p);if(e<d){d=e;b=w}}if(!b)C.forEach((l,i)=>{for(const k of q[i]){const e=cer(l.p[k],p);if(e<d){d=e;b=[i,k]}}});return b};
  const col=([i,k])=>k/(C[i].p.length-1)*VUELTA,X=[]; // trozos: a, b, momento, color a, color b, peso
  C.forEach((l,i)=>{if(i<manos)return;for(let k=0;k<l.p.length-1;k++)X.push([l.p[k],l.p[k+1],Math.min(T[i][k],T[i][k+1]),col([i,k]),col([i,k+1]),1])});
  let lejos=0;for(const l of H){let P=l.p,a=donde(P[0]),b=donde(P[P.length-1]),ta=T[a[0]][a[1]],tb=T[b[0]][b[1]];if(cer(C[a[0]].p[a[1]],P[0])>cel*1.5)lejos++;if(ta>tb){P=P.slice().reverse();[a,b,ta,tb]=[b,a,tb,ta]}const f=Math.max(tb,ta+.3),i=Math.max(ta,f-1.3),m=P.length-1,ca=col(a),cb=col(b);for(let k=0;k<m;k++)X.push([P[k],P[k+1],i+(f-i)*k/m,ca+(cb-ca)*k/m,ca+(cb-ca)*(k+1)/m,0])}
  // el ritmo: empieza un trazo solo, luego dos, luego muchos; el orden no se toca
  X.sort((a,b)=>a[2]-b[2]);const tot=X.reduce((s,x)=>s+cer(x[0],x[1]),0);let u=0;const D=new Float32Array(X.length*16);X.forEach((x,i)=>{const j=i*16;D.set(x[0],j);D.set(x[1],j+6);D[j+12]=x[3];D[j+13]=x[4];D[j+14]=.03+.9*Math.pow(u/tot,1/1.9);D[j+15]=x[5];u+=cer(x[0],x[1])});
  return{m:malla(D,AC,16),trozos:X.length,lejos,H:H.length,curvas:n}}
const BASE_={C:[0,0,0],S:1/1.12,d:3,K:[0,0,0],giros:[],t0:-99,forma:1,suelto:false,color:TINTA};
const cuerpoT=(F,o)=>{const t=traza(F);return{...BASE_,...t,arco:1,fino:F.grueso*1.22,...o}};
// una línea con los colores repartidos de punta a punta
function lineaT(P,u1,o){const m=P.length-1,D=new Float32Array(m*16);for(let k=0;k<m;k++){const j=k*16;D.set(P[k],j);D.set(P[k+1],j+6);D[j+12]=k/m*u1*VUELTA;D[j+13]=(k+1)/m*u1*VUELTA;D[j+14]=.9*k/m;D[j+15]=2}return{...BASE_,arco:1,fino:1,suelto:true,...o,m:malla(D,AC,16)}}
// paletas cortas: dos tonos para las curvas, dos para los hilos y uno para tu línea
const hexa=h=>[1,3,5].map(i=>parseInt(h.substr(i,2),16)/255),PALETAS={
 melocoton:['#f0917c','#f3b98e','#a9cbe0','#c3dbe8','#e2664f'],
 tinta:['#58546b','#827d98','#f1a28f','#f6c6b0','#e8705c'],
 uva:['#8a5f8f','#b483ac','#f0ab7e','#f4cc9f','#653a6e']},pal_=n=>PALETAS[n].flatMap(hexa);
const mezclaL=(a,b,x)=>a.map((v,i)=>v+(b[i]-v)*x);
