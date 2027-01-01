// Street nameplates in the Westminster pattern, on the walls at every corner the survey names: white enamel, condensed black capitals, the postal district and the borough in red.
import{MAT,Frame}from'./builder.js?v=89b7047f';
import{sign}from'./facade.js?v=89b7047f';
export function nearestWall(ctx){const{GH}=ctx,G=new Map(),cell=12;for(const f of ctx.fr){const F=f.F;for(let i=0;i<F.p.length-1;i++){const a=F.p[i],b=F.p[i+1],n=Math.max(1,Math.ceil(Math.hypot(b[0]-a[0],b[1]-a[1])/cell));for(let k=0;k<=n;k++){const q=Math.floor((a[0]+(b[0]-a[0])*k/n)/cell)+','+Math.floor((a[1]+(b[1]-a[1])*k/n)/cell),L=G.get(q)||G.set(q,[]).get(q);if(L.at(-1)?.[0]!==f||L.at(-1)[1]!==i)L.push([f,i])}}}
  return(x,y)=>{let R=null,bd=1e9;const u=Math.floor(x/cell),v=Math.floor(y/cell);for(let j=-1;j<2;j++)for(let k=-1;k<2;k++)for(const[f,i]of G.get((u+j)+','+(v+k))||[]){const F=f.F,a=F.p[i],l=F.S[i+1]-F.S[i],n=F.n[i],t=Math.max(0,Math.min(l,(x-a[0])*n[0]+(y-a[1])*n[1])),d=Math.hypot(a[0]+n[0]*t-x,a[1]+n[1]*t-y);if(d<bd){bd=d;R={...f,s:F.S[i]+t,d}}}
    if(!R)return null;const F=new Frame(R.F.p,0,0);F.win=R.F.win;R.F=F;const p=F.at(R.s,.5);R.n=[p[4],p[5]];R.t=[p[2],p[3]];R.g=GH(p[0]+p[4],p[1]+p[5]);return R}}
export function nameplates(ctx,at){const{B,D}=ctx,set=(m,c,f=0,e=0)=>{B.m=m;B.c=c;B.flag=f;B.emis=e};B.ao=1;
  const F0=(F,s)=>{const p=F.at(s,0);return[p[2],p[3]]};
  {const RED=[206,22,34],INK=[22,22,24],k=.27/64,put=(F,s,y,d,t,col,h=1)=>{const e=ctx.plate(t);if(e)sign(B,F,s,s+e.w*k*h,y,y+.27*h,d,e,col);return e?e.w*k*h:0};
    ctx.nameplate=(F,s0,y,d,nm,pc,corner)=>{const full=t=>{const e=ctx.plate(t);return e?e.w*k:0},T=nm.toUpperCase().replace(/'/g,'’'),wd=T.split(' ');let L=[T];
      if(full(T)>1.55&&wd.length>1){let b=1,bd=9;for(let q=1;q<wd.length;q++){const m=Math.max(full(wd.slice(0,q).join(' ')),full(wd.slice(q).join(' '))+.3);if(m<bd){bd=m;b=q}}L=[wd.slice(0,b).join(' '),wd.slice(b).join(' ')]}
      const pw=full(pc),gap=.1,w=Math.max(...L.map((t,q)=>full(t)+(q===L.length-1?pw+gap:0)),full('CITY OF WESTMINSTER')*.46)+.16,h=.2+L.length*.235,e0=corner?Math.min(s0,F.L-s0)<2.2?(s0<F.L/2?w/2+.2:F.L-w/2-.2):s0:s0,lo=w/2+.1,hi=F.L-w/2-.1,hit=q=>(F.win||[]).some(v=>v[0]-.16<q+w/2&&v[1]+.16>q-w/2&&v[2]-.1<y+h&&v[3]+.1>y);let s=Math.max(lo,Math.min(hi,e0));if(corner&&hit(s)){/* an enamel plate is screwed to wall, never across a window: along to the nearest pier, else up into the band over the windows */let ok=0;for(let d=.15;d<4.5&&!ok;d+=.15)for(const q of[s-d,s+d])if(!ok&&q>=lo&&q<=hi&&!hit(q)){s=q;ok=1}
        if(!ok){const y0=y;for(let d=.15;d<2.2&&!ok;d+=.15){y=y0+d;if(!hit(s))ok=1}if(!ok)y=y0}}
      const a=s-w/2;
      set(MAT.PLAIN,[60,62,66]);B.box(F,a-.015,a+w+.015,y-.015,y+h+.015,d-.05,d,'flrtb');set(MAT.PLAIN,[250,250,246]);B.box(F,a,a+w,y,y+h,d-.002,d+.012,'flrtb');
      L.forEach((t,q)=>{const yy=y+.13+(L.length-1-q)*.235,e=put(F,a+.07,yy,d+.02,t,INK);if(q===L.length-1)put(F,a+w-.07-pw,yy,d+.02,pc,RED)});put(F,a+.075,y+.035,d+.02,'CITY OF WESTMINSTER',RED,.46)};
    for(const[nm,X,Y,pc]of D.pl||[]){if(nm==='Strand'&&X===1857)continue;const R=at(X/10,Y/10);if(!R||R.d>1)continue;const c=R.F.at(R.s,0);B.sel(c[0],c[1],'hi');let F=R.F,s=R.s;if(F.curved){const q=F.at(s,0);F=new Frame([[q[0]-F0(F,s)[0]*2.4,q[1]-F0(F,s)[1]*2.4],[q[0]+F0(F,s)[0]*2.4,q[1]+F0(F,s)[1]*2.4]]);s=2.4}ctx.nameplate(F,s,R.shop?R.h0+R.gf+.34:R.h0+2.95,ctx.D?.b.find(b=>b.i===R.b)?.fx?.37:R.shop?.29:.2,nm,pc||(X/10<-318&&Y/10<-255?'SW1':'WC2'),true)}}
}
