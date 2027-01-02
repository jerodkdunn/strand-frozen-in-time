// Carlton House Terrace (John Nash, 1827-33): two terraces of nine houses above the Mall, either side of the Duke of York Steps.
// Plan from the survey outlines and laser heights, bays and storey levels from photographs whose cameras were solved together.
// Set out in one frame for both halves: u metres along the Mall from the axis of the steps, v metres toward the Mall, h metres above the sea.
import{Frame,MAT}from'./builder.js?v=b81dfdda';
const CX=-633.51,CY=-387.91,HD=149.74*Math.PI/180,N=[Math.sin(HD),Math.cos(HD)],T=[-N[1],N[0]],PI=Math.PI,S1=1/2048,EP=1e-9;
export const W=(u,v)=>[CX+u*T[0]+v*N[0],CY+u*T[1]+v*N[1]];
const inv=(x,y)=>{x-=CX;y-=CY;return[x*T[0]+y*T[1],x*N[0]+y*N[1]]};
const CR=[231,216,186],CR2=[212,196,166],WH=[236,235,230],SASH=[240,239,234],SL=[92,97,106],LD=[150,153,155],IRON=[20,21,23],STONE=[176,168,150],PAVE=[132,126,118],TILE=[70,64,61],DARK=[30,31,33];
// ---- levels
const G=11.35,TR=11.2,PF=12.85,CF=13.6,F1=20.35,CB=22.95,E1=25.05,ATC=30.3,TOP=33.3,RAIL=12.12;
// ---- set-out along the Mall, as distance a from the axis; the same numbers serve both halves
const P0=24.72,P1=45.05,Q0=124.85,Q1=146.0,Q2=147.42,PV=31.2,CW=29.05,CV=31.7,PI1=[25.3,29.6,33.45,37.27,41.1,44.65],PI2=[125.3,129.25,133.1,136.8,141.2,145.55],PT=3.838,A0=46.62,C0=48.54,MID=A0+10*PT;
const mids=P=>P.slice(1).map((p,i)=>(p+P[i])/2);
let UVK=1,B,ctx,low,sg=1,sd=7,rects;
const seed=()=>sd=(sd*37+59)&255;
const set=(m,c,bake=true)=>{B.m=m;B.c=c;B.bake=bake;B.flag=0};
const sel=(a,v,k='hero')=>B.sel(...W(sg*a,v),k);
const st=()=>set(MAT.STUCCO,CR);
// run f with another drawing distance; near work casts no baked shadow
const near=(F,x,f)=>{if(low)return;const M=B.M,k=B.kind,x0=B.cx,y0=B.cy,b=B.bake,q=F.at(x,0);B.sel(q[0],q[1],'hi');B.bake=false;f();B.cx=x0;B.cy=y0;B.kind=k;B.M=M;B.bake=b};
// ---- walls. face: S toward the Mall, N toward the street, I toward the steps, O away from them. c = its plane, a..b its run
function wall(face,c,a,b,lit=1,h0=10.6,h1=33.9){let p,q;
  if(face==='S'||face==='N'){p=[sg*a,c];q=[sg*b,c];if(p[0]>q[0])[p,q]=[q,p];if(face==='N')[p,q]=[q,p]}
  else{p=[sg*c,a];q=[sg*c,b];if((face==='O')===(sg>0))[p,q]=[q,p]}
  const F=new Frame([W(...p),W(...q)]),k=face==='S'||face==='N'?0:1,o=(k?p[1]:sg*p[0]),dr=Math.sign((k?q[1]:sg*q[0])-o);F.X=x=>(x-o)*dr;F.dr=dr;F.R=null;
  if(lit&&F.L>1.5){const id=[face,c,a,b,sg].join();let R=rects.get(id);if(!R){R=B.rect(F.L,h1-h0,.5);R.y0=h0;R.pts=F.p;rects.set(id,R)}F.R=R}return F}
const so=(F,a,b)=>{const p=F.X(a),q=F.X(b);return p<q?[p,q]:[q,p]};
const box=(F,a,b,h0,h1,d0,d1,f='flrtb',ao)=>{const[s,t]=so(F,a,b);B.box(F,s,t,h0,h1,d0,d1,f,ao)};
const mould=(F,a,b,pr,m0=0,m1=0)=>{const p=F.X(a),q=F.X(b);if(low&&pr.length>5)pr=pr.filter((_,i)=>i===0||i===pr.length-1||i%2===0);p<q?B.mould(F,p,q,pr,{m0:m0||EP*0,m1}):B.mould(F,q,p,pr,{m0:m1,m1:m0})};
// a storey with openings: O = [{x,w(half),y0,y1,ar,ty,c,dp,bl}]
function band(F,a,b,h0,h1,O=[],d=0){const[s0,s1]=so(F,a,b);if(low){B.panel(F,s0,s1,h0,h1,d);for(const o of O)pane(F,F.X(o.x),o,d+.03);return}
  const L=O.map(o=>({...o,s:F.X(o.x)})).sort((p,q)=>p.s-q.s);let x=s0;
  for(const o of L){const p=o.s-o.w,q=o.s+o.w,dp=o.dp??.24,ar=o.ar||0,sp=o.y1-ar,n=ar?8:0;B.panel(F,x,p,h0,h1,d);if(o.y0>h0)B.panel(F,p,q,h0,o.y0,d);
    if(!ar)B.panel(F,p,q,o.y1,h1,d);else{const A=arc(o.s,o.w,sp,ar,n);for(let i=0;i<n;i++){const[u,m]=A[i],[w,k]=A[i+1],t=PI*(1-(i+.5)/n);B.q(F,[u,m,d],[w,k,d],[w,h1,d],[u,h1,d],[0,0,1]);B.q(F,[u,m,d],[w,k,d],[w,k,d-dp],[u,m,d-dp],[-Math.cos(t),-Math.sin(t),0],'s',[.7,.7,.4,.4])}}
    B.q(F,[p,o.y0,d],[p,o.y0,d-dp],[p,sp,d-dp],[p,sp,d],[1,0,0],'s',[.85,.5,.5,.85]);B.q(F,[q,o.y0,d],[q,o.y0,d-dp],[q,sp,d-dp],[q,sp,d],[-1,0,0],'s',[.85,.5,.5,.85]);
    if(!ar)B.q(F,[p,o.y1,d],[q,o.y1,d],[q,o.y1,d-dp],[p,o.y1,d-dp],[0,-1,0],'t',[.6,.6,.35,.35]);if(o.y0>h0+.02)B.q(F,[p,o.y0,d],[q,o.y0,d],[q,o.y0,d-dp],[p,o.y0,d-dp],[0,1,0],'t',[1,1,.6,.6]);
    pane(F,o.s,o,d-dp);x=q}
  B.panel(F,x,s1,h0,h1,d)}
const arc=(c,w,sp,ar,n)=>{const r=(w*w+ar*ar)/(2*ar),full=ar>=w*.98,t0=full?PI/2:Math.asin(w/r),P=[];for(let i=0;i<=n;i++){const t=-t0+2*t0*i/n;P.push([c+r*Math.sin(t),sp+ar-r+r*Math.cos(t)])}return P};
// glass, its bars set out as for a sash three panes wide
function pane(F,s,o,d){if(o.bl){B.panel(F,s-o.w,s+o.w,o.y0,o.y1,d,[.7,.7,.5,.5]);return}const K=[B.M,B.m,B.c,B.emis,B.p2,B.flag,B.bake],w=o.w*2,h=o.y1-o.y0,s0=s-o.w,ar=o.ar||0;B.bake=true;B.M=B.mesh(B.kind==='hero'?'hglass':'glass');B.m=Math.min(255,Math.round((o.fw||(o.ty?w:1.42))*12));B.emis=Math.min(255,Math.round(h*12));B.p2=seed();B.flag=o.ty||0;B.c=o.c||SASH;
  const V=(x,y,ao)=>B.fv(F,x,y,d,0,0,1,(x-s0)/w,(y-o.y0)/h,ao);if(!ar||low&&w<1.8){const y1=o.y1-(ar?ar*.3:0),q=[V(s0,o.y0,.8),V(s0+w,o.y0,.8),V(s0+w,y1,.62),V(s0,y1,.62)];B.tri(q[0],q[1],q[2]);B.tri(q[0],q[2],q[3])}
  else{const A=arc(s,o.w,o.y1-ar,ar,low?4:8),id=[V(s0,o.y0,.8),V(s0+w,o.y0,.8),...A.reverse().map(p=>V(p[0],p[1],.65))],z=V(s,(o.y0+o.y1-ar)/2,.75);for(let i=0;i<id.length;i++)B.tri(z,id[i],id[(i+1)%id.length])}
  [B.M,B.m,B.c,B.emis,B.p2,B.flag,B.bake]=K}
// ---- window dress: moulded frame, consoles, and a flat hood or a pediment
function dress(F,o,k,d=0,t=.17){const s=F.X(o.x),p=s-o.w,q=s+o.w,x=d+.07,y=o.y1+t;
  if(low){if(k){B.mould(F,p-t-.12,q+t+.12,k==='ped'?[[d,y+.1],[d+.3,y+.25],[d,y+.34]]:[[d,y+.1],[d+.34,y+.26],[d,y+.4]],{m0:0,m1:0});if(k==='ped')tri3(F,s,o.w+t+.1,y+.3,.42,d+.2)}return}
  near(F,s,()=>{for(const[a,b,f]of[[p-t,p,'fl'],[q,q+t,'fr']])B.box(F,a,b,o.y0,y,d,x,f+'t');B.box(F,p,q,o.y1,y,d,x,'fb');
    if(o.sill)B.box(F,p-t-.06,q+t+.06,o.y0-.14,o.y0,d,d+.16,'flrtb');
    if(k&&k!=='plain')for(const e of[p-t-.13,q+t-.03]){B.box(F,e,e+.16,y-.26,y+.13,d,d+.22,'flr');if(y<25)B.box(F,e+.02,e+.14,y-.52,y-.26,d,d+.11,'flrb')}});
  if(k&&k!=='plain'){const a=p-t-.2,b=q+t+.2;B.mould(F,a,b,[[d,y+.1],[d+.09,y+.15],[d+.24,y+.18],[d+.26,y+.27],[d+.34,y+.33],[d,y+.39]],{m0:0,m1:0});
    if(k==='ped'){const r=.46,yy=y+.36,c=s;B.q(F,[a+.1,yy,d+.06],[b-.1,yy,d+.06],[c,yy+r-.04,d+.06],[c,yy+r-.04,d+.06],[0,0,1],'f',[.7,.7,.6,.6]);for(const e of[-1,1]){const A=e<0?a:b,l=Math.hypot((b-a)/2,r),n=[e*r/l,(b-a)/2/l];
      B.q(F,[A,yy-.03,d+.34],[c,yy+r-.03,d+.34],[c,yy+r+.11,d+.36],[A,yy+.11,d+.36],[0,0,1]);B.q(F,[A,yy+.11,d+.36],[c,yy+r+.11,d+.36],[c,yy+r+.13,d],[A,yy+.13,d],[n[0],n[1],0],'t');B.q(F,[A,yy-.03,d+.34],[c,yy+r-.03,d+.34],[c,yy+r-.03,d],[A,yy-.03,d],[-n[0],-n[1],0],'t',[.6,.6,.4,.4])}}}}
const tri3=(F,s,w,y,r,d)=>{const i=[[s-w,y],[s+w,y],[s,y+r]].map(p=>B.fv(F,p[0],p[1],d,0,0,1,p[0],p[1],1));B.tri(...i);for(const e of[-1,1])B.q(F,[s+e*w,y,d],[s,y+r,d],[s,y+r,d-.2],[s+e*w,y,d-.2],[e*r/w,1,0],'t')};
// ---- balusters between s and t (frame metres), near work only; behind them nothing, so the sky shows through
function turned(F,s,t,y0,y1,dm,k=.27,r=.085,back=0){if(t-s<.15)return;if(low){B.panel(F,s,t,y0,y1,dm,[.62,.62,.62,.62]);if(!back)B.q(F,[s,y0,dm],[t,y0,dm],[t,y1,dm],[s,y1,dm],[0,0,-1],'f',[.62,.62,.62,.62]);return}
  near(F,(s+t)/2,()=>{const n=Math.max(1,Math.round((t-s)/k)),H=y1-y0,P=y0>17?[[0,.6],[.34,1],[1,.42]]:[[0,.66],[.1,.62],[.32,1],[.8,.4],[1,.66]];for(let i=0;i<n;i++){const c=s+(i+.5)*(t-s)/n;for(let j=1;j<P.length;j++){if(back&&j===1&&P.length>3)continue;const[a,p0]=P[j-1],[b,p1]=P[j],p=p0*r,q=p1*r,A=y0+a*H,Z=y0+b*H;if(j===1&&P.length>3){B.q(F,[c-p,A,dm+p],[c+p,A,dm+p],[c+q,Z,dm+q],[c-q,Z,dm+q],[0,0,1]);continue}
    if(y0>24){B.q(F,[c-p,A,dm],[c+p,A,dm],[c+q,Z,dm],[c-q,Z,dm],[0,0,1],'f',j<2?[.8,.8,1,1]:[1,1,.75,.75]);continue}
    B.q(F,[c-p,A,dm],[c,A,dm+p],[c,Z,dm+q],[c-q,Z,dm],[-.7,0,.7]);B.q(F,[c,A,dm+p],[c+p,A,dm],[c+q,Z,dm],[c,Z,dm+q],[.7,0,.7],'f',[.85,.85,.85,.85]);if(!back)B.q(F,[c+p,A,dm],[c-p,A,dm],[c-q,Z,dm],[c+q,Z,dm],[0,0,-1],'f',[.6,.6,.6,.6])}}})}
// a stone rail: plinth and coping with pedestals at the places X (pairs, in frame metres), balusters between
function rail(F,s,t,y,y1,d0,d1,X,o={}){const p=o.p??.14,c=o.c??.16,bk=(a,b,h0,h1,z)=>B.q(F,[a,h0,z],[b,h0,z],[b,h1,z],[a,h1,z],[0,0,-1]);B.box(F,s,t,y,y+p,d0,d1,'ft');bk(s,t,y,y+p,d0);if(low)B.box(F,s,t,y1-c,y1,d0-.05,d1+.06,'ft');else B.mould(F,s,t,[[d1,y1-c],[d1+.03,y1-c*.9],[d1+.08,y1-c*.5],[d1+.08,y1-c*.1],[d1+.05,y1],[d0-.05,y1]],{m0:o.m0||0,m1:o.m1||0});bk(s,t,y1-c,y1,d0-.05);
  let x=s;for(const[a,b]of[...X,[t,t]]){turned(F,x,a,y+p,y1-c,(d0+d1)/2,o.k,o.r,o.two?0:1);if(b>a){B.box(F,a,b,y+p,y1-c,d0,d1,'flr');bk(a,b,y+p,y1-c,d0)}x=b}}
// balcony: a slab on brackets with its own rail
function balcony(F,x,w,y,y1,dp,o={}){const s=F.X(x),a=s-w,b=s+w,t=.16,z=y+.34;if(low){B.box(F,a,b,y,y1,0,dp,'flrtb');return}
  B.mould(F,a,b,[[0,y],[dp-.16,y],[dp-.13,y+.06],[dp-.05,y+.10],[dp-.03,y+.2],[dp,y+.24],[dp,z],[0,z]],{m0:0,m1:0});
  for(const e of[a+.28,b-.5])B.box(F,e,e+.22,y-.16,y,0,dp-.24,'flrb');for(const e of[a+.28,b-.5])B.box(F,e+.02,e+.2,y-.42,y-.16,0,dp-.62,'flrb');
  B.box(F,a+.05,b-.05,y1-.13,y1,dp-t-.06,dp-.02,'flrt');B.q(F,[a+.05,z,dp-t-.05],[b-.05,z,dp-t-.05],[b-.05,y1-.13,dp-t-.05],[a+.05,y1-.13,dp-t-.05],[0,0,-1],'f',[.6,.6,.6,.6]);
  const q=o.q??.34;for(const[e,f]of[[a+.05,a+q],[b-q,b-.05]])B.box(F,e,f,z,y1-.13,dp-t-.02,dp-.05,'flr');turned(F,a+q,b-q,z,y1-.13,dp-t/2-.05,.22,.07,1);
  for(const[e,f,n]of[[a+.05,a+.17,-1],[b-.17,b-.05,1]]){B.box(F,e,f,y1-.13,y1,0,dp-.1,n<0?'ltb':'rtb');const S=new Frame(n<0?[F.at(e,0).slice(0,2),F.at(e,dp-t).slice(0,2)]:[F.at(f,dp-t).slice(0,2),F.at(f,0).slice(0,2)]);S.R=null;turned(S,.02,S.L-.02,z,y1-.13,-.06,.22,.07);B.q(F,[n<0?f:e,y1-.13,0],[n<0?f:e,y1-.13,dp-t],[n<0?f:e,y1,dp-t],[n<0?f:e,y1,0],[-n,0,0],'s',[.6,.6,.7,.7])}}
// ---- orders
const LM=(F,x,y,h)=>F?.R?B.lmuv(F.R,(x-F.ax)*F.tx+(y-F.ay)*F.ty,h):[S1,S1];
const vt=(F,x,y,h,nx,ny,nh,ao,u=0)=>{const l=LM(F,x,y,h);return B.v(x,y,h,nx,ny,nh,u,h,l[0],l[1],ao)};
const quad=(a,b,c,d)=>{B.tri(a,b,c);B.tri(a,c,d)};
function turn(F,x,y,P,n,o={}){const R=P.map(([r,h],j)=>{const a=P[Math.max(0,j-1)],b=P[Math.min(P.length-1,j+1)];let nr=b[1]-a[1],nh=a[0]-b[0];const l=Math.hypot(nr,nh)||1;nr/=l;nh/=l;return[...Array(n+1)].map((_,i)=>{const t=(o.a||0)+i*2*PI/n,c=Math.cos(t),s=Math.sin(t),f=F?c*F.nx+s*F.ny:1;return vt(F,x+c*r,y+s*r,h,c*nr,s*nr,nh,(.68+.32*f)*(nh<-.5?.6:1),t*r)})});for(let j=0;j<R.length-1;j++)for(let i=0;i<n;i++)quad(R[j][i],R[j][i+1],R[j+1][i+1],R[j+1][i])}
// fluted shaft: n flutes, each a fillet and a hollow
function flutes(F,x,y,r0,r1,h0,h1,n,sharp){if(sharp){const q=(a,g,h,t)=>{const c=Math.cos(a),s=Math.sin(a),l=1/Math.hypot(1,t),f=F?c*F.nx+s*F.ny:1;return vt(F,x+c*g,y+s*g,h,(c-s*t)*l,(s+c*t)*l,0,(.66+.34*f)*(t?1:.72),a*r0)};for(let i=0;i<n;i++){const A=[0,.5,1].map(t=>(i+t)*2*PI/n),T=[.75,0,-.75],G=[1,.925,1],a=A.map((z,k)=>q(z,r0*G[k],h0,T[k])),b=A.map((z,k)=>q(z,r1*G[k],h1,T[k]));for(const k of[0,1])quad(a[k],a[k+1],b[k+1],b[k])}return}
  const K=n*3,row=(r,h)=>[...Array(K+1)].map((_,i)=>{const k=i%3,a=(i+(k===1?.25:k===2?-.25:0))*2*PI/K,c=Math.cos(a),s=Math.sin(a),g=k?r*.92:r,tl=k===1?.38:k===2?-.38:0,l=1/Math.hypot(1,tl),f=F?c*F.nx+s*F.ny:1;return vt(F,x+c*g,y+s*g,h,(c-s*tl)*l,(s+c*tl)*l,0,(k?.84:1)*(.66+.34*f),i*.05)});const a=row(r0,h0),z=row(r1,h1);for(let i=0;i<K;i++)quad(a[i],a[i+1],z[i+1],z[i])}
// acanthus leaf: three rises, folded down the middle, its tip turned over
function leaf(F,x,y,h,nx,ny,w,H,out){const tx=-ny,ty=nx,R=[[0,0,.8],[.1,.5,1.05],[.42,.92,.8],[1,.78,.3]].map(([o,t,k],i)=>[-1,0,1].map(j=>{const q=o*out+(j?0:w*.16),s=j*w*.5*k,n=i===3?-.3:.35;return vt(F,x+nx*q+tx*s,y+ny*q+ty*s,h+t*H,nx*.8+tx*j*.5,ny*.8+ty*j*.5,n,(j?.8:1)*[.5,.8,1,.75][i])}));for(let i=0;i<3;i++)for(let j=0;j<2;j++)quad(R[i][j],R[i][j+1],R[i+1][j+1],R[i+1][j])}
function scroll(F,x,y,h,nx,ny,w,H,out){const tx=-ny,ty=nx,P=[[0,0],[.45,.72],[.86,.98],[1.1,.84],[1.02,.56],[.8,.66]],R=P.map(([o,t],i)=>{const a=P[Math.max(0,i-1)],b=P[Math.min(5,i+1)];let nd=b[1]-a[1],nz=a[0]-b[0];const l=Math.hypot(nd,nz);nd/=l;nz/=l;return[-1,1].map(e=>vt(F,x+nx*o*out+tx*e*w,y+ny*o*out+ty*e*w,h+t*H,nx*nd,ny*nd,nz,.9))});for(let i=0;i<5;i++)quad(R[i][0],R[i][1],R[i+1][1],R[i+1][0]);
  for(const e of[-1,1]){const c=P.slice(1).map(([o,t])=>vt(F,x+nx*o*out+tx*e*w,y+ny*o*out+ty*e*w,h+t*H,tx*e,ty*e,0,.7)),m=vt(F,x+nx*.9*out+tx*e*w*1.1,y+ny*.9*out+ty*e*w*1.1,h+.76*H,tx*e,ty*e,0,1);for(let i=0;i<4;i++)B.tri(m,c[i],c[i+1])}}
const block=(F,x,y,r,h0,h1,f='flrtb')=>{const t=[F.tx,F.ty],n=[F.nx,F.ny],P=[[-1,1],[1,1],[1,-1],[-1,-1]].map(([a,b])=>[x+(t[0]*a+n[0]*b)*r,y+(t[1]*a+n[1]*b)*r]);for(let i=0;i<4;i++){const a=P[i],b=P[(i+1)%4],m=i===0?n:i===1?t:i===2?[-n[0],-n[1]]:[-t[0],-t[1]],k=[.95,.8,.6,.8][i];quad(vt(F,...a,h0,...m,0,k,0),vt(F,...b,h0,...m,0,k,2*r),vt(F,...b,h1,...m,0,k,2*r),vt(F,...a,h1,...m,0,k,0))}if(f.includes('t'))quad(...P.map(p=>vt(F,...p,h1,0,0,1,1)));if(f.includes('b'))quad(...P.map(p=>vt(F,...p,h0,0,0,-1,.45)))};
// free-standing Corinthian column. r is the radius at the foot
function corinth(F,a,v,r,h0,h1){const[x,y]=W(sg*a,v),cap=r*2.5,rt=r*.85,y0=h0+r*.95,y1=h1-cap,C=B.c,cc=C.map((c,i)=>c*[.93,.915,.88][i]);B.bake=true;
  block(F,x,y,r*1.36,h0,h0+r*.3,'t');turn(F,x,y,low?[[r,h0+r*.3],[rt,y1]]:[[r*.93,h0+r*.3],[r*.90,(h0+h1)/2],[rt*.92,y1]],low?6:10);B.c=cc;turn(F,x,y,[[rt*.97,y1],[rt*1.0,y1+cap*.5],[rt*1.36,y1+cap*.87]],low?6:10);B.c=C;block(F,x,y,rt*1.36,y1+cap*.87,h1,'b');if(low){B.c=cc;for(let i=0;i<8;i++){const t=i*PI/4,c=Math.cos(t),z=Math.sin(t);leaf(F,x+(F.nx*c-F.ny*z)*rt*.95,y+(F.nx*z+F.ny*c)*rt*.95,y1+.04,F.nx*c-F.ny*z,F.nx*z+F.ny*c,rt*.8,cap*(i%2?.8:.55),rt*.5)}B.c=C}
  near(F,F.X(a),()=>{turn(F,x,y,[[r*1.3,h0+r*.3],[r*1.34,h0+r*.42],[r*1.28,h0+r*.52],[r*1.08,h0+r*.6],[r*1.16,h0+r*.74],[r*1.14,h0+r*.84],[r,y0]],12);flutes(F,x,y,r,rt*1.035,y0,(y0+y1)/2,20);flutes(F,x,y,rt*1.035,rt,(y0+y1)/2,y1-.02,20);B.c=cc;capital(F,x,y,rt,y1,h1);B.c=C})}
function capital(F,x,y,rt,h0,h1){const H=h1-h0,fx=F.nx,fy=F.ny,R=a=>{const c=Math.cos(a),s=Math.sin(a);return[fx*c-fy*s,fx*s+fy*c]};turn(F,x,y,[[rt,h0-.03],[rt*1.1,h0-.01],[rt*1.1,h0+.04],[rt,h0+.06]],10);
  for(let i=0;i<8;i++){const[p,q]=R(i*PI/4);leaf(F,x+p*rt*.97,y+q*rt*.97,h0+.04*H,p,q,rt*.78,H*.42,rt*.44);const[m,n]=R((i+.5)*PI/4);leaf(F,x+m*rt*.95,y+n*rt*.95,h0+.08*H,m,n,rt*.72,H*.66,rt*.56)}
  for(let i=0;i<4;i++){const[p,q]=R((i+.5)*PI/2);scroll(F,x+p*rt,y+q*rt,h0+.5*H,p,q,rt*.16,H*.4,rt*.84);const[m,n]=R(i*PI/2);leaf(F,x+m*rt*1.12,y+n*rt*1.12,h0+.62*H,m,n,rt*.4,H*.34,rt*.42)}
  // abacus with hollow sides
  const P=[];for(let k=0;k<4;k++){const[nx,ny]=R(k*PI/2);for(const t of[-.88,0,.88]){const q=rt*1.5*(1-.16*(1-t*t));P.push([x+nx*q-ny*rt*1.5*t,y+ny*q+nx*rt*1.5*t])}}const n=P.length,a=h0+.87*H;for(let i=0;i<n;i++){const p=P[i],q=P[(i+1)%n],l=Math.hypot(q[0]-p[0],q[1]-p[1]),nx=(q[1]-p[1])/l,ny=-(q[0]-p[0])/l;quad(vt(F,...p,a,nx,ny,0,.8),vt(F,...q,a,nx,ny,0,.8),vt(F,...q,h1,nx,ny,0,1),vt(F,...p,h1,nx,ny,0,1));B.tri(vt(F,x,y,a,0,0,-1,.4),vt(F,...p,a,0,0,-1,.5),vt(F,...q,a,0,0,-1,.5))}}
// mouldings round a pier that stands from d out to D: front and both returns
function ringbox(F,p,q,d,D,pr){for(let i=0;i<pr.length-1;i++){const[o0,h0]=pr[i],[o1,h1]=pr[i+1],l=Math.hypot(h1-h0,o0-o1)||1,nd=(h1-h0)/l,nh=(o0-o1)/l,k=nh<-.3?.6:1;B.q(F,[p-o0,h0,D+o0],[q+o0,h0,D+o0],[q+o1,h1,D+o1],[p-o1,h1,D+o1],[0,nh,nd],'f',[k,k,1,1]);for(const e of[-1,1]){const s=e<0?p:q;B.q(F,[s+e*o0,h0,d],[s+e*o0,h0,D+o0],[s+e*o1,h1,D+o1],[s+e*o1,h1,d],[e*nd,nh,0],'s',[k*.7,k*.9,.95,.75])}}}
// square pier against the wall, w wide and standing x proud; fl = number of flutes
function pier(F,a,w,h0,h1,d,x,fl=0,capk=1.12){const s=F.X(a),p=s-w/2,q=s+w/2,cap=w*capk,y=h1-cap,C=B.c,cc=C.map((c,i)=>c*[.93,.915,.88][i]),D=d+x;B.box(F,p-.1,q+.1,h0,h0+.26,d,D+.1,'flrt');
  const g=fl&&!low;B.box(F,p,q,h0+.2,g?h0+.75:y,d,D,'flr');if(g){B.box(F,p,q,h0+.75,y,d,D,'lr');near(F,s,()=>{const e=w/fl,Y=y-.12;B.panel(F,p,q,Y,y,D);for(let i=0;i<fl;i++){const a0=p+i*e,c=a0+e/2,k=e*.37;B.panel(F,a0,c-k,h0+.75,Y,D);B.panel(F,c+k,a0+e,h0+.75,Y,D);B.q(F,[c-k,h0+.75,D],[c,h0+.75,D-k*.75],[c,Y,D-k*.75],[c-k,Y,D],[.6,0,.8],'f',[.95,.6,.6,.95]);B.q(F,[c,h0+.75,D-k*.75],[c+k,h0+.75,D],[c+k,Y,D],[c,Y,D-k*.75],[-.6,0,.8],'f',[.6,.95,.95,.6])}});
    {const b=B.bake,M=B.M,sk=B.kind;B.panel(F,p+.02,q-.02,h0+.75,y,D-w/fl*.3)}}
  if(!low)near(F,s,()=>ringbox(F,p,q,d,D,[[.1,h0+.26],[.11,h0+.33],[.03,h0+.42],[.06,h0+.5],[0,h0+.58]]));
  B.c=cc;{const o=w*.15;ringbox(F,p,q,d,D,low?[[0,y],[o,h1-.1],[o,h1]]:[[0,y-.03],[.03,y-.02],[.03,y+.03],[0,y+.05],[.01,y+cap*.5],[o*.8,y+cap*.84],[o,y+cap*.86],[o,h1]])}if(!low){
    near(F,s,()=>{const L=(c,dd,nx,nd,lw,H,o,z=.02)=>{const k=F.at(c,dd),n=[F.nx*nd+F.tx*nx,F.ny*nd+F.ty*nx];leaf(F,k[0],k[1],y+z*cap,n[0],n[1],lw,H,o)};for(const e of[-.36,0,.36])L(s+e*w,D,0,1,w*.34,cap*.42,w*.17);for(const e of[-.18,.18])L(s+e*w,D,0,1,w*.33,cap*.68,w*.22);if(x>.3)for(const e of[-1,1])for(const z of[.3,.75])L(s+e*w/2,d+x*z,e,0,w*.32,cap*.5,w*.17);else for(const e of[-1,1])L(s+e*w/2,d+x*.5,e,0,x*.8,cap*.5,w*.15);L(s,D+.05,0,1,w*.16,cap*.3,w*.16,.6);
      const k=Math.SQRT1_2;for(const e of[-1,1]){const t=F.at(s+e*w*.44,D-.06);scroll(F,t[0],t[1],y+.48*cap,(F.nx+F.tx*e)*k,(F.ny+F.ty*e)*k,w*.05,cap*.4,w*.34)}})}B.c=C}
// ---- running mouldings
const arch3=(y,d=0,h=.62)=>[[d,y],[d,y+h*.24],[d+.03,y+h*.25],[d+.03,y+h*.52],[d+.06,y+h*.53],[d+.06,y+h*.8],[d+.13,y+h*.86],[d+.13,y+h],[d,y+h]];
// the main entablature at the foot of the attic: three-fascia architrave, plain frieze, cornice on modillions
function entab(F,a,b,d,m0,m1,o={}){const y=CB,pr=low?[[d,y],[d+.1,y+.62],[d,y+.64],[d,y+1.3],[d+.7,y+1.72],[d+.78,E1],[d-.4,E1+.03]]:[...arch3(y,d),[d,y+1.18],[d+.07,y+1.22],[d+.1,y+1.34],[d+.16,y+1.36],[d+.16,y+1.6],[d+.66,y+1.61],[d+.66,y+1.78],[d+.72,y+1.84],[d+.8,E1-.03],[d+.8,E1],[d-.45,E1+.04]];
  const p=F.X(a),q=F.X(b);(p<q)?B.mould(F,p,q,o.cor?pr.slice(low?3:9):pr,{m0,m1}):B.mould(F,q,p,o.cor?pr.slice(low?3:9):pr,{m0:m1,m1:m0});mod(F,a,b,d+.16,d+.58,y+1.39,y+1.6,PT/9,.2)}
function mod(F,a,b,d0,d1,y0,y1,p,w,f='flrb'){const[s,t]=so(F,a,b);near(F,(s+t)/2,()=>{const n=Math.max(1,Math.round((t-s)/p)),e=(t-s)/n;for(let i=0;i<n;i++){const c=s+(i+.5)*e;B.box(F,c-w/2,c+w/2,y0,y1,d0,d1,f,.9)}})}
// the cornice at the head of attic and pavilion
function topc(F,a,b,y,d,m0,m1,k=.55,o={}){const h=.75,pr=low?[[d,y-h],[d+.06,y-h*.55],[d+k,y-h*.28],[d+k+.05,y],[d-.5,y+.03]]:[[d,y-h],[d+.05,y-h+.03],[d+.05,y-h*.62],[d+.12,y-h*.55],[d+.12,y-h*.32],[d+k*.8,y-h*.31],[d+k*.8,y-h*.14],[d+k,y-.03],[d+k,y],[d-.5,y+.04]],p=F.X(a),q=F.X(b);p<q?B.mould(F,p,q,pr,{m0,m1}):B.mould(F,q,p,pr,{m0:m1,m1:m0});mod(F,a,b,d+.1,d+.26,y-h*.52,y-h*.34,o.dp||.34,.19,'flr')}
const strg=(F,a,b,y,d,h=.16,x=.09,m0=0,m1=0)=>mould(F,a,b,[[d,y],[d+x,y+h*.3],[d+x,y+h],[d,y+h*1.3]],m0,m1);
// a level or sloping sheet between four points [a,v,h]
function sheet(P,n){const q=P.map(p=>W(sg*p[0],p[1])),A=[q[1][0]-q[0][0],q[1][1]-q[0][1],P[1][2]-P[0][2]],C=[q[2][0]-q[0][0],q[2][1]-q[0][1],P[2][2]-P[0][2]];let m=[A[1]*C[2]-A[2]*C[1],A[2]*C[0]-A[0]*C[2],A[0]*C[1]-A[1]*C[0]];const l=Math.hypot(...m)||1;m=m.map(z=>z/l);const w=n?[T[0]*sg*n[0]+N[0]*n[1],T[1]*sg*n[0]+N[1]*n[1],n[2]]:[0,0,1];if(m[0]*w[0]+m[1]*w[1]+m[2]*w[2]<0)m=m.map(z=>-z);
  const i=P.map((p,k)=>B.v(q[k][0],q[k][1],p[2],...m,p[0]*UVK,Math.abs(m[2])>.7?p[1]*UVK:p[2]*1.2,S1,S1,1));B.tri(i[0],i[1],i[2]);if(i.length>3)B.tri(i[0],i[2],i[3])}
// a box in plan, for stacks and blocks; f names the faces S N I O t
function solid(a0,a1,v0,v1,h0,h1,f='SNIOt'){const q={S:[[a0,v1],[a1,v1],[0,1,0]],N:[[a0,v0],[a1,v0],[0,-1,0]],I:[[a0,v0],[a0,v1],[-1,0,0]],O:[[a1,v0],[a1,v1],[1,0,0]]};for(const k of f)if(k==='t')sheet([[a0,v0,h1],[a1,v0,h1],[a1,v1,h1],[a0,v1,h1]]);else{const[p,r,n]=q[k];sheet([[...p,h0],[...r,h0],[...r,h1],[...p,h1]],n)}}
// ==== the site: what gives way, and where one walks
const ROOM=17.6,FAR=31.1,XE=[149.25,143.3],ENDW=177.4,NV=-10;
const GL=11.93,RW=7.6,RW2=5.82;
function level(u,v){const a=Math.abs(u),e=u>0;if(v<NV||v>46.05)return null;if(e&&u>11.1&&v>-1.1&&v<31.4&&(a<ROOM?v<4:a<(v>1.65?19.9:18.4)))return GL;if(!e&&a>ROOM&&a<19.9&&v>1.65&&v<31.4)return GL;if(a<ROOM)return null;
  if(v>31.4){if(a<FAR)return null;if(a<XE[e?0:1])return TR;return !e&&a<ENDW?11:null}
  if(a<23.2)return v<31.4?G:null;if(a<49.2)return v<(e?-2.7:-1.2)?G:CF;if(e)return a<Q2+.2?(v<(a>125.6?2.7:7.3)?11.5:CF):a<XE[0]?11.3:null;return a<161?(v<(a>111.3?-3.3:a>72.3?RW2:RW)?11.5:CF):null}
export function deck(x,y){return level(...inv(x,y))}
// the survey's ground is opened along straight lines under the houses and terraces
function cut(M,boxes){const V=Array.from(M.g.v),I=M.g.i,o=[];let Q=[];for(let i=0;i<I.length;i+=3)Q.push([0,1,2].map(k=>{const q=I[i+k];return[...inv(V[q*3]/100,V[q*3+1]/100),V[q*3+2],q]}));
  const add=p=>{if(p[3]>=0)return p[3];const q=W(p[0],p[1]);V.push(Math.round(q[0]*100),Math.round(q[1]*100),p[2]);return p[3]=V.length/3-1};
  for(const[u0,u1,v0,v1]of boxes){const E=[[-1,0,-u0],[1,0,u1],[0,-1,-v0],[0,1,v1]],K=[];for(const t of Q){if(Math.max(...t.map(p=>p[0]))<=u0||Math.min(...t.map(p=>p[0]))>=u1||Math.max(...t.map(p=>p[1]))<=v0||Math.min(...t.map(p=>p[1]))>=v1){K.push(t);continue}
      let P=t;const out=[];for(const[a,b,c]of E){const f=p=>p[0]*a+p[1]*b-c,A=[],O=[];P.forEach((p,i)=>{const q=P[(i+1)%P.length],d=f(p),e=f(q);(d<=0?A:O).push(p);if((d<0&&e>0)||(d>0&&e<0)){const k=d/(d-e),m=[p[0]+(q[0]-p[0])*k,p[1]+(q[1]-p[1])*k,p[2]+((q[2]-p[2])*k||0),-1];A.push(m);O.push(m)}});if(O.length>2)out.push(O);P=A;if(P.length<3)break}
      if(P.length<3){K.push(t);continue}for(const q of out)for(let i=1;i<q.length-1;i++)K.push([q[0],q[i],q[i+1]])}Q=K}
  for(const t of Q)o.push(add(t[0]),add(t[1]),add(t[2]));M.g={...M.g,v:V,i:o}}
export function plan(c){const{D:M,inst}=c,MINE=c.D.hf?[1646]:[28370,28412];for(const b of M.b)if(MINE.includes(b.i)||MINE.includes(b.o))b.hero='carlton';
  const on=p=>{const[u,v]=inv(p[0],p[1]);return level(u,v)!==null&&!(Math.abs(u)<23&&v<-3)};
  const t=[],h=[];M.pt?.tree?.forEach((q,i)=>{if(on(q))return;t.push(q);h.push(M.th[i])});if(M.pt?.tree){M.pt.tree=t;M.th=h}
  for(const k in inst)if(Array.isArray(inst[k])&&k!=='tree')inst[k]=inst[k].filter(q=>!on(q));
  for(const k of['street_lamp','bench','bollard'])if(M.pt?.[k])M.pt[k]=M.pt[k].filter(q=>!on(q));
  // walls and railings of the survey that run where the podium and its western arm are drawn
  if(M.fence)M.fence=M.fence.filter(f=>{const q=f[1].map(p=>inv(...p));return!q.every(([u,v])=>Math.abs(u)>9&&Math.abs(u)<182&&v>-8&&v<47.5)});
  const near=M.g?.v&&M.b.some(b=>b.hero==='carlton')||c.guest;if(near&&M.g?.i)cut(M,[[11.1,ROOM,-1.1,4],[ROOM,XE[0],NV,31.4],[FAR,XE[0],31.4,46.02],[-161,-ROOM,NV,31.4],[-XE[1],-FAR,31.4,46.02],[-ENDW,-XE[1],30.5,45.7]])}
// ==== the podium on the Mall
const PL=45.25,PE=46.0,YF=10.62,KS=[31.1,34.47,37.84,41.2];
function podium(){const east=sg>0,X=XE[east?0:1],C=[...KS];const wide=122.35;for(let n=1;n<(east?29:27);n++)C.push(n===22?wide:41.2+3.69*n+(n>22?(n-22)*.07:0));const pierA=east?[147.3,X]:[141.45,X];
  const E=wall('S',PE,FAR,X,1,5.8,12.4),F=wall('S',PL,FAR,X,1,5.8,11.4),gh=a=>ctx.GH(...W(sg*a,47.5));
  // back wall and its windows, one to a bay
  sel(90,PE);st();const mid=[],all=[...C,pierA[0]-.55];for(let i=0;i<all.length-1;i++){const a=all[i]+(all[i]===wide?.95:0),b=all[i+1]-(all[i+1]===wide?.95:0);mid.push([(a+b)/2,i])}
  const O=mid.map(([x,i])=>{const tall=east?x<48.6&&i>0:x<62,dr=east&&(Math.abs(x-65.2)<1.9||Math.abs(x-98.5)<1.9);return{x,w:.9,y0:dr?gh(x)+.25:tall?7.75:8.62,y1:10.15,ar:.36,ty:dr?0:10,c:dr?[120,70,38]:DARK,dp:.32,tall,dr}});
  const[lo]=[5.9];for(let i=0;i<O.length;i+=4){const q=O.slice(i,i+4),a=i?(O[i-1].x+O[i].x)/2:FAR,b=i+4<O.length?(O[i+3].x+O[i+4].x)/2:X;sel((a+b)/2,PE);st();
    if(low)band(F,a,b,lo,YF,q);else band(F,a,b,lo,YF,q)}
  for(const o of O){sel(o.x,PE);st();if(!o.dr){box(F,o.x-1.05,o.x+1.05,o.y0-.2,o.y0,0,.12,'flrtb');if(!o.tall)worm(F,F.X(o.x),.86,gh(o.x)+.55,gh(o.x)+1.55)}
    if(!low&&!o.dr)near(F,F.X(o.x),()=>{set(MAT.PLAIN,IRON,false);const s=F.X(o.x);for(let i=0;i<7;i++)B.box(F,s-.84+i*.28-.011,s-.84+i*.28+.011,o.y0,10.05-(i===0||i===6?.22:i===1||i===5?.1:0),-.12,-.095,'fl');for(let y=o.y0+.35;y<9.7;y+=.62)B.box(F,s-.9,s+.9,y,y+.04,-.11,-.085,'ft')})}
  // plinth course, soffit, fascia, cornice and rail
  for(let a=FAR;a<X-.1;a+=20){const b=Math.min(X,a+20);sel((a+b)/2,PE);st();box(F,a,b,lo,gh((a+b)/2)+.34,0,.1,'ft');const[s,t]=so(E,a,b);B.q(E,[s,YF,PL-PE],[t,YF,PL-PE],[t,YF,0],[s,YF,0],[0,-1,0],'t',[.4,.4,.7,.7]);
    mould(E,a,b,[[0,YF],[0,11.1],[.04,11.12],[.05,11.17],[.14,11.24],[.14,11.3],[.02,11.33],[-.02,11.33]],0,0);
    const H=[...C.filter(c=>c>=a-.5&&c<b+.5&&c!==wide).map(c=>[c-.48,c+.48]),...(wide>a&&wide<b?[[wide-1.65,wide+1.65]]:[]),...(b===X?[[east?pierA[0]-.1:137.9,X]]:[])].map(q=>so(E,...q)).sort((p,q)=>p[0]-q[0]).map(([p,q])=>[Math.max(p,s),Math.min(q,t)]).filter(q=>q[1]-q[0]>.03);rail(E,s,t,11.3,RAIL,-.42,-.02,H,{p:.12,c:.15,k:.25,r:.112,two:1})}
  for(const c of C){sel(c,PE);st();const g=gh(c);if(c===wide){block3(E,c,1.65,g,east);continue}doric(E,c,45.5,.56,g-.35,g+.13)}
  block3(E,(pierA[0]+X)/2,(X-pierA[0])/2,gh(X),0);
  // the ends of the podium
  sel(X,40);st();const Z=wall('O',X,east?31.3:30.5,PE,1,5.8,12.4);box(Z,east?31.3:30.5,PE,5.5,11.3,-.1,0,'f');const[s,t]=so(Z,east?31.3:30.5,PE);rail(Z,s,t,11.3,RAIL,-.42,-.02,[[s,s+1],[t-1,t]].concat(t-s>8?[[(s+t)/2-.5,(s+t)/2+.5]]:[]).sort((p,q)=>p[0]-q[0]),{p:.12,c:.17,k:.29,r:.105});
  const I=wall('I',FAR,45.2,PE,0);box(I,45.2,PE,10.3,11.3,-.1,0,'f');box(I,45.55,PE,11.3,RAIL,-.1,0,'f');
  // terrace paving
  set(MAT.YORK,TILE);UVK=1.9;for(let a=FAR;a<X-.1;a+=20)sheet([[a,31,TR],[Math.min(X,a+20),31,TR],[Math.min(X,a+20),45.7,TR],[a,45.7,TR]]);UVK=1;set(MAT.STUCCO,CR2);sheet([[FAR,31.4,10.3],[FAR,45.9,10.3],[FAR,45.9,TR],[FAR,31.4,TR]],[-1,0,0]);
  ctx.colliders.push(['w',...W(sg*FAR,45.8),...W(sg*X,45.8)],['w',...W(sg*X,31),...W(sg*X,45.8)])}
// squared pier in courses where the podium breaks
function block3(E,a,w,g){const[p,q]=so(E,a-w,a+w);B.box(E,p,q,g-.4,g+.25,-.8,.05,'flrt');const n=5,h=(YF-g-.25)/n;for(let i=0;i<n;i++){const y=g+.25+i*h;B.box(E,p,q,y+(i?.05:0),y+h,-.8,0,'flr');if(i&&!low)B.box(E,p+.03,q-.03,y,y+.05,-.8,-.05,'flr',.6)}}
// Greek Doric, squat and sharp: the podium's iron columns
function doric(F,a,v,r,g,base){const[x,y]=W(sg*a,v),rt=r*.8,t=10.06;block(F,x,y,.68,g,base,'t');B.bake=true;if(low)turn(F,x,y,[[r,base],[rt,t],[rt*1.42,t+.26]],6);else{turn(F,x,y,[[r*.92,base],[rt*.92,t]],8);turn(F,x,y,[[rt*1.0,t-.03],[rt*1.03,t+.02],[rt*1.1,t+.08],[rt*1.36,t+.2],[rt*1.4,t+.25]],14)}block(F,x,y,.6,t+.25,YF,'b');
  near(F,F.X(a),()=>flutes(F,x,y,r,rt,base,t,16,1))}
// vermiculated panel under the shorter windows
function worm(F,s,w,y0,y1){const C=B.c;if(low){B.c=[196,182,156];B.panel(F,s-w,s+w,y0,y1,.04);B.c=C;return}B.c=[176,160,132];B.box(F,s-w,s+w,y0,y1,0,.03,'flrt');B.c=C;near(F,s,()=>{const n=10,m=Math.round((y1-y0)/.17),H=(i,j)=>{const t=Math.sin(i*12.9+j*78.2+s*3.7)*43758.5;return t-Math.floor(t)};for(let i=0;i<n;i++)for(let j=0;j<m;j++){const a=Math.floor(H(i,j)*4)*PI/4+(H(j,i)-.5)*.7,c=Math.cos(a),q=Math.sin(a),x=s-w+2*w*(i+.5)/n,y=y0+(y1-y0)*(j+.5)/m,l=.125,k=.05,P=(u,v,d)=>[Math.min(s+w,Math.max(s-w,x+c*u-q*v)),Math.min(y1,Math.max(y0,y+q*u+c*v)),d],e=P(-l,0,.065),f=P(l,0,.065),g=P(0,k*1.5,.03),h=P(0,-k*1.5,.03),z=P(0,0,.085);
  B.q(F,e,h,f,z,[q*.6,-c*.6,.75],'f',[.9,.5,.9,1]);B.q(F,f,g,e,z,[-q*.6,c*.6,.75],'f',[.9,.5,.9,1])}})}
// the house's own plinth on the terrace: a moulded wall with a low rail on top and a walk behind it
function plinth(){const S=[[23.4,48.0,35.2,1],[48.0,121.9,34.6,0],[121.9,sg>0?149.2:148,35.2,1]];
  for(const[a,b,v,k]of S){const F=wall('S',v,a,b,1,10.6,14);for(let p=a;p<b-.1;){const q=b-p<34?b:p+24.6;sel((p+q)/2,v);st();const[s,t]=so(F,p,q);
      mould(F,p,q,[[.1,a<50?10.35:TR-.3],[.1,TR+.28],[.13,TR+.3],[.10,TR+.37],[.02,TR+.42],[0,TR+.44],[0,TR+1.18],[.03,TR+1.2],[.07,TR+1.3],[.02,TR+1.34],[0,TR+1.36],[0,PF],[-.05,PF]]);
      const H=(k?mids(a<50?PI1:PI2).concat(a<50?[23.9,47.5]:[122.4,b-.5]):Array.from({length:20},(_,j)=>C0+j*PT)).filter(c=>c>p-.4&&c<q+.4).map(c=>k?[c-.3,c+.3]:[c-.45,c+.45]).map(r=>so(F,...r)).sort((m,n)=>m[0]-n[0]).map(([m,n])=>[Math.max(m,s),Math.min(n,t)]).filter(r=>r[1]>r[0]);
      rail(F,s,t,PF,13.42,-.34,-.02,H,{p:.07,c:.1,k:.34,r:.095});p=q}
    set(MAT.YORK,[168,160,146]);sel((a+b)/2,v);for(let p=a;p<b-.1;p+=20)sheet([[p,CW-.1,PF],[Math.min(b,p+20),CW-.1,PF],[Math.min(b,p+20),v-.05,PF],[p,v-.05,PF]]);
    if(k){st();for(const[f,c]of a<50?[['I',a],['O',b]]:[['I',a],['O',b]]){const inner=f==='I'&&a<50||f==='O'&&a>50,v0=inner?31.2:34.6,G1=wall(f,c,v0,v,0);mould(G1,v0,v,[[.1,a<50?10.35:TR-.3],[.1,TR+.3],[0,TR+.44],[0,TR+1.2],[.06,TR+1.3],[0,TR+1.36],[0,PF]],0,0);const[s,t]=so(G1,v0,v);rail(G1,s,t,PF,13.42,-.34,-.02,[[s,s+.1],[t-.5,t]].sort((x,y)=>x[0]-y[0]),{p:.07,c:.1,k:.3,r:.085})}}
    set(MAT.ASHLAR,STONE);for(let p=a;p<b-.1;p+=25){const q=Math.min(b,p+25);sel((p+q)/2,v);box(F,p,q,TR-.2,TR+.1,0,.26,'ftlr')}ctx.colliders.push(['w',...W(sg*a,v),...W(sg*b,v)])}}
// ==== the long colonnade: twenty columns and the walls behind them
const KA=[...Array(21)].map((_,k)=>A0+k*PT),KC=[...Array(20)].map((_,j)=>C0+j*PT);
function colonnade(){const F=wall('S',CW,P1,Q0),E=wall('S',32.0,P0,Q1,1,22.5,26.6),n=3;
  for(let g=0;g<7;g++){const K=KA.slice(g*3,g*3+3),a=g?KA[g*3]-PT/2:P1,b=g<6?KA[g*3+2]+PT/2:Q0;sel((a+b)/2,31);st();
    band(F,a,b,PF,18.6,K.map(x=>({x,w:.62,y0:13.3,y1:16.75,ty:3})));band(F,a,b,18.6,CB,K.map(x=>({x,w:.62,y0:19.25,y1:22.2})));
    for(const x of K){dress(F,{x,w:.62,y0:13.3,y1:16.75},'hood');if(!low)near(F,F.X(x),()=>{B.c=SASH;const s=F.X(x);B.box(F,s-.05,s+.05,13.3,16.75,-.24,-.19,'flr');B.box(F,s-.62,s+.62,14.35,14.39,-.24,-.2,'f');st()});dress(F,{x,w:.62,y0:19.25,y1:22.2},'hood');balcony(F,x,1.38,18.5,19.62,1.12);sel(x,31);if(!low)box(F,x-.75,x+.75,PF,13.3,0,.5,'flrt')}
    const[s,t]=so(F,a,b);mould(F,a,b,[[0,19.2],[.05,19.22],[.05,19.36],[0,19.4]]);B.q(F,[s,CB,0],[t,CB,0],[t,CB,32.0-CW],[s,CB,32.0-CW],[0,-1,0],'t',[.55,.55,.7,.7]);
    attic(F,a,b,K,g)}
  for(const a of KC){sel(a,CV);st();B.bake=true;const[x,y]=W(sg*a,CV);block(E,x,y,.66,PF,CF,'t');corinth(E,a,CV,.46,CF,CB);ctx.colliders.push([x,y,.6])}
  // entablature right along the front, pavilions and all
  const cuts=[P0,P1,64.2,83.4,102.6,Q0,Q1];for(let i=0;i<6;i++){sel((cuts[i]+cuts[i+1])/2,32);st();entab(E,cuts[i],cuts[i+1],0,i?0:1,i<5?0:1)}
  for(let i=1;i<5;i++){sel((cuts[i]+cuts[i+1])/2,31);set(MAT.LEAD,LD);sheet([[cuts[i],CW,E1+.06],[cuts[i+1],CW,E1+.06],[cuts[i+1],32.3,E1+.04],[cuts[i],32.3,E1+.04]])}}
// attic over the colonnade: a low rail under each window, hoods, and the cornice the slates start from
function attic(F,a,b,K,g){band(F,a,b,E1,29.6,K.map(x=>({x,w:.66,y0:26.95,y1:28.5})));for(const x of K)dress(F,{x,w:.66,y0:26.95,y1:28.5},'hood');topc(F,a,b,ATC,0,0,0,.42);
  const E=wall('S',32.15,a,b,0),[s,t]=so(E,a,b),H=[a,...K.slice(1).map((x,i)=>(x+K[i])/2),b].map((c,i,q)=>so(E,Math.max(a,c-.62),Math.min(b,c+.62))).sort((p,q)=>p[0]-q[0]);rail(E,s,t,E1,25.86,-.36,-.06,H,{p:.12,c:.15,k:.22,r:.085})}
// ==== the raised ends
const W0={y0:13.85,y1:16.15},W1={y0:F1,y1:22.35},WS={y0:19.25,y1:22.3},W2A={y0:26.15,y1:28.45},W3A={y0:30.2,y1:31.5};
function pavilion(Q){const inner=Q<50,P=inner?PI1:PI2,a=inner?P0:Q0,b=inner?P1:Q1,M=mids(P),F=wall('S',PV,a,b),mid=(a+b)/2;sel(mid,31);st();
  band(F,a,b,PF,18.3,M.map(x=>({x,w:.6,y0:13.5,y1:16.15,fw:1.3})));band(F,a,b,18.3,CB+.1,M.map(x=>({x,w:.6,...WS})));
  for(const x of M){dress(F,{x,w:.6,y0:13.5,y1:16.15},'ped');dress(F,{x,w:.6,...WS},'hood');balcony(F,x,1.3,18.5,19.62,.95)}
  {const[s,t]=so(F,a,b);B.q(F,[s,CB,0],[t,CB,0],[t,CB,.82],[s,CB,.82],[0,-1,0],'t',[.5,.5,.7,.7])}
  for(const p of P){box(F,p-.62,p+.62,PF,CF,0,.95,'flrt');pier(F,p,.94,CF,CB,0,.72,7)}
  // attic order, plain pilasters with small leafy capitals
  const d=.0;{const[s,t]=so(F,a,b);B.panel(F,s,t,E1,26.15,d);rail(F,s,t,E1,25.86,.5,.8,[a,...P.slice(1,-1),b].map((c,i,q)=>so(F,Math.max(a,c-.72),Math.min(b,c+.72))).sort((p,q)=>p[0]-q[0]),{p:.12,c:.15,k:.22,r:.085});for(const[f,c]of[['I',a],['O',b]]){const R=wall(f,c,PV,PV+.8,0);box(R,PV,PV+.8,E1,25.86,-.3,0,'f')}}
  band(F,a,b,26.15,29.5,M.map(x=>({x,w:.67,...W2A})),d);for(const x of M)dress(F,{x,w:.67,...W2A},'hood',d);
  const west=sg<0&&!inner;band(F,a,b,29.5,32.6,M.map((x,i)=>west&&(i===0||i===4)?{x,w:.55,y0:30.15,y1:31.25,ar:.55,ty:10}:{x,w:.66,y0:30.25,y1:31.1,ty:west?0:3}),d);
  for(const x of M){strg(F,x-1.25,x+1.25,29.42,d,.12,.07);if(!low)near(F,F.X(x),()=>{const q=F.X(x);for(const e of[-1,1])B.box(F,q+e*1.08-.1,q+e*1.08+.1,30.1,31.35,d,d+.05,'flrtb');if(!west){B.c=WH;ring(F,q,30.675,.44,.27,.035,-.19);for(const e of[-1,1]){B.box(F,q+e*.55-.11,q+e*.55+.11,30.66,30.69,-.2,-.17,'f')}B.box(F,q-.018,q+.018,30.25,31.1,-.2,-.17,'f');B.c=CR}else B.box(F,q-.86,q+.86,31.3,31.42,d,d+.06,'fb')})}
  for(const p of P)pier(F,p,.84,26.15,32.5,0,.42,0,.82);
  box(F,a,b,32.45,32.62,0,.46,'fb');topc(F,a,b,TOP,.4,1,inner?1:1,.55);
  // the side that looks along the colonnade's attic
  const R=wall(inner?'O':'I',inner?b:a,CW,PV);sel(inner?b:a,30);st();box(R,CW,PV,PF,CB,-.1,0,'f');box(R,CW-.1,PV,E1,TOP-.6,-.1,0,'f');strg(R,CW,PV,29.42,0,.12,.07);topc(R,20,PV+.4,TOP,0,0,1,.55);box(R,20,CW,29,TOP-.6,-.1,0,'f');
  if(inner){const I=wall('I',P0,PV,32.0,0);box(I,PV,32.0,CB+.02,TOP-.6,-.05,0,'f')}else{const I=wall('O',Q1,29.9,32.0,0);sel(Q1,31);box(I,29.9,32.0,PF-1.7,TOP-.6,-.05,0,'f')}}
const WD={y0:12.1,y1:15.9};
// drafted masonry: level joints, and upright ones too where k is 2; flat arches over the openings
function courses(F,a,b,h0,h1,O,k){if(low)return;const[s,t]=so(F,a,b);near(F,(s+t)/2,()=>{const C=B.c,M=B.m;B.m=MAT.PLAIN;B.c=[150,136,112];const L=O.map(o=>({...o,s:F.X(o.x)})).sort((p,q)=>p.s-q.s),n=Math.round((h1-h0)/.44),H=(h1-h0)/n,ln=(x0,y0,x1,y1)=>{const l=Math.hypot(x1-x0,y1-y0),p=-(y1-y0)/l*.011,q=(x1-x0)/l*.011;B.q(F,[x0-p,y0-q,.006],[x1-p,y1-q,.006],[x1+p,y1+q,.006],[x0+p,y0+q,.006],[0,0,1])};
    for(let i=1;i<=n;i++){const y=h0+i*H,cut=L.filter(o=>y>o.y0-.05&&y<o.y1+.9),e=o=>y>o.y1?o.w+.12+(y-o.y1)*.35:o.w+.02;let x=s;for(const o of cut){if(o.s-e(o)>x+.05)ln(x,y,o.s-e(o),y);x=o.s+e(o)}if(t>x+.05)ln(x,y,t,y);if(k===2&&i>1){const m=Math.round((t-s)/.95);for(let j=0;j<m;j++){const c=s+(j+(i%2?.25:.75))*(t-s)/m;if(!cut.some(o=>Math.abs(c-o.s)<e(o)+.08))ln(c,y-H,c,y)}}}
    for(const o of L)for(let j=-3;j<=3;j++){const u=j/3*o.w;ln(o.s+u,o.y1+.02,o.s+u*1.45,o.y1+.88)}B.c=C;B.m=M})}
// three lights under a low curved head
function venet(F,x,w,y0,ym,y1,dp=.24){const s=F.X(x),o=B.c;B.c=WH;for(const e of[-.36,.36])B.box(F,s+e*w-.09,s+e*w+.09,y0,ym,-dp,-dp+.1,'flr');B.box(F,s-w,s+w,ym-.07,ym+.07,-dp,-dp+.1,'fb');B.c=o;const A=arc(s,w,y1-.8,.8,low?4:8);for(let i=0;i<A.length-1;i++)B.q(F,[A[i][0],ym+.05,-dp+.05],[A[i+1][0],ym+.05,-dp+.05],[A[i+1][0],A[i+1][1],-dp+.05],[A[i][0],A[i][1],-dp+.05],[0,0,1],'f',.85);if(!low)near(F,s,()=>{ring(F,s,(ym+y1)/2+.04,.17,.27,.03,-dp+.07);const Q=arc(s,w+.16,y1-.72,.86,8);for(let i=0;i<8;i++)B.q(F,[Q[i][0],Q[i][1]-.05,.03],[Q[i+1][0],Q[i+1][1]-.05,.03],[Q[i+1][0],Q[i+1][1]+.04,.03],[Q[i][0],Q[i][1]+.04,.03],[0,0,1])})}
// a round boss of a Doric frieze: raised rim, hollow, and a button in the middle
const boss=(F,s,h,r)=>{const n=12,P=[[1,0],[.92,.06],[.72,.06],[.6,.015],[.32,.015],[.2,.05],[0,.06]];for(let j=0;j<6;j++)for(let i=0;i<n;i++){const a=i*2*PI/n,b=(i+1)*2*PI/n,[p,d]=P[j],[q,e]=P[j+1],m=(a+b)/2,k=(d-e)/((p-q)||1)/r*-1,o=(t,z,y)=>[s+Math.cos(t)*z*r,h+Math.sin(t)*z*r,y];B.q(F,o(a,p,d),o(b,p,d),o(b,q,e),o(a,q,e),[Math.cos(m)*-k,Math.sin(m)*-k,1],'f',j===3||j===2?.72:1)}};
const ring=(F,s,h,rx,ry,w,d)=>{const n=16;for(let i=0;i<n;i++){const a=i*2*PI/n,b=(i+1)*2*PI/n,p=(t,k)=>[s+Math.cos(t)*(rx+k),h+Math.sin(t)*(ry+k),d];B.q(F,p(a,-w),p(b,-w),p(b,w),p(a,w),[0,0,1])}};
// a side or street wall of the plain kind: rows of windows between string courses. o.g: pedimented ground windows, o.at: small attic lights, o.top
function plain(face,c,a,b,X,o={}){const top=o.top??TOP,h0=o.h0??11.3,F=wall(face,c,a,b,1,10.6,33.9),w=.56,m=(a+b)/2;if(face==='S'||face==='N')sel(m,c);else sel(c,m);st();const m0=o.m0??1,m1=o.m1??1,out=o.out??.0,A=a-(m0>0?out:0),Z=b+(m1>0?out:0);
  const gw=o.gx||X;band(F,a,b,h0,18.5,gw.map(x=>o.doors?.includes(x)?{x,w:.75,...WD,ty:6,c:DARK,dp:.7}:({x,w:o.gw||w,...W0})).concat(o.holes||[]));if(!o.rust)for(const x of gw)dress(F,{x,w,...W0},o.g??'ped');
  band(F,a,b,18.5,E1-.9,(o.fx||X).map(x=>({x,w,...W1})));for(const x of o.fx||X)dress(F,{x,w,...W1},o.f??'hood');if(o.rust)courses(F,a,b,h0,18.45,gw.map(x=>({x,w:o.gw||w,...(o.doors?.includes(x)?WD:W0)})),o.rust);if(o.band!==0){strg(F,a,b,18.78,0,.28,.09,m0,m1);strg(F,a,b,19.98,0,.13,.07,m0,m1)}
  const at=o.at!==0,W2=o.hi?{y0:25.9,y1:28.5}:W2A,W3=o.hi?{y0:30.95,y1:32.15}:W3A;band(F,a,b,E1-.9,at?29.6:top-.6,X.map(x=>({x,w,...W2})));for(const x of X)dress(F,{x,w,...W2},'hood');
  if(at){band(F,a,b,29.6,top-.6,X.map(x=>({x,w:.52,...W3})));for(const x of X)dress(F,{x,w:.52,...W3,sill:1},0,0,.13);if(o.dent){strg(F,a,b,29.4,0,.34,.26,m0,m1);mod(F,a,b,.06,.16,29.4,29.5,.26,.13,'flr')}else if(o.dent!==0)strg(F,a,b,29.62,0,.13,.08,m0,m1)}
  if(o.mid!==0)entab(F,A,Z,0,m0,m1,{cor:1});if(o.mid!==0)strg(F,a,b,25.95,0,.12,.08,m0,m1);if(!o.rust)strg(F,a,b,13.3,0,.14,.1,m0,m1);topc(F,a,b,top,0,m0,m1,.5,{dp:.42});
  if(face==='I')for(const x of X)turned(F,F.X(x)-.5,F.X(x)+.5,25.38,25.92,.02,.2,.06,1);return F}
// long balcony on brackets, its slab mitred round the ends
function gallery(F,a,b,y,y1,dp,o={}){const[s,t]=so(F,a,b),n=Math.max(1,Math.round((t-s)/1.85));if(low){B.box(F,s,t,y,y1,0,dp,'flrtb');return}B.mould(F,s,t,[[0,y],[dp-.16,y],[dp-.13,y+.06],[dp-.05,y+.10],[dp-.03,y+.2],[dp,y+.24],[dp,y+.36],[0,y+.36]],{m0:0,m1:0});
  for(let i=0;i<=n;i++){const c=Math.min(t-.2,Math.max(s+.2,s+(t-s)*i/n));B.box(F,c-.13,c+.13,y-.24,y,0,dp-.25,'flrb')}
  const X=[...Array(n+1)].map((_,i)=>{const c=s+(t-s)*i/n;return[Math.max(s,c-.17),Math.min(t,c+.17)]});const G1=new Frame([[F.at(s,dp).slice(0,2)],[F.at(t,dp).slice(0,2)]].map(p=>p[0]));G1.R=null;rail(G1,0,G1.L,y+.36,y1,-.24,-.03,X.map(([p,q])=>[p-s,q-s]),{p:.08,c:.12,k:.23,r:.075});
  for(const e of[s,t]){const H=new Frame(e===s?[F.at(s,0).slice(0,2),F.at(s,dp).slice(0,2)]:[F.at(t,dp).slice(0,2),F.at(t,0).slice(0,2)]);H.R=null;const L=H.L;B.box(H,0,L,y+.36,y+.44,-.2,-.03,'f');B.box(H,0,L,y1-.12,y1,-.24,.03,'ftb');turned(H,e===s?.05:.25,e===s?L-.25:L-.05,y+.44,y1-.12,-.13,.23,.075)}}
function flanks(){const zb=18.72,zt=20.15;
  // toward the steps: a projecting middle of five windows between the two raised ends
  const H=13.9;{const F=plain('I',25.0,-2.72,4.95,[.9],{m1:0});gallery(F,-2.15,4.93,zb,zt,.95)}
  {const F=plain('I',23.5,4.95,22.9,[0,1,2,3,4].map(i=>6.85+i*3.54),{at:0,top:30.35});gallery(F,4.97,22.85,zb,zt,.95);for(const v of[4.95,22.9]){const S=wall(v<9?'N':'S',v,23.5,25.1,0);sel(24,v);st();box(S,23.5,25.1,11.3,29.8,-.05,0,'f');entab(S,23.5,25.1,0,1,0,{cor:1});topc(S,23.5,26,30.35,0,1,0,.5)}}
  {const F=plain('I',24.75,22.9,PV,[27.7],{m0:0});gallery(F,24.6,30.9,zb,zt,.95)}
  // away from the steps
  if(sg>0){const F=plain('O',Q2,2.7,29.9,[5.2,9.4,13.6,17.8,22,26.4],{g:'hood'});const S=wall('S',29.9,Q1,Q2,0);sel(147,30);box(S,Q1,Q2,11.2,TOP-.6,-.05,0,'f');topc(S,Q1,Q2,TOP,0,0,1,.5)}
  else{const F=plain('O',Q2-.9,11,29.9,[],{h0:24});}}
// ==== roofs
function roofs(){
  const slate=()=>set(MAT.SLATE,SL),lead=()=>set(MAT.LEAD,LD),B0=sg>0?[0,1,2,3,4].map(i=>P1+(Q0-P1)*i/4):[P1,72.1,91.5,111.2,Q0];let nv=7.3;
  // the long range: gutter, slates, a flat of lead, and a slope down to the street parapet
  for(let i=0;i<4;i++){const a=B0[i],b=B0[i+1];nv=sg>0?7.3:i?RW2:RW;sel((a+b)/2,26);lead();sheet([[a,CW-.1,ATC+.02],[b,CW-.1,ATC+.02],[b,28.3,ATC-.1],[a,28.3,ATC-.1]]);slate();sheet([[a,28.3,ATC-.1],[b,28.3,ATC-.1],[b,26.0,32.7],[a,26.0,32.7]]);lead();sheet([[a,26,32.7],[b,26,32.7],[b,24.5,33.3],[a,24.5,33.3]]);sheet([[a,24.5,33.3],[b,24.5,33.3],[b,15.5,33.1],[a,15.5,33.1]]);slate();sheet([[a,15.5,33.1],[b,15.5,33.1],[b,nv+4,34.75],[a,nv+4,34.75]]);sheet([[a,nv+4,34.75],[b,nv+4,34.75],[b,nv+.5,33.25],[a,nv+.5,33.25]])}
  // over the western block that stands forward to the street
  if(sg<0){for(const[a,b,v]of[[111.2,Q0,6.4],[Q0,146.1,9.1]]){sel((a+b)/2,1);slate();sheet([[a,-2.9,33.25],[b,-2.9,33.25],[b,.7,34.7],[a,.7,34.7]]);lead();sheet([[a,.7,34.7],[b,.7,34.7],[b,v>7?4.5:v,34.7],[a,v>7?4.5:v,34.7]]);if(v>7){slate();sheet([[a,4.5,34.7],[b,4.5,34.7],[b,v,33.06],[a,v,33.06]])}else{slate();sheet([[a,v,34.7],[b,v,34.7],[b,v,33.2],[a,v,33.2]],[0,1,0])}}
    st();for(const a of[111.25,146.1])sheet([[a,-2.9,33.2],[a,.7,34.7],[a,4.5,34.7],[a,9.1,33.06]],[a<120?-1:1,0,0]);for(const a of[119,132]){solid(a-.45,a+.45,1.2,5.6,34.5,36.1);solid(a-.52,a+.52,1.13,5.67,36.1,36.24);pots(a,1.6,5.2,36.24)}}
  // gable walls where the long roof stands above its neighbours
  st();for(const[a,n,k]of[[P1,sg>0?7.3:RW,-1],[Q0,sg>0?7.3:RW2,1]]){sel(a,15);sheet([[a,24.5,32.6],[a,24.5,33.3],[a,15.5,33.1],[a,15.5,32.6]],[k,0,0]);sheet([[a,15.5,32.6],[a,15.5,33.1],[a,n+4,34.75],[a,n+4,32.6]],[k,0,0]);sheet([[a,n+4,32.6],[a,n+4,34.75],[a,n+.5,33.25],[a,n+.5,32.6]],[k,0,0])}
  if(sg<0){sel(72,8);sheet([[72.1,RW2+.5,33.2],[72.1,RW2+4,34.75],[72.1,RW+4,34.75],[72.1,RW+.5,33.2]],[-1,0,0])}
  nv=sg>0?7.3:RW;
  for(const a of KA){if(Math.abs(a-MID)<2.6*PT)continue;dormer(a)}
  for(const k of[3,6,13,17]){const a=k===13?A0+12.6*PT:A0+(k-.5)*PT;sel(a,24);st();const t=.28;for(const e of[-1,1])sheet([[a+e*t,28.6,ATC],[a+e*t,26,33.0],[a+e*t,26,32.0],[a+e*t,27,ATC]],[e,0,0]);sheet([[a-t,28.9,ATC+.25],[a+t,28.9,ATC+.25],[a+t,25.8,33.1],[a-t,25.8,33.1]]);sheet([[a-t,28.9,ATC],[a+t,28.9,ATC],[a+t,28.9,ATC+.25],[a-t,28.9,ATC+.25]],[0,1,0]);for(const e of[-1,1])sheet([[a+e*t,28.9,ATC-.05],[a+e*t,25.8,32.2],[a+e*t,25.8,33.1],[a+e*t,28.9,ATC+.25]],[e,0,0]);
    for(const[v0,v1]of[[nv+3,nv+7.5]]){solid(a-.45,a+.45,v0,v1,32.6,35.4);solid(a-.52,a+.52,v0-.07,v1+.07,35.4,35.54);pots(a,v0+.4,v1-.4,35.54)}solid(a-.3,a+.3,16,25.8,32.6,33.5)}
  // pediment roof
  sel(MID,26);lead();const w=10.25;for(const e of[-1,1])sheet([[MID+e*w,CW+.9,ATC+.05],[MID,CW+.9,33.62],[MID,19,33.62],[MID+e*w,25.5,ATC+.05]]);
  // raised ends
  for(const[a0,a1,v0,v1]of[[25.0,P1+.0,-2.72,4.95],[24.75,P1,22.9,PV+.4],[25.0,P1,4.95,22.9],[Q0,Q2,sg>0?2.7:9,PV+.4]]){const mid=v1===22.9;sel((a0+a1)/2,(v0+v1)/2);lead();
    if(mid){slate();sheet([[a0-1.5,v0,30.3],[a0-1.5,v1,30.3],[a0+1.6,v1,33.1],[a0+1.6,v0,33.1]]);lead();sheet([[a0+1.6,v0,33.1],[a0+1.6,v1,33.1],[a1,v1,33.1],[a1,v0,33.1]]);for(const v of[10.5,17.2]){st();solid(a0+2.2,a0+6.2,v-.45,v+.45,33,34.7);for(let i=0;i<4;i++)pot(a0+2.8+i*.95,v,34.7)}continue}
    const h=33.05,r=Math.min(4.5,(v1-v0)/2-.9),y=h+r*.42;sheet([[a0,v0,h],[a1,v0,h],[a1,v1,h],[a0,v1,h]]);slate();const i=.9,A=[[a0+i,v0+i],[a1-i,v0+i],[a1-i,v1-i],[a0+i,v1-i]],C=[[a0+i+r,v0+i+r],[a1-i-r,v0+i+r],[a1-i-r,v1-i-r],[a0+i+r,v1-i-r]];for(let k=0;k<4;k++){const n=(k+1)%4;sheet([[...A[k],h+.05],[...A[n],h+.05],[...C[n],y],[...C[k],y]])}lead();sheet(C.map(p=>[...p,y]));
    st();for(const[p,q]of a0<50?(v0<0?[[a0+9,1.6]]:[]):[[a0+1.2,16],[a0+10,13]]){solid(p-.5,p+.5,q-1.7,q+1.7,33,35.3);solid(p-.58,p+.58,q-1.78,q+1.78,35.3,35.45);pots(p,q-1.3,q+1.3,35.45)}}
  // backs of the parapets
  st();sel(35,0);for(const[a,b,v]of[[25.0,P1+4,-2.72]])sheet([[a,v+.5,33],[b,v+.5,33],[b,v+.5,TOP+.02],[a,v+.5,TOP+.02]],[0,1,0]);
  // upper sides of the raised end that stand over the street range
  solid(P1-.01,P1,4.9,20,30,TOP,'O');solid(Q0,Q0+.01,sg>0?2.7:9,20,30,TOP,'I')}
const pot=(a,v,h)=>{if(low)return;const[x,y]=W(sg*a,v),c=B.c,m=B.m;B.m=MAT.PLAIN;B.c=[176,128,92];B.lathe(x,y,[[.15,h],[.13,h+.5],[.17,h+.6],[.08,h+.6]],5);B.c=c;B.m=m};
const pots=(a,v0,v1,h)=>{const n=Math.max(2,Math.round((v1-v0)/.6));for(let i=0;i<=n;i++)pot(a,v0+(v1-v0)*i/n,h)};
function dormer(a){const F=wall('S',28.05,a-.95,a+.95,0);sel(a,28);set(MAT.PLAIN,WH);band(F,a-.86,a+.86,30.2,32.0,[{x:a,w:.58,y0:30.6,y1:31.75,dp:.1}]);if(!low)mould(F,a-.95,a+.95,[[0,31.85],[.1,31.92],[.18,32.03],[.18,32.11],[-.2,32.16]]);set(MAT.PLAIN,WH);for(const e of[-1,1])sheet([[a+e*.86,28.05,30.2],[a+e*.86,28.05,32.05],[a+e*.86,26.2,32.05]],[e,0,0]);set(MAT.LEAD,LD);sheet([[a-.95,28.1,32.14],[a+.95,28.1,32.14],[a+.95,26.1,32.24],[a-.95,26.1,32.24]])}
// ==== the pediment over the middle five windows
function gable(){const w=10.0,F=wall('S',CW+.16,MID-w-.5,MID+w+.5,1,29,33.9),s=F.X(MID),y=ATC+.02,r=2.62,d=.0;sel(MID,30);st();
  // tympanum and its raking cornice
  const q=(a,b,c,e,n,ao)=>B.q(F,a,b,c,e,n,'f',ao);q([s-w-.5,y,d],[s+w+.5,y,d],[s,y+r+.3,d],[s,y+r+.3,d],[0,0,1],[.8,.8,.6,.6]);
  const pr=[[.05,-.16],[.1,-.1],[.1,.04],[.34,.05],[.36,.2],[.46,.34],[.46,.42],[-.9,.5]],L=Math.hypot(w,r),cs=w/L,sn=r/L;for(const e of[-1,1]){const P=(t,[o,h])=>[s+e*(w+.45)*(1-t)*1,y+.1+(r+.12)*t+h/cs,d+o];for(let i=0;i<pr.length-1;i++){const[o0,h0]=pr[i],[o1,h1]=pr[i+1];let nd=h1-h0,nh=o0-o1;const l=Math.hypot(nd,nh);nd/=l;nh/=l;const k=nh<-.3?.55:1;q(P(0,pr[i]),P(1,pr[i]),P(1,pr[i+1]),P(0,pr[i+1]),[e*sn*nh,cs*nh,nd],[k,k,1,1])}
    near(F,s,()=>{const n=34;for(let i=0;i<n;i++){const t=(i+.5)/n,c=s+e*(w+.2)*(1-t),h=y+.1+(r+.12)*t;B.box(F,c-.09,c+.09,h-.09,h+.06,.1,.3,'flrb',.9)}});const p0=F.X(MID+e*(w+.5)*(F.dr));}
  // strips between the windows below it
  const A=wall('S',CW,P1,Q0,0);near(A,A.X(MID),()=>{for(let k=-3;k<3;k++)for(const e of[-.28,.28]){const c=A.X(MID+(k+.5)*PT)+e;B.box(A,c-.19,c+.19,26.6,29.55,0,.1,'flr');B.box(A,c-.23,c+.23,29.35,29.55,0,.14,'flrb')}});
  relief(F,s,y,w,r)}
// raised carving as ridged strips: P = points [s,h,half width], up to z proud
function ridge(F,P,d,z){const n=P.length,E=P.map(([s,h,w],i)=>{const a=P[Math.max(0,i-1)],b=P[Math.min(n-1,i+1)],l=Math.hypot(b[0]-a[0],b[1]-a[1])||1,x=-(b[1]-a[1])/l,y=(b[0]-a[0])/l;return[[s-x*w,h-y*w,d],[s,h,d+z*Math.min(1,w/.05)],[s+x*w,h+y*w,d],x,y]});for(let i=0;i<n-1;i++){const a=E[i],b=E[i+1];B.q(F,a[0],b[0],b[1],a[1],[-a[3]*.7,-a[4]*.7,.7],'f',[.55,.55,1,1]);B.q(F,a[1],b[1],b[2],a[2],[a[3]*.7,a[4]*.7,.7],'f',[1,1,.55,.55])}}
const curl=(s,h,r,a0,turns,e,w,n=18)=>[...Array(n+1)].map((_,i)=>{const t=i/n,a=a0+e*t*turns*2*PI,k=r*(1-t*.8);return[s+Math.cos(a)*k,h+Math.sin(a)*k,w*(1-t*.45)]});
function spray(F,s,h,a,l,w,d,z){for(const k of[-.7,-.35,0,.35,.7]){const q=a+k,m=l*(1-Math.abs(k)*.45);ridge(F,[0,.35,.7,1].map((t,i)=>[s+Math.cos(q)*m*t,h+Math.sin(q)*m*t,w*[.5,1,.8,.05][i]]),d,z)}}
const tuft=(F,s,h,a,l,w,d,z)=>{for(const k of[-.6,0,.6]){const q=a+k,m=l*(k?.72:1);ridge(F,[[s,h,w*.5],[s+Math.cos(q)*m*.55,h+Math.sin(q)*m*.55,w],[s+Math.cos(q)*m,h+Math.sin(q)*m,w*.06]],d,z)}};
function relief(F,s,y,w,r){near(F,s,()=>{const c=y+1.42,d=.01,el=(rx,ry,w)=>[...Array(25)].map((_,i)=>[s+Math.cos(i*PI/12)*rx,c+Math.sin(i*PI/12)*ry,w]);
    // oval garter, feathers in a coronet, a thick wreath round it
    ridge(F,el(.74,.93,.07),d,.13);ridge(F,el(.55,.74,.03),d,.07);ridge(F,el(.95,1.15,.1),d,.1);for(let i=0;i<34;i++){const a=i*2*PI/34,x=Math.cos(a),z=Math.sin(a),o=i%2;tuft(F,s+x*(o?.98:.9),c+z*(o?1.16:1.1),a+(o?.6:-.6),.33,.09,d+.02,.16)}for(let i=0;i<10;i++){const a=(i+.5)*2*PI/10;boss(F,s+Math.cos(a)*.95,c+Math.sin(a)*1.15,.13)}
    for(const k of[-1,0,1])ridge(F,(k?[[0,-.38,.06],[k*.14,0,.12],[k*.28,.28,.13],[k*.42,.4,.1],[k*.47,.28,.04]]:[[0,-.38,.06],[0,0,.14],[0,.4,.16],[.04,.56,.11],[.13,.48,.05]]).map(p=>[s+p[0],c+p[1],p[2]]),d+.02,.12);ridge(F,[[s-.3,c-.42,.07],[s,c-.52,.09],[s+.3,c-.42,.07]],d+.02,.09);
    for(const e of[-1,1]){const m=P=>P.map(p=>[s+e*p[0],p[1],p[2]]),A=a=>e>0?a:PI-a;let x=1.2;
      // four scrolls, each smaller than the last, turning by turns up and down
      for(const[cx,cy,R,a0,n]of[[2.72,1.06,.86,-PI*.8,1.6],[4.42,.86,.64,PI*.8,1.5],[5.66,.6,.38,-PI*.8,1.4],[6.5,.44,.24,PI*.8,1.3]]){const t=a0<0?1:-1,P=[...Array(21)].map((_,i)=>{const k=i/20,a=a0+t*k*n*2*PI,q=R*(1-k*.82);return[cx+Math.cos(a)*q,y+cy+Math.sin(a)*q,.13*R**.6*(1-k*.45)]});ridge(F,m(P),d,.17);ridge(F,m([[x,y+cy-(t>0?R*.95:-R*.55),.06],[(x+P[0][0])/2,y+cy-t*R*.95,.1*R**.5],P[0]]),d,.13);x=cx+R*.8;
        for(let i=1;i<12;i++){const a=a0+t*i*.52,q=R*(1-i/24)+.03;if(Math.sin(a)*q+cy>.12)tuft(F,s+e*(cx+Math.cos(a)*q),y+cy+Math.sin(a)*q,A(a+t*.75),R*.5,.085*R**.5,d+.01,.1)}spray(F,s+e*cx,y+cy,A(.6),R*.34,.06*R**.5,d+.03,.1)}
      for(const[a,h,l]of[[1.6,1.5,.55],[1.75,.5,.5],[6.9,.34,.4],[7.3,.28,.3]])tuft(F,s+e*a,y+h,A(.05),l,.06,d,.08);ridge(F,m([[6.6,y+.3,.05],[7.1,y+.24,.045],[7.8,y+.24,.02]]),d,.08)}})}
// ==== the street side
const kind3=(F,a,d,r,h0,h1,io,fl)=>{const[x,y]=F.at(F.X(a),d),rt=r*.85,cap=r*(io?.9:.75);B.bake=true;block(F,x,y,r*1.35,h0,h0+r*.3,'t');turn(F,x,y,low?[[r,h0+r*.3],[rt,h1-cap]]:[[r*1.3,h0+r*.3],[r*1.3,h0+r*.5],[r*1.05,h0+r*.62],[r,h0+r*.9],[rt,h1-cap],[rt*1.25,h1-cap*.35]],low?6:12);block(F,x,y,rt*1.35,h1-cap*.35,h1,'b');
  if(fl)near(F,F.X(a),()=>flutes(F,x,y,r*1.03,rt*1.03,h0+r*.62,h1-cap,18,1));if(io)near(F,F.X(a),()=>{const k=Math.SQRT1_2;for(const[p,q]of[[k,k],[-k,k],[k,-k],[-k,-k]])scroll(F,x+rt*.9*(F.nx*q+F.tx*p),y+rt*.9*(F.ny*q+F.ty*p),h1-cap*1.15,F.nx*q+F.tx*p,F.ny*q+F.ty*p,rt*.2,cap*.9,rt*.62)})};
// a ground-floor porch a0..a1 standing out from plane c to plane p: paired columns, entablature, balustraded roof
function porch(a0,a1,c,p,o={}){const y1=18.95,F=wall('N',p,a0,a1),m=(a0+a1)/2,w=a1-a0,cols=o.cols,r=.3,hb=G;sel(m,p);st();const I=wall('I',a0,p,c,0),O=wall('O',a1,p,c,0);
  // closed middle part in rusticated stone with a window or door to each bay, columns in pairs before it
  const n=Math.max(1,Math.round(w/3.6)),X=[...Array(n)].map((_,i)=>a0+(i+.5)*w/n),di=Math.min(n-1,o.door??0),dep=Math.min(1.5,c-p-.3);
  const K=cols?wall('N',p+dep,a0+.2,a1-.2):F,z0=cols?a0+.2:a0,z1=cols?a1-.2:a1;
  band(K,z0,z1,hb-.1,y1-1.6,X.map((x,i)=>i===di?{x,w:.72,y0:12.15,y1:15.6,c:DARK,ty:6}:{x,w:.62,...W0}));for(const[i,x]of X.entries())if(i!==di)dress(K,{x,w:.62,...W0},cols?'hood':'plain');
  for(const S of[I,O]){if(cols)box(S,p+dep,c,hb-.1,y1-1.5,-.3,-.2,'f');else box(S,p,c,hb-.1,y1-1.5,-.05,0,'f')}
  const e=pr=>{for(const[S,s,t,m0,m1]of[[F,a0,a1,1,1],[I,p,c,1,0],[O,p,c,1,0]])mould(S,s,t,pr,m0,m1)};
  e([[-.45,y1-1.6],[0,y1-1.6],[0,y1-1.32],[.04,y1-1.3],[.04,y1-1.1],[.08,y1-1.06],[0,y1-1.02],[0,y1-.55],[.08,y1-.5],[.14,y1-.46],[.14,y1-.3],[.36,y1-.28],[.44,y1-.1],[.44,y1],[-.5,y1+.04]]);mod(F,a0,a1,.1,.26,y1-.44,y1-.31,.2,.11);
  if(cols){const q=12.75;sheet([[a0,p,y1-1.6],[a1,p,y1-1.6],[a1,c,y1-1.6],[a0,c,y1-1.6]],[0,0,-1]);for(const x of cols){box(F,x-.42,x+.42,hb-.2,q,-.8,0,'flrbt');kind3(F,x,-.4,r,q,y1-1.6,o.ionic);const[X0,Y0]=F.at(F.X(x),-.4);ctx.colliders.push([X0,Y0,.45])}set(MAT.YORK,STONE);for(let i=0;i<4;i++){const d=X[di];if(!low||i<1)solid(d-1.15-(3-i)*.0,d+1.15,p-.1-(3-i)*.32,p+dep,hb-.1,hb+.2+i*.19,'NIOt')}sheet([[a0+.1,p+.1,12.05],[a1-.1,p+.1,12.05],[a1-.1,p+dep,12.05],[a0+.1,p+dep,12.05]]);st();box(F,a0+.05,a1-.05,hb-.2,12.05,-.3,-.1,'f')}
  for(const[S,s,t]of[[F,a0,a1],[I,p,c],[O,p,c]]){const[u,v]=so(S,s,t),k=Math.max(1,Math.round((v-u)/2.2)),H=[...Array(k+1)].map((_,i)=>{const x=u+(v-u)*i/k;return[Math.max(u,x-.24),Math.min(v,x+.24)]});rail(S,u,v,y1+.05,20.25,-.34,-.06,H,{p:.16,c:.17,k:.25,r:.085})}
  set(MAT.LEAD,LD);sheet([[a0,p+.1,y1+.06],[a1,p+.1,y1+.06],[a1,c,y1+.06],[a0,c,y1+.06]]);ctx.colliders.push(['w',...W(sg*a0,p+dep*(cols?1:0)),...W(sg*a1,p+dep*(cols?1:0))],['w',...W(sg*a0,p),...W(sg*a0,c)],['w',...W(sg*a1,p),...W(sg*a1,c)])}
function open(a0,a1,c,p,o){const pairs=o.pairs,y1=18.95,F=wall('N',p,a0,a1),m=(a0+a1)/2,I=wall('I',a0,p,c,0),O=wall('O',a1,p,c,0),dor=!o.ionic,e0=17.45;sel(m,p);st();
  const e=pr=>{for(const[S,s,t,m0,m1]of[[F,a0,a1,1,1],[I,p,c,1,0],[O,p,c,1,0]])mould(S,s,t,pr,m0,m1)};
  e(dor?[[-.6,e0],[0,e0],[0,e0+.34],[.05,e0+.36],[.05,e0+.42],[0,e0+.44],[0,y1-.42],[.07,y1-.38],[.3,y1-.3],[.36,y1-.12],[.36,y1],[-.5,y1+.04]]:[[-.6,e0],[0,e0],[0,e0+.24],[.04,e0+.26],[.04,e0+.44],[.1,e0+.5],[0,e0+.52],[0,y1-.52],[.1,y1-.46],[.16,y1-.42],[.16,y1-.3],[.34,y1-.28],[.44,y1-.1],[.44,y1],[-.5,y1+.04]]);if(!dor)mod(F,a0,a1,.1,.26,y1-.43,y1-.3,.2,.11);
  else if(!low)near(F,F.X(m),()=>{const[s,t]=so(F,a0,a1),n=Math.round((t-s)/.62);for(let i=0;i<n;i++)boss(F,s+(i+.5)*(t-s)/n,e0+.76,.2)});
  B.q(F,[0,e0,-.6],[F.L,e0,-.6],[F.L,y1-.3,-.6],[0,y1-.3,-.6],[0,0,-1],'f',.6);sheet([[a0,p,e0+.5],[a1,p,e0+.5],[a1,c,e0+.5],[a0,c,e0+.5]],[0,0,-1]);for(const[S,d]of[[I,-.55],[O,-.55]]){const[s,t]=so(S,p,c);B.q(S,[s,e0,d],[t,e0,d],[t,e0+.55,d],[s,e0+.55,d],[0,0,-1],'f',.6);B.q(S,[s,e0,d],[t,e0,d],[t,e0,0],[s,e0,0],[0,-1,0],'t',.5)}
  const q=12.45,h=.46;for(const x of pairs){box(F,x-.92,x+.92,G-.3,q,-.88,.02,'flrt');if(o.fl)kind3(F,x,-.42,.43,q,e0,0,1);else for(const z of[-h,h])kind3(F,x+z,-.42,o.ionic?.31:.35,q,e0,o.ionic);const[X,Y]=F.at(F.X(x),-.42);ctx.colliders.push([X,Y,.8])}
  const wl=wall('N',c,a0,a1,0);for(const x of[pairs[0]-h,pairs.at(-1)+h])pier(wl,x,.55,12.1,e0,0,.2,0,.7);
  // floor, steps between the pairs at the doors
  set(MAT.YORK,STONE);solid(a0+.1,a1-.1,p+.5,c,G-.3,12.1,'NIOt');for(const d of o.doors){const l=pairs.filter(x=>x<d).pop()??a0,z=pairs.find(x=>x>d)??a1;for(let i=0;i<4;i++)if(!low||!i)solid(l+.95,z-.95,p-.35+i*.3,p+.52,G-.1,G+.16+i*.15,'Nt')}
  st();if(o.iron)return;for(const[S,s,t]of[[F,a0,a1],[I,p,c],[O,p,c]]){const[u,v]=so(S,s,t),k=Math.max(1,Math.round((v-u)/1.9)),H=[...Array(k+1)].map((_,i)=>{const x=u+(v-u)*i/k;return[Math.max(u,x-.24),Math.min(v,x+.24)]});rail(S,u,v,y1+.05,20.25,-.34,-.06,H,{p:.16,c:.17,k:.25,r:.085})}
  set(MAT.LEAD,LD);sheet([[a0,p+.1,y1+.06],[a1,p+.1,y1+.06],[a1,c,y1+.06],[a0,c,y1+.06]]);st()}
// a balcony rail of bellied iron bars along points in plan
function bellied(P,y0,y1){const C=B.c,M=B.m;bent(P,(F,k,m)=>{set(MAT.PLAIN,IRON,false);const L=F.L;for(const h of[y0+.06,y1-.04])B.mould(F,0,L,[[-.02,h],[.03,h],[.03,h+.045],[-.02,h+.045],[-.02,h]],{m0:m.m0,m1:m.m1});if(low)return iron(F,0,L,y0,y1,0);near(F,L/2,()=>{const n=Math.round(L/.14);for(let i=0;i<n;i++){const c=(i+.5)*L/n,Q=[[0,y0+.1],[.09,y0+.35],[.02,y0+.7],[0,y1-.04]];for(let j=0;j<3;j++)for(const g of[1,-1])B.q(F,[c-.012,Q[j][1],Q[j][0]],[c+.012,Q[j][1],Q[j][0]],[c+.012,Q[j+1][1],Q[j+1][0]],[c-.012,Q[j+1][1],Q[j+1][0]],[0,0,g])}})});set(M,C)}
const side=(f,c,v0,v1,h1=TOP,m=1,mid=1)=>{const F=wall(f,c,v0,v1);sel(c,(v0+v1)/2);st();box(F,v0,v1,10.8,h1-.6,-.05,0,'f');if(mid)entab(F,v0,v1,0,m,0,{cor:1});for(const y of mid?[13.3,25.95,29.62]:[])strg(F,v0,v1,y,0,.12,.08,m,0);if(!mid)strg(F,v0,v1,29.4,0,.34,.26,m,0);topc(F,v0,v1,h1,0,m,0,.5)};
const seq=(a,b,n)=>[...Array(n)].map((_,i)=>a+(b-a)*(i+.5)/n);
// a run of wall along points in plan (face outward to the right): every piece a frame, its mouldings mitred to the next
function bent(P,f){const Q=P.map(p=>W(sg*p[0],p[1]));if(sg<0)Q.reverse();const n=Q.length-1,A=[];for(let i=0;i<n;i++)A.push(Math.atan2(Q[i+1][1]-Q[i][1],Q[i+1][0]-Q[i][0]));const M=i=>{let d=A[i]-A[i-1];while(d>PI)d-=2*PI;while(d<-PI)d+=2*PI;return Math.tan(d/2)};
  for(let i=0;i<n;i++){const F=new Frame([Q[i],Q[i+1]]);F.R=null;F.X=x=>x;F.dr=1;const k=sg>0?i:n-1-i;f(F,k,{m0:i?M(i):0,m1:i<n-1?M(i+1):0})}}
// No. 10: the arched door between two columns, a bow beside it with one great window, and over them a window house with two curved pediments
function bow10(){const v0=-2.72,v1=-6.1,a1=33.9,a2=30.75,a3=28.75,P=[[a1,v0],[a1,v1],[a2,v1]];const n=low?4:8;for(let i=1;i<=n;i++){const t=i/n*PI/2;P.push([a2-(a2-a3)*Math.sin(t),v0+(v1-v0)*Math.cos(t)])}sel(31.3,-5);st();
  const e0=16.95,e1=18.9,w0=low?1:2,w1=low?3:8;bent(P,(F,k,m)=>{const L=F.L;if(k===1){const c=L/2;band(F,0,L,G-.1,e0,[{x:c,w:.85,y0:12.0,y1:16.5,ar:.85,ty:6,c:DARK,dp:.9}]);return}
      const i=k-2;if(i>=w0&&i<w1){B.panel(F,0,L,G-.1,13.25,0);B.panel(F,0,L,16.65,e0,0);B.q(F,[0,13.25,0],[L,13.25,0],[L,13.25,-.22],[0,13.25,-.22],[0,1,0],'t');pane(F,L/2,{w:L/2,y0:13.25,y1:16.65,ty:4,fw:L,c:[44,46,48]},-.2);B.q(F,[0,16.65,0],[L,16.65,0],[L,16.65,-.22],[0,16.65,-.22],[0,-1,0],'t',[.5,.5,.4,.4]);B.c=WH;B.box(F,0,L,15.35,15.47,-.22,-.14,'ftb');if(!low&&(i-w0)%2===0)B.box(F,-.05,.05,13.25,16.65,-.22,-.12,'flr');B.box(F,0,L,13.25,13.37,-.22,-.12,'ft');st();B.mould(F,0,L,[[0,13.0],[.1,13.05],[.1,13.2],[0,13.25]],m);B.mould(F,0,L,[[0,16.65],[.06,16.67],[.06,16.85],[0,16.87]],m)}
      else B.panel(F,0,L,G-.1,e0,0)});
  bent(P,(F,k,m)=>{const D=k<2?.34:.0;B.mould(F,0,F.L,low?[[0,e0],[.1,e0+1.3],[.5,e0+1.65],[.5,e1],[-.5,e1+.05]]:[[0,e0],[.02,e0+.22],[.05,e0+.24],[.05,e0+.5],[.1,e0+.55],[.03,e0+.6],[.03,e0+1.12],[.1,e0+1.18],[.16,e0+1.3],[.16,e0+1.44],[.38,e0+1.46],[.42,e0+1.66],[.48,e1-.06],[.48,e1],[-.5,e1+.05]],m);B.box(F,0,F.L,e1,e1+.18,-.2,.2,'ft');const q=F.L>1.4?[[0,.3],[F.L-.3,F.L]]:k%3===0?[[0,.12]]:[];rail(F,0,F.L,e1+.15,20.15,-.06,.2,q,{p:.08,c:.14,k:.23,r:.078})});
  // columns in front of the door, on pedestals, carrying a break of the entablature
  const F=wall('N',v1,a2,a1,0);for(const a of[a2+.38,a1-.38]){box(F,a-.42,a+.42,G-.2,12.75,-.2,.62,'flrt');kind3(F,a,.22,.3,12.75,e0,1)}box(F,a2-.06,a1+.06,e0,e0+1.15,-.1,.55,'flrtb');box(F,a2-.12,a1+.12,e0+1.15,e0+1.4,-.1,.62,'flrtb');
  set(MAT.YORK,STONE);for(let i=0;i<4;i++)if(!low||!i)box(F,a2+.85,a1-.85,G-.1,G+.16+i*.17,-.9,.75-i*.3,'flrt');
  set(MAT.LEAD,LD);for(let i=1;i<P.length-1;i++)sheet([[a2,v0,e1+.05],[...P[i],e1+.05],[...P[i+1],e1+.05]]);
  // window house on the first floor: two faces, twin colonnettes where they meet
  st();const f0=e1+.1,f1=23.2,R=[[34.0,v0],[34.0,-5.2],[30.15,-5.2],[30.15,v0]];bent(R,(F,k,m)=>{const L=F.L,c=L/2;if(k===0){B.panel(F,0,L,f0,f1+.7,0)}else{band(F,0,L,f0,f1,[{x:c,w:.72,y0:f0+.35,y1:f1-.35,ty:1}]);if(!low)dress(F,{x:c,w:.72,y0:f0+.35,y1:f1-.35},0)}
      if(k){const X=k===1?[L-.28,L-.9,.28,.9]:[.26,L-.3];for(const x of X)if(x>.05){const[x0,y0]=F.at(x,.2),r=.15,cp=.42;block(F,x0,y0,r*1.4,f0,f0+.3,'t');turn(F,x0,y0,low?[[r,f0+.3],[r*.85,f1-cp]]:[[r*1.3,f0+.3],[r*1.25,f0+.38],[r,f0+.44],[r*.85,f1-cp]],low?5:10);const C=B.c;if(low)turn(F,x0,y0,[[r*.85,f1-cp],[r*1.3,f1-.04]],5);else near(F,x,()=>{B.bake=false;capital(F,x0,y0,r*.85,f1-cp,f1)});B.c=C}}
      B.mould(F,0,L,[[0,f1],[.36,f1],[.36,f1+.2],[.4,f1+.22],[.4,f1+.45],[.5,f1+.5],[.62,f1+.62],[.66,f1+.72],[-.1,f1+.75]],m);
      if(k){const s0=k===1?-.5:-.5,s1=L+(k===1?.5:.0),w=(s1-s0)/2,cc=(s0+s1)/2,y=f1+.74,hh=.85,A=arc(cc,w,y,hh,low?6:14),I=arc(cc,w-.22,y,hh-.2,low?6:14);for(let i=0;i<A.length-1;i++){const[p,q]=[A[i],A[i+1]],[u,t]=[I[i],I[i+1]];B.q(F,[u[0],u[1],.62],[t[0],t[1],.62],[q[0],q[1],.66],[p[0],p[1],.66],[0,0,1]);B.q(F,[u[0],u[1],.3],[t[0],t[1],.3],[t[0],t[1],.62],[u[0],u[1],.62],[0,-1,0],'t',[.4,.4,.7,.7]);B.q(F,[p[0],p[1],.66],[q[0],q[1],.66],[q[0],q[1],-.3],[p[0],p[1],-.3],[0,1,0],'t');B.q(F,[u[0],y,.3],[t[0],y,.3],[t[0],t[1],.3],[u[0],u[1],.3],[0,0,1],'f',[.7,.7,.55,.55])}}});
  set(MAT.LEAD,LD);solid(30.4,33.8,-5.0,v0+.2,f1+.7,f1+1.5,'t');st();
  ctx.colliders.push(['w',...W(sg*a1,v0),...W(sg*a1,v1)],['w',...W(sg*a1,v1),...W(sg*a2,v1)],['w',...W(sg*a2,v1),...W(sg*29.2,-4.4)],['w',...W(sg*29.2,-4.4),...W(sg*a3,v0)])}
// long street wall in pieces, each in its own part of the map
function run(c,a,b,X,o={}){const n=Math.ceil((b-a)/27);for(let i=0;i<n;i++){const p=a+(b-a)*i/n,q=a+(b-a)*(i+1)/n;plain('N',c,p,q,X.filter(x=>x>p&&x<=q),{...o,gx:(o.gx||X).filter(x=>x>p&&x<=q),m0:i?0:o.m0??0,m1:i<n-1?0:o.m1??0})}}
function street(){const near0=(X,x)=>X.reduce((a,b)=>Math.abs(b-x)<Math.abs(a-x)?b:a);
  if(sg>0){const v=7.3,X=seq(49.05,125.65,20),pr=(a,n,d)=>[...Array(n)].map((_,i)=>a+i*d),P=[[56,65.5,3.85,pr(57.1,3,3.66)],[79.4,90.6,4.2,pr(80.5,4,3)],[103,119.3,4.3,pr(104.05,5,3.55)]];
    run(-2.72,25.0,49.05,[27.5,31.4,35.1,39,42.7,46.5],{m0:1,m1:1,gx:[27.35,37,40.7],fx:[27.35,35.4,39,42.7,46.5]});side('O',49.05,-2.72,v);bow10();porch(45.0,49.05,-2.72,-5.95,{cols:[45.5,48.55],ionic:1,door:0});{const F=wall('N',-2.72,25,49.05);sel(40,-2.7);st();gallery(F,33.9,44.9,18.72,20.15,.95);gallery(F,25.55,28.9,18.72,20.15,.95)}
    const D=[];for(const[,,,q]of P)for(const k of q.length>3?[0,q.length-2]:[0])D.push(near0(X,(q[k]+q[k+1])/2));run(v,49.05,125.65,X,{f:'ped',rust:2,gw:.72,doors:D,band:0,mid:0,dent:1,hi:1});for(const[p,q,z,c]of P)open(p,q,v,z,{pairs:c,ionic:1,doors:c.length>3?[(c[0]+c[1])/2,(c.at(-2)+c.at(-1))/2]:[(c[0]+c[1])/2]});
    {const F=wall('N',v,49.05,125.65);for(const[a,b]of[[49.3,55.9],[65.6,79.3],[90.7,102.9],[119.4,125.4]]){sel((a+b)/2,v);st();gallery(F,a,b,18.72,20.25,1.0)}}
    run(2.7,125.65,Q2,[127.9,131.8,135.6,139.4,143.1,145.9],{m0:1,m1:1,gx:[127.9,131.8,142.9,145.9]});side('I',125.65,2.7,v);porch(133.85,139.65,2.7,-4.2,{cols:[134.4,135.5,138.0,139.1],ionic:1,door:0})}
  else{const X=seq(45.5,111.3,17),v=RW,v2=RW2,U=72.3,Y=[...Array(10)].map((_,k)=>74.62+3.99*k),Z=[51.3,55.2,59.1,62.97,66.9,70.9];
    run(-1.2,25.0,47.2,seq(25.6,46.6,5),{m0:1,m1:1,gx:seq(25.6,46.6,5).slice(0,3)});side('O',47.2,-1.2,v);open(38.6,47.1,-1.2,-5.9,{pairs:[39.75,45.9],doors:[42.8],fl:1});
    // Nos. 8 to 6, set back, with Doric porches and a bellied iron balcony
    run(v,47.2,U,Z,{f:'ped',rust:1,gw:.62,doors:[55.2,62.97],band:0,top:33.4,mid:0,dent:0,hi:1});open(52.95,58.6,v,4.5,{pairs:[53.9,57.65],doors:[55.2],iron:1});open(60.75,66.7,v,4.5,{pairs:[61.75,65.65],doors:[62.97],iron:1});
    sel(60,6);st();{const Q=[[47.3,v],[47.3,v-1.05],[52.75,v-1.05],[52.75,4.25],[58.8,4.25],[58.8,v-1.05],[60.55,v-1.05],[60.55,4.25],[66.9,4.25],[66.9,v-1.05],[U,v-1.05]].reverse();for(const[a,b,z]of[[47.3,52.75,v-1.05],[52.75,58.8,4.25],[58.8,60.55,v-1.05],[60.55,66.9,4.25],[66.9,U,v-1.05]])solid(a,b,z,v,18.8,18.98,'NIOt'),sheet([[a,z,18.8],[b,z,18.8],[b,v,18.8],[a,v,18.8]],[0,0,-1]);bellied(Q,18.98,19.95)}
    // Nos. 5 and 4, a step forward: great three-light windows and pedimented doors
    side('I',U,v2,v,33.4,1,0);for(const[a,b,VX,FX,YX]of[[U,92.55,[76.5],[82.5,86.5,90.5],Y.slice(0,5)],[92.55,111.3,[96.4,103.9],[109.3],Y.slice(5)]]){const F=wall('N',v2,a,b,1,10.6,33.9),e=a===U?1:0;sel((a+b)/2,v2);st();
      band(F,a,b,11.3,18.1,VX.filter(x=>x!==96.4).map(x=>({x,w:1.83,y0:13.1,y1:17.3,ar:.8})));band(F,a,b,18.1,24.3,VX.map(x=>({x,w:1.83,y0:19.3,y1:23.6,ar:.8})).concat(FX.map(x=>({x,w:.58,y0:19.4,y1:21.95}))));for(const x of VX){venet(F,x,1.83,19.3,22.82,23.6);if(x!==96.4)venet(F,x,1.83,13.1,16.45,17.3)}for(const x of FX)dress(F,{x,w:.58,y0:19.4,y1:21.95},'ped');
      band(F,a,b,24.3,29.4,YX.map(x=>({x,w:.56,y0:25.85,y1:28.5})));for(const x of YX)dress(F,{x,w:.56,y0:25.85,y1:28.5,sill:1},'hood');band(F,a,b,29.4,TOP-.6,YX.map(x=>({x,w:.5,y0:31.0,y1:32.2})));for(const x of YX)dress(F,{x,w:.5,y0:31.0,y1:32.2},0);
      strg(F,a,b,18.1,0,.5,.07,e,0);strg(F,a,b,19.12,0,.16,.1,e,0);strg(F,a,b,29.4,0,.34,.26,e,0);mod(F,a,b,.06,.16,29.4,29.5,.24,.12,'flr');topc(F,a,b,TOP+.1,0,e,0,.5,{dp:.42})}
    porch(79.6,86.3,v2,3.5,{cols:[82.0,84.9],ionic:1,door:1});porch(89.6,95.4,v2,3.8,{cols:[91.0,93.9],ionic:1,door:0});
    // a low wing in the corner, and the great block that comes forward to the street
    sel(109,2);st();for(const[A,v0,h,y1,X1,X0]of[[108.6,-1.1,24.4,25.35,[{x:2.3,w:1.1,y0:19.45,y1:22.3,ar:.6}],[-.1,2.1,4.3]],[108.2,-3.2,19.1,20.2,[],[-2.1]]]){const vb=v0<-2?-1.1:v2,I=wall('I',A,v0,vb,0),F=wall('N',v0,A,111.3,0);if(h>20)band(I,v0,vb,18.5,h,X1);band(I,v0,vb,11.3,h>20?18.5:h,X0.map(x=>({x,w:.55,y0:13.1,y1:15.6})));for(const x of X0)dress(I,{x,w:.55,y0:13.1,y1:15.6},'hood');box(F,A,111.3,11.3,h,-.05,0,'f');
      for(const[S,a,b]of[[I,v0,vb],[F,A,111.3]]){mould(S,a,b,[[0,h-.1],[.3,h+.02],[.34,h+.2],[-.5,h+.25]],1,0);if(h>20)strg(S,a,b,18.78,0,.28,.09,1,0);const[u,w]=so(S,a,b);rail(S,u,w,h+.22,y1,-.34,-.06,[[u,u+.3],[w-.3,w]],{p:.14,c:.15,k:.26,r:.085})}set(MAT.LEAD,LD);sheet([[A,v0,h+.24],[111.3,v0,h+.24],[111.3,vb,h+.24],[A,vb,h+.24]]);st()}
    const K=seq(111.9,146.3,9);run(-3.3,111.3,Q2-.9,K,{m0:1,m1:1,f:'ped',mid:0,dent:1,hi:1,gx:K.filter(x=>!(x>118&&x<126||x>137&&x<145))});side('I',111.3,-3.3,v2,TOP,1,0);porch(119.2,124.8,-3.3,-5.9,{cols:[119.75,120.9,123.1,124.25],ionic:1,door:0});porch(137.9,144.2,-3.3,-6.4,{cols:[138.45,139.6,142.5,143.65],ionic:1,door:0})}}
// ==== the plain later wing at the west end, and the garden wall with its blind arches on the Mall
function wing(){const a=Q2-.9,b=160.5,h=30.6,top=30.8;sel(154,15);st();
  const X=[147.95,151,154.2,157.6];for(const[f,c]of[['S',h],['N',-6]]){const F=wall(f,c,a,b),R=[[11,17,13.6,16.0,.56],[17,23,18.3,21.4,.66],[23,27.5,23.65,26.3,.6],[27.5,top-.6,27.95,29.2,.56]];for(const[h0,h1,y0,y1,w]of R){const x0=f==='N'?X.map(x=>x+(x-154)*.05):X;sel(154,c);st();band(F,a,b,h0,h1,x0.map(x=>({x,w,y0,y1})));for(const x of x0)dress(F,{x,w,y0,y1,sill:h0===23},h0<17?'ped':h0<27?'hood':0)}
    strg(F,a,b,16.9,0,.16,.1,0,1);strg(F,a,b,22.95,0,.12,.07,0,1);strg(F,a,b,27.55,0,.2,.16,0,1);topc(F,a,b,top,0,0,1,.45);if(f==='S')gallery(F,a+.1,b-.3,17.15,18.6,1.1)}
  const O=wall('O',b,-6,h);sel(b,12);st();const Y=seq(-5,29.5,7);for(const[h0,h1,y0,y1]of[[10.8,17,13.6,16.0],[17,23,18.6,21.4],[23,27.5,23.65,26.3],[27.5,top-.6,27.95,29.2]])band(O,-6,h,h0,h1,Y.map(x=>({x,w:.52,y0,y1})));strg(O,-6,h,16.9,0,.16,.1,1,1);strg(O,-6,h,27.55,0,.2,.16,1,1);topc(O,-6,h,top,0,1,1,.45);
  {const I=wall('O',Q2-.9,-2.8,29.9,0);box(I,-2.8,29.9,top,TOP-.6,-.05,0,'f');topc(I,-2.8,29.9,TOP,0,1,1,.5)}const I=wall('I',a,-6,-2.8,0);box(I,-6,-2.8,10.8,top-.6,-.05,0,'f');
  const S=wall('S',29.9,Q1,a,0);sel(147,30);box(S,Q1,a,11,TOP-.6,-.05,0,'f');
  set(MAT.LEAD,LD);sel(154,12);sheet([[a,-5.6,top-.05],[b-.4,-5.6,top-.05],[b-.4,h-.4,top-.05],[a,h-.4,top-.05]]);set(MAT.SLATE,SL);const z=top+.05;const A=[[a,-4],[b-2,-4],[b-2,h-2],[a,h-2]],C=[[a,0],[b-5.5,0],[b-5.5,h-6],[a,h-6]];for(const[i,j]of[[0,1],[1,2],[2,3]])sheet([[...A[i],z],[...A[j],z],[...C[j],32.6],[...C[i],32.6]]);set(MAT.LEAD,LD);sheet(C.map(p=>[...p,32.6]));st();for(const v of[5,19]){solid(151,154.5,v-.5,v+.5,32,34.4);pots(152,v-.3,v+.3,34.4);pots(153.4,v-.3,v+.3,34.4)}
  ctx.colliders.push(['w',...W(-a,h),...W(-b,h)],['w',...W(-b,h),...W(-b,-6)],['w',...W(-a,-6),...W(-b,-6)])}
function arches(){const a0=XE[1],a1=ENDW,v=45.7,F=wall('S',v,a0,a1,1,5.6,11.4),n=10,p=3.06,C=[...Array(n)].map((_,i)=>147.6+i*p),top=10.62,H=.95,lo=5.7;
  for(const[i0,i1]of[[0,5],[5,10]]){const a=i0?C[5]-p/2:a0,b=i1<10?C[5]-p/2:a1;sel((a+b)/2,v);st();band(F,a,b,lo,top,C.slice(i0,i1).map(x=>({x,w:H,y0:lo+.02,y1:10.15,ar:H,bl:1,dp:.34})));
    mould(F,a,b,[[0,top],[.26,top+.02],[.3,top+.12],[.3,top+.28],[.24,top+.36],[-.55,top+.4]],0,i1<10?0:1);mod(F,a,b,0,.22,top-.22,top+.02,.5,.24);
    for(const x of C.slice(i0,i1)){for(const e of[-1,1]){const c=x+e*p/2,w=p/2-H+.06;if(e>0&&x!==C[9]||e<0&&x===C[0]||e>0)for(const[y0,y1,d]of[[8.78,8.86,.05],[8.86,9.06,.08],[9.06,9.18,.13]])box(F,c-w-d*.5,c+w+d*.5,y0,y1,0,d,'flrtb')}const s=F.X(x),sp=10.15-H,m=low?6:12;
      for(let i=0;i<m;i++){const t=PI*i/m,u=PI*(i+1)/m,o=(t,r,d)=>[s+Math.cos(t)*r,sp+Math.sin(t)*r,d];for(const[r0,r1,d0,d1]of low?[[H,H+.38,.07,.07]]:[[H,H+.17,.05,.05],[H+.17,H+.3,.08,.08],[H+.3,H+.38,.13,.13]])B.q(F,o(t,r0,d0),o(u,r0,d0),o(u,r1,d1),o(t,r1,d1),[0,0,1]);if(!low)for(const[r1,d0,d1,g]of[[H+.17,.05,.08,-1],[H+.3,.08,.13,-1],[H+.38,0,.13,1]])B.q(F,o(t,r1,d0),o(u,r1,d0),o(u,r1,d1),o(t,r1,d1),[Math.cos(t)*g,Math.sin(t)*g,0],'s',[.7,.7,.7,.7])}
      const k0=.15,k1=.22,y0=sp+H-.03,y1=top-.02;B.q(F,[s-k0,y0,.2],[s+k0,y0,.2],[s+k1,y1,.24],[s-k1,y1,.24],[0,0,1]);for(const e of[-1,1])B.q(F,[s+e*k0,y0,0],[s+e*k0,y0,.2],[s+e*k1,y1,.24],[s+e*k1,y1,0],[e,0,0],'s',[.7,.8,.8,.7]);B.q(F,[s-k0,y0,0],[s+k0,y0,0],[s+k0,y0,.2],[s-k0,y0,.2],[0,-1,0],'t',[.6,.6,.6,.6])}}
  sel(145,v);st();for(let i=0;i<8;i++){const h=(top-.05-5.9)/8;box(F,a0,145.9,5.9+i*h+.035,5.9+(i+1)*h,0,.07,'flrtb')}B.c=[196,188,168];solid(a0+.1,145.3,v-.5,v+.02,top+.4,12.2);solid(a0+.02,145.4,v-.58,v+.1,12.05,12.2);
  const E=wall('O',a1,31,v,0);sel(a1,40);st();box(E,31,v,lo,top+.4,-.05,0,'f');
  // iron rail with rings, and the garden behind
  for(const[p0,p1]of[[145.4,160],[160,a1]]){const s=F.X(p0),t=F.X(p1);lattice(F,Math.min(s,t),Math.max(s,t),top+.4,12.0,-.2);ctx.colliders.push(['w',...W(-p0,v),...W(-p1,v)])}
  sel(165,30);solid(160.9,a1,30.2,30.52,9.5,11.5);sel(160,38);set(MAT.GRASS,[92,112,62]);for(let p=a0;p<a1-.1;p+=11.2)sheet([[p,30.5,11.02],[Math.min(a1,p+11.2),30.5,11.02],[Math.min(a1,p+11.2),v-.5,11.02],[p,v-.5,11.02]]);set(MAT.PLAIN,[30,44,22]);hedge(145.6,a1-.5,44.2,44.95,11,12.3)}
// trellis of crossed iron straps between two rails
function lattice(F,s,t,y,y1,d){if(low)return iron(F,s,t,y,y1,d);const C=B.c,M=B.m;B.m=MAT.PLAIN;B.c=IRON;const n=Math.round((t-s)/.5),p=(t-s)/n,a=y+.12,b=y1-.2,bar=(x0,h0,x1,h1,w)=>{const l=Math.hypot(x1-x0,h1-h0),nx=-(h1-h0)/l*w,ny=(x1-x0)/l*w;for(const g of[1,-1])B.q(F,[x0-nx,h0-ny,d+.012*g],[x1-nx,h1-ny,d+.012*g],[x1+nx,h1+ny,d+.012*g],[x0+nx,h0+ny,d+.012*g],[0,0,g])};for(let i=0;i<n;i++){const c=s+i*p;bar(c,a,c+p,b,.016);bar(c+p,a,c,b,.016);bar(c+p/2-.05,(a+b)/2,c+p/2+.05,(a+b)/2,.05)}for(const h of[a,b,y1])for(const g of['ftb'])B.box(F,s,t,h-.02,h+.02,d-.02,d+.02,'ftb');for(const h of[a,b,y1])B.q(F,[s,h-.02,d-.02],[t,h-.02,d-.02],[t,h+.02,d-.02],[s,h+.02,d-.02],[0,0,-1]);for(let i=0;i<=n;i+=4){const c=s+i*p;B.box(F,c-.025,c+.025,y,y1+.05,d-.025,d+.025,'flr')}B.c=C;B.m=M}
function hedge(a0,a1,v0,v1,h0,h1){const n=low?4:30,H=(i,j)=>{const t=Math.sin(i*12.9+j*78.2)*43758.5;return t-Math.floor(t)};for(let i=0;i<n;i++){const p=a0+(a1-a0)*i/n,q=a0+(a1-a0)*(i+1)/n,y=h1-.12+.2*H(i,1),z=h1-.12+.2*H(i+1,1);sheet([[p,v1,h0],[q,v1,h0],[q,v1,z],[p,v1,y]],[0,1,.1]);sheet([[p,v0,h0],[q,v0,h0],[q,v0,z],[p,v0,y]],[0,-1,.1]);sheet([[p,v0,y],[q,v0,z],[q,v1,z],[p,v1,y]])}}
// iron railing: a sheet of bars, with top rail and posts near by; spear: pointed heads
function iron(F,s,t,y,y1,d,spear=0){const K=[B.m,B.c,B.bake,B.flag];B.m=MAT.PLAIN;B.c=IRON;B.bake=false;B.flag=10;for(const g of[1,-1]){const P=F.at(s,d),Q=F.at(t,d),i=[[P,0,0],[Q,t-s,0],[Q,t-s,y1-y],[P,0,y1-y]].map(([r,u,h])=>B.v(r[0],r[1],y+h,F.nx*g,F.ny*g,0,u,h,S1,S1,1));B.tri(i[0],i[1],i[2]);B.tri(i[0],i[2],i[3])}B.flag=0;
  near(F,(s+t)/2,()=>{for(const h of[y+.1,y1-.22])B.box(F,s,t,h,h+.035,d-.02,d+.02,'ftb');const n=Math.round((t-s)/2.4)||1;for(let i=0;i<=n;i++){const c=s+(t-s)*i/n;B.box(F,c-.03,c+.03,y,y1+.12,d-.03,d+.03,'flrt')}if(spear){const m=Math.round((t-s)/.26);for(let i=0;i<m;i++){const c=s+(i+.5)*(t-s)/m;B.q(F,[c-.035,y1-.04,d+.01],[c+.035,y1-.04,d+.01],[c,y1+.13,d+.01],[c,y1+.13,d+.01],[0,0,1])}}});[B.m,B.c,B.bake,B.flag]=K}
// ==== pavements round the houses, and the area rails on the street
function grounds(){const X=sg>0?XE[0]:161,M=sg>0?11.5:11.5;set(MAT.YORK,PAVE);B.bake=false;
  const gh=a=>Math.max(10.2,ctx.GH(...W(sg*a,NV-.15)));for(let a=ROOM;a<X-.1;){const b=Math.min(X,a+12);sel((a+b)/2,-5);set(MAT.YORK,PAVE);const z=a<49&&a>=23?G:M;sheet([[a,NV,gh(a)],[b,NV,gh(b)],[b,NV+2.2,M],[a,NV+2.2,M]]);sheet([[a,NV+2.2,M],[b,NV+2.2,M],[b,12,M],[a,12,M]]);a=b}
  sel(20,15);sheet([[19.9,12,G],[24.9,12,G],[24.9,31.4,G],[19.9,31.4,G]]);sheet([[19.9,12,G],[24.9,12,G],[24.9,12,M],[19.9,12,M]],[0,1,0]);
  set(MAT.GRASS,[66,84,42]);sheet([[ROOM-.05,1.65,GL],[19.9,1.65,GL],[19.9,31.4,GL],[ROOM-.05,31.4,GL]]);if(sg>0)sheet([[11.1,-1.1,GL],[18.4,-1.1,GL],[18.4,4.05,GL],[11.1,4.05,GL]]);
  if(sg>0){sheet([[Q2-.2,12,11.3],[X,12,11.3],[X,31.4,11.3],[Q2-.2,31.4,11.3]]);st();const E=wall('O',X,NV,31.4,0);for(let v=NV;v<31;v+=8){sel(X,v);st();box(E,v,Math.min(31.4,v+8),ctx.GH(...W(sg*(X+.6),v+4))-1.2,11.5,-.3,0,'ft');iron(E,Math.min(E.X(v),E.X(Math.min(31.4,v+8))),Math.max(E.X(v),E.X(Math.min(31.4,v+8))),11.5,12.6,-.15,1)}ctx.colliders.push(['w',...W(X,-6),...W(X,31.4)])}
  else{const E=wall('O',161,NV,30.6,0);sel(161,12);st();box(E,NV,30.6,7.4,11.5,-.2,0,'f')}
  // the garden's retaining wall beside the flank, with its balustrade, and the iron gate to the area
  st();B.c=[205,197,176];const run=sg>0?[[11.1,4],[11.1,-1.1],[18.4,-1.1],[18.4,1.65],[19.9,1.65],[19.9,31.2]]:[[ROOM,4.2],[ROOM,1.65],[19.9,1.65],[19.9,31.2]];sel(19.9,14);
  for(let i=0;i<run.length-1;i++){const p=W(sg*run[i][0],run[i][1]),q=W(sg*run[i+1][0],run[i+1][1]),F=new Frame(sg>0?[q,p]:[p,q]),L=F.L;F.R=null;const e=sg>0?[i<run.length-2,i>0]:[i>0,i<run.length-2];const B0=G-.4,n=Math.max(1,Math.round(L/3.4));
    B.box(F,0,L,B0,12.62,-.36,0,'flrt');B.q(F,[0,B0,-.36],[L,B0,-.36],[L,12.62,-.36],[0,12.62,-.36],[0,0,-1]);B.box(F,0,L,12.5,12.66,-.4,.05,'ftb');rail(F,0,L,12.64,13.5,-.32,-.04,L<2?[[0,L]]:[...Array(n+1)].map((_,k)=>[Math.max(0,L*k/n-.3),Math.min(L,L*k/n+.3)]),{p:.1,c:.15,k:.27,r:.09,two:1});ctx.colliders.push(['w',...p,...q])}
  {st();B.c=[205,197,176];sel(21,31);solid(17.3,25.05,31.1,31.42,9.8,12.62);solid(17.26,25.05,31.05,31.48,12.62,12.76);ctx.colliders.push(['w',...W(sg*17.3,31.25),...W(sg*25,31.25)]);sel(19.9,0);solid(22.5,23.5,-.75,-.1,11.1,13.3);solid(22.42,23.58,-.83,-.02,13.1,13.3);const F=wall('N',-.45,18.5,22.5,0),[s,t]=so(F,18.5,22.5);iron(F,s,t,11.45,13.0,0,1);ctx.colliders.push(['w',...W(sg*18.4,-.45),...W(sg*23.5,-.45)])}
  // strips the survey leaves open beside the houses
  B.bake=false;set(MAT.YORK,PAVE);const low1=(a,v,d=.03)=>[a,v,ctx.GH(...W(sg*a,v))-d];sel(ROOM,-4);sheet([[ROOM,NV,10.4],[ROOM,1.8,10.4],[ROOM,1.8,M],[ROOM,NV,M]],[-1,0,0]);
  if(sg<0){for(let v=NV;v<1.5;v+=3)sheet([low1(14,v),low1(ROOM+.1,v),low1(ROOM+.1,Math.min(1.8,v+3)),low1(14,Math.min(1.8,v+3))]);for(let v=NV;v<30;v+=8){sel(162,v);const w=Math.min(30.4,v+8);sheet([[160.8,v,low1(164.5,v)[2]],low1(164.5,v),low1(164.5,w),[160.8,w,low1(164.5,w)[2]]])}}
  // the setts of the forecourt
  if(sg>0)for(let a=49.3;a<125;a+=19)for(const[p,q]of[[-9,4.4]]){const b=Math.min(125.4,a+19);sel((a+b)/2,-2);set(MAT.SETT,[104,108,116]);sheet([[a,p,M+.02],[b,p,M+.02],[b,q,M+.02],[a,q,M+.02]])}
  else for(let a=46;a<111;a+=22){const b=Math.min(111,a+22);sel((a+b)/2,0);set(MAT.ASPHALT,[86,86,88]);sheet([[a,-4.4,M+.02],[b,-4.4,M+.02],[b,4.3,M+.02],[a,4.3,M+.02]])}
  // railings between the porches
  const R=sg>0?[[33.9,44.9,-5.6],[25.2,29.3,-5.2],[49.3,55.8,4.6],[65.7,79.2,4.6],[90.8,102.8,4.6],[119.5,125.4,4.6],[125.7,133.5,-1.6],[140,147.2,-1.6]]:[[25.4,38.2,-3.6],[47.3,49.2,-4.6],[54.35,70.3,-4.6],[77.8,101,-4.6],[104.8,111,-4.6],[111.5,118.9,-5.4],[125.1,137.6,-5.4],[144.5,160.4,-8.2],[46,52.7,4.4],[66.9,72,4.4],[72.6,79.4,3.4],[96,106,3.4]];
  for(const[a,b,v]of R){const F=wall('N',v,a,b,0),[s,t]=so(F,a,b);sel((a+b)/2,v);set(MAT.YORK,STONE);box(F,a,b,11.2,11.68,-.18,.0,'ftlr');B.q(F,[s,11.2,-.18],[t,11.2,-.18],[t,11.68,-.18],[s,11.68,-.18],[0,0,-1]);iron(F,s,t,11.68,12.75,-.09,1);ctx.colliders.push(['w',...W(sg*a,v),...W(sg*b,v)])}}
// openwork iron piers at the two carriage gates of the western forecourt
function gates(){st();for(const[p,q]of[[49.2,50.05],[53.3,54.35],[70.3,71.9],[76.3,77.8]]){const v=-4.6,F=wall('N',v,p,q,0),[s,t]=so(F,p,q);sel((p+q)/2,v);B.bake=false;B.m=MAT.YORK;B.c=STONE;solid(p-.08,q+.08,v-.1,v+.55,11,11.62);B.m=MAT.PLAIN;B.c=IRON;
    for(const d of[0,-.42])iron(F,s,t,11.62,14.1,d,1);near(F,(s+t)/2,()=>{for(const c of[s,t-.06])for(const d of[0,-.42]){B.box(F,c,c+.06,11.62,14.35,d-.06,d,'flrt');B.q(F,[c,11.62,d-.06],[c+.06,11.62,d-.06],[c+.06,14.35,d-.06],[c,14.35,d-.06],[0,0,-1])}for(const h of[12.5,13.45,14.02])for(const c of[s,t-.04])B.box(F,c,c+.04,h,h+.05,-.45,0,'lrtb')});ctx.colliders.push(['w',...W(-p,v),...W(-q,v)]);st()}}
// grass between the western podium and the path, narrowing toward the steps
function lawn(){set(MAT.GRASS,[86,108,56],false);const A=[34,...Array.from({length:low?14:30},(_,i)=>34+(163-34)*(i+1)/(low?14:30))],e=a=>a<124?46.5+(a-16)*.075:Math.min(57,54.6+(a-124)*.065),g=(a,v)=>[a,v,ctx.GH(...W(-a,Math.max(46.3,v)))+.09];
  for(let i=1;i<A.length;i++){const a=A[i-1],b=A[i],n=a>110?4:2;sel((a+b)/2,48);for(let j=0;j<n;j++){const V=(a,t)=>g(a,45.2+(e(a)-45.2)*t);sheet([V(a,j/n),V(b,j/n),V(b,(j+1)/n),V(a,(j+1)/n)])}}}
export function build(c){ctx=c;B=c.B;low=B.low;rects=new Map();sd=7;const K=[B.m,B.c,B.bake,B.flag,B.R];B.flag=0;B.emis=0;B.ao=1;B.R=null;
  for(const s of[1,-1]){sg=s;podium();plinth();colonnade();pavilion(30);pavilion(130);gable();flanks();street();roofs();grounds();if(s<0){wing();arches();lawn();gates()}
    for(const[p,q]of[[[24.9,31.2],[146,31.2]],[[23.5,4],[23.5,31]],[[25,-2],[25,5]]])c.colliders.push(['w',...W(s*p[0],s&&p[1]),...W(s*q[0],q[1])])}
  B.flag=0;B.bake=false;[B.m,B.c,B.bake,B.flag,B.R]=K}
