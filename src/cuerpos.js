// Inventa cuerpos de línea al azar, en 3 a 6 dimensiones. Un número -> siempre el mismo cuerpo.
// Cada línea: {p:[[x1..x6],...], e:estilo}. Estilos: 0 fina · 1 media · 2 gorda · 3 a trazos · 4 trazo y punto · 5 punto
'use strict';
const TAU=2*Math.PI;
function azar(s){s=(s>>>0)||1;const f=()=>{s=(s+0x6D2B79F5)>>>0;let t=s;t=Math.imul(t^t>>>15,t|1);t^=t+Math.imul(t^t>>>7,t|61);return((t^t>>>14)>>>0)/4294967296};
  f.u=(a,b)=>a+(b-a)*f();f.i=(a,b)=>Math.floor(f.u(a,b+1));f.de=a=>a[Math.floor(f()*a.length)];f.si=p=>f()<p;f.n=()=>Math.sqrt(-2*Math.log(1-f()))*Math.cos(TAU*f());return f}
const mezcla=(a,b,k)=>a.map((x,i)=>x+(b[i]-x)*k),norma=v=>Math.sqrt(v.reduce((s,x)=>s+x*x,0)),punto=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0);
const a6=p=>{const q=p.slice(0,6);while(q.length<6)q.push(0);return q},tri=x=>2/Math.PI*Math.asin(Math.sin(x));
const mcd=(a,b)=>b?mcd(b,a%b):Math.abs(a);
function tramo(a,b,m){const o=[];for(let i=0;i<=m;i++)o.push(mezcla(a,b,i/m));return o}

// ---------- leyes: cómo nace la línea ----------
const LEY={
 tejido(r){ // hilos cerrados sobre un toro de 4 o 6 dimensiones: nudos y enlaces, que vibran por un lado y se quiebran por otro
  const d6=r.si(.45);let p,q;do{p=r.i(1,4);q=r.i(1,5)}while(mcd(p,q)!==1);const w=r.i(1,5),n=r.i(14,Math.round(86/Math.max(p,q)**.6)),m=Math.round(90*Math.max(p,q,2)**.7);
  const e0=r.u(.5,1.05),g=d6?r.u(.25,.7):0,v=r.u(0,.36),k=r.si(.65)?r.u(.1,.4):0,nv=r.i(1,5),nk=r.i(2,6),f=r()*TAU,L=[];
  for(let j=0;j<n;j++){const P=[];for(let i=0;i<=m;i++){const u=TAU*i/m,A=p*u+TAU*j/n,B=q*u,z=.5+.5*Math.cos(A);const e=e0+v*z*Math.sin(nv*B-A+f)+k*(1-z)*tri(nk*B+2*A),A2=A+.8*k*(1-z)*tri(nk*B+2*A+1.57),c=Math.cos(g);
    P.push([c*Math.cos(e)*Math.cos(A2),c*Math.cos(e)*Math.sin(A2),c*Math.sin(e)*Math.cos(B),c*Math.sin(e)*Math.sin(B),Math.sin(g)*Math.cos(w*u+TAU*j/n),Math.sin(g)*Math.sin(w*u+TAU*j/n)])}L.push({p:P})}
  return{n:'tejido',d:d6?6:4,L}},
 espejos(r){ // un punto al azar entre espejos: sus reflejos y las aristas que los unen, en 3 a 6 dimensiones
  const T=r.de([[3,5],[3,4],[3,3,5],[3,3,4],[3,4,3],[3,3,3],[3,3,3,3],[3,3,3,4],[3,3,3,3,3]]),n=T.length+1,G=[];
  for(let i=0;i<n;i++){const v=Array(n).fill(0);for(let j=0;j<i;j++){const c=j===i-1?-Math.cos(Math.PI/T[j]):0;let s=c;for(let k=0;k<j;k++)s-=v[k]*G[j][k];v[j]=s/G[j][j]}v[i]=Math.sqrt(Math.max(1e-9,1-punto(v,v)));G.push(v)}
  const W=[];for(let i=0;i<n;i++){const A=G.map((g,j)=>[...g,j===i?1:0]);for(let c=0;c<n;c++){let p=c;for(let k=c;k<n;k++)if(Math.abs(A[k][c])>Math.abs(A[p][c]))p=k;[A[c],A[p]]=[A[p],A[c]];for(let k=0;k<n;k++)if(k!==c){const f=A[k][c]/A[c][c];for(let l=c;l<=n;l++)A[k][l]-=f*A[c][l]}}W.push(A.map((a,k)=>a[n]/a[k]))}
  for(let vez=0;vez<9;vez++){const act=[];for(let i=0;i<n;i++)if(r.si(vez>5?.01:.42))act.push(i);if(!act.length)act.push(r.de([0,n-1]));
   let v=Array(n).fill(0);for(const i of act){const c=r.u(.35,1);v=v.map((x,k)=>x+c*W[i][k])}const l=norma(v);v=v.map(x=>x/l);
   const K=x=>x.map(y=>Math.round(y*1e3)).join(),V=new Map([[K(v),0]]),X=[v],E=new Map();let ok=true;
   for(let a=0;a<X.length&&ok;a++)for(let i=0;i<n;i++){const s=2*punto(X[a],G[i]),y=X[a].map((q,k)=>q-s*G[i][k]),c=K(y);if(!V.has(c)){if(X.length>=260){ok=false;break}V.set(c,X.length);X.push(y)}}
   if(!ok||X.length<6)continue;
   // aristas: las distancias más cortas
   const D=new Map();for(let a=0;a<X.length;a++)for(let b=a+1;b<X.length;b++){const d=norma(X[a].map((x,k)=>x-X[b][k])),c=Math.round(d*200);if(!D.has(c))D.set(c,[]);D.get(c).push([a,b])}
   const cl=[...D.keys()].sort((a,b)=>a-b).slice(0,act.length+(r.si(.4)?1:0));let ar=[];for(const c of cl){ar=ar.concat(D.get(c));if(ar.length>520)break}
   if(ar.length>900)continue;const arco=r.si(.5);
   return{n:'espejos',d:n,L:ar.map(([a,b])=>({p:tramo(X[a],X[b],arco?10:5).map(q=>{if(!arco)return q;const l=norma(q)||1;return q.map(x=>x/l)})}))}}
  return LEY.tejido(r)},
 vibra(r){ // una esfera que suena: varias ondas a la vez, y otras dos ondas en dimensiones que no se ven
  const M=[];for(let i=0;i<r.i(2,4);i++)M.push([r.i(1,5),r.i(0,6),r()*TAU,r.u(.25,.8)]);const f=(o,h,a)=>M.reduce((s,m)=>s+m[3]*Math.sin(h)**(m[1]?1.5:0)*Math.cos(m[0]*h+o)*Math.cos(m[1]*a+m[2]+o),0),L=[],modo=r.i(0,2),n=r.i(26,52),abs=r.si(.6);
  for(let j=0;j<n;j++){const P=[],m=110;for(let i=0;i<=m;i++){let h,a;if(modo===0){h=.06+(Math.PI-.12)*(j+.5)/n;a=TAU*i/m}else if(modo===1){a=TAU*j/n;h=.03+(Math.PI-.06)*i/m}else{h=.04+(Math.PI-.08)*i/m;a=TAU*j/n+3*h}
    let R=f(0,h,a);R=.35+.65*(abs?Math.abs(R):.5+.5*R);P.push([R*Math.sin(h)*Math.cos(a),R*Math.sin(h)*Math.sin(a),R*Math.cos(h),.5*f(1.3,h,a),.3*f(2.6,h,a)])}L.push({p:P})}
  return{n:'vibra',d:5,L}},
 tangencias(r){ // círculos que se tocan sin cruzarse, empujados al azar
  const F=(1+5**.5)/2,base=r.de([[[1,1,1],[1,-1,-1],[-1,1,-1],[-1,-1,1]],[[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]],[-1,1].flatMap(a=>[-F,F].flatMap(b=>[[0,a,b],[a,b,0],[b,0,a]]))]).map(v=>{const l=norma(v);return v.map(x=>x/l)});
  let mx=-1;for(let j=1;j<base.length;j++)mx=Math.max(mx,punto(base[0],base[j])<.999?punto(base[0],base[j]):-1);const al=Math.acos(mx)/2,co=Math.cos(al),se=Math.sin(al),L4=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2]-a[3]*b[3];
  let C=base.map(v=>[v[0]/se,v[1]/se,v[2]/se,co/se]);const S=[],N=base.length;
  for(let a=0;a<N;a++)for(let b=a+1;b<N;b++)for(let c=b+1;c<N;c++)if(punto(base[a],base[b])>mx-.01&&punto(base[b],base[c])>mx-.01&&punto(base[a],base[c])>mx-.01){const u=[C[a],C[b],C[c]].map(x=>[x[0],x[1],x[2],-x[3]]),d=(i,j,k)=>u[0][i]*(u[1][j]*u[2][k]-u[1][k]*u[2][j])-u[0][j]*(u[1][i]*u[2][k]-u[1][k]*u[2][i])+u[0][k]*(u[1][i]*u[2][j]-u[1][j]*u[2][i]);const w=[d(1,2,3),-d(0,2,3),d(0,1,3),-d(0,1,2)],l=Math.sqrt(Math.abs(L4(w,w)));S.push(w.map(x=>x/l))}
  const V=new Set(C.map(c=>c.map(x=>x.toFixed(2)).join()));let fr=C,lim=r.u(9,30);for(let g=0;g<5&&C.length<230;g++){const nu=[];for(const c of fr)for(const s of S){const k=2*L4(c,s),q=c.map((x,i)=>x-k*s[i]),t=q.map(x=>(x+0).toFixed(2)).join();if(!V.has(t)&&Math.hypot(q[0],q[1],q[2])<lim){V.add(t);nu.push(q)}}C=C.concat(nu);fr=nu}
  const b=r.u(0,.9),ch=Math.cosh(b),sh=Math.sinh(b),conos=r.si(.35),L=[];
  for(const c0 of C.slice(0,260)){const c=[c0[0],c0[1],ch*c0[2]+sh*c0[3],sh*c0[2]+ch*c0[3]],l=Math.hypot(c[0],c[1],c[2]),h=c[3]/l;if(Math.abs(h)>.9997)continue;const n=[c[0]/l,c[1]/l,c[2]/l],R=Math.sqrt(1-h*h),t=Math.abs(n[0])<.8?[1,0,0]:[0,1,0];let u=[n[1]*t[2]-n[2]*t[1],n[2]*t[0]-n[0]*t[2],n[0]*t[1]-n[1]*t[0]];const lu=norma(u);u=u.map(x=>x/lu);const w=[n[1]*u[2]-n[2]*u[1],n[2]*u[0]-n[0]*u[2],n[0]*u[1]-n[1]*u[0]],m=Math.max(14,Math.round(84*R)),P=[];
   for(let i=0;i<=m;i++){const a=TAU*i/m;P.push([0,1,2].map(k=>n[k]*h+R*(u[k]*Math.cos(a)+w[k]*Math.sin(a))))}L.push({p:P});if(conos&&R>.12)for(let i=0;i<m;i+=6)L.push({p:tramo(P[i],n.map(x=>x*(h>0?.15:-.15)),4)})}
  return{n:'tangencias',d:3,L}},
 reglada(r){ // sólo rectas, tendidas entre dos curvas inventadas
  const c=()=>{const a=r.i(1,3),b=r.i(1,4),k=r.i(0,5),g=r.u(.0,.5),f=r()*TAU,q=r.si(.4),z=r.u(-.9,.9);return u=>{const R=1+g*(q?tri(k*u+f):Math.cos(k*u+f));return[R*Math.cos(a*u),R*Math.sin(a*u),z+.5*Math.sin(b*u+f),.6*Math.cos(b*u)]}},A=c(),B=c(),n=r.i(60,150),s=r.u(.1,.5)*TAU,v=r.de([1,1,2,-1]),L=[];
  for(let j=0;j<n;j++){const u=TAU*j/n;L.push({p:tramo(A(u),B(v*u+s),8)})}for(const f of[A,B]){const P=[];for(let i=0;i<=140;i++)P.push(f(TAU*i/140));L.unshift({p:P,e:2})}return{n:'reglada',d:4,L}},
 caos(r){ // una trayectoria que no se repite
  for(let vez=0;vez<14;vez++){const t=r.i(0,2),a=t===0?r.u(.7,1):t===1?r.u(.12,.24):r.u(1.2,1.9),b=r.u(.55,.8),c=r.u(.45,.75),d=r.u(2.6,4.2),e=r.u(.1,.3),f=r.u(.02,.14);
   const g=t===0?v=>[(v[2]-b)*v[0]-d*v[1],d*v[0]+(v[2]-b)*v[1],c+a*v[2]-v[2]**3/3-(v[0]**2+v[1]**2)*(1+e*v[2])+f*v[2]*v[0]**3]:t===1?v=>[Math.sin(v[1])-a*v[0],Math.sin(v[2])-a*v[1],Math.sin(v[0])-a*v[2]]:v=>[-a*v[0]-4*v[1]-4*v[2]-v[1]*v[1],-a*v[1]-4*v[2]-4*v[0]-v[2]*v[2],-a*v[2]-4*v[0]-4*v[1]-v[0]*v[0]],h=[.02,.12,.006][t];
   let v=[.1+r.u(0,.3),.05,-.1],P=[],ok=true;for(let i=0;i<5200;i++){const k1=g(v),k2=g(v.map((x,k)=>x+h/2*k1[k])),k3=g(v.map((x,k)=>x+h/2*k2[k])),k4=g(v.map((x,k)=>x+h*k3[k]));v=v.map((x,k)=>x+h/6*(k1[k]+2*k2[k]+2*k3[k]+k4[k]));if(!(norma(v)<60)){ok=false;break}if(i>400)P.push(v)}
   if(!ok)continue;const lo=[0,1,2].map(k=>Math.min(...P.map(q=>q[k]))),hi=[0,1,2].map(k=>Math.max(...P.map(q=>q[k])));if(Math.min(...hi.map((x,k)=>x-lo[k]))<.12*Math.max(...hi.map((x,k)=>x-lo[k])))continue;
   const L=[];for(let i=0;i<P.length-1;i+=120)L.push({p:P.slice(i,i+121)});return{n:'caos',d:3,L,seguida:true}}return LEY.vibra(r)},
 membrana(r){ // una piel sin borde que divide el espacio en dos, cortada en curvas
  const n=30,O=[],K=r.i(3,5);for(let i=0;i<K;i++){const v=[0,0,0].map(()=>r.i(-2,2));O.push([v.map(x=>x*r.u(1.2,2.1)),r()*TAU,r.u(.5,1)])}const F=(x,y,z)=>O.reduce((s,o)=>s+o[2]*Math.sin(o[0][0]*x+o[0][1]*y+o[0][2]*z+o[1])*Math.cos(o[0][1]*x-o[0][2]*y+o[0][0]*z),0),L=[];
  for(const eje of[0,1])for(let s=0;s<17;s++){const w=-0.96+1.92*s/16,Q=(a,b)=>eje?[a,w,b]:[a,b,w],V=[];for(let i=0;i<=n;i++){V.push([]);for(let j=0;j<=n;j++){const q=Q(-1+2*i/n,-1+2*j/n);V[i].push(norma(q)<1.02?F(...q):NaN)}}
   const E=new Map(),add=(a,b)=>{for(const[x,y]of[[a,b],[b,a]]){if(!E.has(x.k))E.set(x.k,{q:x.q,v:[]});E.get(x.k).v.push(y.k)}};
   for(let i=0;i<n;i++)for(let j=0;j<n;j++){const c=[[i,j],[i+1,j],[i+1,j+1],[i,j+1]],f=c.map(([a,b])=>V[a][b]);if(f.some(isNaN))continue;const X=[];for(let k=0;k<4;k++){const l=(k+1)%4;if(f[k]*f[l]<0){const t=f[k]/(f[k]-f[l]),A=c[k],B=c[l];X.push({q:Q(-1+2*(A[0]+(B[0]-A[0])*t)/n,-1+2*(A[1]+(B[1]-A[1])*t)/n),k:[A,B].map(x=>x.join('_')).sort().join('|')})}}if(X.length>=2)add(X[0],X[1]);if(X.length===4)add(X[2],X[3])}
   const visto=new Set();for(const paso of[1,2])for(const[k,o]of E){if(visto.has(k)||(paso===1&&o.v.length!==1))continue;const P=[];let a=k;while(a&&!visto.has(a)){visto.add(a);P.push(E.get(a).q);a=E.get(a).v.find(x=>!visto.has(x))}if(paso===2)P.push(P[0]);if(P.length>4)L.push({p:P})}}
  return L.length>8?{n:'membrana',d:3,L}:LEY.tejido(r)},
 laberinto(r){ // una sola línea cerrada que llena toda una piel, siempre por otro camino
  const W=r.i(9,15),H=r.i(5,8),v=new Set(['0_0']),U=new Set(),pila=[[0,0]],cl=(a,b)=>a.join('_')+'>'+b.join('_');while(pila.length){const k=r.si(.75)?pila.length-1:r.i(0,pila.length-1),c=pila[k],ve=[[1,0],[-1,0],[0,1],[0,-1]].map(([a,b])=>[(c[0]+a+W)%W,c[1]+b]).filter(q=>q[1]>=0&&q[1]<H&&!v.has(q.join('_')));if(!ve.length){pila.splice(k,1);continue}const q=r.de(ve);v.add(q.join('_'));U.add(cl(c,q));U.add(cl(q,c));pila.push(q)}
  const une=(i,j,di,dj)=>U.has(cl([i,j],[(i+di+W)%W,j+dj])),sig=(x,y)=>{const i=x>>1,j=y>>1,a=x&1,b=y&1;/* se recorre con la pared a la izquierda */
   if(!a&&!b)return une(i,j,0,-1)?[x,y-1]:[x+1,y];if(a&&!b)return une(i,j,1,0)?[x+1,y]:[x,y+1];if(a&&b)return une(i,j,0,1)?[x,y+1]:[x-1,y];return une(i,j,-1,0)?[x-1,y]:[x,y-1]};
  const pz=r.si(.5),am=r.u(0,.3),nv=r.i(2,5),mapa=(x,y)=>{const A=TAU*x/(2*W),t=(y+.5)/(2*H);if(pz){const h=Math.PI*(.07+.86*t),R=1+am*Math.sin(nv*A)*Math.sin(h)**2;return[R*Math.sin(h)*Math.cos(A),R*Math.sin(h)*Math.sin(A),R*Math.cos(h)]}const e=.8+am*Math.sin(nv*A),B=TAU*t*.97;return[Math.cos(e)*Math.cos(A),Math.cos(e)*Math.sin(A),Math.sin(e)*Math.cos(B),Math.sin(e)*Math.sin(B)]};
  let x=0,y=0,X=0,P=[],N=4*W*H,L=[];for(let k=0;k<=N;k++){const[a,b]=sig(x,y);for(let s=0;s<3;s++)P.push(mapa(X+(a-x)*s/3,y+(b-y)*s/3));X+=a-x;x=((a%(2*W))+2*W)%(2*W);y=b;if(P.length>90){L.push({p:P});P=[P[P.length-1]]}}L.push({p:P});return{n:'laberinto',d:pz?3:4,L,seguida:true}},
};
// ---------- el lenguaje de los collages: retícula, contorno cortado, eco a trazos, puntos, ejes, óvalos y copias que giran ----------
function contornoCollage(r,celdas){
  const E1=[1,0],E2=[.5,Math.sqrt(3)/2],T=(i,j,u)=>u?[[i+1,j],[i+1,j+1],[i,j+1]]:[[i,j],[i+1,j],[i,j+1]],vec=(i,j,u)=>u?[[i,j,0],[i+1,j,0],[i,j+1,0]]:[[i,j,1],[i-1,j,1],[i,j-1,1]],C=new Map([['0_0_0',[0,0,0]]]);let giro=r.i(0,2);
  while(C.size<celdas){const c=r.de([...C.values()].slice(-Math.max(3,Math.round(celdas*.45)))),q=vec(...c)[r.si(.6)?giro:r.i(0,2)];if(r.si(.3))giro=r.i(0,2);C.set(q.join('_'),q)}
  const xy=([i,j])=>[i*E1[0]+j*E2[0],i*E1[1]+j*E2[1]],B=new Map(),ret=new Map();for(const c of C.values()){const t=T(...c);for(let k=0;k<3;k++){const a=t[k],b=t[(k+1)%3],s=a+'>'+b,z=b+'>'+a;ret.set([a+'',b+''].sort().join('|'),[a,b]);if(B.has(z))B.delete(z);else B.set(s,[a,b])}}
  const sal=new Map();for(const[a,b]of B.values()){if(!sal.has(a+''))sal.set(a+'',[]);sal.get(a+'').push(b)}const an=[];while(sal.size){let[k]=sal.keys(),P=[k.split(',').map(Number)],a=P[0];for(;;){const s=sal.get(a+'');if(!s||!s.length)break;const b=s.pop();if(!s.length)sal.delete(a+'');a=b;P.push(a);if(a+''===P[0]+'')break}an.push(P.slice(0,-1).map(xy))}
  an.sort((a,b)=>b.length-a.length);return{an,ret:[...ret.values()].map(e=>e.map(xy)),tri:[...C.values()].map(c=>T(...c).map(xy))}}
function suaviza(P,r){let w=P.map(()=>r.si(.22)?.04:r.u(.16,.4));for(let v=0;v<4;v++){const Q=[],W=[];for(let i=0;i<P.length;i++){const a=P[(i+P.length-1)%P.length],b=P[i],c=P[(i+1)%P.length],k=v?.25*Math.min(1,w[i]*4):w[i];Q.push(mezcla(b,a,k),mezcla(b,c,k));W.push(w[i],w[i])}P=Q;w=W}return P.concat([P[0]])}
function giraEn(P,o,a){const c=Math.cos(a),s=Math.sin(a);return P.map(([x,y])=>[o[0]+c*(x-o[0])-s*(y-o[1]),o[1]+s*(x-o[0])+c*(y-o[1])])}
function eco(P,d){const n=P.length;let A=0;for(let i=0;i<n;i++){const q=P[(i+1)%n];A+=P[i][0]*q[1]-q[0]*P[i][1]}const s=A>0?1:-1;return P.map((p,i)=>{const a=P[Math.max(0,i-2)],b=P[Math.min(n-1,i+2)],l=Math.hypot(b[0]-a[0],b[1]-a[1])||1;return[p[0]+s*d*(b[1]-a[1])/l,p[1]-s*d*(b[0]-a[0])/l]})}
function corta(P,r,n){const N=P.length-1,o=[],c=[];for(let i=0;i<n;i++)c.push([r(),r.u(.02,.05)]);c.sort((a,b)=>a[0]-b[0]);let a=0;for(const[x,l]of c){const i=Math.floor(x*N),j=Math.floor((x+l)*N);if(i-a>3)o.push(P.slice(a,i+1));a=Math.max(a,j)}if(N-a>3)o.push(P.slice(a));return o}
LEY.collage=function(r){
  const L=[],K=r.i(1,3),D=[];for(let k=0;k<K;k++){const g=contornoCollage(r,r.i(k?6:12,k?12:30)),c=suaviza(g.an[0],r);let lo=[9e9,9e9],hi=[-9e9,-9e9];for(const p of c)for(let i=0;i<2;i++){lo[i]=Math.min(lo[i],p[i]);hi[i]=Math.max(hi[i],p[i])}
    const e=(k?r.u(.9,1.4):2)/Math.max(hi[0]-lo[0],hi[1]-lo[1]),o=[(lo[0]+hi[0])/2,(lo[1]+hi[1])/2],m=k?[r.u(-.6,.6),r.u(-.6,.6)]:[0,0],t=r.u(0,TAU),f=P=>giraEn(P.map(p=>[(p[0]-o[0])*e+m[0],(p[1]-o[1])*e+m[1]]),m,t);D.push({c:f(c),ret:g.ret.map(f),tri:g.tri.map(f),e})}
  const den=(P,h)=>{const o=[P[0]];for(let i=1;i<P.length;i++){const l=Math.hypot(P[i][0]-P[i-1][0],P[i][1]-P[i-1][1]),m=Math.max(1,Math.ceil(l/h));for(let k=1;k<=m;k++)o.push(mezcla(P[i-1],P[i],k/m))}return o};
  D.forEach((d,k)=>{for(const p of corta(den(d.c,.03),r,r.i(3,7)))L.push({p,e:2});for(const e of d.ret)L.push({p:den(e,.05),e:0});L.push({p:eco(den(d.c,.03),.05),e:3});
    for(const t of d.tri)if(r.si(.22)){const g=[0,1].map(i=>(t[0][i]+t[1][i]+t[2][i])/3),P=[];for(let i=0;i<=40;i++){const a=TAU*i/40;P.push([0,1].map(j=>g[j]+(t[2][j]-g[j])*.5*Math.cos(a)*1.0+(t[0][j]-t[1][j])/(2*Math.sqrt(3))*Math.sin(a)))}L.push({p:P,e:1})}
    if(k===0||r.si(.4)){const o=r.de(d.c),n=r.i(3,9),a=r.de([-1,1])*r.u(.06,.3);for(let i=1;i<=n;i++)L.push({p:giraEn(den(d.c,.04),o,a*i),e:0});L.push({p:[o,o],e:5})}
    const N=[];for(let i=0;i<r.i(2,4);i++)N.push(r.de(r.de(d.tri)));N.forEach((q,i)=>{L.push({p:[q,q],e:5});if(i){const a=N[i-1],b=q;L.push({p:den([mezcla(a,b,-.35),mezcla(a,b,1.35)],.05),e:4})}})});
  // el papel no es plano: es una piel en cuatro dimensiones
  const al=r.u(1.2,3),be=r.u(1.2,3),v=r.u(0,.35),pl=r.si(.6)?r.u(.1,.4):0,nv=r.i(1,4),np=r.i(1,4),f=r()*TAU,e0=r.u(.55,1.0),esf=r.si(.3);
  const piel=([x,y])=>{if(esf){const h=1.57+y*be*.42,a=x*al,R=1+v*Math.sin(nv*a+f)+pl*.6*tri(np*(a+y*2));return[R*Math.sin(h)*Math.cos(a),R*Math.sin(h)*Math.sin(a),R*Math.cos(h),.5*Math.sin(2*x+f),.35*Math.cos(3*y)]}const A=x*al,B=y*be,e=e0+v*Math.sin(nv*B-A+f)+pl*tri(np*B+2*A);return[Math.cos(e)*Math.cos(A),Math.cos(e)*Math.sin(A),Math.sin(e)*Math.cos(B),Math.sin(e)*Math.sin(B),.25*Math.sin(3*x+f)]};
  return{n:'collage',d:5,L:L.map(l=>({p:l.p.map(piel),e:l.e})),listo:true}};

// ---------- lo que le puede pasar a cualquier cuerpo ----------
const PASA={
 sube(r,L){const s=r.u(.8,1.5);return[Q=>{const p=[Q[0]*s,Q[1]*s,Q[2]*s],q=p[0]**2+p[1]**2+p[2]**2;return[2*p[0]/(q+1),2*p[1]/(q+1),2*p[2]/(q+1),(q-1)/(q+1),Q[3]*.6,Q[4]*.6]},4]},
 vibra(r){const k=[0,0,0].map(()=>r.u(-4,4)),a=r.u(.08,.24),f=r()*TAU;return[Q=>{const g=1+a*Math.sin(k[0]*Q[0]+k[1]*Q[1]+k[2]*Q[2]+f);return Q.map(x=>x*g)},0]},
 quiebra(r){const e=r.i(0,2),k=r.u(3,8),a=r.u(.08,.2),g=(e+r.i(1,2))%3;return[Q=>{const q=Q.slice();q[g]+=a*tri(k*Q[e]);return q},0]},
 tuerce(r){const e=r.i(0,2),a=(e+1)%3,b=(e+2)%3,k=r.u(-2.2,2.2);return[Q=>{const q=Q.slice(),c=Math.cos(k*Q[e]),s=Math.sin(k*Q[e]);q[a]=c*Q[a]-s*Q[b];q[b]=s*Q[a]+c*Q[b];return q},0]},
};
const PESOS=[['collage',5],['tejido',3],['espejos',3],['vibra',2],['tangencias',2],['reglada',2],['caos',1.6],['membrana',2],['laberinto',2]];
function normaliza(L){const lo=Array(6).fill(9e9),hi=Array(6).fill(-9e9);for(const l of L)for(const p of l.p)for(let k=0;k<6;k++){if(p[k]<lo[k])lo[k]=p[k];if(p[k]>hi[k])hi[k]=p[k]}const o=lo.map((x,k)=>(x+hi[k])/2);let m=0;for(const l of L)for(const p of l.p){let s=0;for(let k=0;k<6;k++)s+=(p[k]-o[k])**2;if(s>m)m=s}m=Math.sqrt(m)||1;for(const l of L)l.p=l.p.map(p=>p.map((x,k)=>(x-o[k])/m));return L}
function inventa(semilla,ley){
  const r=azar(semilla*2654435761+17);r();let x=r()*PESOS.reduce((s,p)=>s+p[1],0),q=ley;if(!q)for(const[n,w]of PESOS){if((x-=w)<0){q=n;break}}
  const c=LEY[q](r);let L=c.L.map(l=>({p:l.p.map(a6),e:l.e}));L=normaliza(L);const pasos=[],op=Object.keys(PASA);let n=q==='collage'?r.i(0,1):r.i(0,2);for(let i=0;i<n;i++){const o=r.de(q==='espejos'?['sube','vibra']:op);if(pasos.includes(o)||(o==='sube'&&c.d>4))continue;const[f,d]=PASA[o](r);L=L.map(l=>({p:l.p.map(f),e:l.e}));c.d=Math.max(c.d,d);pasos.push(o);L=normaliza(L)}
  if(!c.listo){ // habla como un collage: unas pocas gordas y cortadas, un eco a trazos, puntos y ejes; lo demás, fino
    const A=L.filter(l=>l.e===2),B=L.filter(l=>l.e!==2),orden=B.map((l,i)=>[r(),i]).sort((a,b)=>a[0]-b[0]).map(a=>a[1]),g=c.seguida?Math.max(1,Math.round(B.length*.3)):Math.max(1,Math.round(B.length*r.u(.05,.16))),ini=r.i(0,B.length-1),sel=new Set(c.seguida||r.si(.6)?Array.from({length:g},(_,i)=>(ini+i)%B.length):orden.slice(0,g)),O=[];
    for(const l of A)for(const p of corta(l.p,r,r.i(1,3)))O.push({p,e:2});B.forEach((l,i)=>{if(sel.has(i)){if(c.seguida||l.p.length<12)O.push({p:l.p,e:2});else for(const p of corta(l.p,r,r.i(1,3)))O.push({p,e:2})}else O.push({p:l.p,e:r.si(.12)?1:0})});
    const s=[...sel];for(let i=0;i<Math.min(s.length,3);i++){const l=B[s[i]];O.push({p:l.p.map(p=>p.map(x=>x*1.075)),e:3});if(i<2){const p=r.de(l.p);O.push({p:[p,p],e:5})}}
    const P=[];for(let i=0;i<r.i(2,4);i++)P.push(r.de(r.de(L).p));P.forEach((p,i)=>{O.push({p:[p,p],e:5});if(i)O.push({p:tramo(mezcla(P[i-1],p,-.25),mezcla(P[i-1],p,1.25),10),e:4})});L=O}
  return{ley:q,pasos,d:c.d,L,semilla}}
if(typeof module!=='undefined')module.exports={inventa,LEY,azar,PESOS};
