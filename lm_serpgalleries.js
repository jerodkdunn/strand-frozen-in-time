// The two Serpentine galleries in Kensington Gardens. north: the Magazine, a gunpowder store of 1805 behind a Tuscan colonnade, with Zaha Hadid's white tent of a restaurant (2013).
// south: the tea pavilion by J. Grey West (1934), brick with a cupola. Sizes solved from matched street photographs and the survey outlines.
// Each half has its own local plan: e along the entrance front, n into the building. Landmark entries: load m.north and m.south.
import{MAT,Frame,rng}from'./builder.js?v=bfe8897f';import{glass,reveal,sign,column}from'./facade.js?v=bfe8897f';
let B,ctx,low,A,E,N;
const P=(e,n)=>[A[0]+E[0]*e+N[0]*n,A[1]+E[1]*e+N[1]*n],inv=(x,y)=>{const u=x-A[0],v=y-A[1];return[u*E[0]+v*E[1],u*N[0]+v*N[1]]};
const use=(a,e)=>{const l=Math.hypot(...e);A=a;E=e.map(v=>v/l);N=[-E[1],E[0]]};
const set=(m,c,f=0)=>{B.m=m;B.c=c;B.flag=f},sel=(e,n,k='hero')=>B.sel(...P(e,n),k);
const fr=(...a)=>{const F=new Frame(a.map(p=>P(...p)));F.R=null;return F};
const poly=(Q,h,up=1)=>B.poly(Q.map(q=>P(...q)),[],h,up,ctx.triF),rect=(a,b,c,d)=>[[a,c],[b,c],[b,d],[a,d]];
// a wall with plain openings [s0,s1,h0,h1]; kind: how each is filled
function wall(F,s0,s1,h0,h1,ops=[],d=0){let s=s0;for(const[a,b,c,e]of ops){if(a>s)B.panel(F,s,a,h0,h1,d);if(c>h0)B.panel(F,a,b,h0,c,d);if(e<h1)B.panel(F,a,b,e,h1,d);s=b}if(s<s1)B.panel(F,s,s1,h0,h1,d)}
const sash=(F,a,b,c,d,seed,o={})=>{const m=B.m,k=B.c,bk=B.bake;B.bake=false;reveal(B,F,a,b,c,d,.16);set(MAT.PLAIN,[205,202,192]);B.box(F,a-.06,b+.06,c-.1,c,-.1,.07,'flrtb');if(!low){B.box(F,a,a+.07,c,d,-.16,-.06,'fr');B.box(F,b-.07,b,c,d,-.16,-.06,'fl');B.box(F,a,b,d-.07,d,-.16,-.06,'fb')}glass(B,F,a+.05,b-.05,c,d-.05,-.13,0,seed,[228,225,214],o);B.m=m;B.c=k;B.bake=bk};
// a moulding all round a closed shape (corners anticlockwise)
const ring=(Q,pr,skip=[])=>{const n=Q.length,turn=i=>{const a=Q[(i+n-1)%n],p=Q[i%n],b=Q[(i+1)%n],x=p[0]-a[0],y=p[1]-a[1],u=b[0]-p[0],v=b[1]-p[1];return Math.tan(Math.atan2(x*v-y*u,x*u+y*v)/2)};for(let i=0;i<n;i++){if(skip.includes(i))continue;const F=new Frame([P(...Q[i]),P(...Q[(i+1)%n])],turn(i),turn(i+1));F.R=null;B.mould(F,0,F.L,pr)}};
const hip=(a,b,c,d,h,H,o=.0)=>{const m=(a+b)/2,q=(c+d)/2,w=(b-a)/2,l=(d-c)/2,r=Math.max(0,l-w),s=Math.max(0,w-l),T=[[m-s,q-r],[m+s,q-r],[m+s,q+r],[m-s,q+r]],Q=rect(a-o,b+o,c-o,d+o);for(let i=0;i<4;i++){const j=(i+1)%4,F=fr(Q[i],Q[j]),g=(p)=>{const z=P(...p),f=F.at(0,0),x=F.at(1,0),y=F.at(0,1);const u=z[0]-f[0],v=z[1]-f[1],t=[x[0]-f[0],x[1]-f[1]],k=[y[0]-f[0],y[1]-f[1]];return[u*t[0]+v*t[1],u*k[0]+v*k[1]]},p=g(T[i]),t=g(T[j]),dd=-p[1],hh=H-h,k=Math.hypot(dd,hh);B.q(F,[0,h,0],[F.L,h,0],[t[0],H,t[1]],[p[0],H,p[1]],[0,dd/k,hh/k],'t')}};
// ------------------------------------------------------------------ north
const GN=19.2,L=27.65,D=37.1,OCHRE=[143,111,67],BRK=[112,93,67],STN=[162,157,143],COP=[116,112,102];
const TOPN=23.8; // parapet of the front and the screen walls
function colonnade(){const x0=6.94,x1=L-6.94,cs=2.06,c0=8.89,ch=22.57,bk=2.9;sel(14,1);B.bake=true;
  const F=fr([0,0],[L,0]);
  // the two end pavilions, 6.9 by 4.2 m, a sash window to each side seen
  for(const[a,b,q]of[[0,x0,0],[x1,L,1]]){set(MAT.BRICK,OCHRE);const Q=rect(a,b,0,4.2);for(let i=0;i<4;i++){const G=fr(Q[i],Q[(i+1)%4]),out=i===0||(q?i===1:i===3),inn=i===(q?3:1),w=G.L/2;if(i===2)continue;
      if(out){const m=i===0?(q?w-.1:w-.15):(q?w:w),o=[m-.52,m+.52,20.5,22.5];wall(G,0,G.L,GN-.6,ch,[o]);sash(G,...o,11+i+q*7);if(!low&&i===0){set(MAT.BRICK,[142,100,54]);B.box(G,m-.72,m+.72,22.5,22.78,0,.015,'flr');set(MAT.BRICK,OCHRE)}}
      else if(inn){B.panel(G,0,G.L,GN-.6,ch+.2,0);if(q){B.bake=false;set(MAT.PLAIN,[222,219,208]);B.box(G,G.L-2.5,G.L-.9,GN,22.3,0,.06,'flrt');if(!low)for(const t of[-.62,.06])for(const[y,z]of[[GN+.15,GN+1.1],[GN+1.25,22.15]])B.box(G,G.L-1.7+t,G.L-1.7+t+.56,y,z,.06,.085,'flrtb');B.bake=true}}}}
  // back of the recess with its doors, floor and ceiling
  set(MAT.BRICK,OCHRE);const K=fr([x0,bk],[x1,bk]),W=x1-x0,dr=[[c0+2.5*cs-x0-.72,1.44]];wall(K,0,W,GN-.2,ch+.2,dr.map(([s,w],i)=>[s,s+w,GN,21.75]));
  B.bake=false;dr.forEach(([s,w],i)=>{const h=21.75;set(MAT.STUCCO,STN);for(const t of[s-.16,s+w])B.box(K,t,t+.16,GN,h+.16,0,.05,'flr');B.box(K,s-.16,s+w+.16,h,h+.18,0,.06,'flrtb');set(MAT.PLAIN,[20,22,23]);B.panel(K,s,s+w,GN,h,-.1);if(!low)glass(B,K,s+.08,s+w-.08,GN+.15,h-.1,-.08,0,31+i,[24,26,26])});
  set(MAT.YORK,[150,144,130]);poly(rect(x0,x1,-.45,bk),GN+.06);set(MAT.STUCCO,[196,190,174]);poly(rect(x0,x1,0,bk),ch+.15,-1);B.bake=true;
  // columns: Greek Doric, fluted, without bases
  const fl=low?10:40;for(let i=0;i<6;i++){const p=P(c0+i*cs,.38),h1=ch-.34;B.sel(...p,'hero');set(MAT.PLAIN,[165,158,144]);let last;for(const[t,rr]of(low?[[0,.345],[1,.265]]:[[0,.345],[.35,.33],[.7,.3],[1,.265]])){const row=[];for(let k=0;k<fl;k++){const a=k/fl*2*Math.PI,q=low?1:k%2?.91:1,x=Math.cos(a),y=Math.sin(a);row.push(B.v(p[0]+x*rr*q,p[1]+y*rr*q,GN+.06+(h1-GN-.06)*t,x,y,0,k*.05,t*3,0,0,low?.95:k%2?.72:1))}if(last)for(let k=0;k<fl;k++){const m=(k+1)%fl;B.tri(last[k],last[m],row[m]);B.tri(last[k],row[m],row[k])}last=row}
    B.lathe(...p,[[.265,h1],[.275,h1+.03],[.262,h1+.05],[.3,h1+.1],[.37,h1+.18],[.395,h1+.22]],low?9:18);const C=fr([c0+i*cs-.41,-.03],[c0+i*cs+.41,-.03]);B.box(C,0,.82,ch-.13,ch,-.82,0,'flrb')}
  for(const s of[x0+.14,x1-.14]){const C=fr([s-.15,.04],[s+.15,.04]);B.box(C,0,.3,GN,ch,-.3,0,'flr')}
  // entablature: a deep plain band, a thin cornice and a blocking course, carried right round
  sel(14,0);set(MAT.STUCCO,STN);B.q(F,[x0,ch,-.72],[x1,ch,-.72],[x1,ch,0],[x0,ch,0],[0,-1,0],'t');const I=fr([x1,.72],[x0,.72]);B.panel(I,0,x1-x0,ch,ch+.2,0);
  ring(rect(0,L,0,D),[[0,ch],[.03,ch],[.03,ch+.12],[.05,ch+.14],[.05,ch+.72],[.09,ch+.76],[.2,ch+.84],[.22,ch+.94],[.06,ch+.97]],[1,2,3]);
  for(const[a,b,n0,n1]of[[L,L,0,4.2],[L,L,31.83,D]]){const G=fr([a,n0],[b,n1]);B.mould(G,0,G.L,[[0,ch],[.03,ch],[.05,ch+.14],[.05,ch+.72],[.2,ch+.84],[.22,ch+.94],[.06,ch+.97]])}
  for(const[n0,n1]of[[0,4.2],[31.83,D]]){const G=fr([0,n1],[0,n0]);B.mould(G,0,G.L,[[0,ch],[.03,ch],[.05,ch+.14],[.05,ch+.72],[.2,ch+.84],[.22,ch+.94],[.06,ch+.97]])}
  set(MAT.ASHLAR,COP);ring(rect(0,L,0,D),[[.06,ch+.97],[.06,TOPN],[-.3,TOPN],[-.3,ch+.8]],[1,3]);for(const G of[fr([L,0],[L,4.2]),fr([L,31.83],[L,D]),fr([0,D],[0,31.83]),fr([0,4.2],[0,0])])B.mould(G,0,G.L,[[.06,ch+.97],[.06,TOPN],[-.3,TOPN],[-.3,ch+.8]]);
  // the Doric frieze over the colonnade: a fillet, and a triglyph over each column with two between
  B.bake=false;set(MAT.STUCCO,STN);B.box(F,x0,x1,ch+.36,ch+.41,0,.085,'ftb');{const st=cs/3,k=Math.floor((x1-x0)/st),o=c0-Math.floor((c0-x0)/st)*st;for(let i=0;i<k;i++){const c=o+i*st;if(c+.13>x1)break;if(low)B.box(F,c-.13,c+.13,ch+.41,ch+.72,0,.08,'f');else{for(const u of[-.095,0,.095])B.box(F,c+u-.034,c+u+.034,ch+.41,ch+.72,.04,.085,'flr');B.box(F,c-.14,c+.14,ch+.3,ch+.36,.04,.075,'flrb')}}}
  set(MAT.ASHLAR,COP);{const m=c0+2.5*cs;B.box(F,m-1.35,m+1.35,TOPN-.02,TOPN+.3,-.4,-.02,'flrt');const K2=fr([m+1.35,.4],[m-1.35,.4]);B.panel(K2,0,2.7,TOPN-.1,TOPN+.3,0)}
  const t=ctx.txt?.('SERPENTINE NORTH','sans');if(t)sign(B,F,c0+2.5*cs-2.1,c0+2.5*cs+2.1,ch+.06,ch+.33,.06,t,[46,46,46]);
  // slate pyramids over the four corners
  B.bake=true;set(MAT.SLATE,[112,116,122]);for(const[a,b,c,d]of[[.5,6.44,.3,4.1],[L-6.44,L-.5,.3,4.1],[.5,6.44,32,D-.3],[L-6.44,L-.5,32,D-.3]])hip(a,b,c,d,TOPN-.12,25.06)}
function screens(){ // the brick screen walls round the court, the back range, and the flat roof with its white skylights
  const top=23.5;sel(L,18);B.bake=true;set(MAT.BRICK,BRK);
  for(const[G,w]of[[fr([L,4.2],[L,31.83]),1],[fr([0,31.83],[0,4.2]),0]]){B.panel(G,0,G.L,GN-.6,top,-.14);if(!low)for(let i=1;i<7;i++)B.box(G,G.L*i/7-.03,G.L*i/7+.03,GN,top,-.14,-.11,'flr');set(MAT.ASHLAR,COP);B.mould(G,0,G.L,[[-.14,top],[-.06,top+.02],[-.06,TOPN-.08],[-.45,TOPN],[-.45,top]]);set(MAT.BRICK,BRK)}
  const back=fr([L,D],[0,D]);const o=[];for(let i=0;i<5;i++){const m=3.5+i*(L-7)/4;o.push([m-.5,m+.5,20.9,22.5])}wall(back,0,L,GN-.3,22.57,o);o.forEach((q,i)=>sash(back,...q,50+i));
  for(const[a,b,q]of[[L,L,1],[0,0,0]]){const G=q?fr([a,31.83],[b,D]):fr([a,D],[b,31.83]),w=[G.L/2-.5,G.L/2+.5,20.7,22.5];set(MAT.BRICK,BRK);wall(G,0,G.L,GN-.3,22.57,[w]);sash(G,...w,60+q);set(MAT.BRICK,BRK);const H=q?fr([L-.14,31.83],[L,31.83]):0;if(H)B.panel(H,0,.14,GN,TOPN,0)}
  set(MAT.LEAD,[118,120,122]);poly(rect(.3,L-.3,.3,D-.3),TOPN-.35);
  B.bake=false;set(MAT.PLAIN,[200,203,204]);for(const[a,b]of[[L-2.2,L-.75],[.75,2.2]]){const G=fr([b,5],[b,31]);B.box(G,0,26,TOPN-.35,TOPN+.27,-(b-a),0,'flrtb');if(!low){set(MAT.PLAIN,[120,132,138]);for(let i=0;i<34;i++)B.box(G,.5+i*.75,.9+i*.75,TOPN+.27,TOPN+.29,-(b-a)+.15,-.15,'ft');set(MAT.PLAIN,[200,203,204])}}}
function stores(){const a=6.31,b=21.89,c=9.84,d=24.1,T=27.52,bt=26.4,y0=TOPN-.5,pw=4.4,m=(a+b)/2;sel(m,16);B.bake=true;set(MAT.BRICK,BRK); // the powder stores standing up in the middle
  const Q=rect(a,b,c,d);for(let i=0;i<4;i++){const G=fr(Q[i],Q[(i+1)%4]);if(i%2){const o=[[4.3,0],[10.36,0]].map(([s])=>{const t=i===1?s:G.L-s;return[t-.62,t+.62,24.25,25.75]}).sort((p,q)=>p[0]-q[0]);wall(G,0,G.L,y0,bt,o);o.forEach((q,k)=>{sash(G,...q,70+i*3+k);if(!low){set(MAT.BRICK,[134,108,72]);B.box(G,q[0]-.16,q[1]+.16,25.75,26.1,0,.012,'flr');set(MAT.BRICK,BRK)}});if(!low){const s=G.L/2;set(MAT.BRICK,[100,80,58]);B.box(G,s-.6,s+.6,24.3,25.7,0,.012,'flrt');set(MAT.BRICK,BRK)}}
    else{ // gabled ends: the middle stands forward a little, with a half-round window
      const s=G.L/2;B.panel(G,0,s-pw,y0,bt,0);B.panel(G,s+pw,G.L,y0,bt,0);B.box(G,s-pw,s-1.62,y0,bt,-.1,.1,'flr');B.box(G,s+1.62,s+pw,y0,bt,-.1,.1,'flr');const n=low?8:14,r=1.62,z=24.35;
      for(let k=0;k<n;k++){const t=Math.PI*(1-k/n),u=Math.PI*(1-(k+1)/n),p=[s+Math.cos(t)*r,z+Math.sin(t)*r],q=[s+Math.cos(u)*r,z+Math.sin(u)*r],v=(t+u)/2;B.q(G,[...p,.1],[...q,.1],[q[0],bt,.1],[p[0],bt,.1],[0,0,1]);B.q(G,[...p,.1],[...q,.1],[...q,-.3],[...p,-.3],[-Math.cos(v),-Math.sin(v),0],'s',[.7,.7,.4,.4]);
        B.bake=false;set(MAT.BRICK,[134,104,66]);const R=r+.34,p2=[s+Math.cos(t)*R,z+Math.sin(t)*R],q2=[s+Math.cos(u)*R,z+Math.sin(u)*R];B.q(G,[...p,.115],[...q,.115],[...q2,.115],[...p2,.115],[0,0,1]);B.bake=true;set(MAT.BRICK,BRK)}
      B.panel(G,s-r,s+r,y0,z,.1);B.bake=false;set(MAT.PLAIN,[84,68,50]);B.panel(G,s-r,s+r,z,z+r,-.28);if(!low)for(let k=-3;k<=3;k++)B.box(G,s+k*.45-.03,s+k*.45+.03,z,z+Math.sqrt(Math.max(.01,r*r-k*k*.2025)),-.28,-.2,'flr');
      if(!low)for(const g of[-1,1]){const w=(G.L/2-pw)/2,x=g<0?w:G.L-w;set(MAT.BRICK,[97,80,58]);B.box(G,x-1.15,x+1.15,25.5,26.15,0,.012,'flrt')}B.bake=true;set(MAT.BRICK,BRK);
      // pediment
      set(MAT.STUCCO,[150,118,70]);const h0=27.2,ap=28.35;{const v=[[s-pw,h0],[s+pw,h0],[s,ap]].map(([x,y])=>B.fv?.(G,x,y,.1,0,0,1,x,y,.95));B.tri(v[0],v[1],v[2])}set(MAT.STUCCO,STN);
      for(const g of[-1,1]){const x0=s+g*(pw+.25),y=h0-.02,dx=s-x0,dy=ap-h0+.1,l=Math.hypot(dx,dy),nx=-dy/l*Math.sign(dx),ny=Math.abs(dx)/l,t=.24,f=(x,yy,dd)=>[x,yy,dd],o=.34;const A0=[x0,y],A1=[s,y+dy];const S=g<0?[A0,A1]:[A1,A0];B.q(G,f(S[0][0],S[0][1],o),f(S[1][0],S[1][1],o),f(S[1][0],S[1][1]+t,o),f(S[0][0],S[0][1]+t,o),[0,0,1]);B.q(G,f(S[0][0],S[0][1],.1),f(S[1][0],S[1][1],.1),f(S[1][0],S[1][1],o),f(S[0][0],S[0][1],o),[-nx,-ny,0],'t',[.6,.6,.7,.7]);set(MAT.ASHLAR,COP);B.q(G,f(S[0][0],S[0][1]+t,o),f(S[1][0],S[1][1]+t,o),f(S[1][0],S[1][1]+t,-7.2),f(S[0][0],S[0][1]+t,-7.2),[nx,ny,0],'t');set(MAT.STUCCO,STN)}
      set(MAT.BRICK,BRK)}}
  set(MAT.STUCCO,STN);ring(Q,[[0,bt],[.13,bt],[.13,bt+.5],[.17,bt+.54],[.3,bt+.66],[.34,bt+.8],[.12,bt+.83]]);set(MAT.ASHLAR,COP);ring(Q,[[.12,bt+.83],[.1,T],[-.3,T],[-.3,T-.4]],[]);set(MAT.LEAD,[118,120,122]);poly(rect(a+.3,b-.3,c+.3,d-.3),T-.35)}
// ---------------------------------------------------------------- the restaurant: one skin pulled through measured points
const RIM=[-3.2,7.2,-1.5,6.7,.3,5.6,.5,7.5,.1,12,.1,20,.1,28,.1,34.4,-2.2,33.4,-5.4,33.9,-7.8,37,-9.6,39.7,-11.3,40.3,-12.7,39.6,-14.7,34.1,-15.8,27.8,-16.2,20.5,-16.2,17,-15.6,10.5,-14.7,4.3,-13.9,1.5,-12.8,-.5,-11.1,-1,-9.5,0,-8.4,2.2,-7.5,4.7,-5.6,6.7];
const SKIN=[-3.2,7.2,22.7,-1.5,6.7,24.4,.3,5.6,25.1,.1,12,24.5,.1,20,24.4,.1,28,24.4,.1,34.4,24.3,-3.6,33.4,24.2,-6.4,35.2,22.8,-8.7,38.6,20.4,-9.7,39.7,20,-11.3,40.3,21.2,-12.9,39,23.2,-14.7,34.1,24.5,-15.8,27.8,23.3,-16.1,22.6,20.6,-16.2,20.5,20,-16.2,18.2,21.4,-15.9,14,23.7,-15.3,8.6,24.2,-14.7,4.3,23.9,-13.9,1.5,24.1,-12.8,-.5,24.5,-11.1,-1,24.3,-9.9,-.4,22.7,-8.5,2,20.6,-7.4,4.8,19.3,-5.7,6.6,19.4,
  -14,7.2,25,-14.6,10.6,26.2,-11.3,4.6,26.7,-8.8,6.4,24.5,-3.6,10.4,27.2,-7.4,10,24.5,-1.6,14,25.1,-7,16,25.5,-12,15,26,-13,22,24.2,-9,22,25.2,-4.2,23,26.4,-9.4,29.5,26.3,-12.6,31.5,25.6,-4,30,25.1,-10.5,36,23.6];
function tps(C){const n=C.length/3,K=n+3,M=[],U=r=>r>1e-9?r*r*Math.log(r):0;for(let i=0;i<K;i++)M.push(new Float64Array(K+1));for(let i=0;i<n;i++){for(let j=0;j<n;j++)M[i][j]=U(Math.hypot(C[i*3]-C[j*3],C[i*3+1]-C[j*3+1]))+(i===j?.25:0);M[i][n]=M[n][i]=1;M[i][n+1]=M[n+1][i]=C[i*3];M[i][n+2]=M[n+2][i]=C[i*3+1];M[i][K]=C[i*3+2]}
  for(let i=0;i<K;i++){let p=i;for(let r=i+1;r<K;r++)if(Math.abs(M[r][i])>Math.abs(M[p][i]))p=r;[M[i],M[p]]=[M[p],M[i]];for(let r=0;r<K;r++)if(r!==i){const f=M[r][i]/M[i][i];if(f)for(let c=i;c<=K;c++)M[r][c]-=f*M[i][c]}}
  const w=M.map((r,i)=>r[K]/r[i]);return(e,m)=>{let s=w[n]+w[n+1]*e+w[n+2]*m;for(let i=0;i<n;i++)s+=w[i]*U(Math.hypot(e-C[i*3],m-C[i*3+1]));return s}}
function tent(){const z=tps(SKIN),m=RIM.length/2,g=i=>[RIM[((i+m)%m)*2],RIM[((i+m)%m)*2+1]],O=[],step=low?1.9:.75;
  for(let i=0;i<m;i++){const a=g(i-1),b=g(i),c=g(i+1),d=g(i+2),k=Math.max(1,Math.round(Math.hypot(c[0]-b[0],c[1]-b[1])/step));for(let j=0;j<k;j++){const t=j/k,q=[0,1].map(x=>.5*(2*b[x]+(c[x]-a[x])*t+(2*a[x]-5*b[x]+4*c[x]-d[x])*t*t+(3*b[x]-a[x]-3*c[x]+d[x])*t*t*t));O.push(q)}}
  const n=O.length,SP=O.map(([e,q])=>[-7.6,Math.min(33,Math.max(10,q))]),at=(i,t)=>[O[i][0]+(SP[i][0]-O[i][0])*t,O[i][1]+(SP[i][1]-O[i][1])*t],gr=(e,q)=>ctx.raw(...P(e,q)),h=(e,q)=>Math.max(z(e,q),19.2);
  const nrm=(e,q,s)=>{const a=(z(e+.15,q)-z(e-.15,q))/.3,b=(z(e,q+.15)-z(e,q-.15))/.3,l=Math.hypot(a,b,1),x=-a/l,y=-b/l;return[(E[0]*x+N[0]*y)*s,(E[1]*x+N[1]*y)*s,s/l]};
  const V=(p,hh,nn,ao=1)=>{const w=P(...p);return B.v(w[0],w[1],hh,...nn,p[0],p[1],0,0,ao)};sel(-8,18);set(MAT.PLAIN,[198,199,195]);B.bake=false;
  const TT=low?[.03,.14,.36,.68,1]:[.02,.06,.13,.22,.34,.5,.68,.85,1],UT=low?[.05,.5,1]:[.05,.16,.34,.6,1];
  const out=i=>{const p=O[(i+n-1)%n],q=O[(i+1)%n],x=q[1]-p[1],y=p[0]-q[0],l=Math.hypot(x,y)||1;return[E[0]*x/l+N[0]*y/l,E[1]*x/l+N[1]*y/l,.15]};
  const rows=O.map((o,i)=>{const t=TT.map(t=>{const p=at(i,t);return V(p,h(...p)+.16,nrm(...p,1))}),e=V(o,h(...o)-.02,out(i)),u=UT.map(t=>{const p=at(i,t);return V(p,Math.max(h(...p)-.2-.1*Math.min(1,t*4),gr(...p)-.3),nrm(...p,-1),.62)});return[[...u].reverse(),[e],t].flat()});
  for(let i=0;i<n;i++){const a=rows[i],b=rows[(i+1)%n];for(let k=0;k<a.length-1;k++){B.tri(a[k],b[k],b[k+1]);B.tri(a[k],b[k+1],a[k+1])}}
  // clear walls hung from the skin, a pale floor, and the five funnels that hold it up
  const gi=O.map((o,i)=>{const l=Math.hypot(SP[i][0]-o[0],SP[i][1]-o[1]);return at(i,Math.min(.45,1.5/l))});let acc=0;sel(-8,18,'clear');set(MAT.PLAIN,[58,80,80],13);
  for(let i=0;i<n;i++){const a=gi[i],b=gi[(i+1)%n];if(a[0]>-1.6&&b[0]>-1.6)continue;const F=fr(a,b);if(F.L<.02)continue;const ha=h(...a)-.28,hb=h(...b)-.28,g0=gr(...a)-.05,g1=gr(...b)-.05;if(ha<g0+.3||hb<g1+.3)continue;B.q(F,[0,g0,0],[F.L,g1,0],[F.L,hb,0],[0,ha,0],[0,0,1])}
  sel(-8,18);set(MAT.PLAIN,[54,58,58]);for(let i=0;i<n;i++){const a=gi[i],b=gi[(i+1)%n];acc+=Math.hypot(a[0]-b[0],a[1]-b[1]);if(a[0]>-1.6||acc<(low?4:1.9))continue;acc=0;const ha=h(...a)-.25,g0=gr(...a);if(ha<g0+.4)continue;const F=fr(a,b);if(F.L>.05)B.box(F,-.03,.03,g0,ha,-.08,.03,'flr')}
  set(MAT.PLAIN,[150,149,144]);B.poly(gi.map(q=>P(...q)),[],gr(-8,14)+.22,1,ctx.triF);
  for(let i=0;i<n;i++){const a=gi[i],b=gi[(i+1)%n];if(a[0]>-1.6)continue;const F=fr(a,b);if(F.L>.05)B.panel(F,0,F.L,gr(...a)-.3,gr(-8,14)+.24,.03)}
  set(MAT.PLAIN,[206,207,203]);for(const[e,q]of[[-11.3,8],[-4.2,12],[-11.5,17.5],[-4.6,23.5],[-9.4,30]]){const p=P(e,q),H=h(e,q);B.lathe(...p,[[.24,gr(e,q)],[.24,gr(e,q)+2.4],[.38,H-1.9],[.8,H-.9],[1.6,H-.28]],low?8:14);if(!low){const s=.15;B.lathe(...p,[[1.1,H+.08],[1.1,H+.3],[.95,H+.34],[.9,H+.2]],16);set(MAT.PLAIN,[70,92,100]);B.lathe(...p,[[.92,H+.24],[0,H+.26]],12);set(MAT.PLAIN,[206,207,203])}}
  set(MAT.PLAIN,[64,62,58]);{const g=gr(-6,27);for(const[a,b,c,d]of[[-10,-2.2,25,32]]){const Q=rect(a,b,c,d);for(let i=0;i<4;i++){const F=fr(Q[i],Q[(i+1)%4]);B.panel(F,0,F.L,g-.2,g+2.7,0)}poly(Q,g+2.7)}}
  const C=ctx.colliders;for(let i=0;i<n;i+=2){const a=P(...gi[i]),b=P(...gi[(i+2)%n]);C.push(['w',a[0],a[1],b[0],b[1]])}}
// a low brick wall with a stone top and iron railings, given as points [e,n]; h is how far the wall stands above the path
function rails(Q,h=.55,f=1.25){for(let i=0;i<Q.length-1;i++){const F=fr(Q[i],Q[i+1]),[a,b]=[Q[i],Q[i+1]].map(q=>ctx.raw(...P(...q)));sel((Q[i][0]+Q[i+1][0])/2,(Q[i][1]+Q[i+1][1])/2);B.bake=false;const S=(d,y0,y1,nz,t)=>B.q(F,[0,a+y0,d],[F.L,b+y0,d],[F.L,b+y1,t??d],[0,a+y1,t??d],nz,t===undefined?'f':'t');
    set(MAT.BRICK,BRK);S(.17,-.4,h-.1,[0,0,1]);B.q(F,[F.L,b-.4,-.17],[0,a-.4,-.17],[0,a+h-.1,-.17],[F.L,b+h-.1,-.17],[0,0,-1]);set(MAT.STUCCO,STN);S(.21,h-.1,h,[0,0,1]);B.q(F,[0,a+h,.21],[F.L,b+h,.21],[F.L,b+h,-.21],[0,a+h,-.21],[0,1,0],'t');B.q(F,[F.L,b+h-.1,-.21],[0,a+h-.1,-.21],[0,a+h,-.21],[F.L,b+h,-.21],[0,0,-1]);
    sel((Q[i][0]+Q[i+1][0])/2,(Q[i][1]+Q[i+1][1])/2,'marks');set(MAT.PLAIN,[26,28,29],10);for(const g of[1,-1]){const id=[[0,0,a],[F.L,0,b],[F.L,f,b],[0,f,a]].map(([x,y,z])=>{const q=F.at(x,0);return B.v(q[0],q[1],z+h+y,F.nx*g,F.ny*g,0,x,y,0,0,1)});B.tri(id[0],id[1],id[2]);B.tri(id[0],id[2],id[3])}B.flag=0;
    const p=P(...Q[i]),q=P(...Q[i+1]);ctx.colliders.push(['w',p[0],p[1],q[0],q[1]])}}
function pier(e,n){const g=ctx.raw(...P(e,n));sel(e,n);set(MAT.BRICK,OCHRE);const Q=rect(e-.45,e+.45,n-.45,n+.45);ring(Q,[[.03,g-.4],[.03,g+.5],[0,g+.53],[0,g+1.62]]);set(MAT.STUCCO,STN);ring(Q,[[0,g+1.62],[.09,g+1.64],[.09,g+1.74],[-.45,g+1.9]]);ctx.colliders.push([...P(e,n),.55])}
function forecourt(){const KB=[[-25,-25.2],[-19,-21.6],[-13,-19.3],[-7,-18.3],[2.7,-17.6],[12,-16.9],[20,-16.2],[29,-15.7],[34.6,-13.2],[38.4,-10.4],[41.6,-6.4]],RL=[[-25,-20.2],[-19,-17.5],[-13,-15.6],[-4,-14.7],[2.7,-14.04],[12,-13.2],[24,-12.5],[31,-11],[36,-7.5],[38.5,-3]];
  sel(8,-15);set(MAT.ASPHALT,[150,128,98],1);for(let i=0;i<KB.length-2;i++){const k=low?1:3,m=t=>{const u=Math.min(RL.length-1.001,i+t),j=Math.floor(u),f=u-j,l=(A,B)=>[A[0]+(B[0]-A[0])*f,A[1]+(B[1]-A[1])*f];return[l(KB[j],KB[j+1]),l(RL[j],RL[j+1])]};for(let a=0;a<k;a++)for(let b=0;b<k;b++){const c=(t,v)=>{const[x,y]=m(t),q=P(x[0]+(y[0]-x[0])*v,x[1]+(y[1]-x[1])*v);return B.v(q[0],q[1],ctx.raw(...q)+.035,0,0,1,q[0],q[1],0,0,1)},z=[c(a/k,b/k),c((a+1)/k,b/k),c((a+1)/k,(b+1)/k),c(a/k,(b+1)/k)];B.tri(z[0],z[1],z[2]);B.tri(z[0],z[2],z[3])}}B.flag=0;
  const pave=(Q,nx,ny)=>{const l=(A,B,t)=>[A[0]+(B[0]-A[0])*t,A[1]+(B[1]-A[1])*t];if(low){nx=Math.ceil(nx/2);ny=Math.ceil(ny/2)}for(let i=0;i<nx;i++)for(let j=0;j<ny;j++){const c=(u,v)=>{const p=l(l(Q[0],Q[1],u),l(Q[3],Q[2],u),v),q=P(...p);return B.v(q[0],q[1],ctx.raw(...q)+.03,0,0,1,q[0],q[1],0,0,1)},z=[c(i/nx,j/ny),c((i+1)/nx,j/ny),c((i+1)/nx,(j+1)/ny),c(i/nx,(j+1)/ny)];B.tri(z[0],z[1],z[2]);B.tri(z[0],z[2],z[3])}};
  set(MAT.ASPHALT,[150,128,98],1);pave([[-3,-6],[L+4,-6],[L+4,.1],[-3,.1]],10,3);pave([[L,4],[41.5,7],[41.5,30],[L,30]],4,6);pave([[9,-13.4],[12.2,-13.1],[12.2,-6],[9,-6]],2,3);B.flag=0;
  rails([[-27,-14],[-25,-20.2],[-19,-17.5],[-13,-15.6],[-4,-14.7],[2.7,-14.04]],.75);rails([[2.9,-14],[9,-13.45]],.3,1.4);rails([[12.2,-13.2],[24,-12.5],[31,-11],[36,-7.5],[39.6,-2],[41.6,6],[42.1,17.1]],.3,1.4);rails([[42.1,22.4],[41.8,31]],.3,1.4);for(const n of[17.6,21.9,31.5])pier(n>30?41.8:42.1,n);rails([[42.1,18.05],[42.1,21.45]],0,1.55);
  // the gallery's tall sign by the way in
  const F=fr([5.1,-12.1],[5.75,-11.8]),g=ctx.raw(...P(5.4,-12));sel(5.4,-12);set(MAT.PLAIN,[92,176,158]);B.box(F,0,F.L,g+.2,g+4.4,-.06,.06,'flrbt');const R=fr([5.75,-11.8],[5.1,-12.1]);set(MAT.PLAIN,[30,32,32]);B.box(F,.05,F.L-.05,g-.2,g+.2,-.05,.05,'flrb');const t=ctx.txt?.('SERPENTINE NORTH','sans');if(t&&!low)for(const G of[F,R])sign(B,G,.06,F.L-.06,g+3.9,g+4.05,.07,t,[24,30,30])}
function yews(){if(low)return;for(const[e,n]of[[4.3,-7.9],[15.5,-7.4],[-9,-9]]){const p=P(e,n);B.sel(...p,'hi');set(MAT.GRASS,[38,58,34]);const g=ctx.raw(...p);B.lathe(...p,[[.55,g],[.62,g+.3],[.5,g+1.1],[.25,g+1.9],[0,g+2.3]],9)}}
const begin=(c,a,e)=>{ctx=c;B=c.B;low=B.low;B.R=null;B.ao=1;B.emis=0;B.flag=0;B.p2=0;use(a,e)};
const hero=(D,ids,key)=>{for(const b of D.b)if(ids.includes(b.i)||ids.includes(b.o))b.hero=key};
const clear=(c,f)=>{const{D}=c,I=c.inst||{};if(D.pt?.tree){const k=D.pt.tree.map(t=>!f(...inv(t[0],t[1]),1.5));D.th=D.th?.filter((_,i)=>k[i]);D.pt.tree=D.pt.tree.filter((_,i)=>k[i])}for(const k of['person','bench','bin','lamp'])if(I[k])I[k]=I[k].filter(q=>!f(...inv(q[0],q[1]),.4))};
const NA=[-3397.03,-313.88],NE=[.89794,-.44012];
export const north={plan(c){use(NA,NE);hero(c.D,[8203,8201],'serpgalleries');clear(c,(e,n,m)=>e>-16.5-m&&e<L+m&&n>-1-m&&n<40+m)},
  build(c){begin(c,NA,NE);colonnade();screens();stores();tent();forecourt();yews();B.bake=false;B.flag=0;const Q=[[0,0],[L,0],[L,D],[0,D]];for(let i=0;i<4;i++){const a=P(...Q[i]),b=P(...Q[(i+1)%4]);ctx.colliders.push(['w',a[0],a[1],b[0],b[1]])}}};
// ------------------------------------------------------------------ south
// three garden fronts, each with a white loggia between brick wings, a square upper storey under a slate pyramid with a cupola, and the plain entrance side with two hipped wings
const SA=[-3650.44,-580.83],SE=[.9147,-.4040],RED=[94,57,45],GRY=[110,104,92],DRK=[57,50,50],WHT=[226,225,219],LED=[92,95,99],SLT=[86,88,86],PW=-3.57,PE=23.25,PN=33.23,G0=22.42,SC=[9.68,23.37];
const WIN=[30,35,36];
// a glazed door or window leaf group: white frame, dark glass, n leaves of a by b panes
function leaves(F,s0,s1,h0,h1,d,n,a,b,seed){B.bake=false;const w=(s1-s0)/n,kick=h1-h0>2?.22:.05;set(MAT.PLAIN,WHT);B.panel(F,s0,s1,h0,h0+kick+.02,d);B.box(F,s0,s0+.07,h0,h1,d-.04,d+.02,'fr');B.box(F,s1-.07,s1,h0,h1,d-.04,d+.02,'fl');B.box(F,s0,s1,h1-.09,h1,d-.04,d+.02,'fb');
  glass(B,F,s0+.05,s1-.05,h0+kick,h1-.07,d-.03,low?1:4,seed,WHT,{});
  for(let i=0;i<n;i++){const x=s0+i*w;if(i)B.panel(F,x-.07,x+.07,h0,h1,d);if(low)continue;for(let k=1;k<a;k++){const c=x+.07+(w-.14)*k/a;B.panel(F,c-.013,c+.013,h0+kick,h1-.08,d-.005)}}
  if(!low)for(let k=1;k<b;k++){const y=h0+kick+(h1-.08-h0-kick)*k/b;B.panel(F,s0+.05,s1-.05,y-.013,y+.013,d-.005)}}
// red dressings on the grey: boxes barely proud of the wall
const red=(F,a,b,c,d,x=.014)=>{set(MAT.BRICK,RED);if(a>b)[a,b]=[b,a];B.box(F,a,b,c,d,0,x,x>.03?'flrt':'f')};
function balus(F,a,b,h,H,d0,d1,ped){const dm=(d0+d1)/2;B.bake=false;set(MAT.PLAIN,WHT);B.box(F,a,b,h,h+.1,d0,d1,'ftk');B.box(F,a,b,H-.09,H,d0-.02,d1+.02,'ftbk');const K=fr;
  for(const q of[fb(F,a,b,h,h+.1,d0),fb(F,a,b,H-.09,H,d0-.02)])q();
  for(const[c,w]of ped){B.box(F,c-w/2,c+w/2,h,H+.015,d0-.03,d1+.03,'flrt');fb(F,c-w/2,c+w/2,h,H,d0-.03)()}
  for(let i=0;i<ped.length-1;i++){const x=ped[i][0]+ped[i][1]/2,y=ped[i+1][0]-ped[i+1][1]/2,n=Math.max(1,Math.round((y-x)/(low?.42:.215)));for(let k=0;k<n;k++){const c=x+(k+.5)*(y-x)/n,y0=h+.1,y1=h+.1+(H-h-.19)*.36,y2=H-.09;
      for(const[A,Z,p,q]of[[y0,y1,.032,.07],[y1,y2,.07,.028]])for(const g of[1,-1]){B.q(F,g>0?[c-p,A,dm]:[c+p,A,dm],[c,A,dm+g*p],[c,Z,dm+g*q],g>0?[c-q,Z,dm]:[c+q,Z,dm],[-.7*g,0,.7*g],'f');B.q(F,[c,A,dm+g*p],g>0?[c+p,A,dm]:[c-p,A,dm],g>0?[c+q,Z,dm]:[c-q,Z,dm],[c,Z,dm+g*q],[.7*g,0,.7*g],'f')}}}}
const fb=(F,a,b,c,d,z)=>()=>B.q(F,[b,c,z],[a,c,z],[a,d,z],[b,d,z],[0,0,-1],'f');
// one wing of a garden front. at(d): position along F for a distance d from the loggia; O: openings [d0,d1,top,leaves]; the end pier runs from e0 to e1
function gwing(F,at,O,e0,e1,seed){const v=(a,b)=>a<b?[a,b]:[b,a],o=O.map(([a,b,t])=>[...v(at(a),at(b)),G0+.1,t]).sort((p,q)=>p[0]-q[0]),[s0,s1]=v(at(0),at(e1));
  B.bake=true;set(MAT.BRICK,GRY);wall(F,s0,s1,G0-.5,25.72,o);B.panel(F,s0,s1,25.72,26.74,0);B.bake=false;
  O.forEach(([a,b,t,n],i)=>{const[x,y]=v(at(a),at(b));B.bake=false;set(MAT.BRICK,RED);reveal(B,F,x,y,G0+.1,t,.34);leaves(F,x,y,G0+.1,t,-.3,n,2,t>25?6:5,seed+i);const m=n>1?.3:.27,lt=n>1?.4:.3;
    for(const[p,q]of[[x-m,x],[y,y+m]])red(F,p,q,G0,n>1?t+lt:25.43);red(F,x-m,y+m,t,t+lt,.02);set(MAT.YORK,[132,124,108]);B.box(F,x-.3,y+.3,G0-.3,G0+.1,0,.34,'flrt');
    if(n>1)for(const p of[x-.02,y+.02])red(F,p-.08,p+.08,25.95,26.62)});
  for(const[p,q]of[[0,.78],[e0,e1]])red(F,at(p),at(q),G0-.4,26.74,.06);red(F,s0,s1,G0-.4,G0+.1,.02);
  red(F,s0,s1,25.72,25.87,.03);set(MAT.BRICK,DRK);B.mould(F,s0,s1,[[.03,25.86],[.1,25.88],[.1,25.95],[0,25.96]],{m0:1,m1:1});
  set(MAT.ASHLAR,[138,134,124]);B.box(F,s0,s1,26.72,26.79,-.36,.09,'flrtb');set(MAT.BRICK,GRY);fb(F,s0,s1,25.6,26.74,-.33)()}
// the loggia: six small Tuscan columns in front of glazed doors, white entablature, lead flashing, balustrade
function loggia(F,c,seed){const a=c-5,b=c+5,D=-.9,t=25.41,X=[-4.67,-2.2,-1.2,1.2,2.2,4.67];B.bake=true;set(MAT.PLAIN,WHT);B.panel(F,a,b,t,25.8,0);B.bake=false;
  set(MAT.BRICK,RED);B.q(F,[a,G0,0],[a,G0,D],[a,t,D],[a,t,0],[1,0,0],'s',[.9,.6,.5,.8]);B.q(F,[b,G0,0],[b,G0,D],[b,t,D],[b,t,0],[-1,0,0],'s',[.9,.6,.5,.8]);
  set(MAT.YORK,[132,124,108]);B.box(F,a-.35,b+.35,G0-.3,G0+.12,D,.42,'flrt');set(MAT.PLAIN,WHT);B.q(F,[a,t,0],[b,t,0],[b,t,D],[a,t,D],[0,-1,0],'t',[.75,.75,.45,.45]);
  for(const[x,y,n,p]of[[-4.75,-2.38,2,4],[-2.02,-1.38,1,3],[-1.2,1.2,2,4],[1.38,2.02,1,3],[2.38,4.75,2,4]]){leaves(F,c+x,c+y,G0+.12,t,D,n,p,7,seed++)}
  set(MAT.PLAIN,WHT);for(const[x,y]of[[-5,-4.75],[-2.38,-2.02],[-1.38,-1.2],[1.2,1.38],[2.02,2.38],[4.75,5]])B.panel(F,c+x,c+y,G0+.1,t,D+.02);
  set(MAT.STUCCO,[206,200,184]);for(const x of X){if(low){const q=F.at(c+x,-.3);B.lathe(q[0],q[1],[[.24,G0+.12],[.19,G0+.26],[.15,t-.16],[.25,t]],6)}else column(B,F,c+x,-.3,.178,G0+.17,t,{seg:12,cap:.22})}
  set(MAT.PLAIN,WHT);B.mould(F,a-.02,b+.02,[[0,25.56],[.03,25.57],[.03,25.78],[.08,25.8],[.1,25.86],[.2,25.9],[.2,25.96]],{m0:0,m1:0});set(MAT.LEAD,LED);B.q(F,[a,25.96,.22],[b,25.96,.22],[b,26.14,-.02],[a,26.14,-.02],[0,.8,.6],'t');B.q(F,[a,26.14,-.02],[b,26.14,-.02],[b,26.14,-.6],[a,26.14,-.6],[0,1,0],'t');
  balus(F,a+.02,b-.02,26.14,26.78,-.3,-.08,X.map(x=>[c+x+(x<-4?-.08:x>4?.08:0),Math.abs(x)>4?.42:.3]));
  const s=ctx.txt?.('SERPENTINE GALLERY','serif');if(s)sign(B,F,c-1.42,c+1.42,25.55,25.79,.045,s,[132,130,124])}
// a frustum: rectangle a..b, c..d at h going in by k all round up to H, then a flat lead top
function frust(a,b,c,d,h,k,H,o={}){const R=rect(a,b,c,d);B.bake=true;set(MAT.SLATE,SLT);for(let i=0;i<4;i++){const F=fr(R[i],R[(i+1)%4]),l=Math.hypot(k,H-h);B.q(F,[0,h,0],[F.L,h,0],[F.L-k,H,-k],[k,H,-k],[0,k/l,(H-h)/l],'t')}B.bake=false;
  if(!low)for(let i=0;i<4;i++){const F=fr(R[i],R[(i+1)%4]),L=F.L;set(MAT.LEAD,[150,156,162]);const l=Math.hypot(k,H-h),n=[0,k/l,(H-h)/l];B.q(F,[0,h+.03,.02],[.2,h+.03,.02],[k+.2,H+.03,-k+.02],[k,H+.03,-k+.02],n,'t');B.q(F,[L-.2,h+.03,.02],[L,h+.03,.02],[L-k,H+.03,-k+.02],[L-k-.2,H+.03,-k+.02],n,'t')}
  set(MAT.LEAD,[140,146,150]);poly(rect(a+k,b-k,c+k,d-k),H)}
function roof4([a,b,c,d],[e,f,g,l],h,H){const R=rect(a,b,c,d),T=rect(e,f,g,l),I=[g-c,b-f,d-l,e-a];for(let i=0;i<4;i++){const j=(i+1)%4,F=fr(R[i],R[j]),k=I[i],p=I[(i+3)%4],q=F.L-I[j],m=Math.hypot(k,H-h),n=[0,k/m,(H-h)/m];B.bake=true;set(MAT.SLATE,SLT);B.q(F,[0,h,0],[F.L,h,0],[q,H,-k],[p,H,-k],n,'t');B.bake=false;if(!low){set(MAT.LEAD,[150,156,162]);B.q(F,[0,h+.03,.02],[.2,h+.03,.02],[p+.16,H+.03,-k+.02],[p,H+.03,-k+.02],n,'t');B.q(F,[F.L-.2,h+.03,.02],[F.L,h+.03,.02],[q,H+.03,-k+.02],[q-.16,H+.03,-k+.02],n,'t')}}set(MAT.LEAD,[140,146,150]);poly(rect(e,f,g,l),H)}
// gravel right up to the walls, where the map's paths stop a little short
function apron(){B.bake=false;set(MAT.ASPHALT,[150,142,128],1);const w=2.2,v=3.4,Q=[[PW-.02,13.3],[PW-.02,PN+.02],[PE+.02,PN+.02],[PE+.02,11.8]],O=[[PW-w,13.3],[PW-w,PN+w],[PE+v,PN+w],[PE+v,11.8]];sel(9,PN+1);for(let i=0;i<3;i++){const n=low?4:10;let l;for(let k=0;k<=n;k++){const t=k/n,r=[O,Q].map(z=>{const e=z[i][0]+(z[i+1][0]-z[i][0])*t,m=z[i][1]+(z[i+1][1]-z[i][1])*t,p=P(e,m);return B.v(p[0],p[1],ctx.raw(...p)+.045,0,0,1,p[0],p[1],0,0,1)});if(l){B.tri(l[0],r[1],r[0]);B.tri(l[0],l[1],r[1])}l=r}}B.flag=0}
function upper(){const[x,y]=SC,w=5.6,Q=rect(x-w,x+w,y-w,y+w),z=28.78,k=4.03,H=32.66,sl=k/(H-z);sel(x,y);
  for(let i=0;i<4;i++){const F=fr(Q[i],Q[(i+1)%4]),L=F.L,c=L/2;B.bake=true;set(MAT.BRICK,GRY);B.panel(F,0,L,25.6,28.1,0);B.panel(F,0,L,28.42,28.74,0);B.bake=false;
    for(const[a,b]of[[0,.83],[2.45,3.3],[L-3.3,L-2.45],[L-.83,L]])red(F,a,b,25.6,28.1,.05);
    const co=[[.04,28.08],[.06,28.22],[.17,28.3],[.2,28.33],[.2,28.41],[0,28.43]];set(MAT.PLAIN,WHT);if(i){B.mould(F,0,c-1.28,co,{m0:1});B.mould(F,c+1.28,L,co,{m1:1})}else B.mould(F,0,L,co,{m0:1,m1:1});B.box(F,-.06,L+.06,28.72,28.79,-.1,.06,'fb');
    if(!i)continue; // the dormers, one to each garden front
    set(MAT.BRICK,RED);B.box(F,c-1.12,c+1.12,25.6,29.05,-.6,.12,'flr');leaves(F,c-.74,c+.74,26.75,28.72,.165,2,2,4,90+i);set(MAT.BRICK,[92,52,40]);B.box(F,c-.95,c+.95,28.73,29.02,.12,.135,'f');
    set(MAT.PLAIN,WHT);B.mould(F,c-1.2,c+1.2,[[.12,29],[.2,29.03],[.22,29.14],[.34,29.18],[.34,29.26],[-.5,29.27]],{m0:1,m1:1});
    const n=low?6:12,r=1.34,R=1.53,rise=.86,y0=29.26,p=(j,q,u)=>{const t=Math.PI*(j/n),f=t<.01||t>3.13?0:1;return[c-Math.cos(t)*q,y0+Math.sin(t)*(rise+(q-r))*(f?1:0)]};
    for(let j=0;j<n;j++){const a=p(j,r),b=p(j+1,r),A=p(j,R),Z=p(j+1,R),t=Math.PI*(j+.5)/n,m=[-Math.cos(t),Math.sin(t)];set(MAT.BRICK,GRY);B.q(F,[a[0],y0,.13],[b[0],y0,.13],[b[0],b[1],.13],[a[0],a[1],.13],[0,0,1],'f');set(MAT.PLAIN,WHT);B.q(F,[...a,.34],[...b,.34],[...Z,.34],[...A,.34],[0,0,1],'f');B.q(F,[...b,.34],[...a,.34],[...a,.13],[...b,.13],[-m[0],-m[1],0],'t');
      set(MAT.LEAD,[120,126,130]);const e=h=>-Math.max(0,(h-z)*sl)-.02;B.q(F,[...A,.35],[...Z,.35],[...Z,e(Z[1])],[...A,e(A[1])],[...m,0],'t')}}
  frust(x-w-.05,x+w+.05,y-w-.05,y+w+.05,z,k,H);
  // the railed platform and the cupola
  const s=1.68,R=rect(x-s,x+s,y-s,y+s);B.bake=false;set(MAT.LEAD,LED);ring(R,[[-.05,H-.06],[.06,H-.02],[.06,H+.08],[-.1,H+.1]]);poly(rect(x-s,x+s,y-s,y+s),H+.09);for(let i=0;i<4;i++){const F=fr(R[i],R[(i+1)%4]);balus(F,0,F.L,H+.08,33.46,-.2,-.06,[[.11,.22],[F.L/2-.42,.15],[F.L/2+.42,.15],[F.L-.11,.22]])}
  const O=(r,e=0)=>Array.from({length:8},(_,i)=>{const a=(i-.5)*Math.PI/4+e;return[x+Math.cos(a)*r,y+Math.sin(a)*r]}),ro=.96/Math.cos(Math.PI/8);set(MAT.PLAIN,WHT);ring(O(ro),[[0,H],[.05,H+.05],[.05,33.2],[0,33.25]]);
  {const q=O(ro);for(let i=0;i<8;i++){const F=fr(q[i],q[(i+1)%8]),L=F.L;set(MAT.PLAIN,WHT);B.bake=true;B.panel(F,0,L,33.2,35.72,0);B.bake=false;if(low)glass(B,F,.16,L-.16,33.65,35.2,.03,0,120+i,WHT,{});else{const a=.17,b=L-.17;B.box(F,0,.09,33.2,35.6,0,.03,'fr');B.box(F,L-.09,L,33.2,35.6,0,.03,'fl');set(MAT.PLAIN,[150,152,150]);B.panel(F,a,b,33.35,33.76,.004);B.panel(F,a,b,35.11,35.5,.004);glass(B,F,a,b,33.75,35.12,.02,4,120+i,WHT,{});set(MAT.PLAIN,WHT);B.panel(F,L/2-.02,L/2+.02,33.35,35.5,.032);for(const g of[-1,1])B.panel(F,L/2+g*.14-.008,L/2+g*.14+.008,33.75,35.12,.03);for(const h of[33.75,34.21,34.66,35.12])B.panel(F,a,b,h-.018,h+.018,.031);for(let j=0;j<4;j++)for(const h of[33.39,35.17])B.panel(F,a,b,h+j*.088,h+j*.088+.05,.012)}}}
  set(MAT.PLAIN,WHT);ring(O(ro),[[0,35.6],[.04,35.62],[.06,35.72],[.13,35.78],[.13,35.86],[-.06,35.96]]);set(MAT.LEAD,[88,86,82]);B.bake=true;const dm=[[1,35.94],[.98,36.12],[.88,36.4],[.68,36.68],[.4,36.88],[.12,36.98],[.07,37.08]],p=P(x,y);{let last;const n=8;for(let j=0;j<dm.length;j++){const q=O(dm[j][0]),d0=dm[Math.max(0,j-1)],d1=dm[Math.min(dm.length-1,j+1)],l=Math.hypot(d1[1]-d0[1],d0[0]-d1[0]),row=q.map((v,i)=>{const a=(i-.5)*Math.PI/4,w=P(...v),u=P(x+Math.cos(a),y+Math.sin(a));return B.v(w[0],w[1],dm[j][1],(u[0]-p[0])*(d1[1]-d0[1])/l,(u[1]-p[1])*(d1[1]-d0[1])/l,(d0[0]-d1[0])/l,i*.5,j*.3,0,0,1)});if(last)for(let i=0;i<n;i++){const m=(i+1)%n;B.tri(last[i],last[m],row[m]);B.tri(last[i],row[m],row[i])}last=row}}B.bake=false;
  set(MAT.PLAIN,[148,120,62]);B.lathe(p[0],p[1],[[.05,37.04],[.1,37.1],[.17,37.17],[.235,37.33],[.17,37.5],[.05,37.57],[.03,37.6],[.02,38.9],[0,39.2]],low?6:12);
  const V=fr([x-.55,y],[x+.55,y]);for(const g of[1,-1]){const F=g>0?V:fr([x+.55,y],[x-.55,y]),m=s=>g>0?s:1.1-s;set(MAT.PLAIN,[60,56,44]);B.q(F,...[[.1,38.2,0],[.6,38.2,0],[.6,38.235,0],[.1,38.235,0]],[0,0,1],'f');set(MAT.PLAIN,[150,126,70]);const q=[[.6,38.1],[1.08,38.05],[1.02,38.24],[.6,38.33]].map(([s,h])=>[m(s),h,0]);g>0?B.q(F,...q,[0,0,1],'f'):B.q(F,q[1],q[0],q[3],q[2],[0,0,1],'f')}}
const LO=[[PW,13.3],[-2.24,13.31],[-2.24,11.78],[-4.11,11.77],[-4.13,5.19],[-3.24,5.2],[-3.24,3.85],[-1.34,3.85],[-1.34,2.41],[0,2.41],[0,0]],LR=[[18.45,0],[18.47,2.92],[19.34,2.92],[19.34,4.32],[21.45,4.32],[21.46,5.6],[23.57,5.6],[23.59,11.17],[22.18,11.17],[22.18,11.76],[PE,11.77],[PE,13.3]];
function entrance(){const T=25.03,low1=(F,a,b,c=DRK,t=T)=>{B.bake=true;set(MAT.BRICK,c);B.panel(F,a,b,G0-.5,t,0);B.bake=false;red(F,a,b,t-.34,t-.03);red(F,a,b,G0-.4,G0+.15,.02);set(MAT.ASHLAR,[138,134,124]);B.box(F,a-.04,b+.04,t-.03,t+.04,-.3,.06,'flrtb')};sel(9,4);
  for(const[Q,c]of[[LO,GRY],[LR,GRY]])for(let i=0;i<Q.length-1;i++){const F=fr(Q[i],Q[i+1]);low1(F,0,F.L,i===Q.length-2&&Q===LO?DRK:c)}
  const S=fr([0,0],[18.45,0]);low1(S,0,7.2);low1(S,11.3,18.45);
  for(const[F,a,b]of[[fr([-3.24,3.85],[-1.34,3.85]),1.02,1.88],[fr([19.34,4.32],[21.45,4.32]),.5,1.42]]){set(MAT.PLAIN,WHT);B.box(F,a,b,G0,24.24,0,.05,'flrt');glass(B,F,a+.18,b-.18,23.45,24.1,.056,4,140+a,WHT,{});if(!low){set(MAT.PLAIN,WHT);for(let k=0;k<4;k++)B.panel(F,a+.17+(b-a-.34)*k/3-.02,a+.17+(b-a-.34)*k/3+.02,23.45,24.1,.06);for(let k=0;k<5;k++)B.panel(F,a+.17,b-.17,23.44+k*.16,23.47+k*.16,.06)}}
  set(MAT.LEAD,LED);poly([...LO.slice(0),...LR],24.9);
  // the two taller wings behind, under hipped slate roofs with flat tops
  for(const[a,b,q]of[[-.45,7.1,0],[11.7,19.25,1]]){const Q=rect(a,b,2.5,15.5);sel((a+b)/2,8);for(let i=0;i<4;i++){const F=fr(Q[i],Q[(i+1)%4]),L=F.L,o=i===0?[[L/2-.58,L/2+.58,25.87,26.78]]:[];B.bake=true;set(MAT.BRICK,GRY);wall(F,0,L,24.8,26.85,o);B.bake=false;for(const[c,d]of[[0,.72],[L-.72,L]])red(F,c,d,24.8,26.85,.03);for(const w of o){const m=B.m;set(MAT.BRICK,RED);reveal(B,F,...w,.12);leaves(F,...w,-.08,2,2,3,150+q);red(F,w[0]-.17,w[0],w[2],26.85);red(F,w[1],w[1]+.17,w[2],26.85)}}
    set(MAT.PLAIN,[206,208,206]);ring(Q,[[0,26.82],[.3,26.9],[.3,27.12],[.24,27.15]]);roof4([a-.25,b+.25,2.25,15.5],q?[14.25,17.45,5,12.9]:[1.2,4.4,5,12.9],27.14,29.66)
    ;B.bake=false;const F=fr([a+.1,1.1],[b-.1,1.1]);set(MAT.PLAIN,[70,76,80]);B.q(F,[0,24.92,0],[F.L,24.92,0],[F.L,25.35,-1.38],[0,25.35,-1.38],[0,.95,.3],'t');if(!low){set(MAT.PLAIN,WHT);for(let k=0;k<7;k++){const s=.4+k*(F.L-.8)/6;B.q(F,[s-.03,24.94,.02],[s+.03,24.94,.02],[s+.03,25.38,-1.38],[s-.03,25.38,-1.38],[0,.95,.3],'t')}}}
  // the centre: a tall brick bay with its window over a glazed porch, stone balls on the piers either side
  sel(9.25,1);const m=9.28;
  for(const[a,b,n0,h]of[[m-2.6,m+2.75,2.1,27.9],[m-1.9,m+2.02,1,28.15]]){const Q=[[a,17.7],[a,n0],[b,n0],[b,17.7]];for(let i=0;i<3;i++){const F=fr(Q[i],Q[i+1]),w=i===1&&n0<2?[[m-.6-a,m+.62-a,25.62,27.36]]:[];B.bake=true;set(MAT.BRICK,DRK);wall(F,0,F.L,24.8,h,w);B.bake=false;red(F,0,F.L,h-.28,h);for(const o of w){set(MAT.BRICK,RED);reveal(B,F,...o,.14);leaves(F,...o,-.1,2,2,4,160);red(F,o[0]-.25,o[0],25,o[3]);red(F,o[1],o[1]+.25,25,o[3]);red(F,o[0]-.25,o[1]+.25,o[3],o[3]+.34)}set(MAT.ASHLAR,[138,134,124]);B.box(F,0,F.L,h,h+.06,-.3,.05,'flrtb')}set(MAT.LEAD,LED);poly(rect(a+.2,b-.2,n0+.2,18),h-.02)}
  for(const[a,b]of[[7.2,m-1.3],[m+1.3,11.3]]){const Q=[[a,2.4],[a,.45],[b,.45],[b,2.4]];for(let i=0;i<3;i++){const F=fr(Q[i],Q[i+1]);B.bake=true;set(MAT.BRICK,DRK);B.panel(F,0,F.L,G0-.5,25.5,0);B.bake=false;red(F,0,F.L,25.1,25.48)}set(MAT.ASHLAR,[150,146,136]);ring(rect(a,b,.45,2.4),[[0,25.5],[.08,25.52],[.08,25.62],[-.3,25.66]]);const c=P((a+b)/2,.85);B.lathe(c[0],c[1],[[.16,25.62],[.1,25.7],[.19,25.78],[.25,25.94],[.19,26.11],[.07,26.18],[0,26.19]],low?6:12)}
  {const a=m-1.28,b=m+1.28,Q=[[a,2],[a,-.25],[b,-.25],[b,2]],g=[84,112,108];for(let i=0;i<3;i++){const F=fr(Q[i],Q[i+1]);set(MAT.PLAIN,[178,186,192]);B.box(F,-.12,F.L+.12,24.62,25,-.15,.12,'flrtb');set(MAT.PLAIN,WHT);for(const s of i===1?[0,.45,F.L-.53,F.L-.08]:[0,F.L-.08])B.box(F,s,s+.08,G0,24.62,-.08,0,'flr');set(MAT.PLAIN,WIN);if(i!==1)glass(B,F,.08,F.L-.08,G0+.05,24.6,-.04,4,170+i,WHT,{});else{glass(B,F,.08,.45,G0+.05,24.6,-.04,4,171,WHT,{});glass(B,F,F.L-.45,F.L-.08,G0+.05,24.6,-.04,4,172,WHT,{})}}
    const In=fr([a,1.6],[b,1.6]);set(MAT.PLAIN,[44,45,45]);B.panel(In,0,In.L,G0,24.62,0);set(MAT.YORK,[132,124,108]);poly(rect(a,b,-.6,1.6),G0+.04);set(MAT.PLAIN,[190,192,190]);poly(rect(a,b,-.25,1.6),24.6,-1);
    set(MAT.PLAIN,g);const R=rect(a-.1,b+.1,-.35,1);for(let i=0;i<4;i++){const F=fr(R[i],R[(i+1)%4]),k=.66,l=Math.hypot(k,.72);B.q(F,[0,25,0],[F.L,25,0],[F.L-k,25.72,-k],[k,25.72,-k],[0,k/l,.72/l],'t');if(!low){set(MAT.PLAIN,WHT);for(const s of[0,.25,.5,.75,1]){const u=s*F.L,v=k+s*(F.L-2*k);B.q(F,[u-.025,25.02,.01],[u+.025,25.02,.01],[v+.025,25.75,-k+.01],[v-.025,25.75,-k+.01],[0,k/l,.72/l],'t')}set(MAT.PLAIN,g)}}}}
function gardens(){const sw=[[1.8,3.2,25.05,2]],mw=[[1.73,2.55,24.72,1],[3.25,4.9,25.1,2],[5.59,6.45,24.72,1]];
  const Nf=fr([PE,PN],[PW,PN]),Ef=fr([PE,11.77],[PE,PN]),Wf=fr([PW,PN],[PW,13.3]),nc=PE-9.75,ec=SC[1]-11.77,wc=PN-SC[1];
  sel(18,PN);gwing(Nf,d=>nc-5-d,mw,7.35,nc-5,200);sel(0,PN);gwing(Nf,d=>nc+5+d,mw,7.35,Nf.L-nc-5,210);sel(9,PN);loggia(Nf,nc,220);
  sel(PE,15);gwing(Ef,d=>ec-5-d,sw,4.3,ec-5,230);sel(PE,31);gwing(Ef,d=>ec+5+d,sw,4.3,Ef.L-ec-5,240);sel(PE,23);loggia(Ef,ec,250);
  sel(PW,31);gwing(Wf,d=>wc-5-d,sw,4.3,wc-5,260);sel(PW,15);gwing(Wf,d=>wc+5+d,sw,4.3,Wf.L-wc-5,270);sel(PW,23);loggia(Wf,wc,280);
  sel(9,20);B.bake=false;set(MAT.LEAD,LED);poly(rect(PW+.3,PE-.3,13,PN-.3),25.9);set(MAT.BRICK,GRY);const K=fr([PW,13.3],[PE,13.3]);B.panel(K,0,K.L,24.9,26.75,0);set(MAT.ASHLAR,[138,134,124]);B.box(K,0,K.L,26.72,26.79,-.3,.05,'flrtb')}
export const south={plan(c){use(SA,SE);hero(c.D,[8221],'serpgalleries');
  // the way in through the railings south of the entrance
  c.D.fence=c.D.fence.map(f=>{const q=f[1].map(p=>inv(...p));return f[0]===0&&Math.hypot(q[0][0]-12,q[0][1]+8.7)<.6&&q.length>2?[f[0],[P(14.6,-7.1),...f[1].slice(1)],...f.slice(2)]:f});
  clear(c,(e,n,m)=>e>-4.2-m&&e<23.9+m&&n>-.6-m&&n<PN+m)},
  build(c){begin(c,SA,SE);gardens();upper();entrance();apron();B.bake=false;B.flag=0;const Q=[...LO,...LR,[PE,PN],[PW,PN]];for(let i=0;i<Q.length;i++){const a=P(...Q[i]),b=P(...Q[(i+1)%Q.length]);ctx.colliders.push(['w',a[0],a[1],b[0],b[1]])}}};
