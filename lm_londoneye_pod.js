// London Eye: one capsule, set out level in its own axes (t across the wheel, s along the river, z up) and repeated thirty-two times.
import{MAT,rng}from'./builder.js?v=9e65f2b7';
import{PI,cos,sin,abs,max,min,hyp,mix,W,wd,P,sub,add,cr,un,lerp,mt,WHITE,DARK,STEEL,GREYW,PINK}from'./lm_londoneye_kit.js?v=9e65f2b7';
export const PHASE=4.73*PI/180;
const C0=.45,LEN=3.95,RAD=2.0,LILAC=mt([188,188,200],.12),BELLY=mt([110,114,121],.15);
const rho=t=>{const u=min(1,abs(t-C0)/LEN);return RAD*Math.pow(max(0,1-Math.pow(u,2.5)),.5)};
const asn=v=>Math.asin(max(-1,min(1,v)));
export const FLOOR=-1.13;
const LV=[-1.34,-1.2,-1.07,-.08,1.1]; // top of the belly, dark band, pink band, middle mullion, edge of the roof
export function pods(K){for(let k=0;k<32;k++)pod(K,P(PHASE+k*PI/16,65.6,0),k)}
function pod(K,o,k){const{low,B}=K,q=(t,s,z)=>{const d=wd(s,t,z);return[o[0]+d[0],o[1]+d[1],o[2]+z]};K.at(o);
  // point on the egg: t along, th round from the horizontal (g = side), e = how far proud
  const on=(t,th,g,e=0)=>{const r=rho(t)+e;return q(t,g*r*cos(th),r*sin(th))},nm=(t,th,g)=>{const a=rho(t-.02),b=rho(t+.02),sl=(a-b)/.04;return un(wd(g*cos(th),sl,sin(th)))};
  const TS=low?[-3.5,-3.25,-2.663,-1.3,1.3,3.2,4.0,4.4]:[-3.5,-3.44,-3.25,-3.002,-2.854,-2.663,-1.95,-1.3,-.4,.45,1.3,2,2.7,3.2,3.562,3.754,3.902,4.15,4.34,4.4];
  const th=(t,l)=>{const r=rho(t);return r<1e-4?0:asn(l/r)};
  const hi=o[2]>34,strip=(i,g,f0,f1,n,inn=0)=>{const t0=TS[i],t1=TS[i+1],row=[];for(let j=0;j<=n;j++){const a=mix(f0(t0),f1(t0),j/n),b=mix(f0(t1),f1(t1),j/n),s=inn?-1:1,u=nm(t0<-3.49?-3.45:t0,a,g),v=nm(t1>4.39?4.35:t1,b,g);row.push([K.v(on(t0,a,g,-inn),u.map(x=>x*s)),K.v(on(t1,b,g,-inn),v.map(x=>x*s))])}for(let j=0;j<n;j++){B.tri(row[j][0],row[j][1],row[j+1][1]);B.tri(row[j][0],row[j+1][1],row[j+1][0])}};
  const L=l=>t=>th(t,l),HP=()=>PI/2,LP=()=>-PI/2,mid=i=>TS[i]>=-1.31&&TS[i+1]<=1.31;
  for(let i=0;i<TS.length-1;i++)for(const g of[-1,1]){K.c(BELLY);strip(i,g,LP,L(LV[0]),low?2:hi?3:4);K.c([34,32,38]);strip(i,g,L(LV[0]),L(LV[1]),1);K.c(PINK);strip(i,g,L(LV[1]),L(LV[2]),1);if(mid(i)){K.c(LILAC);strip(i,g,L(LV[4]),HP,low?1:3);K.c([226,227,232]);if(!low)strip(i,g,L(LV[4]),HP,1,.07)}}
  // glazing
  K.glass(o,()=>{for(let i=0;i<TS.length-1;i++)for(const g of[-1,1]){strip(i,g,L(LV[2]),L(LV[4]),low?1:2);if(!mid(i))strip(i,g,L(LV[4]),HP,low?1:2);if(!low||i%2===1)for(let j=0;j<(low?1:hi?2:3);j++){strip(i,g,L(LV[2]),L(LV[4]),1,.03+j*(hi?.04:.02));if(!mid(i))strip(i,g,L(LV[4]),HP,1,.03+j*.02)}}},[70,98,100]);K.at(o);
  // floor and what stands on it
  K.c([84,87,92]);{const A=[];const n=low?8:16;for(let i=0;i<n;i++){const t=i/n*2*PI,x=C0+cos(t)*3.35,w=Math.sqrt(max(0,rho(x)**2-FLOOR**2));A.push([x,(sin(t)>=0?1:-1)*min(abs(sin(t))*2,max(.2,w))])}const Q=A.map(([t,s])=>q(t,s,FLOOR));K.face(Q,[0,0,1],.85)}
  // the two ring bearings, each a double track with clips
  for(const t of[-1.3,1.3]){const r=rho(t),n=low?10:hi?16:26,pr=low?[[0,-.16],[.13,-.16],[.13,.16],[0,.16]]:hi?[[-.03,-.19],[.1,-.19],[.03,-.05],[.03,.05],[.14,.19],[-.03,.19]]:[[-.03,-.19],[.1,-.19],[.1,-.05],[.03,-.05],[.03,.05],[.14,.05],[.14,.19],[-.03,.19]];K.c(WHITE);for(let j=0;j<pr.length-1;j++){if(!low&&j===(hi?2:3))K.c([142,128,112]);else if(j===(hi?3:4))K.c(WHITE);const[a,x]=pr[j],[b,y]=pr[j+1];K.turn(q(t,0,0),wd(0,1,0),[[r+a,x],[r+b,y]],n)}
    if(!low){K.at(o,'hi').c([196,199,202]);if(!hi)for(let j=0;j<12;j++){const a=j/12*2*PI+.1,c=(R,d)=>q(t+d,cos(a)*R,sin(a)*R);K.bar(c(r+.05,-.17),c(r+.05,.17),.05,.22,un(sub(c(r+1,0),c(r,0))))}K.at(o)}}
  // dark glazing bars
  const bars=low?[]:[['z',LV[3],.075],['z',LV[4],.07]];K.at(o,'hi').c([38,42,46]);
  for(const[,l,w]of bars)for(const g of[-1,1])for(let i=0;i<TS.length-1;i++){const t0=TS[i],t1=TS[i+1];if(rho(t0)<abs(l)&&rho(t1)<abs(l))continue;const f=(t,e,d)=>on(t,th(t,l+e),g,d),A=[f(t0,-w/2,.02),f(t1,-w/2,.02),f(t1,w/2,.02),f(t0,w/2,.02)],n=nm((t0+t1)/2,th((t0+t1)/2,l),g);K.face(A,n);if(!hi)K.face(A.map(p=>add(p,n,-.05)),n.map(v=>-v))}
  for(const t of low?[]:[-2.55,-3.2,2.85,3.85])for(const g of[-1,1]){const a0=th(t,LV[2]),n=8;for(let j=0;j<n;j++){const a=mix(a0,PI/2,j/n),b=mix(a0,PI/2,(j+1)/n),A=[on(t-.035,a,g,.02),on(t+.035,a,g,.02),on(t+.035,b,g,.02),on(t-.035,b,g,.02)],m=nm(t,(a+b)/2,g);K.face(A,m);if(!hi)K.face(A.map(p=>add(p,m,-.05)),m.map(v=>-v))}
    K.c([206,209,212]);for(const l of[LV[3],LV[4]])if(rho(t)>abs(l)){const a=th(t,l);K.disc(on(t,a,g,.03),nm(t,a,g),.07,6)}K.c([38,42,46])}
  if(!low){
    // door at the landward end: frame, leaves, and the step that meets the platform
    K.c([30,33,37]);for(const s of[-.95,0,.95]){const z0=-1.05,z1=1.0,f=z=>{let t=4.4;const R=hyp(s,z);while(rho(t)<R&&t>1)t-=.02;return q(t+.02,s,z)};let a=f(z0);for(let j=1,J=hi?3:6;j<=J;j++){const b=f(mix(z0,z1,j/J));K.bar(a,b,.07,.05,wd(0,1,0),0);a=b}}
    K.c([118,122,126]);K.bar(q(3.55,0,-1.33),q(4.85,0,-1.33),2.3,.1);K.c([66,70,74]);K.bar(q(4.8,0,-1.42),q(4.95,0,-1.42),2.3,.16);
    // machinery doors, louvres, lamp and vent
    for(const g of[-1,1]){K.c([86,88,94]);for(const[t0,t1]of[[-2.75,-1.75],[1.75,2.95]])for(let j=0;j<4;j++){const a=-.86-j*.06,t2=.02;const A=[on(t0,a-.022,g,t2),on(t1,a-.022,g,t2),on(t1,a+.022,g,t2),on(t0,a+.022,g,t2)];K.face(A,nm((t0+t1)/2,a,g))}K.c([40,42,46]);for(const[t0,t1]of[[-.35,.45],[-2.2,-1.7],[1.9,2.4]]){const a=-1.28;K.face([on(t0,a-.09,g,.02),on(t1,a-.09,g,.02),on(t1,a+.09,g,.02),on(t0,a+.09,g,.02)],nm((t0+t1)/2,a,g))}
      // the operator's name on the middle pane
      {const a=-.28,c=on(0,a,g,.035),n=wd(g*cos(a),0,sin(a)),R=wd(0,g,0).map(v=>v*-g*g),RR=g>0?wd(0,-1,0):wd(0,1,0);const rr=un(cr([0,0,1],n)),U=un(cr(n,rr)),w=(x,y)=>add(add(c,rr,x),U,y);K.c(PINK);K.face([w(-.28,.02),w(.95,.02),w(.95,.30),w(-.28,.30)],n);K.text('lastminute.com',add(w(.335,.165),n,.012),rr,U,.25,[255,255,255],{w:1.15});K.text('London Eye',add(w(.335,-.14),n,.006),rr,U,.32,PINK,{w:1.25});K.c(PINK);const z=w(-.72,.06);K.disc(z,n,.25,14,.19);if(!hi)for(let j=0;j<14;j++){const f=j/14*2*PI,e=add(add(z,rr,cos(f)*.29),U,sin(f)*.29);K.face([add(add(e,rr,-.035),U,-.035),add(add(e,rr,.035),U,-.035),add(add(e,rr,.035),U,.035),add(add(e,rr,-.035),U,.035)],n)}K.face([add(z,rr,-.14),add(add(z,rr,-.11),U,-.2),add(z,U,.03),add(add(z,rr,.11),U,-.2),add(z,rr,.14),add(z,U,.1)].slice(0,5),n)}}
    K.c([214,216,220]);K.turn(q(-.1,0,1.97),[0,0,1],[[.34,0],[.34,.07],[.24,.1],[0,.1]],12);
    // rails round the inside, a long oval bench
    K.c(STEEL);if(!hi)for(const z of[-.12,-.5]){const Q=[];for(let i=0;i<20;i++){const a=i/20*2*PI,x=C0+cos(a)*3.3,w=Math.sqrt(max(.01,rho(x)**2-.3))-.16;Q.push(q(x,Math.sign(sin(a)||1)*min(abs(sin(a))*2.4,max(.1,w)),z))}K.sweep(Q,.022,3,1)}
    K.c([132,92,58]);{const Q=[];for(let i=0;i<14;i++){const a=i/14*2*PI;Q.push([.2+cos(a)*1.15,sin(a)*.38])}const T=Q.map(([t,s])=>q(t,s,FLOOR+.45));K.face(T,[0,0,1]);for(let i=0;i<14;i++){const j=(i+1)%14,m=[(Q[i][0]+Q[j][0])/2-.2,(Q[i][1]+Q[j][1])/2];K.face([q(...Q[i],FLOOR),q(...Q[j],FLOOR),T[j],T[i]],un(wd(m[1]*6,m[0],0)))}}
    crowd(K,q,k)}
  else{K.at(o);K.c([60,62,70]);for(const s of[-.9,.8])K.face([q(-2.2,s,FLOOR),q(2.6,s,FLOOR),q(2.6,s,.2),q(-2.2,s,.2)].map(p=>p),wd(Math.sign(s),0,0))}}
const COAT=[[34,38,52],[28,28,30],[120,36,40],[196,190,178],[70,84,110],[150,120,84],[60,70,56],[210,214,220],[176,120,40],[92,60,76]],SKIN=[[226,184,158],[196,146,116],[120,82,62],[236,200,176]],HAIR=[[40,30,26],[90,62,40],[30,28,28],[150,120,80],[130,126,122]];
// passengers: few planes, but heads over shoulders over hips, each facing out through the glass
function crowd(K,q,k){const r=rng(900+k),hi=q(0,0,0)[2]>34,n=(hi?4:5)+Math.floor(r()*4),used=[];for(let i=0;i<n*3&&used.length<n;i++){const a=r()*2*PI,t=C0+cos(a)*(2.5+r()*.5),w=Math.sqrt(max(.1,rho(t)**2-.9))-.35,s=(sin(a)<0?-1:1)*w*(.55+.45*r());if(used.some(u=>hyp(u[0]-t,u[1]-s)<.5)||abs(s)<.5&&abs(t-.2)<1.4)continue;used.push([t,s]);const r0=r(),hs=.92+r()*.14,h=Math.atan2(s,t-C0)+(r0-.5)*.9,c=cos(h),d=sin(h);(hi?far:person)(K,(x,y,z)=>q(t+c*y-d*x,s+d*y+c*x,FLOOR+z*hs),r)}}
// the same seen from far below: coat, legs, head
function far(K,f,r){const pick=a=>a[Math.floor(r()*a.length)];const pr=(R,c)=>{K.c(c);for(let j=0;j<R.length-1;j++)for(let i=0;i<4;i++){const q=(k,m)=>{const a=m*PI/2+PI/4,[z,x,y]=R[k];return f(cos(a)*x*1.3,sin(a)*y*1.3,z)},P=[q(j,i),q(j,i+1),q(j+1,i+1),q(j+1,i)];K.face(P,un(sub(f(cos(i*PI/2+PI/2),sin(i*PI/2+PI/2),1),f(0,0,1))))}};pr([[0,.12,.08],[.8,.16,.11]],pick(COAT));pr([[.78,.19,.12],[1.34,.23,.13],[1.48,.09,.08]],pick(COAT));const sk=pick(SKIN),h=pick(HAIR);pr([[1.48,.07,.08],[1.66,.08,.09]],sk);pr([[1.62,.085,.095],[1.75,.05,.06]],h)}
export function person(K,f,r){const pick=a=>a[Math.floor(r()*a.length)],coat=pick(COAT),leg=pick(COAT),sk=pick(SKIN),up=r()<.3;
  const ring=(z,a,b)=>{const o=[];for(let i=0;i<6;i++){const t=i/6*2*PI+.5;o.push([cos(t)*a,sin(t)*b,z])}return o},loft=(R)=>{for(let j=0;j<R.length-1;j++)for(let i=0;i<6;i++){const a=R[j][i],b=R[j][(i+1)%6],c=R[j+1][(i+1)%6],d=R[j+1][i],P=[a,b,c,d].map(p=>f(...p));const m=f((a[0]+b[0])/2*2,(a[1]+b[1])/2*2,(a[2]+c[2])/2),o=f(0,0,(a[2]+c[2])/2);K.face(P,un(sub(m,o)))}const T=R[R.length-1];K.face(T.map(p=>f(...p)),[0,0,1])};
  K.c(leg);for(const x of[-.1,.1])K.tube(f(x,0,0),f(x*.9,0,.84),.07,5,.095);K.c(coat);loft([ring(.78,.19,.13),ring(1.05,.16,.12),ring(1.34,.22,.135),ring(1.46,.14,.1)]);
  for(const g of[-1,1]){const e=f(g*.27,up&&g>0?.16:.02,up&&g>0?1.2:1.06),h=up&&g>0?f(g*.1,.34,1.42):f(g*.24,.14,.86);K.tube(f(g*.21,0,1.38),e,.055,4);K.tube(e,h,.045,4)}
  K.c(sk);K.ball(f(0,.01,1.6),.08,.09,.11,6,4);K.c(pick(HAIR));K.ball(f(0,-.02,1.64),.092,.1,.1,6,4)}
