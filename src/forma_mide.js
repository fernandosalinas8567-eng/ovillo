
// ---------- medir la geometría: el mismo cuerpo visto de frente y en planta, y un corte de verdad ----------
// tus trazos, donde han acabado dentro del cuerpo
const miasF=F=>F.HM||F.H,tintaB=(F,l)=>{const c=LTIN(Z.fo.pal)[l.t];return l.e?c:mezcla([1,1,1],c,.62)},tintaM=(F,j)=>F.B?LTIN(Z.fo.pal)[0]:tintaH(j);
const FMF=4.8,REF_R2=7.5;
// el corte: lo de encima queda pálido, y los puntos seguidos de cada tira de rectas se unen en la curva que llevaban dentro
function corteForma(F,h){const ab=[],ar=[],cu=[],T=.3*F.R;let g=[];const cerca=(a,b)=>largo(resta(a.p[0],b.p[0]))<T&&largo(resta(a.p[a.p.length-1],b.p[b.p.length-1]))<T;
  const cierra=()=>{const n=g.length;if(n>2){const R=[];let c=null;for(let i=0;i<n;i++){const x=g[i].x;if(x&&c&&largo(resta(x,c.p[c.p.length-1]))<.5*F.R){c.p.push(x);c.b=i}else if(x)R.push(c={p:[x],a:i,b:i});else c=null}
      if(R.length&&n>12&&cerca(g[0].l,g[n-1].l)){const u=R[0],v=R[R.length-1];if(u.a===0&&v.b===n-1&&largo(resta(u.p[0],v.p[v.p.length-1]))<.5*F.R){if(u===v)u.p.push(u.p[0]);else{v.p.push(...u.p);R.shift()}}}for(const c of R)if(c.p.length>1)cu.push(c.p)}g=[]};
  for(const l of F.L){const q=parte(l.p,h);for(const t of q.o)(t.s?ar:ab).push({p:t.a,l});if(l.e){cierra();continue}if(g.length&&!cerca(g[g.length-1].l,l))cierra();g.push({l,x:q.x[0]})}cierra();return{ab,ar,cu}}
const largoDe=c=>{let s=0;for(let i=1;i<c.length;i++)s+=largo(resta(c[i],c[i-1]));return s};
function porTinta(F,T,op){const K=new Map(),M=[];for(const t of T){const c=F.B?tintaB(F,t.l):tintaF(F,t.l),k=c.join()+t.l.e;if(!K.has(k))K.set(k,{c,e:t.l.e,L:[]});K.get(k).L.push(t.p)}for(const{c,e,L}of K.values())M.push(Object.assign(ligero(L,()=>e,{color:c,fino:F.grueso,...op}),{suelto:false,c0:c}));return M}
function mideForma_(){const o=Z.fo;if(!o||o.vuelve||Z.fm)return false;const F=o.F,P=F.L.flatMap(l=>[l.p[0],l.p[l.p.length>>1],l.p[l.p.length-1]]).concat(...F.L.filter(l=>l.e).map(l=>l.p.filter((_,k)=>k%4===0)),...miasF(F)),lo=[9e9,9e9,9e9],hi=[-9e9,-9e9,-9e9];for(const p of P)for(let k=0;k<3;k++){lo[k]=Math.min(lo[k],p[k]);hi[k]=Math.max(hi[k],p[k])}
  const c=mezcla(lo,hi,.5),J=[];for(const H of miasF(F)){const r=figuraDe(reparteL(H,PG)).R.find(r=>r.e<.085&&r.L.every(p=>largo(resta(p,c))<1.35*F.R));if(r){const f=falta(r,H);if(f.length)J.push({r,f})}}
  let h=c[1],mx=-1;for(let k=-5;k<=5;k++){const y=c[1]+k*.07*(hi[1]-lo[1]),u=corteForma(F,y).cu,s=u.reduce((a,x)=>a+largoDe(x),0)/Math.sqrt(u.length||1)*(1-Math.abs(k)*.05);if(s>mx){mx=s;h=y}}
  // hilos: las puntas de tu línea y tres vértices lejanos entre sí
  const hs=miasF(F).flatMap(H=>[H[0],H[H.length-1]]),V=F.L.filter(l=>l.e).flatMap(l=>[l.p[0],l.p[l.p.length-1]]);for(let i=0;i<2&&V.length;i++){let b=V[0],m=-1;for(const v of V){const d=Math.min(...hs.map(q=>largo(resta(q,v))));if(d>m){m=d;b=v}}hs.push(b)}
  Z.fm={F,P,c,hy:(hi[1]-lo[1])/2,lo:lo[1],hi:hi[1],h,J,hs,p:0,va:1,toca:false};return true}
function sueltaFm(){const M=Z.fm;if(!M)return;for(const k of['MA','ML','Mf'])for(const f of M[k]||[]){gl.deleteBuffer(f.m.b);gl.deleteVertexArray(f.m.v)}Z.fm=null}
function mallasCorte(M){if(M.MA&&Math.abs(M.hm-M.h)<1e-5)return;for(const k of['MA','ML'])for(const f of M[k]||[]){gl.deleteBuffer(f.m.b);gl.deleteVertexArray(f.m.v)}const F=M.F,q=M.q=corteForma(F,M.h);M.hm=M.h;M.MA=[...porTinta(F,q.ab,{}),...porTinta(F,q.ar,{sinhalo:true}).map(f=>(f.ido=.7,f))];
  miasF(F).forEach((H,j)=>{for(const t of parte(fina(H),M.h).o)if(t.a.length>1)M.MA.push(Object.assign(ligero([t.a],()=>2,{color:tintaM(F,j),fino:1,sinhalo:t.s}),{suelto:false,c0:tintaM(F,j),ido:t.s?.6:0}))});
  M.ML=q.cu.length?[Object.assign(ligero(q.cu.map(c=>c.length>2?fina(c):c),()=>2,{color:G_NEG,fino:.62*(M.r2||7)/REF_R2}),{suelto:false})]:[]}
function cuadroFm(dt,W,H){const o=Z.fo,M=Z.fm,F=M.F;o.fase=(o.fase||0)+.035*dt;if(o.x>=1)M.p=Math.max(0,Math.min(FMF,M.p+dt*(M.va?1:-2.4)));camaraForma(o,dt,W,H);Z.ct+=Z.inc||0;const p=M.p,q=tram(p,0,1.5),bj=tram(p,1.3,3.1),hil=tram(p,3,3.7),cor=tram(p,3.3,4.2),fl=tram(p,1,2.6),pie=52*DPR/H;
  Z.r*=1+pie;Z.cen=mas(Z.cen,base(camDe(Z.g,Z.c,Z.r,0)).y,-pie*Z.r/2.15);const r3=Z.r,c3=Z.cen,ct3=Z.ct;M.c3=M.c3===undefined?Z.c:M.c3+(ct3-M.c3)*Math.min(1,dt*4);
  // en una hoja ancha, el cuerpo en el espacio se queda a la izquierda y las dos vistas a la derecha
  reparteVistas(M);const ancho=W/H>1.12,xs=ancho?.5*bj:0,wx=W*(1-xs),a=H/wx,f1=2.15*1.08,r1=f1*Math.max(M.hy,M.w*a),r2=f1*Math.max(M.to/2*(1+pie*1.1),M.w*1.12*a);M.xs=xs;M.r2=r2;Z.r=giraA(r3,giraA(Math.max(r1,r3/Z.zu),r2,bj)*Z.zu,q);Z.cen=mezcla(c3,[M.c[0],M.c[1]-bj*pie*.55*Z.r/2.15,M.c[2]],q);Z.ct*=1-q;const inc=Z.c*(1-q),O10=Math.log10(Math.max(3,120/(Z.r+F.R)))*tram(p,.2,1.6),O=Math.pow(10,O10),nie=Z.nie*Math.pow(O,1+q),zo=Z.zo*O,vp=[W*xs,0,wx,H];
  const cA0=camDe(Z.g,inc,Z.r,O10),B=base(cA0),cA=camDe(Z.g,inc,Z.r,O10,mas(Z.cen,B.y,-M.yA*bj)),E=[];escenaForma(o,E);
  if(p>3.2)mallasCorte(M);if(!M.Mf)M.Mf=M.J.length?[Object.assign(ligero(M.J.flatMap(j=>j.f),()=>3,{color:GRIS,sinhalo:true}),{suelto:false})]:[];for(const f of M.Mf)f.forma=fl;const fig=fl>.01?M.Mf:[],sec=cor>0?M.ML:[];for(const f of sec)f.forma=cor>=1?undefined:cor;
  const A=[...E,...fig,...sec],D=[],y=M.h-M.c[1],al=(x,y)=>mas(mas(M.c,B.x,x),B.y,y),encima=(cam,L)=>{if(!L.length)return;gl.depthRange(0,.0005);pinta(cam,Z.t,L,null,vp,nie,zo);gl.depthRange(0,1)};
  if(cor>0){const w=M.w*1.08*cor;D.push(ligero([tramo(al(-w,y),al(w,y),40)],()=>4,{color:M.toca?G_COR:G_NEG,sinhalo:true,fino:M.toca?1.8:1}))}
  if(bj>.002){const ci=inc-(Math.PI/2+inc)*bj,b0=base({g:Z.g,c:ci,a:0}),sube=M.yB*bj-(Z.cen[1]-M.c[1]),cB=camDe(Z.g,ci,Z.r,O10,mas(M.c,b0.y,-sube));for(const f of M.MA||[]){f.color=mezcla(f.c0,BL,(f.ido||0)*cor);if(o.traza&&!F.B){f.arco=.3;f.fase=o.fase;f.pal=mezclaL(o.pal,BLANCA,(f.ido||0)*cor)}}pinta(cB,Z.t,cor>0?[...M.MA,...fig]:[...E,...fig],null,vp,nie,zo);encima(cB,sec);
    if(hil>0)D.push(ligero(M.hs.map(s=>{const v=resta(s,M.c),x=punto(v,B.x),y0=punto(v,B.y),y1=punto(v,b0.y)+M.yB-M.yA;return tramo(al(x,y0),al(x,giraA(y0,y1,hil)),40)}),()=>4,{color:[.72,.71,.7],sinhalo:true}))}
  pinta(cA,Z.t,A,null,vp,nie,zo);encima(cA,D);
  if(xs>.02){const w=W*xs,ra=2.15*H/w,R=1.04*(1+pie)*M.P.reduce((m,p)=>{const v=resta(p,F.c),rho=Math.hypot(v[0],v[2]);return Math.max(m,rho*Math.sqrt(ra*ra+1),2.15*Math.abs(v[1])+rho)},.1);pinta(camDe(Z.g,M.c3,R,0,mas(F.c,[0,1,0],-pie*R/2.15)),Z.t,[...E,...sec],null,[0,0,w,H],R+F.R*1.6,F.R*2.3)}
  tira([...new Set([...A,...D])]);if(!M.va&&M.p<=0)sueltaFm()}
const midiendo=()=>Z.med||Z.fm;
function dxfFm(M){const F=M.F,L=dxfForma(F),c=M.c,cy=Math.cos(Z.g),sy=Math.sin(Z.g),rr=Math.max(...M.P.map(p=>Math.hypot(p[0]-c[0],p[2]-c[2]))),X=p=>cy*(p[0]-c[0])+sy*(p[2]-c[2]),D=p=>-sy*(p[0]-c[0])+cy*(p[2]-c[2]),dx=c[0]+rr*3.2,fr=p=>[dx+X(p),0,-(p[1]-c[1]+M.yA)],pl=p=>[dx+X(p),0,-(-D(p)+M.yB)],q=corteForma(F,M.h),pon=(n,k,l,f)=>L.push([n,k,f?l.map(f):l]);
  for(const l of F.L)pon('FRENTE',l.k?3:7,l.p,fr);for(const H of miasF(F))pon('FRENTE_TU_LINEA',1,H,fr);for(const[T,n]of[[q.ab,'PLANTA_DEBAJO'],[q.ar,'PLANTA_ENCIMA']])for(const t of T)if(t.p.length>1)pon(n,n==='PLANTA_ENCIMA'?9:t.l.k?3:7,t.p,pl);for(const H of miasF(F))pon('PLANTA_TU_LINEA',1,H,pl);for(const x of q.cu){pon('CORTE',5,x);pon('PLANTA_CORTE',5,x,pl);pon('FRENTE_CORTE',5,x,fr)}for(const{f}of M.J)for(const x of f){pon('FIGURA',8,x);pon('FRENTE_FIGURA',8,x,fr);pon('PLANTA_FIGURA',8,x,pl)}return L}
