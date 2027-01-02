// The Coutts block: Nash's four round corners with their "pepperpot" domes, and the tall glass front let into the Strand side.
// Corner circles come from the map outline, dome heights and the glazed gap from the laser survey.
import{MAT,Frame}from'./builder.js?v=bfe8897f';
import{glass,sign}from'./facade.js?v=bfe8897f';
const ST=[230,225,212],LEAD=[132,137,138],BRZ=Object.assign([62,52,42],{mt:.8}),PI=Math.PI;
export function couttsPlan(D){const b=D.b.find(b=>b.i===418);if(!b||b.pots)return;b.pots=1;if(b.up?.[1])b.up[1][1]=b.up[1][1].slice(0,-2);
  // the gap for the glass front: one straight wall three metres back, in place of the jogs between points 4 and 11
  const q=b.p,k=[-190,229],P=[q[8],q[9],q[8]+k[0],q[9]+k[1],q[22]+k[0],q[23]+k[1],q[22],q[23]];b.p=[...q.slice(0,8),...P,...q.slice(24)];b.e=[...b.e.slice(0,4),1,1,1,...b.e.slice(11)];b.nh=[...b.nh.slice(0,4),0,0,0,...b.nh.slice(11)]}
function pot(B,x,y,top){const set=(m,c)=>{B.m=m;B.c=c},r=2.72,z=top-4.7,seg=B.low?20:40,dr=z+2.75;B.sel(x,y,'hero');set(MAT.STUCCO,ST);
  B.lathe(x,y,[[r+.42,z-3.2],[r+.42,z+.12],[r+.3,z+.2],[r+.2,z+.26],[r-.16,z+.28],[r-.16,dr-.42]],seg);
  B.lathe(x,y,[[r-.17,dr-.425],[r+.02,dr-.42],[r+.06,dr-.3],[r+.06,dr-.1],[r+.14,dr-.06],[r+.36,dr+.02],[r+.42,dr+.12],[r+.42,dr+.2],[r+.1,dr+.26]],seg);
  const N=12;for(let i=0;i<N;i++){const f=(a,w,q)=>{const c=[x+Math.cos(a)*q,y+Math.sin(a)*q],t=[-Math.sin(a),Math.cos(a)];return new Frame([[c[0]-t[0]*w,c[1]-t[1]*w],[c[0]+t[0]*w,c[1]+t[1]*w]])},a=(i+.5)*2*PI/N,b=i*2*PI/N;
    // paired half-columns between round-headed openings
    for(const e of[-1,1]){const u=b+e*.075,q=[x+Math.cos(u)*(r-.1),y+Math.sin(u)*(r-.1)];set(MAT.STUCCO,ST);B.lathe(q[0],q[1],[[.15,z+.28],[.15,z+.36],[.115,z+.42],[.1,dr-.62],[.13,dr-.58],[.16,dr-.5],[.16,dr-.42]],B.low?6:10)}
    const F=f(a,.42,r-.12);set(MAT.PLAIN,[46,46,48]);const c=.42,h0=z+.62,sp=dr-1.0,w=.27;B.panel(F,c-w,c+w,h0,sp,.012);const o=B.fv(F,c,sp,.012,0,0,1,0,0,1),I=[];for(let k=0;k<=8;k++)I.push(B.fv(F,c+Math.cos(k*PI/8)*w,sp+Math.sin(k*PI/8)*w,.012,0,0,1,0,0,1));for(let k=0;k<8;k++)B.tri(o,I[k],I[k+1]);
    set(MAT.STUCCO,ST);B.box(F,c-w-.07,c+w+.07,h0-.08,h0,-.05,.09,'flrtb');for(const e of[-1,1])B.box(F,c+e*(w+.035)-.035,c+e*(w+.035)+.035,h0,sp,-.05,.05,'flr')}
  // ribbed lead dome, lantern knob and ball
  const R=r+.02,H=top-dr-.55,D=k=>[Math.cos(k)*R*(1-.04*Math.sin(2*k)),dr+.24+Math.sin(k)*H];set(MAT.LEAD,LEAD);const pr=[];for(let i=0;i<=9;i++)pr.push(D(i/9*1.49));B.lathe(x,y,pr,seg);
  if(!B.low)for(let i=0;i<N*2;i++){const a=i*PI/N,F=new Frame([[x-Math.sin(a)*-.035,y+Math.cos(a)*-.035],[x-Math.sin(a)*.035,y+Math.cos(a)*.035]]);for(let k=0;k<7;k++){const p=D(k/9*1.49),q=D((k+1)/9*1.49),l=Math.hypot(q[0]-p[0],q[1]-p[1]),n=[(q[1]-p[1])/l,-(q[0]-p[0])/l],o=.05,s=F.nx*Math.cos(a)+F.ny*Math.sin(a)>0?1:-1;const V=(r0,h,e)=>[.035+e*.035,h+n[1]*o,s*(r0+n[0]*o)],W=(r0,h,e)=>[.035+e*.035,h,s*r0];
      B.q(F,V(...p,-1),V(...p,1),V(...q,1),V(...q,-1),[0,n[1],s*n[0]]);for(const e of[-1,1])B.q(F,W(...p,e),W(...q,e),V(...q,e),V(...p,e),[e,0,0],'s')}}
  const y1=dr+.24+H;B.lathe(x,y,[[.34,y1-.12],[.36,y1+.02],[.22,y1+.08],[.14,y1+.2],[.12,y1+.42],[.2,y1+.48],[.25,y1+.62],[.2,y1+.76],[.06,y1+.86],[.03,y1+1.3],[0,y1+1.32]],B.low?8:14)}
export function coutts(B,ctx){const{D,GH}=ctx;if(!D.b.find(b=>b.i===418))return;B.ao=1;B.flag=0;B.emis=0;
  for(const p of[[-218.9,-44.6,35.7],[-217.7,-119.6,34.7],[-206.7,-119.6,34.7],[-118.2,-45.4,34.6]])pot(B,...p);
  const F=new Frame([[-169.6,-94.3],[-150.2,-77.8]]),L=F.L,q=F.at(L/2,.5),g=Math.min(GH(...F.at(1,.3)),GH(...F.at(L-1,.3)))-.05,d=-.6,n=9,w=L/n,top=27.7,lv=[g+.12,g+3.5,g+6.4,g+9.2,g+12,top],set=(m,c)=>{B.m=m;B.c=c};F.R=null;
  B.sel(q[0],q[1],'hero');for(let i=0;i<n;i++)for(let k=0;k<5;k++)glass(B,F,i*w,(i+1)*w,lv[k],lv[k+1],d,k?1:5,i*37+k*61+11,BRZ);
  B.sel(q[0],q[1],'hi');set(MAT.PLAIN,BRZ);B.flag=12;for(let i=0;i<=n;i++){const s=Math.min(L-.08,Math.max(.08,i*w));B.box(F,s-.07,s+.07,g,top,d-.05,d+.2,'flr')}for(let i=0;i<n;i++)B.box(F,(i+.5)*w-.03,(i+.5)*w+.03,g+3.5,top,d-.05,d+.08,'flr');for(const y of lv.slice(1,5))B.box(F,0,L,y-.1,y+.1,d-.05,d+.14,'ftb');B.flag=0;
  set(MAT.GRANITE,[150,146,140]);B.box(F,0,L,g-.3,g+.12,d-.3,d+.24,'ft');set(MAT.PLAIN,[54,46,38]);B.box(F,0,L,top,top+.55,-5,d+.28,'fltrb');
  // the bank's name over the doors
  B.box(F,L/2-w*1.5,L/2+w*1.5,g+3.05,g+3.95,d,d+.34,'flrtb');const e=ctx.txt('COUTTS & CO','serif');if(e){B.emis=70;const h=.62,W=e.w/64*h/2;sign(B,F,L/2-W,L/2+W,g+3.5-h/2,g+3.5+h/2,d+.35,e,[222,190,120]);B.emis=0}
  const a=F.at(0,d),z=F.at(L,d);ctx.colliders.push(['w',a[0],a[1],z[0],z[1]]);B.c=[200,200,200];B.m=MAT.PLAIN}
