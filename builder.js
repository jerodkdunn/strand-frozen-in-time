// Geometry builder. Map space is x=east, y=north, h=up; world space is (x, h, -y).
// Every vertex carries a lightmap coordinate so one uber-material can draw a whole city block in one call.
export const MAT={ASHLAR:0,STUCCO:1,BRICK:2,RUSTIC:3,CONCRETE:4,SLATE:5,LEAD:6,ASPHALT:7,YORK:8,SETT:9,PLAIN:10,GRASS:11,BARK:12,GRANITE:13,BLOCK:14,FLAGS:15,TARMAC:16,PAVER:17,DIMPLE:18,SLABS:19,LIGHTS:20,METAL:21,RAG:22};
export function rng(seed){let a=(seed*2654435761+1013904223)>>>0;return()=>{a=(a+0x6D2B79F5)>>>0;let t=a;t=Math.imul(t^t>>>15,t|1);t^=t+Math.imul(t^t>>>7,t|61);return((t^t>>>14)>>>0)/4294967296}}
class Buf{
  constructor(T,n){this.T=T;this.a=new T(n);this.n=0}
  need(k){if(this.n+k>this.a.length){const b=new this.T(Math.max(this.a.length*2,this.n+k));b.set(this.a.subarray(0,this.n));this.a=b}}
  done(){return this.a.slice(0,this.n)}
}
export class Mesh{
  constructor(){this.pos=new Buf(Float32Array,12000);this.nrm=new Buf(Int8Array,16000);this.col=new Buf(Uint8Array,16000);this.uv=new Buf(Float32Array,8000);this.lm=new Buf(Uint16Array,8000);this.mat=new Buf(Uint8Array,16000);this.idx=new Buf(Uint32Array,12000);this.nv=0}
  get tris(){return this.idx.n/3}
}
export const LMW=2048,LMH=2048;
export class Builder{
  constructor(){
    this.chunks=new Map();this.rects=[];this.bakeTris=[];this.bake=false;
    this.m=MAT.ASHLAR;this.c=[200,195,180];this.ao=1;this.flag=0;this.emis=0;this.lmMode='sky';this.R=null;
    this.shx=0;this.shy=4;this.shh=0;this.kind='hi';this.cx=0;this.cy=0;this.sel(0,0)
  }
  // ---- chunks: hi / lo / glass / far / hero streams
  sel(x,y,kind='hi'){this.cx=Math.floor((x+640)/80);this.cy=Math.floor((y+480)/80);this.kind=kind;this.M=this.mesh(kind)}
  mesh(kind){if(this.stand!=null){const g=kind==='glass'||kind==='hglass';kind=(g?'sglass':'stand')+this.stand}const k=this.stand!=null?kind+'|0|0':kind+'|'+this.cx+'|'+this.cy;let m=this.chunks.get(k);if(!m){m=new Mesh();m.kind=kind;m.key=k;this.chunks.set(k,m)}return m}
  // ---- lightmap rect allocation (shelf packer); first 4 rows are the constant "open sky" texel
  rect(L,H,res){
    const w=Math.max(2,Math.min(LMW-4,Math.ceil(L/res)+1)),h=Math.max(2,Math.min(120,Math.ceil(H/res)+1));
    if(this.shelves){ // the crowded first district keeps a shelf open for every height of wall
      let S=null;for(const q of this.shelves)if(q.h>=h&&q.h<=h*1.15+2&&q.x+w+2<=LMW&&(!S||q.h<S.h))S=q;
      if(!S){const y=this.shy+this.shh+(this.shh?1:0);if(y+h<=LMH){const H_=Math.min(LMH-y,h+(h>>4));S={y,h:H_,x:0};this.shy=y;this.shh=H_;this.shelves.push(S)}else{for(const q of this.shelves)if(q.h>=h&&q.x+w+2<=LMW&&(!S||q.h<S.h))S=q;if(!S)throw new Error('lightmap atlas full')}}
      const r={x:S.x,y:S.y,w,h,L,H};S.x+=w+1;this.rects.push(r);return r}
    if(this.shx+w+2>LMW){this.shx=0;this.shy+=this.shh+1;this.shh=0}
    const r={x:this.shx,y:this.shy,w,h,L,H};this.shx+=w+1;this.shh=Math.max(this.shh,h);
    if(this.shy+h>LMH)throw new Error('lightmap atlas full');
    this.rects.push(r);return r
  }
  lmuv(R,s,y){const a=Math.min(1,Math.max(0,s/R.L)),b=Math.min(1,Math.max(0,(y-R.y0)/R.H));return[(R.x+.5+a*(R.w-1))/LMW,(R.y+.5+b*(R.h-1))/LMH]}
  // raw vertex in map space
  v(x,y,h,nx,ny,nh,u,w,lu,lv,ao=1){
    const M=this.M,i=M.nv++;
    const p=M.pos;p.need(3);p.a[p.n++]=x;p.a[p.n++]=h;p.a[p.n++]=-y;
    const n=M.nrm;n.need(4);n.a[n.n++]=nx*127;n.a[n.n++]=nh*127;n.a[n.n++]=-ny*127;n.a[n.n++]=this.tag||0;
    const c=M.col;c.need(4);c.a[c.n++]=this.c[0];c.a[c.n++]=this.c[1];c.a[c.n++]=this.c[2];c.a[c.n++]=Math.max(0,Math.min(255,ao*this.ao*255));
    const t=M.uv;t.need(2);t.a[t.n++]=u;t.a[t.n++]=w;
    const l=M.lm;l.need(2);l.a[l.n++]=lu*65535;l.a[l.n++]=lv*65535;
    const m=M.mat;m.need(4);m.a[m.n++]=this.m;m.a[m.n++]=this.emis;const mt=this.flag||!/^(hi|lo|base|hero|stand)/.test(M.kind)?0:this.c.mt||0;m.a[m.n++]=mt?mt*255:this.p2||0;m.a[m.n++]=mt?23:this.flag; // 23: bare metal, how much of it in the spare byte
    return i
  }
  tri(a,b,c){const I=this.M.idx;I.need(3);if(!this.raw){const p=this.M.pos.a,n=this.M.nrm.a,A=a*3,Bq=b*3,C=c*3,ux=p[Bq]-p[A],uy=p[Bq+1]-p[A+1],uz=p[Bq+2]-p[A+2],vx=p[C]-p[A],vy=p[C+1]-p[A+1],vz=p[C+2]-p[A+2];const d=(uy*vz-uz*vy)*(n[a*4]+n[b*4]+n[c*4])+(uz*vx-ux*vz)*(n[a*4+1]+n[b*4+1]+n[c*4+1])+(ux*vy-uy*vx)*(n[a*4+2]+n[b*4+2]+n[c*4+2]);if(d<0){const t=b;b=c;c=t}}I.a[I.n++]=a;I.a[I.n++]=b;I.a[I.n++]=c;
    if(this.bake){const p=this.M.pos.a;for(const k of[a,b,c])this.bakeTris.push(p[k*3],p[k*3+1],p[k*3+2]);this.bakeCol?.push(this.c[0],this.c[1],this.c[2])}}
  // ---- frame-local emission: s along wall, h up, d outward
  fv(F,s,h,d,ns,nh,nd,u,w,ao){
    const q=F.at(s,d),R=F.R;let l;
    if(R)l=this.lmuv(R,s,h);else l=[1/LMW,1/LMH];
    return this.v(q[0],q[1],h,q[2]*ns+q[4]*nd,q[3]*ns+q[5]*nd,nh,u,w,l[0],l[1],ao)
  }
  // quad from 4 local points [s,h,d], n local normal, uv plane 'f' front,'s' side,'t' top
  q(F,a,b,c,d,n,pl='f',ao=null){
    const P=[a,b,c,d],id=[];
    for(let i=0;i<4;i++){const p=P[i];const u=pl==='s'?p[2]:p[0],w=pl==='t'?p[2]:p[1];
      id.push(this.fv(F,p[0],p[1],p[2],n[0],n[1],n[2],u,w,ao?ao[i]:1))}
    // winding check in local space (s right, h up, d toward viewer is right handed)
    const e1=[b[0]-a[0],b[1]-a[1],b[2]-a[2]],e2=[c[0]-a[0],c[1]-a[1],c[2]-a[2]];
    const g=(e1[1]*e2[2]-e1[2]*e2[1])*n[0]+(e1[2]*e2[0]-e1[0]*e2[2])*n[1]+(e1[0]*e2[1]-e1[1]*e2[0])*n[2];
    if(g>=0){this.tri(id[0],id[1],id[2]);this.tri(id[0],id[2],id[3])}else{this.tri(id[0],id[2],id[1]);this.tri(id[0],id[3],id[2])}
  }
  // front-facing panel, split along curved frames
  panel(F,s0,s1,h0,h1,d=0,ao=null){
    if(s1-s0<.004||h1-h0<.004)return;
    const br=F.breaks(s0,s1);
    for(let i=0;i<br.length-1;i++){const a=br[i],b=br[i+1];this.q(F,[a,h0,d],[b,h0,d],[b,h1,d],[a,h1,d],[0,0,1],'f',ao)}
  }
  box(F,s0,s1,h0,h1,d0,d1,f='flrtb',ao=1){ // f: front l r top bottom
    if(s1-s0<.002)return;
    const br=F.breaks(s0,s1),aa=[ao*.92,ao*.92,ao,ao];
    for(let i=0;i<br.length-1;i++){const a=br[i],b=br[i+1];
      if(f.includes('f'))this.q(F,[a,h0,d1],[b,h0,d1],[b,h1,d1],[a,h1,d1],[0,0,1],'f',aa);
      if(f.includes('t'))this.q(F,[a,h1,d1],[b,h1,d1],[b,h1,d0],[a,h1,d0],[0,1,0],'t',[ao,ao,ao*.7,ao*.7]);
      if(f.includes('b'))this.q(F,[a,h0,d0],[b,h0,d0],[b,h0,d1],[a,h0,d1],[0,-1,0],'t',[ao*.35,ao*.35,ao*.6,ao*.6])}
    if(f.includes('l'))this.q(F,[s0,h0,d0],[s0,h0,d1],[s0,h1,d1],[s0,h1,d0],[-1,0,0],'s',[ao*.6,ao*.9,ao*.95,ao*.65]);
    if(f.includes('r'))this.q(F,[s1,h0,d0],[s1,h0,d1],[s1,h1,d1],[s1,h1,d0],[1,0,0],'s',[ao*.6,ao*.9,ao*.95,ao*.65]);
  }
  // moulding: profile = [[d,h],...] from bottom to top; mitred at frame ends when F.k0/k1 set
  mould(F,s0,s1,pr,o={}){
    const e0=o.m0??(s0<=.001?F.k0:0),e1=o.m1??(s1>=F.L-.001?F.k1:0),br=F.breaks(s0,s1),n=br.length;
    for(let j=0;j<pr.length-1;j++){
      const[d0,h0]=pr[j],[d1,h1]=pr[j+1];let nd=h1-h0,nh=-(d1-d0);const l=Math.hypot(nd,nh)||1;nd/=l;nh/=l;
      const ao0=nh<-.3?.45:nh>.3?1:.85,ao1=nh<-.3?.6:1;
      for(let i=0;i<n-1;i++){
        const a0=i===0?br[0]-e0*d0:br[i],a1=i===0?br[0]-e0*d1:br[i],b0=i===n-2?br[n-1]+e1*d0:br[i+1],b1=i===n-2?br[n-1]+e1*d1:br[i+1];
        this.q(F,[a0,h0,d0],[b0,h0,d0],[b1,h1,d1],[a1,h1,d1],[0,nh,nd],Math.abs(nh)>.8?'t':'f',[ao0,ao0,ao1,ao1])}
    }
    // end caps
    if(!e0)this.cap(F,br[0],pr,-1);if(!e1)this.cap(F,br[n-1],pr,1)
  }
  cap(F,s,pr,sg){const c=pr.map(p=>this.fv(F,s,p[1],p[0],sg,0,0,p[0],p[1],.8));const z=this.fv(F,s,(pr[0][1]+pr[pr.length-1][1])/2,Math.min(pr[0][0],pr[pr.length-1][0]),sg,0,0,0,0,.7);
    for(let i=0;i<c.length-1;i++)sg>0?this.tri(z,c[i],c[i+1]):this.tri(z,c[i+1],c[i])}
  // lathe around a vertical axis in map space; prof=[[r,h],...]
  lathe(x,y,prof,seg=12,o={}){if(this.low&&seg>6)seg=Math.max(6,Math.ceil(seg*.6));
    const R=o.F?.R,s0=o.s||0;const rows=[];const a0=o.a0||0,a1=o.a1??Math.PI*2,full=Math.abs(a1-a0-Math.PI*2)<1e-6;
    let len=0;
    for(let j=0;j<prof.length;j++){
      const[r,h]=prof[j],p=prof[Math.max(0,j-1)],n=prof[Math.min(prof.length-1,j+1)];
      let nr=n[1]-p[1],nh=-(n[0]-p[0]);const l=Math.hypot(nr,nh)||1;nr/=l;nh/=l;
      if(j)len+=Math.hypot(r-p[0],h-p[1]);
      const row=[];
      for(let i=0;i<=seg;i++){const t=a0+(a1-a0)*i/seg,c=Math.cos(t),s=Math.sin(t);
        let fr=1+(o.flute&&r>o.fluteMin?0:0),X=x+c*r*fr*(o.ex||1),Y=y+s*r*fr*(o.ey||1),ao=o.ao??1,l;
        if(R){const F=o.F;const facing=c*F.nx+s*F.ny;ao*=.62+.38*facing;l=this.lmuv(R,s0+c*F.tx*r+s*F.ty*r,h)}else l=[1/LMW,1/LMH];
        if(nh<-.5)ao*=.55;
        row.push(this.v(X,Y,h,c*nr,s*nr,nh,(a1-a0)*i/seg*Math.max(.05,o.ur||prof[0][0]),h,l[0],l[1],ao))}
      rows.push(row)}
    for(let j=0;j<rows.length-1;j++)for(let i=0;i<seg;i++){const a=rows[j][i],b=rows[j][i+1],c=rows[j+1][i+1],d=rows[j+1][i];
      if(prof[j][0]>1e-4)this.tri(a,b,c);if(prof[j+1][0]>1e-4)this.tri(a,c,d)}
  }
  poly(pts,holes,h,up,triF,o={}){const rt=o.rot; // horizontal polygon
    const all=pts.concat(...holes),T=triF(pts,holes),R=o.F?.R,ids=all.map(p=>{let l=R?this.lmuv(R,(p[0]-o.F.ax)*o.F.tx+(p[1]-o.F.ay)*o.F.ty,h):[1/LMW,1/LMH];const hh=typeof h==='function'?h(p[0],p[1]):h;return this.v(p[0],p[1],hh,0,0,up,rt?(p[0]-pts[0][0])*rt[0]+(p[1]-pts[0][1])*rt[1]:p[0],rt?-(p[0]-pts[0][0])*rt[1]+(p[1]-pts[0][1])*rt[0]:p[1],l[0],l[1],o.ao??1)});
    for(const t of T){const[a,b,c]=t,A=all[a],B=all[b],C=all[c];const ar=(B[0]-A[0])*(C[1]-A[1])-(B[1]-A[1])*(C[0]-A[0]);if((ar>0)===(up>0))this.tri(ids[a],ids[b],ids[c]);else this.tri(ids[a],ids[c],ids[b])}
  }
}
// ---- frames -------------------------------------------------------------
// A frame is a (possibly curved) wall path: pts CCW, outward normal to the right of travel.
export class Frame{
  constructor(pts,k0=0,k1=0){
    this.p=pts;this.k0=k0;this.k1=k1;this.S=[0];this.n=[];
    for(let i=0;i<pts.length-1;i++){const dx=pts[i+1][0]-pts[i][0],dy=pts[i+1][1]-pts[i][1],l=Math.hypot(dx,dy);this.S.push(this.S[i]+l);this.n.push([dx/l,dy/l,dy/l,-dx/l])}
    this.L=this.S[pts.length-1];this.curved=pts.length>2;[this.tx,this.ty,this.nx,this.ny]=this.n[this.n.length>>1];[this.ax,this.ay]=pts[0];this.R=null
  }
  at(s,d){
    let i=0;const S=this.S,m=S.length-2;while(i<m&&s>S[i+1]+1e-6)i++;
    const n=this.n[i],p=this.p[i],t=s-S[i];let nx=n[2],ny=n[3],ox=nx,oy=ny;
    if(this.curved){ // mitre offset at interior vertices so curved mouldings stay closed
      const e=1e-4;if(Math.abs(s-S[i])<e&&i>0){const q=this.n[i-1];ox=nx+q[2];oy=ny+q[3];const k=2/(ox*ox+oy*oy);ox*=k;oy*=k}
      else if(Math.abs(s-S[i+1])<e&&i<m){const q=this.n[i+1];ox=nx+q[2];oy=ny+q[3];const k=2/(ox*ox+oy*oy);ox*=k;oy*=k}}
    return[p[0]+n[0]*t+ox*d,p[1]+n[1]*t+oy*d,n[0],n[1],nx,ny]
  }
  breaks(a,b){const r=[a];if(this.curved)for(const s of this.S)if(s>a+.01&&s<b-.01)r.push(s);r.push(b);return r}
  sub(a,b){const p=this.at(a,0),q=this.at(b,0);return new Frame([[p[0],p[1]],[q[0],q[1]]])}
}
