// Victorian glass: acid-etched grounds left frosted around clear scrolls, and brilliant-cut lines - V grooves whose two sides catch different parts of the sky.
import{sign}from'./facade.js?v=aeb3b9e0';
const PI=Math.PI,cos=Math.cos,sin=Math.sin,FR=[186,198,194],BC=[236,244,240];
// a ribbon along points [s,h], w wide (number or function of 0..1); o.v: cut as a groove with two facets
export function strip(X,G,P,w,d,o={}){const{B}=X,n=P.length,W=i=>typeof w==='function'?w(i/(n-1)):w,rows=[];for(let i=0;i<n;i++){const a=P[Math.max(0,i-1)],b=P[Math.min(n-1,i+1)],l=Math.hypot(b[0]-a[0],b[1]-a[1])||1,p=[-(b[1]-a[1])/l,(b[0]-a[0])/l],h=W(i)/2,c=P[i];
    const V=(k,nx)=>{const m=o.v?.62*nx:0,q=Math.sqrt(1-m*m);return B.fv(G,c[0]+p[0]*h*k,c[1]+p[1]*h*k,d+(o.v&&!k?.004:0),p[0]*m,p[1]*m,q,c[0],c[1],1)};rows.push(o.v?[V(-1,-1),V(0,-1),V(0,1),V(1,1)]:[V(-1,0),V(1,0)])}
  for(let i=0;i+1<n;i++)for(const[a,b]of o.v?[[0,1],[2,3]]:[[0,1]]){B.tri(rows[i][a],rows[i][b],rows[i+1][b]);B.tri(rows[i][a],rows[i+1][b],rows[i+1][a])}}
const spir=(x,y,r,t0,turn,g,n=11)=>{const P=[];for(let i=0;i<=n;i++){const t=i/n,a=t0+g*turn*2*PI*t,q=r*(1-.8*t);P.push([x+cos(a)*q,y+sin(a)*q])}return P};
const leaf=(X,G,x,y,a,l,w,d,o)=>strip(X,G,[0,.34,.7,1].map(t=>[x+cos(a)*l*t,y+sin(a)*l*t]),t=>w*(t<.1?.2:t<.5?1:t<.9?.72:.03),d,o);
// a cut star: each ray is two slopes meeting in a groove
const star=(X,G,x,y,r,d,n=8)=>{const{B}=X;for(let i=0;i<n;i++){const a=i/n*2*PI+PI/2,R=r*(i%2?.62:1),w=r*.13,b=R*.32,c=cos(a),s=sin(a),T=[x+c*R,y+s*R];for(const g of[-1,1]){const m=.6*g,V=(u,v)=>B.fv(G,u,v,d,-s*m,c*m,.8,u,v,1),p=V(x,y),q=V(...T),k=V(x+c*b-s*w*g,y+s*b+c*w*g);B.tri(p,q,k)}}};
// kind 0: tall side light, 1: middle light with lettering over the ornament, 2: small overlight
export function etch(X,G,a,z,y0,y1,d,kind,T,round){const{B,K,ctx,low}=X,{pl}=X,{at,lump,disc}=K,c=(a+z)/2,w=z-a,H=y1-y0;const fr=()=>{pl(FR);B.emis=20},bc=()=>{pl(BC,12);B.emis=0},off=()=>{B.emis=0;B.flag=0};
  const txt=(t,y,h,wd,col=[232,238,234])=>{const q=ctx.txt?.(t,'serif');if(!q)return;const r=Math.min(wd,q.w/64*h),k=r/(q.w/64);B.emis=26;sign(B,G,c-r/2,c+r/2,y-k/2,y+k/2,d+.004,q,col);B.emis=0};
  const m=Math.min(.03,w*.06);
  if(low){fr();if(kind===2){B.panel(G,a+m,z-m,y0+m,y0+m*1.6,d);B.panel(G,a+m,z-m,y1-m*1.6,y1-m,d)}else{for(const s of[a+m,z-m-.014])B.panel(G,s,s+.014,y0+m,y1-m,d);B.panel(G,a+m,z-m,y0+m,y0+m+.014,d);B.panel(G,a+w*.2,z-w*.2,y0+H*.1,y0+H*.4,d)}off();if(T)T.forEach((t,i)=>t&&txt(t,y1-H*.2-i*.16,.17,w*.86));return}
  const was=B.kind;at(G,c,'hi');
  if(kind===2){fr();for(const[p,q,r,s]of[[a+m,z-m,y0+m,y0+m+.012],[a+m,z-m,y1-m-.012,y1-m],[a+m,a+m+.012,y0+m,y1-m],[z-m-.012,z-m,y0+m,y1-m]])B.panel(G,p,q,r,s,d);const r=H*.24,cy=(y0+y1)/2;for(const g of[-1,1]){for(const k of[.16,.36]){const x=c+g*w*k;strip(X,G,spir(x,cy,r,g>0?PI:0,1.1,k<.3?-g:g,10),t=>.022*(1-.6*t),d);leaf(X,G,x+g*r,cy+r*.4,g>0?.5:PI-.5,r*.8,.03,d)}}bc();star(X,G,c,cy,H*.3,d+.003);off();B.sel(...G.at(c,0).slice(0,2),was);return}
  // frosted border, doubled, with a cut line between
  const bx=(i,t)=>{for(const[p,q,r,s]of[[a+i,z-i,y0+i,y0+i+t],[a+i,a+i+t,y0+i+t,y1-(round?w*.2:i)],[z-i-t,z-i,y0+i+t,y1-(round?w*.2:i)]])B.panel(G,p,q,r,s,d);if(!round)B.panel(G,a+i,z-i,y1-i-t,y1-i,d)};fr();bx(m,.016);bx(m+.03,.006);
  // damask in the lower part: a vase, paired scrolls rising from it, palmettes; fading out upwards
  const yb=y0+m+.06,hh=H*(kind===1?.52:.9),u=Math.min(w*.5-m-.05,.3),rows=kind===1?3:Math.max(3,Math.round(hh/(u*3.1))),st=hh/rows;
  for(let i=0;i<rows;i++){const y=yb+st*(i+.45),f=1-.35*i/rows,R=Math.min(u*.47,st*.44)*(kind===1?f:1);fr();
    for(const g of[-1,1]){const x=c+g*R*1.05;strip(X,G,spir(x,y,R,g>0?PI:0,1.3,i%2?g:-g,11),t=>.026*(1-.6*t)*f,d);const up=i%2?-1:1;for(const[k,l]of[[.35,.75],[1.15,.6]])leaf(X,G,x+g*R*.8*cos(k),y+up*R*.9*sin(k),g>0?k*up:PI-k*up,R*l,.036*f,d);leaf(X,G,c+g*.006,y-R*.95,PI/2-g*.8,R*1.15,.034*f,d)}
    leaf(X,G,c,y-st*.3,PI/2,st*.56,.034*f,d);bc();if(i%2===0)star(X,G,c,y+st*.42,R*.42,d+.004);else star(X,G,c,y+st*.42,R*.3,d+.004,4)}
  if(kind===1){fr();const y=yb+hh+.03;strip(X,G,Array.from({length:9},(_,i)=>{const t=i/8*2-1;return[c+t*(w/2-m-.04),y+.05*(1-t*t)]}),.02,d);for(let i=-2;i<=2;i++)leaf(X,G,c,y+.05,PI/2+i*.42,.11-Math.abs(i)*.018,.034,d);off();const t=(T||[]).filter(Boolean),h=Math.min(.17,(y1-y-.22)/Math.max(1,t.length));t.forEach((s,i)=>txt(s,y1-.06-h*(i+.5),h*1.02,w-.16))}
  else{bc();strip(X,G,[[a+m+.024,y0+.08],[a+m+.024,y1-.08]],.011,d+.003,{v:1});strip(X,G,[[z-m-.024,y0+.08],[z-m-.024,y1-.08]],.011,d+.003,{v:1})}
  off();B.sel(...G.at(c,0).slice(0,2),was)}
// brilliant cut door light: a lozenge of crossing grooves with a star, frosted corners
export function cut(X,G,a,z,y0,y1,d){const{B,K,pl}=X,c=(a+z)/2,w=z-a,H=y1-y0,m=.035;pl(FR);B.emis=20;for(const[gx,gy]of[[-1,-1],[1,-1],[1,1],[-1,1]]){const x=gx<0?a+m:z-m,y=gy<0?y0+m:y1-m;strip(X,G,spir(x-gx*.05,y-gy*.05,.045,gy>0?PI/2:-PI/2,1,gx*gy,8),t=>.014*(1-.5*t),d);leaf(X,G,x-gx*.02,y-gy*.1,gy>0?-PI/2:PI/2,.12,.026,d);leaf(X,G,x-gx*.1,y-gy*.02,gx>0?PI:0,.08,.02,d)}
  for(const[p,q,r,s]of[[a+.012,z-.012,y0+.012,y0+.02],[a+.012,z-.012,y1-.02,y1-.012],[a+.012,a+.02,y0+.012,y1-.012],[z-.02,z-.012,y0+.012,y1-.012]])B.panel(G,p,q,r,s,d);
  const cy=(y0+y1)/2;pl([226,232,228]);strip(X,G,Array.from({length:17},(_,i)=>{const t=i/16*2*PI;return[c+cos(t)*w*.27,cy+sin(t)*H*.25]}),.018,d);B.emis=0;pl(BC,12);star(X,G,c,cy,w*.24,d+.003);for(const g of[-1,1]){strip(X,G,[[c,cy+g*H*.27],[c-w*.22,cy+g*H*.36],[c,cy+g*H*.44],[c+w*.22,cy+g*H*.36],[c,cy+g*H*.27]],.014,d+.003,{v:1});leaf(X,G,c,cy+g*H*.3,g*PI/2,H*.12,.03,d+.004,{v:1})}B.flag=0}
