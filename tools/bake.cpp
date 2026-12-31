// Path-traced light baker: R=sky visibility (multi-bounce), G=sun bounce (indirect only), B=street lamps + shop windows.
#include <cstdio>
#include <cstdlib>
#include <cmath>
#include <vector>
#include <thread>
#include <atomic>
#include <algorithm>
#include <cstdint>
#include <cstring>
#include <string>
using namespace std;typedef float f;
struct V{f x,y,z;V operator+(V b)const{return{x+b.x,y+b.y,z+b.z};}V operator-(V b)const{return{x-b.x,y-b.y,z-b.z};}V operator*(f s)const{return{x*s,y*s,z*s};}f&operator[](int i){return(&x)[i];}f operator[](int i)const{return(&x)[i];}};
f dot(V a,V b){return a.x*b.x+a.y*b.y+a.z*b.z;}V cross(V a,V b){return{a.y*b.z-a.z*b.y,a.z*b.x-a.x*b.z,a.x*b.y-a.y*b.x};}V nrm(V a){f l=sqrtf(dot(a,a))+1e-20f;return a*(1/l);}
struct T{V a,e1,e2;f al;int em;};vector<T>tr;struct N{V lo,hi;int l,n;};vector<N>nd;vector<int>ix;vector<V>cn;
void build(int k,int s,int e){N&n=nd[k];n.lo={1e9,1e9,1e9};n.hi={-1e9,-1e9,-1e9};V cl=n.lo,ch=n.hi;for(int i=s;i<e;i++){T&t=tr[ix[i]];V p[3]={t.a,t.a+t.e1,t.a+t.e2};for(auto&q:p)for(int a=0;a<3;a++){n.lo[a]=min(n.lo[a],q[a]);n.hi[a]=max(n.hi[a],q[a]);}for(int a=0;a<3;a++){cl[a]=min(cl[a],cn[ix[i]][a]);ch[a]=max(ch[a],cn[ix[i]][a]);}}
  if(e-s<=4){n.l=s;n.n=e-s;return;}
  int ba=-1,bb=0;f bc=1e30;const int B=16;for(int a=0;a<3;a++){f w=ch[a]-cl[a];if(w<1e-5)continue;V L[B],H[B];int c[B]={0};for(int b=0;b<B;b++){L[b]={1e9,1e9,1e9};H[b]={-1e9,-1e9,-1e9};}for(int i=s;i<e;i++){int b=min(B-1,int((cn[ix[i]][a]-cl[a])/w*B));c[b]++;T&t=tr[ix[i]];V p[3]={t.a,t.a+t.e1,t.a+t.e2};for(auto&q:p)for(int d=0;d<3;d++){L[b][d]=min(L[b][d],q[d]);H[b][d]=max(H[b][d],q[d]);}}
    f ra[B];int rc[B];V l={1e9,1e9,1e9},h={-1e9,-1e9,-1e9};int m=0;auto A=[&](V l,V h){V d=h-l;return d.x<0?0:d.x*d.y+d.y*d.z+d.z*d.x;};for(int b=B-1;b>0;b--){for(int d=0;d<3;d++){l[d]=min(l[d],L[b][d]);h[d]=max(h[d],H[b][d]);}m+=c[b];ra[b]=A(l,h);rc[b]=m;}l={1e9,1e9,1e9};h={-1e9,-1e9,-1e9};m=0;for(int b=0;b<B-1;b++){for(int d=0;d<3;d++){l[d]=min(l[d],L[b][d]);h[d]=max(h[d],H[b][d]);}m+=c[b];if(!m||!rc[b+1])continue;f q=A(l,h)*m+ra[b+1]*rc[b+1];if(q<bc){bc=q;ba=a;bb=b;}}}
  int m;if(ba<0)m=(s+e)/2;else{f w=ch[ba]-cl[ba];m=partition(ix.begin()+s,ix.begin()+e,[&](int i){return min(B-1,int((cn[i][ba]-cl[ba])/w*B))<=bb;})-ix.begin();if(m==s||m==e)m=(s+e)/2;}
  int l=nd.size();n.l=l;n.n=0;nd.push_back({});nd.push_back({});build(l,s,m);build(l+1,m,e);}
struct Hit{f t;int i;};
bool ray(V o,V d,f mx,Hit&h,bool any){V iv={1/(fabsf(d.x)<1e-9f?1e-9f:d.x),1/(fabsf(d.y)<1e-9f?1e-9f:d.y),1/(fabsf(d.z)<1e-9f?1e-9f:d.z)};h.t=mx;h.i=-1;int st[64],sp=0;st[sp++]=0;
  auto bx=[&](const N&n){f a=(n.lo.x-o.x)*iv.x,b=(n.hi.x-o.x)*iv.x,c=(n.lo.y-o.y)*iv.y,e=(n.hi.y-o.y)*iv.y,g=(n.lo.z-o.z)*iv.z,k=(n.hi.z-o.z)*iv.z;f t0=max(max(min(a,b),min(c,e)),max(min(g,k),0.f)),t1=min(min(max(a,b),max(c,e)),min(max(g,k),h.t));return t0<=t1?t0:1e30f;};
  while(sp){const N&n=nd[st[--sp]];if(n.n){for(int i=n.l;i<n.l+n.n;i++){const T&t=tr[ix[i]];V p=cross(d,t.e2);f det=dot(t.e1,p);if(fabsf(det)<1e-9f)continue;f id=1/det;V s=o-t.a;f u=dot(s,p)*id;if(u<0||u>1)continue;V q=cross(s,t.e1);f v=dot(d,q)*id;if(v<0||u+v>1)continue;f w=dot(t.e2,q)*id;if(w>1e-4f&&w<h.t){h.t=w;h.i=ix[i];if(any)return true;}}}
    else{f a=bx(nd[n.l]),b=bx(nd[n.l+1]);if(a<b){if(b<1e29f)st[sp++]=n.l+1;if(a<1e29f)st[sp++]=n.l;}else{if(a<1e29f)st[sp++]=n.l;if(b<1e29f)st[sp++]=n.l+1;}}}
  return h.i>=0;}
struct Rg{uint32_t s;f operator()(){s^=s<<13;s^=s>>17;s^=s<<5;return(s>>8)*(1.f/16777216.f);}};
V cosd(V n,f u,f v){f r=sqrtf(u),p=6.2831853f*v;V t=fabsf(n.y)<.9f?nrm(cross({0,1,0},n)):V{1,0,0},b=cross(n,t);return nrm(t*(r*cosf(p))+b*(r*sinf(p))+n*sqrtf(max(0.f,1-u)));}
V SUN;struct Lp{V p;f w;};vector<Lp>lp;
V shade(V p,V n,int spp,Rg&r){double R=0,G=0,B=0;f ju=r(),jv=r();int q=(int)sqrtf(spp);
  for(int i=0;i<q*q;i++){f u=((i%q)+r())/q,v=((i/q)+r())/q;V o=p,m=n;f thr=1;for(int b=0;b<4;b++){V d=b?cosd(m,r(),r()):cosd(m,u,v);Hit h;if(!ray(o,d,2500,h,false)){if(d.y>-.02f)R+=thr;break;}T&t=tr[h.i];if(t.em){B+=thr*.55f;break;}V g=nrm(cross(t.e1,t.e2));if(dot(g,d)>0)g=g*-1;o=o+d*h.t+g*.02f;m=g;thr*=t.al;f c=dot(g,SUN);Hit k;if(c>0&&!ray(o,SUN,900,k,true))G+=thr*c;if(thr<.03f)break;}
    if(i==15&&q>4&&R==0&&G==0&&B==0)return{0,0,0};}
  f c=1.f/(q*q);f bl=0;for(auto&l:lp){V d=l.p-p;f d2=dot(d,d);if(d2>900)continue;f L=sqrtf(d2);d=d*(1/L);f cs=dot(d,n);if(cs<=0)continue;f dn=.35f+.65f*max(0.f,d.y);f e=l.w*cs*dn*7.f/(d2+1.5f);if(e<.004f)continue;Hit h;if(!ray(p,d,L-.45f,h,true))bl+=e;}
  return{f(R*c),f(G*c),f(B*c+bl)};}
int main(int ac,char**av){int spp=atoi(av[1]);string nm=ac>2?av[2]:"";f gx=ac>4?atof(av[3]):-560,gy=ac>4?atof(av[4]):340;string sf=nm.empty()?"":"-"+nm;FILE*F=fopen(("data/bake"+sf+".bin").c_str(),"rb");int hd[9];if(fread(hd,4,9,F)!=9)return 1;int nT=hd[0],nE=hd[1],nL=hd[2],nR=hd[3],nP=hd[4],W=hd[5],H=hd[6],gw=hd[7],gh=hd[8];
  vector<f>t(nT*9),e(nE*9),l(nL*4),R(nR*9),P(nP*2),g(gw*gh);vector<uint8_t>c(nT*3);size_t z=fread(t.data(),4,t.size(),F);z=fread(c.data(),1,c.size(),F);z=fread(e.data(),4,e.size(),F);z=fread(l.data(),4,l.size(),F);z=fread(R.data(),4,R.size(),F);z=fread(P.data(),4,P.size(),F);z=fread(g.data(),4,g.size(),F);fclose(F);(void)z;
  auto add=[&](f*q,f al,int em){V a={q[0],q[1],q[2]},b={q[3],q[4],q[5]},d={q[6],q[7],q[8]};T k={a,b-a,d-a,al,em};V x=cross(k.e1,k.e2);if(dot(x,x)<1e-10f||!isfinite(dot(x,x)))return;tr.push_back(k);cn.push_back((a+b+d)*(1/3.f));};
  for(int i=0;i<nT;i++){f q=0;for(int k=0;k<3;k++){f s=c[i*3+k]/255.f;q+=s*s/3;}add(&t[i*9],min(.62f,q*.9f),0);}for(int i=0;i<nE;i++)add(&e[i*9],0,1);for(int i=0;i<nL;i++)lp.push_back({{l[i*4],l[i*4+1],l[i*4+2]},l[i*4+3]});
  ix.resize(tr.size());for(size_t i=0;i<ix.size();i++)ix[i]=i;nd.reserve(tr.size()*2+8);nd.push_back({});build(0,0,ix.size());f az=218*.0174533f,el=31*.0174533f;SUN=nrm({sinf(az)*cosf(el),sinf(el),-cosf(az)*cosf(el)});
  fprintf(stderr,"tris %zu nodes %zu\n",tr.size(),nd.size());int nt=thread::hardware_concurrency();
  vector<f>o(W*H*3,0.f),go(gw*gh*3,0.f);auto par=[&](int n,auto fn){atomic<int>k{0};vector<thread>th;for(int i=0;i<nt;i++)th.emplace_back([&]{int j;while((j=k++)<n)fn(j);});for(auto&x:th)x.join();};
  for(int y=0;y<4;y++)for(int x=0;x<8;x++){o[(y*W+x)*3]=1;o[(y*W+x)*3+1]=.10f;o[(y*W+x)*3+2]=.02f;}
  par(nR,[&](int i){f*r=&R[i*9];int rx=r[0],ry=r[1],w=r[2],h=r[3],n=r[7],p0=r[8];Rg rg{uint32_t(i*2654435761u+77)|1};vector<f>S(n);for(int k=1;k<n;k++)S[k]=S[k-1]+hypotf(P[(p0+k)*2]-P[(p0+k-1)*2],P[(p0+k)*2+1]-P[(p0+k-1)*2+1]);
    for(int a=0;a<w;a++){f s=r[4]*(w>1?a/f(w-1):.5f);s=min(max(s,min(.12f,r[4]*.4f)),r[4]-min(.12f,r[4]*.4f));int k=0;while(k<n-2&&s>S[k+1])k++;f tt=(s-S[k])/max(1e-5f,S[k+1]-S[k]);f ax=P[(p0+k)*2],ay=P[(p0+k)*2+1],bx=P[(p0+k+1)*2],by=P[(p0+k+1)*2+1];f L=hypotf(bx-ax,by-ay)+1e-9f;V nn={(by-ay)/L,0,(bx-ax)/L};
      for(int b=0;b<h;b++){f y=r[6]+r[5]*b/f(h-1);V p={ax+(bx-ax)*tt,y,-(ay+(by-ay)*tt)};f of=.22f;for(int q=0;q<3;q++){Hit hh;if(ray(p+nn*of,nn,.95f,hh,false)&&dot(nrm(cross(tr[hh.i].e1,tr[hh.i].e2)),nn)>-.2f)of+=hh.t+.06f;else break;}
        V v=shade(p+nn*of,nn,spp,rg);f*d=&o[((ry+b)*W+rx+a)*3];d[0]=v.x;d[1]=v.y;d[2]=v.z;}}});
  fprintf(stderr,"walls done\n");
  par(gh,[&](int j){Rg rg{uint32_t(j*2654435761u+99)|1};for(int i=0;i<gw;i++){f h=g[j*gw+i];V p={gx+(i+.5f)*.5f,h+.06f,-(gy-(j+.5f)*.5f)};V v=shade(p,{0,1,0},max(25,spp*2/3),rg);f*d=&go[(j*gw+i)*3];d[0]=v.x;d[1]=v.y;d[2]=v.z;}});
  FILE*O=fopen(("data/lm"+sf+".raw").c_str(),"wb");fwrite(o.data(),4,o.size(),O);fclose(O);O=fopen(("data/glm"+sf+".raw").c_str(),"wb");fwrite(go.data(),4,go.size(),O);fclose(O);}
