// Bridges and flyovers: decks at their surveyed level with pavements, parapets, piers and lane lines; footbridges; railway viaducts; and open track.
import{MAT,Frame}from'./builder.js?v=1696f85c';
const C=20;
export function deckIndex(L){ // where the decks are, for standing on and for traffic
  const G=new Map();for(const d of L||[]){const p=d.p;d.q??=(()=>{const o=[];for(let i=0;i<p.length;i+=7)o.push([p[i]/100,p[i+1]/100,p[i+2]/100,p[i+3]/100+p[i+5]/100,p[i+4]/100+p[i+6]/100,p[i+3]/100,p[i+4]/100]);return o})();if(d.k==='rail')continue;
    for(let i=0;i<d.q.length-1;i++){const a=d.q[i],b=d.q[i+1],w=Math.max(a[3],a[4],b[3],b[4]);for(let u=Math.floor((Math.min(a[0],b[0])-w)/C);u<=Math.floor((Math.max(a[0],b[0])+w)/C);u++)for(let v=Math.floor((Math.min(a[1],b[1])-w)/C);v<=Math.floor((Math.max(a[1],b[1])+w)/C);v++){const k=u+','+v;(G.get(k)||G.set(k,[]).get(k)).push(a,b)}}}
  // the highest deck over a spot that is not above the eye h
  return G.size?(x,y,h=1e9)=>{let z=null;const S=G.get(Math.floor(x/C)+','+Math.floor(y/C));if(S)for(let i=0;i<S.length;i+=2){const a=S[i],b=S[i+1],dx=b[0]-a[0],dy=b[1]-a[1],l=Math.hypot(dx,dy)||1,t=((x-a[0])*dx+(y-a[1])*dy)/(l*l);if(t<-.05||t>1.05)continue;const o=((y-a[1])*dx-(x-a[0])*dy)/l,L=a[3]+(b[3]-a[3])*t,R=a[4]+(b[4]-a[4])*t;if(o>L||o<-R)continue;const e=a[2]+(b[2]-a[2])*t-(o<a[5]&&o>-a[6]&&L>a[5]+.1?.11:0);if(e<h-.2&&(z===null||e>z))z=e}return z}:null}
export function decks(ctx){const{B,D,raw}=ctx,low=B.low;if(D.deck)for(const d of D.deck){const q=d.q,n=q.length;if(n<2)continue;
    // side vectors, mitred at the bends
    const N=q.map((p,i)=>{const a=q[Math.max(0,i-1)],b=q[Math.min(n-1,i+1)],l=Math.hypot(b[0]-a[0],b[1]-a[1])||1;return[-(b[1]-a[1])/l,(b[0]-a[0])/l]}),T=[0];for(let i=1;i<n;i++)T.push(T[i-1]+Math.hypot(q[i][0]-q[i-1][0],q[i][1]-q[i-1][1]));
    const P=(i,o,h)=>[q[i][0]+N[i][0]*o,q[i][1]+N[i][1]*o,q[i][2]+h],set=(m,c,f=0)=>{B.m=m;B.c=c;B.flag=f};B.ao=1;B.emis=0;B.R=null;
    const big=/^West|flyover/i.test(d.n)||d.c==='trunk',foot=d.k==='foot',rail=d.k==='rail',conc=[176,172,162],brick=[134,104,82],iron=foot?[70,84,92]:[86,98,96],th=foot?.35:rail?1.3:big?1.7:1.15;
    // quad through four points with one normal; the winding follows the normal
    const Q=(a,b,c,e,nn,uv)=>{const x=(b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0]),y=(b[1]-a[1])*(c[2]-a[2])-(b[2]-a[2])*(c[1]-a[1]),z=(b[2]-a[2])*(c[0]-a[0])-(b[0]-a[0])*(c[2]-a[2]),s=x*nn[2]+y*nn[0]+z*nn[1],V=[a,b,c,e].map((p,k)=>B.v(p[0],p[1],p[2],nn[0],nn[1],nn[2],uv[k][0],uv[k][1],0,0,1));if(s>0){B.tri(V[0],V[1],V[2]);B.tri(V[0],V[2],V[3])}else{B.tri(V[0],V[2],V[1]);B.tri(V[0],V[3],V[2])}};
    const strip=(i,o0,o1,h0,h1,nn)=>{const a=P(i,o0(i),h0),b=P(i+1,o0(i+1),h0),c=P(i+1,o1(i+1),h1),e=P(i,o1(i),h1),up=!nn;Q(a,b,c,e,nn||[0,0,1],up||nn[2]?[[a[0],a[1]],[b[0],b[1]],[c[0],c[1]],[e[0],e[1]]]:[[T[i],h0],[T[i+1],h0],[T[i+1],h1],[T[i],h1]])};
    const Lk=i=>q[i][5],Rk=i=>-q[i][6],Lo=i=>q[i][3],Ro=i=>-q[i][4];
    for(let i=0;i<n-1;i++){if(d.s&&!d.s[i])continue;const x=(q[i][0]+q[i+1][0])/2,y=(q[i][1]+q[i+1][1])/2,gz=raw(x,y),clr=q[i][2]-gz;B.sel(x,y,clr>3?'hero':'base');B.bake=true;const nl=[N[i][0],N[i][1],0],nr=[-N[i][0],-N[i][1],0],pl=q[i][3]-q[i][5]>.3||q[i+1][3]-q[i+1][5]>.3,pr=q[i][4]-q[i][6]>.3||q[i+1][4]-q[i+1][6]>.3;
      if(rail){set(MAT.ASPHALT,[104,96,88],1);strip(i,Lo,Ro,0,0)}
      else{set(foot?MAT.YORK:MAT.ASPHALT,foot?[150,144,132]:[92,92,93],1);const dz=pl||pr?-.11:0;strip(i,Lk,Rk,dz,dz);const pv=d.own?.pave||[142,137,129],pm=d.own?.paveM??MAT.YORK;if(pl){set(pm,pv,1);strip(i,Lo,Lk,0,0);set(MAT.PLAIN,[150,148,144]);strip(i,Lk,Lk,-.12,.004,nr)}if(pr){set(pm,pv,1);strip(i,Rk,Ro,0,0);set(MAT.PLAIN,[150,148,144]);strip(i,Rk,Rk,-.12,.004,nl)}}
      // edge girder and underside, only where there is air below; parapets either side
      const low_=clr<.5,bot=-Math.min(th,Math.max(.3,clr-.1)),em=big?MAT.CONCRETE:foot?MAT.PLAIN:rail?MAT.PLAIN:MAT.CONCRETE,ec=big?conc:iron;set(em,ec);if(d.own){B.bake=false;continue} // a bridge with its own module: only the roadway is drawn here
      if(clr>.35){if(!d.il.includes(i))strip(i,Lo,Lo,bot,.02,nl);if(!d.ir.includes(i))strip(i,Ro,Ro,bot,.02,nr);if(clr>1.2)strip(i,Lo,Ro,bot,bot,[0,0,-1])}
      B.bake=false;const ph=foot?1.15:rail?.9:big?1.0:1.12;
      if(!(rail&&low)&&(clr>.45||wet(D,x,y)))for(const[o,s,no]of[[Lo,1,d.il.includes(i)],[Ro,-1,d.ir.includes(i)]]){if(no){if(big&&s>0){set(MAT.CONCRETE,conc);const mid=k=>o(k)-.12;strip(i,o,o,-.1,.8,nl);strip(i,mid,mid,-.1,.8,nr);strip(i,o,mid,.8,.8)}continue}const inn=k=>o(k)-s*.24;if(foot){B.sel(x,y,'hi');B.flag=10;B.m=MAT.PLAIN;B.c=[44,50,54];for(const nn of[nl,nr]){const a=P(i,o(i),0),b=P(i+1,o(i+1),0);Q(a,b,[b[0],b[1],b[2]+ph],[a[0],a[1],a[2]+ph],nn,[[T[i],0],[T[i+1],0],[T[i+1],ph],[T[i],ph]])}B.flag=0}
        else{set(big?MAT.CONCRETE:rail?MAT.PLAIN:/Bridge|Road|Drive/.test(d.n)?MAT.STUCCO:MAT.CONCRETE,rail?iron:big?conc:[196,190,176]);strip(i,o,o,0,ph,s>0?nl:nr);strip(i,inn,inn,0,ph,s>0?nr:nl);strip(i,o,inn,ph,ph)}
        if(!rail){const a=P(i,o(i)-s*.12,0),b=P(i+1,o(i+1)-s*.12,0);ctx.colliders.push(['w',a[0],a[1],b[0],b[1],Math.min(a[2],b[2])-.3])}}
    }
    // piers under the long spans
    if(!d.own){let last=-9;const gap=big?26:rail?14:24;for(let i=1;i<n-1;i++){if(d.s&&!d.s[i]||T[i]-last<gap)continue;const z=raw(q[i][0],q[i][1]),bot=q[i][2]-th;if(bot-z<2.6||blocked(D,q[i][0],q[i][1]))continue;last=T[i];B.sel(q[i][0],q[i][1],'hero');B.bake=true;const w=(q[i][3]+q[i][4]),mid=(q[i][3]-q[i][4])/2;set(big?MAT.CONCRETE:rail||!foot?MAT.BRICK:MAT.PLAIN,big?conc:foot?iron:brick);
        const bx=(o,hw,hd,h0,h1)=>{const c=P(i,o,0),t=[N[i][1],-N[i][0]],F=new Frame([[c[0]-N[i][0]*hw+t[0]*0,c[1]-N[i][1]*hw],[c[0]+N[i][0]*hw,c[1]+N[i][1]*hw]]);F.R=null;B.box(F,0,F.L,h0,h1,-hd,hd,'flrt');B.q(F,[0,h0,-hd],[F.L,h0,-hd],[F.L,h1,-hd],[0,h1,-hd],[0,0,-1])};
        if(foot)bx(mid,.16,.16,z-.4,bot);else if(big){bx(mid,w*.42,.75,bot-1.1,bot+.05);bx(mid,Math.min(1.5,w*.2),.7,z-.4,bot-1)}else bx(mid,w/2-.2,.55,z-.4,bot);const e=foot?.2:big?Math.min(1.5,w*.2):w/2-.2,a=P(i,mid-e,0),b=P(i,mid+e,0);ctx.colliders.push(['w',a[0],a[1],b[0],b[1],-1e9,bot])}}
    B.bake=false;
    // painted lines
    if(d.k==='road'){const nl=Math.max(1,d.nl||Math.round((q[n>>1][5]+q[n>>1][6])/3.5));set(MAT.PLAIN,[214,214,206],1);const ln=(f,w,on,off)=>{for(let s=1;s<T[n-1]-1;s+=on+off){let i=0;while(i<n-2&&T[i+1]<s)i++;if(d.s&&!d.s[i])continue;const e=Math.min(T[n-1],s+on);B.sel(q[i][0],q[i][1],'marks');const at=(s,g)=>{let k=i;while(k<n-2&&T[k+1]<s)k++;const t=(s-T[k])/(T[k+1]-T[k]||1),m=(u,v)=>u+(v-u)*t,o=m(f(k),f(k+1))+g;return[m(q[k][0],q[k+1][0])+m(N[k][0],N[k+1][0])*o,m(q[k][1],q[k+1][1])+m(N[k][1],N[k+1][1])*o,m(q[k][2],q[k+1][2])+(q[k][3]-q[k][5]>.3||q[k][4]-q[k][6]>.3?-.092:.018)]},a=at(s,w),b=at(e,w),c=at(e,-w),g=at(s,-w);Q(a,b,c,g,[0,0,1],[a,b,c,g])}};
      if(d.own?.lanes)for(const[o,w,on,off,c]of d.own.lanes){B.c=c||[214,214,206];ln(()=>o,w,on,off)}else for(let k=1;k<nl;k++)ln(i=>Rk(i)+(Lk(i)-Rk(i))*k/nl,.05,2,4);if(big)for(const s of[1,-1])ln(i=>s>0?Lk(i)-.35:Rk(i)+.35,.06,5,0)}
    B.flag=0}
  if(D.track)for(const t of D.track){const p=[];for(let i=0;i<t.length;i+=3)p.push([t[i]/100,t[i+1]/100,t[i+2]/100]);for(let i=0;i<p.length-1;i++){const a=p[i],b=p[i+1],l=Math.hypot(b[0]-a[0],b[1]-a[1]);if(l<.4)continue;const F=new Frame([[a[0],a[1]],[b[0],b[1]]]);F.R=null;B.sel(a[0],a[1],'marks');B.ao=1;const z=Math.max(a[2],b[2],ctx.raw(a[0],a[1]),ctx.raw(b[0],b[1]))+.02;
        if(!low){B.m=MAT.CONCRETE;B.c=[158,152,140];B.flag=0;for(let s=.3;s<l;s+=.65*2)B.q(F,[s,z+.03,-1.3],[s+.26,z+.03,-1.3],[s+.26,z+.03,1.3],[s,z+.03,1.3],[0,1,0],'t')}
        B.m=MAT.PLAIN;for(const o of[-.72,.72]){B.c=[64,50,43];B.box(F,0,l,z,z+.17,o-.04,o+.04,'f');const G=new Frame([[b[0],b[1]],[a[0],a[1]]]);G.R=null;B.panel(G,0,l,z,z+.17,-o+.04);B.c=[168,168,166];B.q(F,[0,z+.17,o+.04],[l,z+.17,o+.04],[l,z+.17,o-.04],[0,z+.17,o-.04],[0,1,0],'t')}}}
}
const inP=(p,x,y)=>{let c=false;for(let i=0,j=p.length-2;i<p.length;j=i,i+=2)if(p[i+1]/100>y!==p[j+1]/100>y&&x<(p[j]-p[i])/100*(y-p[i+1]/100)/((p[j+1]-p[i+1])/100)+p[i]/100)c=!c;return c};
const wet=(D,x,y)=>(D.lake||[]).some(k=>inP(k[0],x,y)),blocked=(D,x,y)=>(D.road||[]).some(r=>inP(r[0],x,y)&&!r.slice(1).some(h=>inP(h,x,y)));
