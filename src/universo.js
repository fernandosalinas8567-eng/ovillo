'use strict';
const Q=new URLSearchParams(location.search),lienzo=document.getElementById('c'),DPR=+(Q.get('dpr')||Math.min(2,devicePixelRatio||1));
const gl=lienzo.getContext('webgl2',{antialias:true,alpha:false,powerPreference:'high-performance'});
const TINTA=[20/255,18/255,22/255],ROJO=[232/255,52/255,34/255];
const COMUN=`#version 300 es
precision highp float;`;
const PROY=`
uniform mat3 V;uniform vec3 E;uniform vec2 R;uniform float F,halo,niebla,dp;
vec3 vista(vec3 p){vec3 v=V*(p-E);v.z=-v.z;return v;}
bool pinta(vec3 a,vec3 b,float w,float sesgo,out vec4 pos,out vec3 loc,out float d,out float t){ // a,b en vista (z = distancia)
  float n=.06;if(a.z<n&&b.z<n)return false;float ta=0.,tb=1.;if(a.z<n)ta=(n-a.z)/(b.z-a.z);if(b.z<n)tb=(n-a.z)/(b.z-a.z);vec3 A=mix(a,b,ta),B=mix(a,b,tb);
  float esc=F*R.y*.5;vec2 pa=A.xy/A.z*esc,pb=B.xy/B.z*esc,dir=pb-pa;float l=length(dir);dir=l>1e-4?dir/l:vec2(1,0);d=mix(A.z,B.z,q.x);t=mix(ta,tb,q.x);
  float h=w*.5+halo+.75;vec2 p=mix(pa,pb,q.x)+dir*(q.x*2.-1.)*h+vec2(-dir.y,dir.x)*q.y*h;loc=vec3(q.x*l+(q.x*2.-1.)*h,q.y*h,l);
  float iz=mix(1./A.z,1./B.z,(q.x*l+(q.x*2.-1.)*h)/max(l,.5)),i0=1./d;iz=clamp(iz,i0*.86,i0*1.16);float z=1./iz;z=halo>0.?max(z,d)+sesgo:clamp(z,d-sesgo*.5,d);float f=220.;pos=vec4(p/(R*.5),(f+n)/(f-n)-2.*f*n/((f-n)*z),1.);return true;}
float ancho(float w,float d){return w*F*R.y*.5/d;}
`;
const VS=COMUN+`
in vec2 q;in vec3 a0,a1,b0,b1;in vec4 m;uniform mat3 A,B,C_,D;uniform vec3 K,C;uniform vec4 bola;uniform float encima;uniform float S,forma,fino;`+PROY+`
out vec3 loc;out vec4 inf;out vec2 par;out float gros;
vec3 cae(vec3 a,vec3 b){vec3 x=A*a+B*b,h=C_*a+D*b;return C+S*x/((1.-K.x*h.x)*(1.-K.y*h.y)*(1.-K.z*h.z));}
void main(){gl_Position=vec4(2,2,2,1);loc=vec3(0);inf=vec4(0);par=m.xy;gros=1.;if(m.z>forma)return;
  float e=floor(m.w+.5),w=e==0.?.0062:e==1.?.012:e==2.?.034:e==5.?.075:.0095;w*=pow(S,.75)*(fino>0.?fino:1.);vec3 p0=vista(cae(a0,a1)),p1=vista(cae(b0,b1)),c=vista(C);
  float dm=max(.05,mix(p0.z,p1.z,q.x)),px=ancho(w,dm),mn=(e==5.?1.6:1.)*dp;if(halo>0.&&(e==3.||e==4.))return;gros=min(1.,px/mn);px=clamp(px,mn,(e==5.?40.:e==2.?26.:8.)*dp)*smoothstep(.12,.9,dm);if(px<.08*dp)return;float d,t;if(!pinta(p0,p1,px,(e==2.?.02:.05)*S,gl_Position,loc,d,t)){gl_Position=vec4(2,2,2,1);return;}
  if(encima>0.&&e>0.)gl_Position.z-=encima*e*gl_Position.w;float fondo=bola.w>0.?clamp((d-vista(bola.xyz).z)/bola.w*.5+.5,0.,1.)*1.22:clamp((d-c.z)/S*.5+.5,0.,1.);float punta=1.-smoothstep(0.,.07,forma-m.z);par=mix(m.xx,m.yy,t);inf=vec4(px,mix(1.,e==2.||e==5.?.7:.5,fondo)*exp(-pow(d/niebla,3.)),forma>=1.?0.:punta,e);}`;
const FS=COMUN+`
in vec3 loc;in vec4 inf;in vec2 par;in float gros;uniform float halo,dp2,arco,fase;uniform vec3 tinta,rojo,papel,pal[5];out vec4 o;
vec3 pastel(float x){vec3 P[7]=vec3[7](vec3(.957,.478,.443),vec3(.969,.655,.376),vec3(.902,.765,.290),vec3(.431,.780,.565),vec3(.353,.702,.902),vec3(.584,.533,.914),vec3(.929,.510,.745));x=fract(x)*7.;int i=int(x);return mix(P[i],P[(i+1)%7],smoothstep(.15,.85,fract(x)));}
void main(){float e=floor(inf.w+.5);if(e==3.&&fract(par.x*14.)>.55)discard;if(e==4.){float f=fract(par.x*7.);if(f>.62&&!(f>.78&&f<.84))discard;}
  float r=length(vec2(loc.x-clamp(loc.x,0.,loc.z),loc.y)),R=inf.x*.5;if(halo>0.){float cu=clamp(R+halo*clamp(inf.x*.22/dp2,.16,1.)-r+.5,0.,1.);if(cu<=0.)discard;o=vec4(papel,cu);return;}float cu=clamp(R-r+.5,0.,1.);if(cu<=0.)discard;
  if(arco>0.){vec3 k;if(pal[0].x<0.)k=pastel(par.x*arco+fase);else{float w=.5-.5*cos(6.2832*(par.x*arco+fase));w=smoothstep(.12,.88,w);k=e==2.?pal[4]:e==0.?mix(pal[2],pal[3],w):mix(pal[0],pal[1],w);}o=vec4(mix(papel,mix(k,k*mix(k,vec3(1),.35),inf.z*.75),clamp(mix(.34,1.08,inf.y)*mix(.45,1.,gros),0.,1.)),cu);return;}
  o=vec4(mix(papel,mix(tinta,rojo,inf.z),clamp(inf.y*mix(.25,1.,gros),0.,1.)),cu);}`;
const VR=COMUN+`
in vec2 q;in vec3 a0,a1,b0,b1,c0,c1,d0,d1;in vec4 m;uniform mat3 A,B,C_,D,A2,B2,C2_,D2;uniform vec3 K,C,K2,C2;uniform float S,S2,T;`+PROY+`
out vec3 loc;out vec4 inf;out vec2 par;out float gros;
vec3 c1_(vec3 a,vec3 b){vec3 x=A*a+B*b,h=C_*a+D*b;return C+S*x/((1.-K.x*h.x)*(1.-K.y*h.y)*(1.-K.z*h.z));}
vec3 c2_(vec3 a,vec3 b){vec3 x=A2*a+B2*b,h=C2_*a+D2*b;return C2+S2*x/((1.-K2.x*h.x)*(1.-K2.y*h.y)*(1.-K2.z*h.z));}
float sv(float x){x=clamp(x,0.,1.);return x*x*x*(x*(6.*x-15.)+10.);}
float demora(float x){x=clamp(x,0.,1.);float s=sv(x);return mix(s,.5+4.*pow(x-.5,3.),.55);}
vec3 vuela(vec3 a,vec3 b,float k,float kc){vec3 e=C2-C;float l=length(e);e/=l;vec3 n=normalize(cross(e,abs(e.z)<.8?vec3(0,0,1):vec3(1,0,0))),u=cross(e,n);float o=sin(3.14159*k),g=6.2832*m.w;vec3 c=mix(C,C2,k)+(n*cos(g)+u*sin(g))*o*l*.16,s=mix(a-C,b-C2,k)*(1.+.75*o);float w=2.4*(k-.5)*o;s=s*cos(w)+cross(e,s)*sin(w)+e*dot(e,s)*(1.-cos(w));return c+s;}
void main(){gl_Position=vec4(2,2,2,1);loc=vec3(0);inf=vec4(0);par=vec2(0);gros=1.;
  float vida=fract(T*(.034+.022*m.w)+m.x)*1.75-.2,k0=demora((vida-m.y*.42)/.95),k1=demora((vida-m.z*.42)/.95);
  vec3 p0=vista(vuela(c1_(a0,a1),c2_(c0,c1),k0,k0)),p1=vista(vuela(c1_(b0,b1),c2_(d0,d1),k1,k1));if(distance(p0,p1)>1.6*max(S,S2))return;float km=mix(k0,k1,q.x),nace=smoothstep(-.2,.0,vida)*(1.-smoothstep(1.38,1.55,vida));
  float dm=max(.05,mix(p0.z,p1.z,q.x)),px=ancho(.0135*pow(max(S,S2),.6)*(m.x*0.+1.),dm);gros=min(1.,px/dp);px=clamp(px,dp,13.*dp)*nace*smoothstep(.5,2.6,dm);if(px<.08*dp)return;gros=min(1.,px/dp)*1.;float d,t;if(!pinta(p0,p1,px,.03,gl_Position,loc,d,t)){gl_Position=vec4(2,2,2,1);return;}
  inf=vec4(px,exp(-pow(d/(niebla*.95),3.))*.95,1.-smoothstep(.94,1.,km),1.);}`;
function prog(v,f){const p=gl.createProgram();for(const[t,s]of[[gl.VERTEX_SHADER,v],[gl.FRAGMENT_SHADER,f]]){const h=gl.createShader(t);gl.shaderSource(h,s);gl.compileShader(h);if(!gl.getShaderParameter(h,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(h));gl.attachShader(p,h)}
  ['q','a0','a1','b0','b1','m','c0','c1','d0','d1'].forEach((n,i)=>gl.bindAttribLocation(p,i,n));gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(p));const U={};for(let i=0;i<gl.getProgramParameter(p,gl.ACTIVE_UNIFORMS);i++){const n=gl.getActiveUniform(p,i).name;U[n]=gl.getUniformLocation(p,n)}return{p,U}}
const PC=prog(VS,FS),PR=prog(VR,FS),cuad=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,cuad);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([0,-1,1,-1,0,1,1,1]),gl.STATIC_DRAW);
function malla(datos,attrs,paso){const v=gl.createVertexArray(),b=gl.createBuffer();gl.bindVertexArray(v);gl.bindBuffer(gl.ARRAY_BUFFER,cuad);gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,2,gl.FLOAT,false,0,0);gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,datos,gl.STATIC_DRAW);for(const[l,n,o]of attrs){gl.enableVertexAttribArray(l);gl.vertexAttribPointer(l,n,gl.FLOAT,false,paso*4,o*4);gl.vertexAttribDivisor(l,1)}gl.bindVertexArray(null);return{v,b,n:datos.length/paso}}
const NH=72,NT=40;
// empaqueta un cuerpo: primero lo gordo; lo fino, barajado, para poder dibujar menos cuando está lejos
function empaqueta(c){const r=azar(c.semilla+99),pr=e=>e===2||e===5?0:e>=3?1:2,L=c.L.map((l,i)=>({l,k:pr(l.e)+r()*.9,o:i/c.L.length})).sort((a,b)=>a.k-b.k);let n=0;for(const x of L)n+=x.l.p.length-1;const D=new Float32Array(n*16);let j=0;
  for(const{l,o}of L){const P=l.p,m=P.length-1;let s=0;for(let i=0;i<m;i++){const a=P[i],b=P[i+1];let d=0;for(let k=0;k<6;k++){D[j+k]=a[k];D[j+6+k]=b[k];d+=(a[k]-b[k])**2}d=Math.sqrt(d);D[j+12]=s;s+=d;D[j+13]=s;D[j+14]=o*.72+.27*i/m;D[j+15]=l.e;j+=16}}
  // trozos sueltos para que vuelen: 12 tramos cada uno
  let cand=c.L.filter(l=>l.e<=2&&l.p.length>3);
  const T=[];for(let i=0;i<NH;i++){let l=cand[Math.floor(i*cand.length/NH)].p,g=0,fin=l.length;for(let k=2;k<l.length;k++){let ab=0,aa=0,bb=0;for(let c=0;c<6;c++){const x=l[k-1][c]-l[k-2][c],y=l[k][c]-l[k-1][c];ab+=x*y;aa+=x*x;bb+=y*y}g+=Math.acos(Math.max(-1,Math.min(1,ab/(Math.sqrt(aa*bb)||1))));if(g>5.2&&k>3){fin=k;break}}l=l.slice(0,fin);const m=l.length-1,t=[];for(let k=0;k<=NT;k++){const x=m*k/NT,q=Math.min(m-1,Math.floor(x));t.push(mezcla(l[q],l[q+1],x-q))}T.push(t)}
  const G=[0,.25,.5,.75,1].map(x=>Math.round(x*NT)),cuesta=(a,b,v)=>{let s=0;for(let g=0;g<5;g++){const p=a[G[g]],q=b[G[v?4-g:g]];s+=(p[0]-q[0])**2+(p[1]-q[1])**2+(p[2]-q[2])**2+(p[3]-q[3])**2}return s};
  for(let i=1;i<NH;i++){let m=1e9,k=i,v=false;for(let j=i;j<NH;j++)for(const w of[false,true]){const d=cuesta(T[i-1],T[j],w);if(d<m-1e-9){m=d;k=j;v=w}}const t=T[k];T.splice(k,1);T.splice(i,0,v?t.slice().reverse():t)}
  return{D,T,ley:c.ley,pasos:c.pasos,d:c.d,semilla:c.semilla}}
const AC=[[1,3,0],[2,3,3],[3,3,6],[4,3,9],[5,4,12]],AR=[[1,3,0],[2,3,3],[3,3,6],[4,3,9],[6,3,12],[7,3,15],[8,3,18],[9,3,21],[5,4,24]];
function rio(A,B,s,fija){const r=azar(s),D=new Float32Array(NH*NT*28),A_=0;let fase=r(),vel=r();let des=0,rev=false,mejor=1e9;for(const w of[false,true])for(let q=0;q<NH;q+=4){let s=0;for(let i=0;i<NH;i+=4){const a=A.T[i],b=B.T[(w?NH*2-1-i+q:i+q)%NH];for(const k of[0,NT/2,NT])for(let c=0;c<3;c++)s+=(a[k][c]-b[k][c])**2}if(s<mejor){mejor=s;des=q;rev=w}}if(fija!==undefined){fase=fija;vel=0}let j=0;for(let v=0;v<8;v++)for(let i=v;i<NH;i+=8){const a=A.T[i],b=B.T[(rev?NH*2-1-i+des:i+des)%NH];for(let k=0;k<NT;k++){for(let c=0;c<6;c++){D[j+c]=a[k][c];D[j+6+c]=a[k+1][c];D[j+12+c]=b[k][c];D[j+18+c]=b[k+1][c]}D[j+24]=fase;D[j+25]=i/NH*.65+.35*k/NT;D[j+26]=i/NH*.65+.35*(k+1)/NT;D[j+27]=vel;j+=28}}
  // la constelación: eje de centro a centro y compás alrededor, como en los collages
  const P=[],F=new Float32Array(168*16),n=[0,1,2].map(()=>r.n()),l=norma(n),t=Math.abs(n[0]/l)<.8?[1,0,0]:[0,1,0];let z=n.map(x=>x/l),x=[z[1]*t[2]-z[2]*t[1],z[2]*t[0]-z[0]*t[2],z[0]*t[1]-z[1]*t[0]];const lx=norma(x);x=x.map(q=>q/lx);const y=[z[1]*x[2]-z[2]*x[1],z[2]*x[0]-z[0]*x[2],z[0]*x[1]-z[1]*x[0]];let q=0,L=0;
  const mete=(a,b,e)=>{const d=norma(resta(a,b));for(let k=0;k<3;k++){F[q+k]=a[k];F[q+6+k]=b[k]}F[q+12]=L*.3;L+=d;F[q+13]=L*.3;F[q+14]=0;F[q+15]=e;q+=16};for(let i=0;i<24;i++)mete(mezcla(A.C,B.C,-.12+1.24*i/24),mezcla(A.C,B.C,-.12+1.24*(i+1)/24),4);mete(A.C,A.C,5);mete(B.C,B.C,5);
  const R=A.S*r.u(1.05,1.5),pt=k=>A.C.map((c,i)=>c+R*(x[i]*Math.cos(TAU*k/96)+y[i]*Math.sin(TAU*k/96)));if(r.si(.6))for(let i=0;i<96;i++)mete(pt(i),pt(i+1),3);
  const m=malla(D,AR,28);m.eje=malla(F.slice(0,q),AC,16);return m}
// ---------- giro en las dimensiones que tenga ----------
function giro(c,t){if(c.M3){const m=c.M3;return[[m[0],m[3],m[6],m[1],m[4],m[7],m[2],m[5],m[8]],[0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0],[1,0,0,0,1,0,0,0,1]]}const M=[];for(let i=0;i<6;i++){M.push(Array(6).fill(0));M[i][i]=1}const r=c.giros;for(const[i,j,w,f]of r){const a=f+w*t,k=Math.cos(a),s=Math.sin(a);for(let l=0;l<6;l++){const x=M[i][l],y=M[j][l];M[i][l]=k*x-s*y;M[j][l]=s*x+k*y}}const b=(i,j)=>{const o=[];for(let c=0;c<3;c++)for(let f=0;f<3;f++)o.push(M[i+f][j+c]);return o};return[b(0,0),b(0,3),b(3,0),b(3,3)]}
function prepara(c,semilla){const r=azar(semilla^0x5bd1e995);c.giros=[[0,1,r.u(.04,.12)*r.de([-1,1]),r()*TAU],[1,2,r.u(.02,.08)*r.de([-1,1]),r()*TAU]];if(c.d>3)c.giros.push([0,3,r.u(.10,.22),r()*TAU],[1,3,r.u(.03,.09),r()*TAU]);if(c.d>4)c.giros.push([2,4,r.u(.08,.18),r()*TAU]);if(c.d>5)c.giros.push([1,5,r.u(.08,.18),r()*TAU]);c.K=[c.d>3?.42:0,c.d>4?.26:0,c.d>5?.24:0];c.fase=r()*TAU;c.vel=r.u(.10,.2);c.f0=r.u(.6,.95)}
// ---------- el universo: cada sitio del espacio tiene su número, sin fin ----------
const CEL=4.6,ALC=+(Q.get('alcance')||4);let SEM=+(Q.get('s')||Math.floor(Math.random()*999983)+1),mundo=new Map(),rios=new Map(),cola=[],pedidos=new Map(),ocupado=0,num=0;
const hash=(i,j,k,s)=>{let h=Math.imul(i,374761393)^Math.imul(j,668265263)^Math.imul(k,2147483647)^Math.imul(s,1274126177);h=Math.imul(h^h>>>13,1103515245);return(h^h>>>16)>>>0};
function densidad(x,y,z){const f=SEM%97;return .5+.25*(Math.sin(.21*x+f)*Math.cos(.17*y-f)+Math.sin(.19*z+.13*x+2*f)+.6*Math.cos(.23*y+.11*z+f))}
function ficha(i,j,k,grande){const s=hash(i,j,k,SEM+(grande?7919:0)),r=azar(s);if(grande){if(!r.si(.5))return null;const g=CEL*4.6;return{s:s%9999991+1,C:[(i+r.u(.2,.8))*g,(j+r.u(.2,.8))*g,(k+r.u(.2,.8))*g],S:r.u(4,8)}}
  if(!r.si(Math.max(.2,Math.min(.8,densidad(i*CEL,j*CEL,k*CEL)*.92-.12))))return null;return{s:s%9999991+1,C:[(i+r.u(.2,.8))*CEL,(j+r.u(.2,.8))*CEL,(k+r.u(.2,.8))*CEL],S:1.0+1.7*r()**2.2}}
const resta=(a,b)=>[a[0]-b[0],a[1]-b[1],a[2]-b[2]],largo=a=>Math.hypot(a[0],a[1],a[2]);
const obrero=()=>{const w=new Worker(URL.createObjectURL(new Blob([document.getElementById('cuerpos').textContent+';'+'const NH='+NH+',NT='+NT+';'+empaqueta.toString()+';onmessage=e=>{const o=empaqueta(inventa(e.data.s,e.data.ley));postMessage({k:e.data.k,o},[o.D.buffer])}'])));w.onmessage=e=>{ocupado--;const f=pedidos.get(e.data.k);pedidos.delete(e.data.k);if(f&&f.gen===gen){const o=e.data.o;f.m=malla(o.D,AC,16);Object.assign(f,{T:o.T,ley:o.ley,pasos:o.pasos,d:o.d});prepara(f,f.s);f.t0=reloj;num++}reparte()};return w};
const obreros=Array.from({length:+(Q.get('obreros')||3)},obrero);let gen=0,turno=0,reloj=0;
function reparte(){while(cola.length&&ocupado<obreros.length*2){const[k,f]=cola.shift();if(f.fuera)continue;ocupado++;pedidos.set(k+'#'+gen,f);obreros[turno++%obreros.length].postMessage({k:k+'#'+gen,s:f.s,ley:Q.get('ley')||undefined})}}
let ultima='';function carga(P,todo){const q=[...P.map(x=>Math.floor(x/CEL)),SEM].join();if(q===ultima&&!todo)return;ultima=q;const[ci,cj,ck]=P.map(x=>Math.floor(x/CEL)),ahora=new Set(),nuevos=[];
  const mete=(k,i,j,l,g,lim)=>{if(!mundo.has(k)){const f=ficha(i,j,l,g);if(!f)return;if(largo(resta(f.C,P))>lim)return;f.gen=gen;f.cel=[i,j,l];f.g=g;mundo.set(k,f);nuevos.push([k,f])}ahora.add(k)};
  for(let i=-ALC;i<=ALC;i++)for(let j=-ALC;j<=ALC;j++)for(let k=-ALC;k<=ALC;k++)mete([ci+i,cj+j,ck+k].join(),ci+i,cj+j,ck+k,false,(ALC+.2)*CEL);
  const G=CEL*4.6,g=P.map(x=>Math.floor(x/G));for(let i=-2;i<=2;i++)for(let j=-2;j<=2;j++)for(let k=-2;k<=2;k++)mete('g'+[g[0]+i,g[1]+j,g[2]+k].join(),g[0]+i,g[1]+j,g[2]+k,true,46);
  for(const[k,f]of mundo)if(!ahora.has(k)&&largo(resta(f.C,P))>(f.g?60:(ALC+1.4)*CEL)){f.fuera=true;if(f.m){gl.deleteBuffer(f.m.b);gl.deleteVertexArray(f.m.v)}mundo.delete(k)}
  for(const[k,x]of rios)if(x.a.fuera||x.b.fuera){gl.deleteBuffer(x.m.b);gl.deleteVertexArray(x.m.v);gl.deleteBuffer(x.m.eje.b);gl.deleteVertexArray(x.m.eje.v);rios.delete(k)}
  nuevos.sort((a,b)=>largo(resta(a[1].C,P))-largo(resta(b[1].C,P)));cola=nuevos.concat(cola);reparte()}
function enlaza(P){for(const f of mundo.values()){if(!f.m||f.enl||f.g)continue;let ve=[],falta=false;for(let i=-1;i<=1;i++)for(let j=-1;j<=1;j++)for(let k=-1;k<=1;k++){if(!i&&!j&&!k)continue;const o=mundo.get([f.cel[0]+i,f.cel[1]+j,f.cel[2]+k].join());if(o){if(!o.m)falta=true;else ve.push([largo(resta(o.C,f.C)),o])}}if(falta)continue;ve.sort((a,b)=>a[0]-b[0]);f.enl=true;for(const[d,o]of ve.slice(0,1+f.s%2)){const k=f.s<o.s?f.s+'-'+o.s:o.s+'-'+f.s;if(d<9.5&&!rios.has(k)&&(rios.size+f.s)%3)rios.set(k,{a:f,b:o,m:rio(f,o,f.s^o.s),d})}}}
// ---------- cámara y dibujo ----------
function base(cam){const cy=Math.cos(cam.g),sy=Math.sin(cam.g),cp=Math.cos(cam.c),sp=Math.sin(cam.c),d=[sy*cp,sp,-cy*cp];let x=[cy,0,sy];const u=[-sy*sp,cp,cy*sp];if(cam.a){const c=Math.cos(cam.a),s=Math.sin(cam.a);const X=x.map((v,i)=>c*v+s*u[i]),Y=u.map((v,i)=>c*v-s*x[i]);return{x:X,y:Y,d}}return{x,y:u,d}}
function pon(U,n,g){gl.uniformMatrix3fv(U['A'+n],false,g[0]);gl.uniformMatrix3fv(U['B'+n],false,g[1]);gl.uniformMatrix3fv(U['C'+n+'_'],false,g[2]);gl.uniformMatrix3fv(U['D'+n],false,g[3])}
function comun(U,cam,W,H,niebla,papel,tinta){const b=base(cam);gl.uniformMatrix3fv(U.V,false,[b.x[0],b.y[0],-b.d[0],b.x[1],b.y[1],-b.d[1],b.x[2],b.y[2],-b.d[2]]);gl.uniform3fv(U.E,cam.p);gl.uniform2f(U.R,W,H);gl.uniform1f(U.F,cam.f||1.35);gl.uniform1f(U.niebla,niebla);gl.uniform1f(U.dp,DPR);gl.uniform1f(U.dp2,DPR);gl.uniform3fv(U.tinta,tinta);gl.uniform3fv(U.rojo,ROJO);gl.uniform3fv(U.papel,papel)}
const PAPEL=[1,1,1];
function forma(f,t){if(f.forma!==undefined)return f.forma;const v=f.f0+.24*Math.sin(f.vel*t*TAU*.5+f.fase);return Math.min(v,Math.max(0,(t-f.t0)*.35))}
let abre=1,foco=[0,0,0];const NOBOLA=[0,0,0,0];
const ENCIMA=+(Q.get('encima')||.0025),SINPAL=[-1,0,0,0,0,0,0,0,0,0,0,0,0,0,0];
function pinta(cam,t,lista,rs,vp,niebla=19,zoom=1){const[X,Y,W,H]=vp;gl.viewport(X,Y,W,H);gl.enable(gl.DEPTH_TEST);gl.enable(gl.SAMPLE_ALPHA_TO_COVERAGE);gl.depthFunc(gl.LEQUAL);const b=base(cam),vis=[];
  for(const f of lista){if(!f.m)continue;f._C=f.C.map((x,i)=>foco[i]+(x-foco[i])*abre);f._S=f.S*(.12+.88*abre);const nb=f.g?niebla*2.5:niebla,v=resta(f._C,cam.p),z=punto(v,b.d),R=f._S*(f.d>3?1.9:1);if(f.bola){f._g=giro(f,t);f._n=f.m.n;f._f=forma(f,t);vis.push(f);continue}if(z<-R||z-R>nb*1.7)continue;const l=Math.sqrt(Math.max(0,punto(v,v)-z*z));if(l>R*1.4+Math.max(0,z)*1.6)continue;const D=Math.max(.3,largo(v)-f._S);f._g=giro(f,t);f._n=Math.max(60,Math.round(f.m.n*Math.min(1,Math.pow(7*f._S*zoom/D,1.25))));f._f=forma(f,t);vis.push(f)}
  gl.useProgram(PC.p);comun(PC.U,cam,W,H,niebla,PAPEL,TINTA);for(const h of[1,0]){gl.uniform1f(PC.U.halo,h?2.2*DPR:0);for(const f of vis){if(h&&f.sinhalo)continue;pon(PC.U,'',f._g);gl.uniform3fv(PC.U.K,f.K);gl.uniform1f(PC.U.niebla,f.g?niebla*2.5:niebla);gl.uniform3fv(PC.U.C,f._C);gl.uniform1f(PC.U.S,f._S*1.12);gl.uniform3fv(PC.U.tinta,f.color||TINTA);gl.uniform3fv(PC.U.rojo,f.bola?f.color:ROJO);gl.uniform4fv(PC.U.bola,f.bola||NOBOLA);gl.uniform1f(PC.U.forma,f._f);gl.uniform1f(PC.U.fino,f.fino||0);gl.uniform1f(PC.U.arco,f.arco||0);gl.uniform1f(PC.U.fase,f.fase||0);gl.uniform3fv(PC.U['pal[0]'],f.pal||SINPAL);gl.uniform1f(PC.U.encima,f.pal?ENCIMA:0);gl.bindVertexArray(f.m.v);gl.drawArraysInstanced(gl.TRIANGLE_STRIP,0,4,Math.min(f.m.n,f._n))}}
  if(rs){gl.useProgram(PR.p);comun(PR.U,cam,W,H,niebla,PAPEL,TINTA);gl.uniform1f(PR.U.T,t);for(const h of[1,0]){gl.uniform1f(PR.U.halo,h?1.8*DPR:0);for(const x of rs){if(!x.a._C||!x.b._C)continue;const c=x.a._C.map((v,i)=>(v+x.b._C[i])/2),D=largo(resta(c,cam.p));if(D>niebla*1.7)continue;if(!x.a._g||!x.b._g||h){x.a._g=giro(x.a,t);x.b._g=giro(x.b,t)}pon(PR.U,'',x.a._g);pon(PR.U,'2',x.b._g);gl.uniform3fv(PR.U.K,x.a.K);gl.uniform3fv(PR.U.K2,x.b.K);gl.uniform3fv(PR.U.C,x.a._C);gl.uniform3fv(PR.U.C2,x.b._C);gl.uniform1f(PR.U.S,x.a._S*1.12);gl.uniform1f(PR.U.S2,x.b._S*1.12);gl.bindVertexArray(x.m.v);gl.drawArraysInstanced(gl.TRIANGLE_STRIP,0,4,Math.min(x.m.n,Math.round(x.m.n*Math.min(1,14/D)/NT)*NT))}}}
  if(rs){gl.useProgram(PC.p);gl.uniform1f(PC.U.halo,0);const I=[1,0,0,0,1,0,0,0,1],O=[0,0,0,0,0,0,0,0,0];pon(PC.U,'',[I,O,O,I]);gl.uniform3f(PC.U.K,0,0,0);gl.uniform1f(PC.U.niebla,niebla);gl.uniform3fv(PC.U.C,foco.map(x=>x*(1-abre)));gl.uniform1f(PC.U.S,abre);gl.uniform1f(PC.U.forma,2);gl.uniform1f(PC.U.fino,0);for(const x of rs){if(largo(resta(x.a.C,cam.p))>niebla*1.4)continue;gl.bindVertexArray(x.m.eje.v);gl.drawArraysInstanced(gl.TRIANGLE_STRIP,0,4,x.m.eje.n)}}
  return vis.length}
function limpia(){gl.viewport(0,0,lienzo.width,lienzo.height);gl.clearColor(...PAPEL,1);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT)}
window.U={inventa,empaqueta,malla,AC,prepara,pinta,limpia,rio,mundo:()=>mundo,rios:()=>rios,carga,enlaza,listo:()=>!cola.length&&!ocupado,reloj:t=>{reloj=t},base};
