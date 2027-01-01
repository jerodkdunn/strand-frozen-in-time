// The Underground where it meets the street: flights of steps in the pavement, names over station doors, roundels. Places are TfL's own list of entrances.
import{MAT,Frame}from'./builder.js?v=a9f69add';
import{sign}from'./facade.js?v=a9f69add';
const W=[244,243,238],BLUE=[0,25,168],NAVY=[0,25,120];
export function tube(ctx,O){
  const{B,D,GH,txt,glyph,colliders}=ctx,set=(m,c,f=0,e=0)=>{B.m=m;B.c=c;B.flag=f;B.emis=e};if(!D.holes?.length&&!D.tube?.length)return;B.bake=false;B.ao=1;B.p2=0;
  const say=(F,s,h,H,d,t,c,max=99)=>{const e=txt(t,'sans');if(!e)return;const w=Math.min(max,e.w/64*H),k=w/(e.w/64*H),q=H*k;set(MAT.PLAIN,c,0,80);sign(B,F,s-w/2,s+w/2,h-q/2,h+q/2,d,e,c);B.emis=0;return w};
  const roundel=(x,y,hc,R,c,s)=>{for(const k of[1,-1]){const F=new Frame([[x-c*R*1.35*k,y-s*R*1.35*k],[x+c*R*1.35*k,y+s*R*1.35*k]]),L=F.L;set(MAT.PLAIN,W,0,50);sign(B,F,L/2-R*1.04,L/2+R*1.04,hc-R*1.04,hc+R*1.04,.012,glyph('disc',64),[240,240,238]);B.emis=70;sign(B,F,L/2-R,L/2+R,hc-R,hc+R,.036,glyph('ring',64),[220,36,31]);set(MAT.PLAIN,BLUE,0,60);B.box(F,0,L,hc-R*.2,hc+R*.2,0,.06,'flrtb');say(F,L/2,hc,R*.34,.072,'UNDERGROUND',W,L*.94)}};
  const post=(x,y,h,r,c,g)=>{set(MAT.PLAIN,c);B.lathe(x,y,[[r*2,g-.05],[r*2,g+.12],[r,g+.2],[r,g+h],[0,g+h+.02]],7)};
  const rail=(a,b,g,H)=>{const L=Math.hypot(b[0]-a[0],b[1]-a[1]),F=new Frame([a,b]);B.sel(a[0],a[1],'marks');set(MAT.PLAIN,[30,32,34],10);for(const k of[1,-1]){const id=[[a,0],[b,0],[b,H],[a,H]].map(([p,h],i)=>B.v(p[0],p[1],g+h,F.nx*k,F.ny*k,0,i===1||i===2?L:0,h*1.12,0,0,1));B.tri(id[0],id[1],id[2]);B.tri(id[0],id[2],id[3])}B.sel(a[0],a[1],'hi');B.flag=0};
  const board=n=>{const t=n.replace(/\s*[/(].*$/,'').replace(/’|'/g,'’').toUpperCase();return/STATION$/.test(t)?t:t+' STATION'};
  const cut=[];
  for(const[x,y,hd,w,l,n]of D.holes||[]){const a=hd*Math.PI/180,ux=Math.sin(a),uy=Math.cos(a),rx=uy,ry=-ux,P=(u,v)=>[x+rx*u+ux*v,y+ry*u+uy*v],g=Math.min(...[[-w/2,0],[w/2,0],[w/2,l],[-w/2,l]].map(q=>GH(...P(...q)))),st=Math.floor(l/.3),dp=st*.168;B.sel(x,y,'hi');cut.push([x+ux*l/2,y+uy*l/2,l/2+.5]);
    const S=new Frame([P(-w/2,0),P(w/2,0)]);
    for(let i=0;i<st;i++){B.ao=Math.max(.2,1-i*.055);set(MAT.YORK,[104,101,97]);B.box(S,0,w,g-(i+2)*.168,g-(i+1)*.168,-(i+1)*.3,-i*.3,'ft');if(!B.low){set(MAT.PLAIN,[176,150,58]);B.box(S,.02,w-.02,g-(i+1)*.168,g-(i+1)*.168+.006,-i*.3-.05,-i*.3-.005,'t')}}
    B.ao=1;for(const[p,q]of[[P(w/2,0),P(w/2,l)],[P(-w/2,l),P(-w/2,0)],[P(w/2,l),P(-w/2,l)]]){const top=.02+Math.max(GH(...p),GH(...q))-g;for(const f of[new Frame([q,p]),new Frame([p,q])])for(let k=0;k<3;k++){const H=dp+.4+top,h1=g+top-k*H/3,h0=g+top-(k+1)*H/3,A=Math.max(.2,.92-k*.3),z=Math.max(.14,.92-(k+1)*.3);set(MAT.PLAIN,[214,216,208],0,k*5);B.q(f,[0,h0,0],[f.L,h0,0],[f.L,h1,0],[0,h1,0],[0,0,1],'f',[z,z,A,A])}}
    // dwarf wall and railings on three sides, a lit name over the top step
    const e=.16;for(const[c,d]of[[[-w/2-e,0],[-w/2-e,l+e]],[[-w/2-e,l+e],[w/2+e,l+e]],[[w/2+e,l+e],[w/2+e,0]]]){const p=P(...c),q=P(...d),z=Math.max(GH(...p),GH(...q));for(const f of[new Frame([p,q]),new Frame([q,p])]){set(MAT.GRANITE,[156,152,146]);B.box(f,-.1,f.L+.1,g-.2,z+.28,-.12,.12,'flrt')}rail(p,q,z+.26,1.1)}
    const A=P(-w/2-e,-.05),Z=P(w/2+e,-.05),gz=Math.max(GH(...A),GH(...Z));for(const p of[A,Z])post(p[0],p[1],2.9,.055,NAVY,gz);
    for(const f of[new Frame([A,Z]),new Frame([Z,A])]){set(MAT.PLAIN,NAVY,0,40);B.box(f,-.1,f.L+.1,gz+2.42,gz+2.92,-.05,.05,'flrtb');say(f,f.L/2,gz+2.67,.34,.056,board(n),W,f.L*.94)}
    roundel((A[0]+Z[0])/2,(A[1]+Z[1])/2,gz+3.5,.46,rx,ry);for(let k=.8;k<l;k+=1.1)colliders.push([...P(0,k),w/2+.2])}
  for(const[x,y,b,n]of D.tube||[]){let R=null,bd=13;for(const f of ctx.fr){const F=f.F;if(F.curved&&!F.S)continue;for(let i=0;i<F.p.length-1;i++){const a=F.p[i],l=F.S[i+1]-F.S[i],q=F.n[i],t=Math.max(0,Math.min(l,(x-a[0])*q[0]+(y-a[1])*q[1])),d=Math.hypot(a[0]+q[0]*t-x,a[1]+q[1]*t-y)+(f.b===b?-4:0);if(d<bd){bd=d;R={f,s:F.S[i]+t}}}}
    if(R){const{f}=R,w=Math.min(6.4,f.F.L-.3);if(w<1.6)continue;const s=Math.max(w/2+.15,Math.min(f.F.L-w/2-.15,R.s)),p=f.F.at(s-w/2,0),q=f.F.at(s+w/2,0),F=new Frame([[p[0],p[1]],[q[0],q[1]]]),h=f.h0+Math.min(f.gf-.55,4.2);B.sel(p[0],p[1],'hi');
      // canopy edge in blue with the name, lit from behind, and a roundel standing out from the wall
      set(MAT.PLAIN,NAVY,0,40);B.box(F,0,F.L,h-.36,h+.36,0,.3,'flrtb');set(MAT.PLAIN,W,0,60);B.box(F,0,F.L,h-.42,h-.36,0,.31,'flrb');B.box(F,0,F.L,h+.36,h+.42,0,.31,'flrt');say(F,F.L/2,h,.46,.31,board(n),W,F.L*.92);
      const c=F.at(Math.min(F.L-.3,Math.max(.3,F.L/2+w*.36)),.95),m=F.at(F.L/2+w*.36,.1);set(MAT.PLAIN,[40,42,46]);B.box(new Frame([[m[0],m[1]],[c[0],c[1]]]),0,.5,h+1.02,h+1.08,-.03,.03,'flrtb');roundel(c[0],c[1],h+1.05,.5,F.nx,F.ny);
      // the lit way in
      const dw=Math.min(3.2,F.L*.6),a=F.L/2-dw/2;set(MAT.PLAIN,[34,36,40]);B.box(F,a-.12,a+dw+.12,f.h0-.3,h-.42,.0,.16,'flr');set(MAT.PLAIN,[128,118,98],0,46);B.q(F,[a,f.h0-.3,.17],[a+dw,f.h0-.3,.17],[a+dw,h-1.5,.17],[a,h-1.5,.17],[0,0,1],'f',[.18,.18,.5,.5]);set(MAT.PLAIN,[176,168,146],0,70);B.q(F,[a,h-1.5,.17],[a+dw,h-1.5,.17],[a+dw,h-.55,.17],[a,h-.55,.17],[0,0,1],'f',[.5,.5,.85,.85]);set(MAT.PLAIN,[46,48,52]);for(let i=0;i<=4;i++){const u=a+(dw-.07)*i/4;B.box(F,u,u+.07,f.h0-.3,h-.5,.16,.22,'flr')}B.box(F,a,a+dw,f.h0+2.3,f.h0+2.42,.16,.22,'fb')}
    else{const g=GH(x,y);B.sel(x,y,'hi');post(x,y,3.3,.06,NAVY,g);roundel(x,y,g+3.5,.5,1,0);colliders.push([x,y,.2])}}
  B.flag=0;B.emis=0;B.ao=1;if(cut.length)for(const k in O)if(Array.isArray(O[k]))O[k]=O[k].filter(q=>!cut.some(c=>Math.hypot(q[0]-c[0],q[1]-c[1])<c[2]+.4))
}
