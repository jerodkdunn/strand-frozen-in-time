import{MAT}from'./builder.js?v=096c7a4c';
// the painted bicycle that marks a cycle track: two wheels, frame, bars and saddle, about 1.7 m long, read by someone riding toward it
const BK=(()=>{const L=(a,b)=>['l',...a,...b],w0=[-.42,-.52],w1=[.42,-.52],r=.27;return[['o',...w0,r],['o',...w1,r],L(w0,[-.16,-.02]),L([-.16,-.02],[.26,-.02]),L([.26,-.02],[-.02,-.5]),L([-.02,-.5],[-.16,-.02]),L([-.02,-.5],w0),L(w1,[.24,.16]),L([.24,.16],[.36,.2]),L([-.16,-.02],[-.2,.12]),L([-.3,.12],[-.1,.12])]})();
export function bikes(ctx,L,at=(x,y,up)=>ctx.raw(x,y)+(up?.022:-.093)){const{B}=ctx;B.flag=1;B.ao=1;B.m=MAT.PLAIN;B.c=[216,216,208];const Z=.052;
  for(const[x,y,hd,up]of L||[]){const a=hd*Math.PI/180,f=[Math.sin(a),Math.cos(a)],r=[Math.cos(a),-Math.sin(a)];B.sel(Math.floor(x/160)*160+80,Math.floor(y/160)*160+80,'marks');
    const P=(u,v)=>{const X=x+r[0]*u*.95+f[0]*v*1.9,Y=y+r[1]*u*.95+f[1]*v*1.9;return B.v(X,Y,at(X,Y,up),0,0,1,X,Y,0,0,1)};
    const ln=(a,b,c,d)=>{const l=Math.hypot(c-a,d-b)||1,nx=-(d-b)/l*Z/2,ny=(c-a)/l*Z/2,q=[P(a+nx,b+ny),P(c+nx,d+ny),P(c-nx,d-ny),P(a-nx,b-ny)];B.tri(q[0],q[1],q[2]);B.tri(q[0],q[2],q[3])};
    for(const s of BK)if(s[0]==='l')ln(s[1],s[2],s[3],s[4]);else for(let i=0,n=B.low?8:14;i<n;i++){const t=i/n*6.2832,u=(i+1)/n*6.2832;ln(s[1]+Math.cos(t)*s[3],s[2]+Math.sin(t)*s[3],s[1]+Math.cos(u)*s[3],s[2]+Math.sin(u)*s[3])}}
  B.flag=0}
