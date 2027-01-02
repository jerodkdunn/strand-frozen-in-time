import{VEH_F,VEH_G}from'./vehicles.js?v=2b0547ed';
import{CROWD_G,CROWD_F}from'./crowd.js?v=2b0547ed';
import{LIFT}from'./trees.js?v=2b0547ed';
export const NOISE=`
float h11(float p){p=fract(p*.1031);p*=p+33.33;p*=p+p;return fract(p);}
float h21(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
vec2 h22(vec2 p){vec3 q=fract(vec3(p.xyx)*vec3(.1031,.1030,.0973));q+=dot(q,q.yzx+33.33);return fract((q.xx+q.yz)*q.zy);}
float h31(vec3 p){p=fract(p*.1031);p+=dot(p,p.zyx+31.32);return fract((p.x+p.y)*p.z);}
`;
// ---------------------------------------------------------------- procedural PBR texture synthesis (one array layer per draw)
export const TEXGEN=`precision highp float;precision highp int;
uniform int uL;uniform int uOut;in vec2 vUv;out vec4 o;
${NOISE}
float vn(vec2 p,vec2 r){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
  return mix(mix(h21(mod(i,r)),h21(mod(i+vec2(1,0),r)),f.x),mix(h21(mod(i+vec2(0,1),r)),h21(mod(i+1.,r)),f.x),f.y);}
float fbm(vec2 u,float s){float a=.5,v=0.;vec2 p=u*s;float r=s;for(int i=0;i<6;i++){v+=a*vn(p,vec2(r));p*=2.;r*=2.;a*=.5;}return v;}
vec3 vor(vec2 p,float r){vec2 i=floor(p),f=fract(p);float a=9.,b=9.;float id=0.;for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){vec2 g=vec2(x,y),c=mod(i+g,r),q=h22(c);float d=length(g+q-f);if(d<a){b=a;a=d;id=h21(c+7.);}else if(d<b)b=d;}return vec3(a,b,id);}
float edge(vec2 q,vec2 s,float w){vec2 d=min(q,s-q);return smoothstep(0.,w,min(d.x,d.y));}
// returns height(m), writes albedo multiplier (mean .5) + roughness
float M(vec2 u,out vec3 a,out float r){
  a=vec3(.5);r=.85;float h=0.;
  if(uL==0||uL==3){ // Portland ashlar / rusticated
    bool R=uL==3;float ch=R?.48:.4;vec2 p=u*4.8;float c=floor(p.y/ch);float off=mod(c,2.)*.6;vec2 b=vec2(floor((p.x+off)/1.2),c);b.x=mod(b.x,4.);vec2 q=vec2(mod(p.x+off,1.2),mod(p.y,ch));
    float t=h21(b+3.);float n=fbm(u,24.),n2=fbm(u+.37,6.),pit=0.;{vec3 vp=vor(u*190.+1.3*vec2(vn(u*380.,vec2(380.)),vn(u*380.+9.,vec2(380.))),190.);pit=smoothstep(.16+.26*vp.z,.05,vp.x)*step(.55,fract(vp.z*7.3))*smoothstep(.44,.66,fbm(u,24.));}
    float e=edge(q,vec2(1.2,ch),R?.05:.008);h=e*(R?.03:.004)+n*.004-pit*.0022;
    a=vec3(.5)*(.93+.14*t)*(.9+.22*n)*(.95+.1*n2);a*=mix(vec3(1),vec3(1.03,1.,.94),h21(b+9.));a*=mix(R?.5:.62,1.,e);a*=1.-pit*.25;r=.88;
  }else if(uL==1){float n=fbm(u,12.),n2=fbm(u,60.);h=n2*.0025+n*.003;a=vec3(.5)*(.94+.12*n);r=.72;}
  else if(uL==2){ // Flemish bond brick
    vec2 p=u*2.7;float c=floor(p.y/.075);float P=.3375;float x=p.x+mod(c,2.)*P*.5;float k=floor(x/P),fx=mod(x,P);bool hd=fx>.225;vec2 q=vec2(hd?fx-.225:fx,mod(p.y,.075)),s=vec2(hd?.1125:.225,.075);
    vec2 id=vec2(mod(k,8.)*2.+(hd?1.:0.),c);float t=h21(id),t2=h21(id+31.);float w=.009+.004*vn(u*90.,vec2(90.));vec2 dd=min(q,s-q);float e=smoothstep(.0035,w*.75,min(dd.x,dd.y));
    float n=fbm(u,50.),g=vn(u*400.,vec2(400.));h=e*(.006+.003*t)+n*.004*e+g*.001;
    vec3 bc=vec3(.5)*(.80+.37*t);bc*=mix(vec3(1.08,.98,.9),vec3(.92,1.,1.08),t2);if(t2>.86)bc*=.62;bc*=.82+.36*n;
    a=mix(vec3(.5)*(.84+.32*n),bc,e);r=mix(1.,.88,e);} // the joints are marked in the roughness: they keep a colour of their own
  else if(uL==4){vec2 p=u*6.;float b=floor(p.x/.15);float e=smoothstep(0.,.008,min(mod(p.x,.15),.15-mod(p.x,.15)));vec2 q=vec2(mod(p.x,3.),mod(p.y,1.5));float j=edge(q,vec2(3.,1.5),.02);float n=fbm(u,20.),v=fbm(vec2(u.x,u.y*.25),30.);float ph=smoothstep(.75,.9,vn(u*120.,vec2(120.)));
    h=e*.002+h11(mod(b,40.))*.003+j*.012-ph*.004;a=vec3(.5)*(.8+.3*n)*(.92+.12*h11(mod(b,40.)+5.))*mix(.55,1.,j)*(1.-.3*ph)*(.85+.3*v);r=.9;}
  else if(uL==5){vec2 p=u*2.4;float c=floor(p.y/.2);float x=p.x+mod(c,2.)*.15;vec2 id=vec2(mod(floor(x/.3),8.),c);vec2 q=vec2(mod(x,.3),mod(p.y,.2));float t=h21(id);float e=smoothstep(0.,.006,min(q.x,.3-q.x))*smoothstep(0.,.006,q.y);h=(1.-q.y/.2)*.012+e*.004+fbm(u,40.)*.003+t*.003;a=vec3(.5)*(.68+.55*t)*(.8+.35*fbm(u,30.))*mix(.45,1.,e);a*=mix(vec3(1.06,1.,.94),vec3(.94,1.,1.07),h21(id+4.));r=.6;}
  else if(uL==6){vec2 p=u*2.4;float x=mod(p.x,.6);h=.03*smoothstep(.035,0.,abs(x-.3))+fbm(u,8.)*.006;float n=fbm(u,16.);a=vec3(.5)*(.8+.4*n);r=.55;}
  else if(uL==7){ // asphalt
    vec3 v=vor(u*256.,256.);float st=smoothstep(.55,.2,v.x);float n=fbm(u,6.),n2=fbm(u+.2,30.);vec3 k=vor(u*5.+.35*vec2(fbm(u,9.),fbm(u+.5,9.)),5.);float cr=smoothstep(.014,.0,k.y-k.x)*smoothstep(.60,.74,n);
    vec3 v2=vor(u*150.+3.,150.);float s2=smoothstep(.42,.18,v2.x)*step(.45,v2.z);h=st*.002+s2*.0014+n2*.002-cr*.007;a=vec3(.5)*(.76+.30*v.z*st+.10*st)*(.80+.38*n)*(.9+.2*n2);a=mix(a,vec3(.5)*mix(vec3(1.5,1.42,1.28),vec3(1.25,1.32,1.38),fract(v2.z*7.))*(.8+.4*v2.z),s2*smoothstep(.36,.62,n)*.38);a*=1.-.38*cr;r=.87-.05*smoothstep(.3,.8,n);}
  else if(uL==8){ // York stone
    vec2 p=u*6.;float c=floor(p.y/.6);float o=h11(c*3.1+1.)*.7;float x=p.x+o;float k=floor(x/.75);float j0=(h21(vec2(mod(k,8.),c))-.5)*.34,j1=(h21(vec2(mod(k+1.,8.),c))-.5)*.34;float l=x-k*.75-j0;float w=.75+j1-j0;float id=mod(k,8.);if(l<0.){id=mod(k-1.,8.);float jm=(h21(vec2(id,c))-.5)*.34;w=.75+j0-jm;l+=w;}else if(l>w){l-=w;id=mod(k+1.,8.);}
    float e=edge(vec2(l,mod(p.y,.6)),vec2(w,.6),.011);float t=h21(vec2(id,c)+2.),t2=h21(vec2(id,c)+12.);float n=fbm(u+t*.3,18.),lay=fbm(vec2(u.x+n*.02,u.y*3.)+t,9.),gr=vn(u*420.,vec2(420.));float gum=smoothstep(.06,.03,vor(u*22.,22.).x*.9)*step(.72,vor(u*22.,22.).z);
    h=e*.007+lay*.003+n*.002+gr*.0008+t2*.003;float t3=h21(vec2(id,c)+29.);a=vec3(.5)*(.82+.24*t)*(.78+.42*n)*(.88+.22*lay)*(.9+.2*fbm(u+.3,3.));a*=t2<.30?vec3(1.07,1.,.86):t2<.5?vec3(1.06,.985,.91):t2<.78?vec3(.98,1.,.95):t2<.92?vec3(.95,.99,.99):vec3(1.09,.98,.84);if(t3>.93)a*=.84;if(t3<.06)a*=1.12;a=mix(vec3(.30,.285,.26)*(.7+.4*n),a,e);a=mix(a,vec3(.60,.59,.57),gum*.5);r=.78+.1*t2;}
  else if(uL==9){vec2 p=u*2.4;float c=floor(p.y/.12);float x=p.x+mod(c,2.)*.1;vec2 id=vec2(mod(floor(x/.2),12.),c),q=vec2(mod(x,.2),mod(p.y,.12));float t=h21(id);float e=edge(q,vec2(.2,.12),.02);vec2 z=q/vec2(.2,.12)-.5;h=e*.012+.008*(1.-dot(z,z)*2.)+fbm(u,40.)*.004+t*.004;a=vec3(.5)*(.65+.55*t)*(.8+.35*vn(u*300.,vec2(300.)))*mix(.38,1.,e);r=.66;}
  else if(uL==14){ // grey granite blocks of three shades, 30 by 20 cm, as the small streets of the West End are laid
    vec2 p=u*3.6;float c=floor(p.y/.2);float x=p.x+mod(c,2.)*.15;vec2 id=vec2(mod(floor(x/.3),12.),c),q=vec2(mod(x,.3),mod(p.y,.2));float t=h21(id+5.),t2=h21(id+17.);float e=edge(q,vec2(.3,.2),.007);float g=vn(u*400.,vec2(400.)),n=fbm(u,8.);
    h=e*.005+g*.001+n*.002+t2*.0015;a=vec3(.5)*(t<.3?.72:t<.72?.92:1.14)*(.94+.1*t2)*(.84+.3*g)*(.88+.22*n)*mix(.5,1.,e);r=.74;}
  else if(uL==13){vec2 p=u*6.;float c=floor(p.y/.6);float x=p.x+mod(c,2.)*.5;vec2 id=vec2(mod(floor(x),6.),c),q=vec2(fract(x),mod(p.y,.6));float t=h21(id);float e=edge(q,vec2(1.,.6),.009);float g=vn(u*500.,vec2(500.)),n=fbm(u,10.);h=e*.005+g*.001+n*.002;a=vec3(.5)*(.86+.22*t)*(.8+.35*g)*(.86+.26*n)*mix(.5,1.,e);r=.62;}
  else if(uL==15){ // pressed concrete flags, 750 by 600, half-bonded, dark open joints
    vec2 p=u*6.;float c=floor(p.y/.6);float x=p.x+mod(c,2.)*.375;vec2 id=vec2(mod(floor(x/.75),8.),c),q=vec2(mod(x,.75),mod(p.y,.6));float t=h21(id+3.),t2=h21(id+23.);float e=edge(q,vec2(.75,.6),.011);float g=vn(u*520.,vec2(520.)),n=fbm(u,9.),n2=fbm(u+.4,40.);float gum=smoothstep(.055,.03,vor(u*20.,20.).x*.9)*step(.66,vor(u*20.,20.).z);
    h=e*.004+t2*.0035+g*.0007+n2*.0008;a=vec3(.5)*(.88+.16*t)*(.88+.18*g)*(.84+.3*n)*(.94+.12*n2);a*=mix(vec3(1.02,1.,.96),vec3(.98,1.,1.02),t2);if(t>.93)a*=1.14;a=mix(vec3(.215,.205,.19)*(.7+.5*n),a,e);a=mix(a,vec3(.30),gum*.45);r=.86;}
  else if(uL==16){ // fine footway tarmac
    vec3 v=vor(u*400.,400.);float st=smoothstep(.6,.2,v.x);float n=fbm(u,5.),n2=fbm(u+.2,26.);h=st*.0016+n2*.004+n*.003;a=vec3(.5)*(.74+.4*v.z*st+.12*st)*(.82+.36*n)*(.93+.14*n2);r=.9;}
  else if(uL==17){ // brick pavers, 200 by 100, laid herringbone
    vec2 p=u*24.;vec2 c=floor(p);float k=mod(c.x-c.y,4.);vec2 o,z;if(k<1.){o=c;z=vec2(2,1);}else if(k<2.){o=c-vec2(1,0);z=vec2(2,1);}else if(k<3.){o=c;z=vec2(1,2);if(mod(c.x-c.y,4.)>=2.)o=c-vec2(0,1);}else{o=c;z=vec2(1,2);}
    vec2 q=p-o;float e=edge(q,z,.07);vec2 id=mod(o,24.);float t=h21(id+3.),t2=h21(id+17.);float g=vn(u*420.,vec2(420.)),n=fbm(u,10.);h=e*.005+t2*.002+g*.0007;a=vec3(.5)*(.74+.44*t)*(.86+.24*g)*(.84+.3*n)*mix(.45,1.,e);a*=mix(vec3(1.08,.98,.9),vec3(.94,1.,1.06),t2);r=.84;}
  else if(uL==18){ // dimpled slabs at crossings: 400 mm flags of six by six domes
    vec2 p=u*1.6,q=mod(p,.4),d=(fract(q/.0667)-.5)*.0667;float e=edge(q,vec2(.4),.006),l=length(d);float b=smoothstep(.0135,.0085,l);float t=h21(mod(floor(p/.4),4.)+5.),n=fbm(u,12.),g=vn(u*300.,vec2(300.));h=e*.003+b*.005;a=vec3(.5)*(.86+.16*t)*(.84+.26*n)*(.9+.16*g)*mix(.5,1.,e)*mix(.93+.1*smoothstep(.028,.014,l)*-.9,1.1,b);r=.8;}
  else if(uL==19){ // dark granite slabs 30 cm deep and of mixed lengths, every one its own grey
    vec2 p=u*4.8;float c=floor(p.y/.3);float o=h11(c*5.3+2.)*.6;float x=p.x+o;float k=floor(x/.6);float j0=(h21(vec2(mod(k,8.),c))-.5)*.26,j1=(h21(vec2(mod(k+1.,8.),c))-.5)*.26;float l=x-k*.6-j0,w=.6+j1-j0,id=mod(k,8.);if(l<0.){id=mod(k-1.,8.);float jm=(h21(vec2(id,c))-.5)*.26;w=.6+j0-jm;l+=w;}else if(l>w){l-=w;id=mod(k+1.,8.);}
    float e=edge(vec2(l,mod(p.y,.3)),vec2(w,.3),.006);float t=h21(vec2(id,c)+4.),t2=h21(vec2(id,c)+19.);float g=vn(u*480.,vec2(480.)),g2=vn(u*190.,vec2(190.)),n=fbm(u,7.);
    h=e*.004+t2*.0018+g*.0008;a=vec3(.5)*(t<.25?.80:t<.6?.93:t<.88?1.05:1.22)*(.84+.2*g+.14*g2)*(.84+.3*n)*mix(.55,1.,e)*mix(vec3(1.01,1.,.98),vec3(.98,1.,1.03),t2);r=.7;}
  else if(uL==20){ // cellar lights: glass squares in an iron frame, 12 cm apart
    vec2 q=mod(u*.96,.12),z=abs(q-.06);float g=smoothstep(.043,.039,max(z.x,z.y)),t=h21(mod(floor(u*8.),8.)+3.),n=fbm(u,12.);h=.004-g*.003;a=mix(vec3(.16,.155,.15)*(.7+.6*n),mix(vec3(.50,.54,.52),vec3(.20,.24,.24),smoothstep(.2,.9,t))*(.7+.5*n),g);if(t>.93)a=mix(a,vec3(.30,.29,.28),g);r=mix(.6,.34,g);}
  else if(uL==21){ // cast iron covers: short raised bars, turned a quarter from one to the next, polished on top
    vec2 p=u*16.,c=floor(p),q=fract(p)-.5;if(mod(c.x+c.y,2.)>.5)q=q.yx;float b=smoothstep(.16,.09,abs(q.x))*smoothstep(.44,.36,abs(q.y)),n=fbm(u,10.),n2=fbm(u+.3,40.);h=b*.003+n2*.0006;a=vec3(.5)*(.62+.62*b)*(.7+.5*n)*(.85+.3*n2)*mix(vec3(1.12,1.,.88),vec3(.96,1.,1.03),smoothstep(.35,.65,n));r=mix(.72,.42,b);}
  else if(uL==22){ // random rag rubble: stones of every size, roughly level, in lime mortar spread up to their faces
    vec2 R=vec2(13.,30.),p=u*R+vec2(.55,.45)*(vec2(vn(u*20.,vec2(20.)),vn(u*20.+7.,vec2(20.)))-.5)+vec2(.35,.9)*(vec2(vn(u*5.+3.,vec2(5.)),vn(u*5.,vec2(5.)))-.5),i=floor(p),f=fract(p),mg=vec2(0.),mr=vec2(0.);float md=9.,ed=9.;
    for(int y=-2;y<=2;y++)for(int x=-2;x<=2;x++){vec2 g=vec2(x,y),c=mod(i+g,R),q=g+vec2(.10,.24)+vec2(.80,.52)*h22(c+3.)-f;float z=h21(c+71.);float d=length(q*vec2(1.,1.15))-.34*z*z;if(d<md){md=d;mg=g;mr=q;}}
    vec2 id=mod(i+mg,R);for(int y=-2;y<=2;y++)for(int x=-2;x<=2;x++){vec2 g=mg+vec2(x,y),c=mod(i+g,R),q=g+vec2(.10,.24)+vec2(.80,.52)*h22(c+3.)-f;if(dot(q-mr,q-mr)>1e-4){float z=h21(c+71.),z0=h21(id+71.);ed=min(ed,dot(.5*(mr+q),normalize(q-mr))+.17*(z0*z0-z*z));}}
    float n=fbm(u,36.),n2=fbm(u+.3,90.),t=h21(id+5.),t2=h21(id+37.),t3=h21(id+91.),w=.055+.07*vn(u*40.,vec2(40.)),e=smoothstep(w*.45,w+.07,ed),dm=smoothstep(0.,.42,ed);
    h=e*(.008+.011*t3)+dm*.003+n*.009*e+n2*.0025;
    vec3 st=t<.34?vec3(.97,.98,.96):t<.50?vec3(1.02,.98,.89):t<.76?vec3(.90,.93,.95):t<.82?vec3(1.10,.96,.80):t<.95?vec3(1.18,1.16,1.11):vec3(.64,.63,.62);st*=.72+.46*t2;st*=.74+.42*n+.16*n2;
    a=mix(vec3(.5)*vec3(1.02,.99,.93)*(.84+.34*n),vec3(.5)*st,e)*(.88+.12*smoothstep(0.,w*1.6,ed));r=.92;}
  else if(uL==11){float n=fbm(u,60.),b=vn(u*vec2(500.,220.),vec2(500.,220.));h=b*.03+n*.02;a=vec3(.5)*(.45+.7*b)*(.7+.5*fbm(u,6.));a*=mix(vec3(1.15,1.,.7),vec3(.9,1.05,.8),fbm(u+.4,8.));r=.95;}
  else if(uL==12){float n=fbm(u*vec2(1.,.5),10.);vec3 v=vor(u*vec2(9.,9.)+n,9.);h=n*.02+v.z*.006;a=vec3(.5)*mix(vec3(.72,.7,.58),vec3(1.25,1.2,1.),step(.45,v.z))*(.7+.5*fbm(u,40.));r=.9;}
  else{float n=fbm(u,30.);h=n*.0006;a=vec3(.5)*(.96+.08*n);r=.5;}
  return h;}
uniform float uS;
void main(){vec3 a,d;float r,q;float h=M(vUv,a,r);
  if(uOut==0){o=vec4(sqrt(clamp(a,0.,1.)),r);return;}
  float e=1./1024.;float hx=M(fract(vUv+vec2(e,0)),d,q),hy=M(fract(vUv+vec2(0,e)),d,q);float m=e*uS;
  vec3 n=normalize(vec3(-(hx-h)/m,-(hy-h)/m,1.));o=vec4(n.xy*.5+.5,clamp(h*20.,0.,1.),1.);}`;
export const TILE=[4.8,3,2.7,4.8,6,2.4,2.4,4,6,2.4,2,3,1.6,6,3.6,6,3,2.4,1.6,4.8,.96,.6,4.];
// ---------------------------------------------------------------- sky (raymarched clouds) baked to an equirect at load
export const SKYGEN=`precision highp float;in vec2 vUv;out vec4 o;uniform vec3 uSun;uniform int uMode;
${NOISE}
float n3(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(mix(h31(i),h31(i+vec3(1,0,0)),f.x),mix(h31(i+vec3(0,1,0)),h31(i+vec3(1,1,0)),f.x),f.y),mix(mix(h31(i+vec3(0,0,1)),h31(i+vec3(1,0,1)),f.x),mix(h31(i+vec3(0,1,1)),h31(i+1.),f.x),f.y),f.z);}
float fb(vec3 p){float a=.5,v=0.;for(int i=0;i<5;i++){v+=a*n3(p);p=p*2.03+7.1;a*=.5;}return v;}
float dens(vec3 p){float cov=uMode==1?.36:uMode==2?.55:.53;float hh=(p.y-1200.)/900.;float s=fb(p*.00042+vec3(3.1,0,1.7));float d=s-cov-.12*abs(hh-.3);d=smoothstep(0.,.16,d);float e=fb(p*.0021);return clamp(d-(1.-d)*e*.7-.12*e,0.,1.);}
void main(){
  float th=(vUv.x)*6.2831853,ph=(vUv.y-.5)*3.14159265;vec3 d=vec3(cos(ph)*sin(th),sin(ph),-cos(ph)*cos(th));
  float y=max(d.y,0.);vec3 c;float mu=dot(d,uSun);vec3 sunC,amb,hz;
  if(uMode==0){vec3 z=vec3(.15,.33,.80),h=vec3(.80,.94,1.12);c=mix(h,z,pow(y,.42));c+=vec3(1.,.62,.28)*.55*pow(max(mu,0.),6.)*(1.-y*.6);c+=vec3(1.,.85,.6)*pow(max(mu,0.),90.)*1.6;hz=vec3(.86,.84,.80);sunC=vec3(1.,.82,.6)*2.6;amb=vec3(.52,.62,.78)*.85;}
  else if(uMode==1){c=mix(vec3(.78,.80,.83),vec3(.60,.64,.70),pow(y,.6));c+=.10*pow(max(mu,0.),3.);hz=vec3(.80,.82,.84);sunC=vec3(.62);amb=vec3(.56,.60,.66);}
  else{vec3 z=vec3(.020,.045,.145),h=vec3(.10,.15,.30);c=mix(h,z,pow(y,.45));vec2 s2=normalize(vec2(uSun.x,uSun.z));float w=dot(normalize(d.xz+1e-5),s2)*.5+.5;c+=vec3(.95,.36,.12)*.55*pow(w,3.)*exp(-y*7.);c+=vec3(.55,.22,.28)*.35*pow(w,2.)*exp(-y*3.);hz=mix(vec3(.10,.13,.24),vec3(.85,.40,.20),pow(w,4.));sunC=vec3(.80,.34,.22)*.42*(.25+pow(w,2.));amb=vec3(.05,.07,.15);
     float st=step(.9987,h21(floor(vUv*vec2(2400.,1200.))));c+=st*.12*smoothstep(.25,.7,y);}
  if(d.y>.015){
    float t0=1200./d.y,t1=2100./d.y;if(t0<42000.){int N=40;float dt=(min(t1,t0+7000.)-t0)/float(N);float T=1.;vec3 L=vec3(0);float jit=h21(gl_FragCoord.xy);
      for(int i=0;i<N;i++){vec3 p=d*(t0+dt*(float(i)+jit));float q=dens(p);if(q>.01){float s=0.;for(int k=1;k<=5;k++)s+=dens(p+normalize(uSun+vec3(0,.12,0))*float(k)*90.)*90.;
        float be=exp(-s*.0075)*(1.-.6*exp(-q*3.));float hgp=.35+1.4*pow(max(mu,0.),7.);float hh=clamp((p.y-1200.)/900.,0.,1.);vec3 li=sunC*be*hgp+amb*(.45+.65*hh);float a=1.-exp(-q*dt*.010);L+=T*a*li;T*=1.-a;if(T<.02)break;}}
      float f=exp(-t0*.000055);vec3 cl=L+c*T;c=mix(c,cl,f);}}
  float hzf=exp(-y*(uMode==1?6.:11.));c=mix(c,hz*(uMode==2?.5:.95),hzf*.55);
  if(d.y<0.)c=mix(c,(uMode==2?vec3(.02,.025,.04):vec3(.30,.30,.29)),smoothstep(0.,-.12,d.y));
  o=vec4(c,1.);}`;
export const FSQ=`out vec2 vUv;void main(){vUv=position.xy*.5+.5;gl_Position=vec4(position.xy,0.,1.);}`;
// ---------------------------------------------------------------- shared lighting
export const LIGHT=`
precision highp float;precision highp int;precision highp sampler2DShadow;precision highp sampler2DArray;
uniform vec3 uSun,uSunC,uSkyU,uSkyH,uSkyD,uBnc,uLamp,uFogC,uFogS;uniform float uFog,uExp,uInline,uNight,uTime,uWet;
uniform sampler2D tSky,tGLM,tGP;uniform vec4 uGB;
uniform sampler2DShadow tSh0,tSh1;uniform mat4 uShM0,uShM1;uniform vec2 uShT;uniform float uShOn;
${NOISE}
vec3 skyS(vec3 d,float lod){vec2 u=vec2(atan(d.x,-d.z)/6.2831853,asin(clamp(d.y,-1.,1.))/3.14159265+.5);u.x=fract(u.x);return textureLod(tSky,u,lod).rgb;}
float sh1(sampler2DShadow t,vec3 p,float px){float s=0.;
#ifdef LOWQ
  return .5*(texture(t,p+vec3(px*.5,px*.2,0))+texture(t,p-vec3(px*.5,px*.2,0)));
#else
  float a=h21(gl_FragCoord.xy)*6.283;mat2 R=mat2(cos(a),sin(a),-sin(a),cos(a));for(int i=0;i<9;i++){float f=float(i)+.5;float r=sqrt(f/9.)*1.7;float q=f*2.39996;s+=texture(t,p+vec3(R*vec2(cos(q),sin(q))*r*px,0));}return s/9.;
#endif
}
float shadow(vec3 w,vec3 n){if(uShOn<.5)return 1.;float nl=dot(n,uSun);if(nl<=0.)return 0.;
  vec4 a=uShM1*vec4(w+n*.035,1.);vec3 q=a.xyz*.5+.5;if(all(greaterThan(q.xy,vec2(.02)))&&all(lessThan(q.xy,vec2(.98)))&&q.z<1.)return sh1(tSh1,q-vec3(0,0,.00012),uShT.y);
  a=uShM0*vec4(w+n*.16,1.);q=a.xyz*.5+.5;if(all(greaterThan(q.xy,vec2(.0)))&&all(lessThan(q.xy,vec2(1.)))&&q.z<1.)return sh1(tSh0,q-vec3(0,0,.00025),uShT.x);return 1.;}
vec3 amb(vec3 n){return n.y>0.?mix(uSkyH,uSkyU,n.y):mix(uSkyH,uSkyD,-n.y);}
vec3 glm(vec3 w){vec2 u=vec2(w.x-uGB.x,-w.z-uGB.y)*uGB.zw;vec3 t=texture(tGLM,vec2(u.x,1.-u.y)).rgb;t=t*t*2.;t.b/=1.+.7*t.b;return t;}
vec3 agx(vec3 v){v*=uExp;const mat3 A=mat3(.842479062253094,.0423282422610123,.0423756549057051,.0784335999999992,.878468636469772,.0784336,.0792237451477643,.0791661274605434,.879142973793104);
  v=A*v;v=clamp((log2(max(v,1e-9))+12.47393)/16.5,0.,1.);vec3 x2=v*v,x4=x2*x2;v=15.5*x4*x2-40.14*x4*v+31.96*x4-6.868*x2*v+.4298*x2+.1191*v-.00232;
  // look: punchy
  float l=dot(v,vec3(.2126,.7152,.0722));v=pow(max(v,0.),vec3(1.22));l=dot(v,vec3(.2126,.7152,.0722));v=l+(v-l)*1.12;
  const mat3 B=mat3(1.19687900512017,-.0528968517574562,-.0529716355144438,-.0980208811401368,1.15190312990417,-.0980434501171241,-.0990297440797205,-.0989611768448433,1.15107367264116);return clamp(B*v,0.,1.);}
vec4 fin(vec3 c,vec3 w,float a){c=clamp(c,0.,80.);if(!(c.r+c.g+c.b<999.))c=vec3(.2);  // a sliver triangle can extrapolate to nonsense, which glow would spread into a coloured blob
  float d=length(w-cameraPosition);vec3 v=(w-cameraPosition)/max(d,1e-3);float hf=exp(-max(0.,(w.y+cameraPosition.y)*.5-14.)*.006);float f=1.-exp(-d*uFog*hf);
  vec3 fc=uFogC+uFogS*pow(max(dot(v,uSun),0.),5.);c=mix(c,fc,f);if(uInline>.5)c=agx(c);return vec4(c,a);}
// street-canyon reflection: sky above an implied roofline, facades below it
vec3 env(vec3 w,vec3 R,float rough){vec2 h=normalize(R.xz+1e-5);float el=R.y/max(length(R.xz),1e-3);float D=19.;float y=w.y+el*D;vec2 hit=w.xz+h*D;float aq=floor(atan(h.y,h.x)/.7854+.5)*.7854,la=dot(hit,vec2(-sin(aq),cos(aq)));float al=floor(la/9.);
  float roof=13.+16.+7.*h11(al+floor(w.x*.02))-4.;vec3 s=skyS(normalize(vec3(R.x,max(R.y,.02),R.z)),rough*6.);
  float wx=fract(la/3.),wy=fract((y-12.)/3.7);float so=rough*.45;float wi=smoothstep(.25-so,.3+so*.6,wx)*smoothstep(.75+so,.7-so*.6,wx)*smoothstep(.2-so*.4,.26+so,wy)*smoothstep(.82+so*.4,.76-so,wy);
  float lit=max(0.,-dot(vec3(h.x,0,h.y),uSun));vec3 b=vec3(.42,.38,.32)*(.8+.4*h11(al*3.1))*(uSkyH*.55+uSunC*lit*.35*uShOn+uLamp*.10*exp(-max(0.,y-14.)*.12));b=mix(b,b*.3+uNight*vec3(1.,.62,.3)*.5*step(.6,h21(vec2(floor(la/3.),floor((y-12.)/3.7)))),wi*(1.-rough));
  b=mix(b,uSkyD*.6,step(y,12.));return mix(b,s,smoothstep(-.6,.6,(y-roof)/(1.+rough*8.)));}
float D_(float nh,float a){float a2=a*a,d=nh*nh*(a2-1.)+1.;return a2/(3.14159*d*d);}
vec3 specSun(vec3 N,vec3 V,float r,float f0){vec3 H=normalize(uSun+V);float nh=max(dot(N,H),0.),nl=max(dot(N,uSun),0.),vh=max(dot(V,H),0.);float a=r*r;return uSunC*nl*D_(nh,a)*(f0+(1.-f0)*pow(1.-vh,5.))*.25/max(.1,(nl+max(dot(N,V),.05))*.5+.0);}
// flat-roof furniture: seams, rooflights, plant and patched felt, laid out in the building's own axes
void roofD(vec2 p,float sd,float d,inout vec3 a,inout float r){float f=1.-smoothstep(500.,1400.,d);if(f<=0.)return;
  vec2 g=p/vec2(6.4,7.6)+h11(sd)*9.,id=floor(g),q=fract(g);float h=h21(id+sd*1.7),h2=h21(id*1.3+sd);vec2 lo=vec2(.18+.12*h2,.2),hi=vec2(.62+.25*h2,.45+.4*fract(h*17.));
  vec2 b=min(q-lo,hi-q);float in_=min(b.x,b.y);float sh=min(min(q.x-lo.x-.06,hi.x+.13-q.x),min(q.y-lo.y+.10,hi.y+.02-q.y));
  a*=mix(1.,.82+.36*h21(floor(p/2.1)+sd),.35*f)*(1.-.22*f*smoothstep(.06,.0,abs(fract(p.x/1.05)-.5)));
  if(h<.42){a*=1.-.62*f*smoothstep(-.02,.03,sh);
    if(h<.09){float bar=step(.12,fract(q.x*9.));a=mix(a,mix(vec3(.42),vec3(.05,.07,.085),bar*step(.02,in_)),step(0.,in_)*f);r=mix(r,.12,step(.02,in_)*f);}
    else a=mix(a,vec3(.36,.37,.37)*(.7+.5*h2)*(1.-.35*step(.5,fract(q.y*22.))*step(.05,in_)),step(0.,in_)*f);}
  else if(h<.6)a*=mix(1.,.72+.3*h2,step(-.05,in_)*f);}
`;
export const SOLID_V=`
#ifdef CITY
uniform sampler2D tOn;
#endif
in vec4 aCol,aMat;in vec2 aUv,aLm;out vec3 vW,vN,vC;out vec2 vUv,vLm;out float vA;flat out ivec4 vM;
void main(){vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;vN=normal;vC=aCol.rgb*aCol.rgb;vA=aCol.a;vUv=aUv;vLm=aLm;vM=ivec4(aMat*255.+.5);gl_Position=projectionMatrix*viewMatrix*w;
#ifdef CITY
if(texelFetch(tOn,ivec2(int(aLm.x+.5),0),0).r>.5)gl_Position=vec4(2.,2.,2.,1.); // the real thing is standing here
#endif
}`;
export const SOLID_F=`
float vn2(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1.,0.)),f.x),mix(h21(i+vec2(0.,1.)),h21(i+1.),f.x),f.y);}
float gpan(vec2 q,float W,float H){float a=W*.5-.042,yt=H-.07-1.6*a,x=abs(q.x);float d=q.y<yt?min(a-x,q.y-.05):min(2.*a-length(vec2(x+a,q.y-yt)),q.y-.05);return min(d,length(vec2(x-a,q.y-yt-a*.35))-a*.3);}
uniform sampler2DArray tAlb,tNrm;uniform sampler2D tLM,tSign;uniform float uTile[23];
in vec3 vW,vN,vC;in vec2 vUv,vLm;in float vA;flat in ivec4 vM;out vec4 o;
// which way the paving runs here and what it is laid with: of the four nearest spots on the plan, the answer most of them give
vec2 plan(vec2 w){ivec2 z=textureSize(tGP,0);vec2 u=(vec2(w.x,-w.y)-uGB.xy)*uGB.zw;u.y=1.-u.y;vec2 p=u*vec2(z)-.5,i=floor(p),f=p-i;ivec2 b=ivec2(i),m=z-1;vec2 t[4];float k[4];
  t[0]=texelFetch(tGP,clamp(b,ivec2(0),m),0).rg;t[1]=texelFetch(tGP,clamp(b+ivec2(1,0),ivec2(0),m),0).rg;t[2]=texelFetch(tGP,clamp(b+ivec2(0,1),ivec2(0),m),0).rg;t[3]=texelFetch(tGP,clamp(b+ivec2(1,1),ivec2(0),m),0).rg;
  k[0]=(1.-f.x)*(1.-f.y);k[1]=f.x*(1.-f.y);k[2]=(1.-f.x)*f.y;k[3]=f.x*f.y;vec2 best=t[0];float s=-1.;
  for(int a=0;a<4;a++){float q=0.;for(int c=0;c<4;c++)q+=t[a].y==t[c].y?k[c]:0.;if(q>s){s=q;best.y=t[a].y;}}s=-1.;for(int a=0;a<4;a++){float q=0.;for(int c=0;c<4;c++)q+=t[a]==t[c]?k[c]:0.;if(t[a].y==best.y&&q>s){s=q;best.x=t[a].x;}}return best*255.;}
// a mended patch: how far inside its edge we are (metres, negative outside) and a number of its own
vec2 mend(vec2 q,vec2 cell,vec2 lo,vec2 hi,float often){vec2 c=floor(q/cell);float id=h21(c+17.);if(id>often)return vec2(-1.,0.);vec2 r=h22(c+5.),z=mix(lo,hi,h22(c+91.)),m=(cell-z)*r,p=q-c*cell-m;vec2 d=min(p,z-p);return vec2(min(d.x,d.y),h21(c+43.));}
// Real depth in joints, bricks and cobbles (parallax occlusion): the eye's ray is followed into the stored relief until it meets the surface, and from there
// another looks back at the sun. Near to only. PT: how high each material stands, in twentieths of a metre; q: metres on the surface
const float PT[23]=float[23](.18,0.,.28,.70,0.,.44,0.,.10,.32,.56,0.,0.,0.,.18,.18,.18,0.,.16,.18,.20,0.,0.,.46);
#ifdef LOWQ
#define PN 5
#define PR 3.2
#else
#define PN 14
#define PR 9.
#endif
float cavD=0.;
vec2 relief(vec2 q,vec2 dx,vec2 dy,vec3 Px,vec3 Py,vec3 Ng,vec3 V,int L,out float sh){sh=1.;float ds=length(cameraPosition-vW),tp=PT[L];if(tp<=0.||ds>PR)return q;
  vec3 r1=cross(Py,Ng),r2=cross(Ng,Px);float det=dot(Px,r1);if(abs(det)<1e-12)return q;vec3 gu=(dx.x*r1+dy.x*r2)/det,gv=(dx.y*r1+dy.y*r2)/det;
  float s=1./uTile[L],fd=1.-smoothstep(PR*.45,PR,ds),k=.05*tp*1.5*fd,Vn=max(dot(V,Ng),.2),ld=log2(max(length(dx),length(dy))*s*float(textureSize(tNrm,0).x)+1e-6);ld=max(ld,L==0?2.2:.6); // weathered pits in smooth stone are too small to follow: they stay shading
  vec2 e=-vec2(dot(gu,V),dot(gv,V))*k/Vn;float t0=0.,g0=0.,t=0.;
  for(int i=0;i<=PN;i++){t=float(i)/float(PN);float d=1.-min(1.,textureLod(tNrm,vec3((q+e*t)*s,float(L)),ld).z/tp),g=t-d;if(g>=0.){t=i==0?0.:mix(t0,t,g0/max(g0+g,1e-4));break;}t0=t;g0=-g;}
  q+=e*t;cavD=t*fd;
#ifndef LOWQ
  float Sn=dot(uSun,Ng);if(Sn>.02&&t>.08){vec2 f=vec2(dot(gu,uSun),dot(gv,uSun))*k/max(Sn,.16);for(int j=1;j<5;j++){float u=t*float(j)*.22,d=1.-min(1.,textureLod(tNrm,vec3((q+f*u)*s,float(L)),ld).z/tp);sh=min(sh,1.-.9*fd*smoothstep(.05,.30,t-u-d));}}
#endif
  return q;}
void main(){
  vec3 Ng=normalize(vN),V=normalize(cameraPosition-vW);vec3 Px=dFdx(vW),Py=dFdy(vW);float psh=1.;int L=vM.x;vec2 uv=vUv/uTile[L];bool smt=L==21&&abs(Ng.y)<.6;if(smt){L=1;uv=vUv/uTile[1];} // upright metal is smooth: the raised bars are for covers in the road
  vec3 T=abs(Ng.y)>.7?vec3(1,0,0):normalize(cross(vec3(0,1,0),Ng)),Bt=cross(Ng,T);if(abs(Ng.y)>.7)Bt=vec3(0,0,-1);
  vec4 a;vec3 n,cv=vC;float seal=0.;
  if(vM.w==1&&(L>=7&&L<=9||L==13||L==14||L==19)){
    vec2 g=plan(vW.xz);float an=g.x*.01227185,cs=cos(an),sn=sin(an);mat2 M=mat2(cs,-sn,sn,cs);vec2 q=M*vUv,dx=M*dFdx(vUv),dy=M*dFdy(vUv);int k=int(g.y+.5);float px=max(length(dx),length(dy));
    if(L==8){
      if(k==1){L=15;cv*=vec3(.90,.91,.935);}else if(k==2){L=16;cv*=vec3(.43,.45,.48);}else if(k==3){L=17;cv*=vec3(.98,.62,.48);}else if(k==4){L=14;cv*=vec3(.80,.84,.90);}else if(k==5){L=9;cv*=vec3(.62,.60,.60);}else if(k==7){L=19;cv*=vec3(.50,.53,.575);}else if(k==6){L=13;cv*=vec3(1.08,1.12,1.18);}
      if(k<2){vec2 e=mend(floor(q/.3)*.3+.15,vec2(5.1,21.),vec2(.6,.6),vec2(1.5,3.),.30);if(e.x>0.){L=16;cv=vC*mix(.34,.52,e.y)*vec3(.98,1.,1.04);}}
    }else if(L==7&&k==9){L=14;q*=1.5;dx*=1.5;dy*=1.5;float j=floor(q.y/.2),r=h21(vec2(floor((q.x+mod(j,2.)*.15)/.3),j)+3.);cv=vec3(.190,.186,.174)*(r<.13?.55:r<.5?.95:r<.92?1.05:1.2);
    }else if(L==9||L==7&&(k==8||k==10)){float j=floor(q.y/.12),odd=k==8&&L==7?.10:.03;L=9;vec2 c=vec2(floor((q.x+mod(j,2.)*.1)/.2),j);float r=h21(c),t=h21(c+41.);vec3 w=r<odd?vec3(1.42,.84,.62):r<odd*2.4?vec3(1.28,1.05,.78):r<.55?vec3(.96,1.,.92):r<.86?vec3(.84,.87,.90):vec3(1.38,1.36,1.27);cv=vec3(.205,.194,.172)*mix(vec3(1.),w*(.85+.3*t),clamp(.10/px,.35,1.));
    }else if(L==7){if(k==11)cv=vec3(.205,.098,.078);else if(k==12)cv=vec3(.215,.180,.135);
      // the carriageway as the photographs show it: square patches, trenches along and across, lanes of two ages; straight sawn edges, the newer the darker
      vec2 e=mend(q+vec2(.9*h11(floor(q.y/7.3)),0.),vec2(3.7,7.3),vec2(.5,.6),vec2(1.6,2.4),.36);if(e.x>0.)cv*=e.y<.7?vec3(mix(.72,.92,e.y)):mix(1.10,1.28,e.y)*vec3(1.03,1.,.97);seal=smoothstep(.022+px,.008,abs(e.x-.012))*clamp(.035/px,0.,1.)*step(.35,e.y);
      vec2 e2=mend(q+vec2(7.7,3.1),vec2(5.3,47.),vec2(.35,8.),vec2(1.1,38.),.5);if(e2.x>0.)cv*=mix(.78,.97,e2.y);seal=max(seal,smoothstep(.02+px,.008,abs(e2.x-.01))*clamp(.035/px,0.,1.)*.6*step(.4,e2.y));
      vec2 e3=mend(q+vec2(1.7,9.1),vec2(14.,23.),vec2(3.,.35),vec2(13.,.95),.5);if(e3.x>0.)cv*=mix(.76,1.02,e3.y);seal=max(seal,smoothstep(.02+px,.008,abs(e3.x-.01))*clamp(.035/px,0.,1.)*.6*step(.4,e3.y));
#ifndef LOWQ
      vec2 c0=mend(q+vec2(2.3,5.7),vec2(3.1,6.3),vec2(.2),vec2(.72),.34);if(c0.x>-.07&&c0.x<=0.)cv*=.80;else if(c0.x>0.){float rib=mix(.5+.5*cos((c0.y>.5?q.x+q.y:q.x)*157.),.55,clamp(px*40.,0.,1.));cv=vC*mix(vec3(.80,.72,.64),vec3(1.12,1.10,1.08),fract(c0.y*7.))*(.62+.5*rib)*smoothstep(.0,.014,c0.x);}
#endif
      float w1=texture(tNrm,vec3(vW.xz*.047+.31,1.)).z,w2=texture(tAlb,vec3(vW.xz*.017+.7,7.)).r;cv*=(.91+.18*h11(floor(q.y/37.)+floor(q.x/5.5)*7.))*mix(.88,1.13,smoothstep(.2,.8,w2))*mix(vec3(1.02,1.,.97),vec3(.99,1.,1.01),w1);}
    q=relief(q,dx,dy,Px,Py,Ng,V,L,psh);float s=1./uTile[L];a=textureGrad(tAlb,vec3(q*s,float(L)),dx*s,dy*s);n=textureGrad(tNrm,vec3(q*s,float(L)),dx*s,dy*s).xyz;T=vec3(cs,0.,-sn);Bt=vec3(-sn,0.,-cs);
  }else{vec2 dx=dFdx(vUv),dy=dFdy(vUv);if(vM.w<2)uv=relief(vUv,dx,dy,Px,Py,Ng,V,L,psh)/uTile[L];dx/=uTile[L];dy/=uTile[L];a=textureGrad(tAlb,vec3(uv,float(L)),dx,dy);n=textureGrad(tNrm,vec3(uv,float(L)),dx,dy).xyz;}
  if(vM.w==1&&L==10){float w0=texture(tAlb,vec3(vW.xz*.31,7.)).r,w1=texture(tAlb,vec3(vW.xz*.043,7.)).r,w2=texture(tAlb,vec3(vW.xz*.9,7.)).r,ww=clamp(length(fwidth(vW.xz))*6.,0.,1.),k=smoothstep(.72,.60,w0*.45+w1*.3+w2*.35);cv=mix(mix(cv*.86,vec3(.105,.105,.106),clamp(k*.9+.08,0.,1.)),mix(cv,vec3(.105),.28),ww);}
  // red brick and terracotta were measured from photographs, whose sun had already warmed them: the surplus comes off (red paint is redder still and is left alone)
  if(vM.w==0){float gr_=cv.g/max(cv.r,.001),hw=smoothstep(.07,.15,gr_)*(1.-smoothstep(.45,.6,gr_)),sa=1.-min(cv.g,cv.b)/max(cv.r,.001);cv=mix(cv,mix(vec3(dot(cv,vec3(.3,.5,.2))),cv,.60)*vec3(.96,1.,1.04),hw*smoothstep(.62,.84,sa));}
  a.rgb*=a.rgb;vec3 alb=cv*a.rgb*2.*(1.-.45*seal);
  if(L==2){ // lime mortar between the bricks, lighter or sootier from house to house; the brick gives way so that the wall keeps its measured tone
    float mj=clamp((a.a-.88)/.12,0.,1.),hk=fract(dot(vC,vec3(917.3,613.7,311.1)));vec3 mo=mix(vec3(.20,.18,.155),vec3(.40,.365,.31),hk);mo=mix(mo,cv,.25);vec3 bk=max((cv-.17*mo)/.83,cv*.62);alb=mix(bk*a.rgb*2.,mo*a.rgb*2.,mj);}
#ifndef LOWQ
  if((vM.w==1||vM.w==22)&&L>6&&L!=11&&L<20){float gp=length(fwidth(vW.xz));if(gp<.006){vec4 g1=texture(tAlb,vec3(vW.xz*.83,16.));alb*=mix(1.,.55+.9*g1.r,(1.-gp/.006)*.55);}} // grain close to
#endif
  float rough=a.a,ao=vA*(1.-.55*smoothstep(.25,1.,cavD));
  vec2 nn=(n.xy*2.-1.);vec3 N=normalize(T*nn.x+Bt*nn.y+Ng*sqrt(max(.05,1.-dot(nn,nn))));
  // weathering: large scale tone drift, rain streaks, soot in sheltered places
  float m1=texture(tNrm,vec3(vW.xz*.013+vW.y*.021,1.)).z;
  vec3 lm;bool gr=vM.w==1||vM.w==22;
  if(vM.w==10){vec2 q=vUv;float w=fwidth(q.x)*.6+.001,b=smoothstep(.013+w,.013-w*.2,abs(fract(q.x/.125)-.5)*.125);b*=step(w,.045);b*=step(q.y,1.28);b=max(b,step(abs(q.y-1.12),.022));b=max(b,step(abs(q.y-.16),.02));b=max(b,step(abs(fract(q.x/2.5)-.5)*2.5,.03));if(b<.4)discard;gr=true;}
  if(vM.w==11){vec2 q=vUv,w=fwidth(q)*.6+.001;float b=max(smoothstep(.028+w.x,.028,abs(fract(q.x/.62)-.5)*.62),smoothstep(.05+w.y,.05,abs(fract(q.y/2.4)-.5)*2.4));b=mix(b,.14,smoothstep(.06,.25,w.x));vec3 up=vec3(0,1,0);bool below=dot(V,Ng)*Ng.y<0.;vec3 R=reflect(-V,Ng);R.y=abs(R.y);vec3 g=below?skyS(-V,1.5)*.82+uNight*vec3(.10,.06,.03):vec3(.05,.06,.065)*uSkyH+uNight*vec3(.9,.55,.26)*.35+env(vW,R,.1)*(.08+.9*pow(1.-abs(dot(V,Ng)),4.));vec3 f=vec3(.55,.56,.54)*(below?uSkyH*.42+uLamp*.12:amb(Ng)*.8+uSunC*max(dot(Ng,uSun),0.)*.6);o=fin(mix(g,f,clamp(b,0.,1.)),vW,1.);return;}
  if(gr){lm=glm(vW);
    float g=texture(tAlb,vec3(vW.xz*.031,0.)).r;float g2=texture(tAlb,vec3(vW.xz*.0071+.3,7.)).r;alb*=.72+.32*g+.24*g2;
    if(L==7){alb*=(.9+.2*texture(tAlb,vec3(vW.xz*.05,4.)).r)*vec3(1.03,1.,.95);}
    if(L==11){float d1=texture(tAlb,vec3(vW.xz*.043+.17,7.)).r,d2=texture(tNrm,vec3(vW.xz*.011+.6,1.)).z,d3=texture(tAlb,vec3(vW.xz*.19,0.)).r;float dry=smoothstep(.38,.72,d1*.55+d2*.3+d3*.25);alb=mix(vec3(dot(alb,vec3(.3,.6,.1))),alb,.70)*vec3(1.10,1.02,1.12); // real turf is greyer than one thinks
      alb*=mix(vec3(.90,1.02,.95),vec3(1.45,1.14,.82),dry*.8)*(.82+.36*d3); // dry and lush patches in the lawn
      float tf=texture(tAlb,vec3(vW.xz*.83,7.)).r,cl=smoothstep(.60,.72,texture(tAlb,vec3(vW.xz*.27+.4,7.)).r*.6+texture(tNrm,vec3(vW.zx*.09,1.)).z*.4);alb*=(.70+.58*tf)*mix(vec3(1.),vec3(.74,.90,.86),cl*.7); // tufts; clover
#ifndef LOWQ
      // near to: blades in four layers that slide over each other as you move, dark at the foot and lit at the tip
      float ds=length(cameraPosition-vW),nr=1.-smoothstep(2.5,13.,ds);if(nr>0.){vec2 pv=V.xz/max(V.y,.25),tp=vec2(0.);float top=0.;for(int i=0;i<4;i++){float f=float(i),ca=cos(f*1.9+.4),sa=sin(f*1.9+.4);vec2 q=vW.xz+pv*f*.011;q=mat2(ca,-sa,sa,ca)*q*.62;float g=texture(tAlb,vec3(q+f*.37,11.)).r;if(g>.47+.035*f){top=f*.3333;tp=q;}}
        float id=h21(floor(tp*90.));alb*=mix(vec3(1.),(.36+1.05*top)*mix(vec3(.92,1.,.9),vec3(1.22,1.10,.80),id*id),nr);}
#endif
      N=normalize(mix(N,Ng,.4));}
  }else if(vM.w==5){lm=glm(vW);lm.r=mix(lm.r,1.,clamp((vW.y-14.)*.02,0.,.5));}
  else{vec3 t=texture(tLM,vLm).rgb;lm=t*t*2.;lm.b/=1.+.7*lm.b;lm.r=sqrt(lm.r*lm.r+.01);
    vec2 sw=vec2(dot(vW.xz,vec2(.8,.6))+vUv.x*.37,vW.y);float sm1=texture(tNrm,vec3(sw*vec2(.043,.061),1.)).z,sm2=texture(tNrm,vec3(sw.yx*.0137+.4,1.)).z,st=texture(tNrm,vec3(vUv.x*.35+sm2*.2,vUv.y*.018+sm1*.05,1.),.8).z; // rain runs in some places and not in others
    float soot=smoothstep(.95,.35,ao)*.45+smoothstep(.62,.25,lm.r)*.16;
    alb*=mix(1.,.80+.34*st,.1+1.1*smoothstep(.42,.68,sm1*.6+sm2*.4))*(.965+.07*sm2);alb*=1.-soot*(L==0||L==3?1.:.6);}
  if(vM.w==3)roofD(vUv,float(vM.z),length(cameraPosition-vW),alb,rough);
  if(vM.w==21){ // a clipped hedge: small leaves in two layers over dark gaps, each tilted its own way, fading to an even tone with distance
    lm=glm(vW);vec2 q=vUv,fw=fwidth(q);float px=max(fw.x,fw.y),best=0.,gap=1.;vec3 hc=vec3(0.);vec2 tl=vec2(0.);
    for(int k=0;k<2;k++){float z=k==0?24.:37.;vec2 p=q*z+float(k)*7.3,c=floor(p);float d1=9.;vec2 id=vec2(0.),dv=vec2(0.);
      for(int j=-1;j<=1;j++)for(int i=-1;i<=1;i++){vec2 g=c+vec2(i,j),r=h22(g+float(k)*31.),e=g+.15+.7*r-p;float t=6.2832*h21(g+3.1);e=mat2(cos(t),-sin(t),sin(t),cos(t))*e;e.x*=1.7;float d=length(e);if(d<d1){d1=d;id=g;dv=e;}}
      float cov=smoothstep(.78,.60,d1);if(k==0||gap>.5){float r=h21(id+float(k)*11.);hc=mix(hc,vec3(.75+.6*r,.85+.45*r,.7+.3*r)*(k==0?1.:.55)*(1.-.35*smoothstep(.1,.0,abs(dv.y))*.6),cov);tl=mix(tl,(h22(id+5.)-.5)*1.5,cov);}gap*=1.-cov;}
    float fd=smoothstep(.012,.05,px),lump=vn2(q*2.3),lk=vn2(q*.7+9.);hc=mix(mix(hc,vec3(.10),gap),vec3(.72),fd);
    alb=vC*hc*(.72+.5*lump)*mix(vec3(1.12,1.,.8),vec3(.88,1.02,.95),lk)*1.5;ao*=mix(.35,1.,smoothstep(0.,.5,q.y));rough=mix(.62,.9,gap);
    vec2 w2=tl*(1.-fd)+(vec2(vn2(q*2.3+vec2(.3,0.)),vn2(q*2.3+vec2(0.,.3)))-lump)*1.2;N=normalize(Ng+T*w2.x+Bt*w2.y);}
  if(vM.w==14){ // blind Gothic panelling: rows of narrow cusped recesses; cell size packed in the spare byte
    float W=float(vM.z&15)*.06+.24,H=float(vM.z>>4)*.35+.7,fw=fwidth(vUv.x);vec2 q=vec2((fract(vUv.x/W)-.5)*W,fract(vUv.y/H)*H);float k=smoothstep(W*.34,W*.1,fw),d0=gpan(q,W,H);
    if(k>0.){float e=.004;vec2 g=vec2(gpan(q+vec2(e,0),W,H)-d0,gpan(q+vec2(0,e),W,H)-d0)/e;float bw=.022+fw,bv=smoothstep(-fw,.0,d0)*smoothstep(bw+fw,bw,d0);N=normalize(N-(T*g.x+vec3(0,1,0)*g.y)*bv*.9*k);}
    float in_=smoothstep(0.,.03+fw,d0);ao*=mix(.84,1.-in_*(.46-.3*smoothstep(.02,.16,d0)),k);}
  if(vM.w==2){float tx=texture(tSign,vUv*vec2(1.,4096./float(textureSize(tSign,0).y))).r;alb=mix(alb*0.+vec3(0.),vC,1.);if(tx<.38)discard;lm=max(lm,vec3(.35));}
  if(vM.w==8){vec2 q=vW.xz;vec2 r1=texture(tNrm,vec3(q*.13,1.)).xy-.5,r2=texture(tNrm,vec3(q.yx*.37+.2,1.)).xy-.5,r3=texture(tNrm,vec3(q*.9,11.)).xy-.5;vec3 W=normalize(vec3((r1.x+r2.x)*2.2+r3.x*.25,1.,(r1.y+r2.y)*2.2+r3.y*.25));lm=glm(vW);float Fw=.04+.96*pow(1.-max(dot(W,V),0.),5.);vec3 Rw=reflect(-V,W);Rw.y=abs(Rw.y)+.02;float sw=shadow(vW,vec3(0,1,0));
    float ca=pow(texture(tAlb,vec3(q*.22+r2*.1,9.)).r,2.);vec3 cw=vC*.55*(lm.r*uSkyU+uSunC*uSun.y*sw*(.5+1.3*ca)+lm.b*uLamp+uNight*vec3(.1,.5,.6)*.5);o=fin(mix(cw,skyS(normalize(Rw),2.),Fw)+specSun(W,V,.1,.03)*sw,vW,1.);return;}
  if(vM.w==13){vec3 Nn=dot(Ng,V)<0.?-Ng:Ng,Rg=reflect(-V,Nn);Rg.y=abs(Rg.y);float F=.05+.9*pow(1.-max(dot(Nn,V),0.),4.);vec3 sp=specSun(Nn,V,.06,.05)*shadow(vW,Nn);o=fin(env(vW,Rg,.05)*F/(F+.12)+sp+vC*.05*uSkyH,vW,min(1.,F+.12));return;}
  if(vM.w==12){vec3 Rm=reflect(-V,normalize(mix(Ng,N,.25)));Rm.y=abs(Rm.y);vec3 er=env(vW,Rm,.22);float sm=shadow(vW,Ng)*max(dot(Ng,uSun),0.);o=fin(vC*(er*.95+amb(Ng)*.18*ao+uSunC*sm*.22+specSun(Ng,V,.3,.6)*sm+uLamp*.12)*mix(.45,1.,ao),vW,1.);return;}
  float em=float(vM.y)/255.;
  vec3 E=(lm.r*amb(N)+lm.g*uBnc+lm.b*uLamp*(.7+.3*max(0.,-N.y+.4)))*ao;
  // metals: colour goes from the body of the surface into what it mirrors. Lead is half hidden under its own grey bloom
  float mtl=vM.w==23?float(vM.z)/255.:smt?.7:L==21?.5:L==6&&vM.w==0?.16:0.;if(mtl>0.)rough=mix(rough,min(rough,L==6?.62:.38),mtl);
  float nl=max(dot(N,uSun),0.);float s=nl>0.?shadow(vW,Ng)*mix(1.,ao,.5)*psh:0.;
  vec3 c=alb*(1.-mtl*.65)*(E+uSunC*nl*s);
  float wet=uWet*(gr?1.:0.);if(wet>0.){float pd=smoothstep(.34,.80,texture(tAlb,vec3(vW.xz*.021,4.)).r+n.z*-.25+.12*g_dummy())*.8;alb*=1.-.45*wet;c*=1.-.45*wet;rough=mix(rough*.62,.08,pd*wet);N=normalize(mix(N,Ng,.55+.45*pd));}
  float f0=.04;float fr=f0+(1.-f0)*pow(1.-max(dot(N,V),0.),5.)*(1.-rough*.75);
  if(mtl>0.){vec3 F0=clamp(alb*2.6,.05,.95),R=reflect(-V,N);R.y=abs(R.y);float gz=pow(1.-max(dot(N,V),0.),5.);c+=mtl*(F0+(1.-F0)*gz*(1.-rough))*(env(vW,R,rough)*mix(.3,1.,ao)*clamp(lm.r*1.3,.2,1.)+uLamp*lm.b*.25);if(s>0.)c+=mtl*F0*specSun(N,V,max(rough,.16),1.)*s*.8;}
  else if(s>0.)c+=specSun(N,V,max(rough,.12),f0)*s;
  if(rough<.8||wet>0.){vec3 R=reflect(-V,N);R.y=abs(R.y);c+=env(vW,R,gr?max(rough,.62):rough)*fr*mix(.35,1.,ao)*(gr?clamp(lm.r*1.4,.15,1.):lm.r)*(1.-rough*.8);}
  if(wet>0.)c+=uLamp*lm.b*fr*wet*1.1*smoothstep(.75,.1,rough);
  if(em>0.)c+=vC*em*mix(1.,5.,uNight)*(vM.w==6?1.:uNight);
  o=fin(c,vW,1.);}`.replace('+.12*g_dummy()','');
// ---------------------------------------------------------------- windows with parallax interiors
export const GLASS_F=`
uniform sampler2DArray tAlb,tNrm;uniform sampler2D tLM;uniform float uTile[23];
in vec3 vW,vN,vC;in vec2 vUv,vLm;in float vA;flat in ivec4 vM;out vec4 o;
vec3 gpal(float t){int i=int(t*9.);if(i==0)return vec3(.52,.48,.41);if(i==1)return vec3(.05,.055,.07);if(i==2)return vec3(.33,.25,.17);if(i==3)return vec3(.07,.10,.17);if(i==4)return vec3(.26,.07,.07);if(i==5)return vec3(.60,.58,.54);if(i==6)return vec3(.12,.16,.11);if(i==7)return vec3(.38,.34,.30);return vec3(.44,.33,.14);}
float bx(vec2 u,vec2 a,vec2 b,vec2 e){vec2 q=smoothstep(a-e,a+e,u)*smoothstep(b+e,b-e,u);return q.x*q.y;}
void main(){
  vec3 N=normalize(vN),V=normalize(cameraPosition-vW);vec3 T=normalize(cross(vec3(0,1,0),N));
  float w=float(vM.x)/12.,h=float(vM.y)/12.,sd=float(vM.z);int ty=vM.w,sk=ty;if(ty>=7&&ty<=9)ty=2;vec2 p=vUv*vec2(w,h),fw=fwidth(p)*.7+.002;
  vec3 t=texture(tLM,vLm).rgb;vec3 lm=t*t*2.;
  // ---- frame pattern
  float fm=0.;float fo=.065;vec2 q=p;fm=1.-bx(p,vec2(fo),vec2(w-fo,h-fo),fw);
  #define BAR(X_,c,k) smoothstep(k+fw.x,k-fw.x,abs(X_-(c)))
  #define BAH(Y_,c,k) smoothstep(k+fw.y,k-fw.y,abs(Y_-(c)))
  if(ty==0){fm=max(fm,BAH(p.y,h*.5,.035));float nx=w>1.35?3.:2.;if(w>.7)for(float i=1.;i<nx;i++)fm=max(fm,BAR(p.x,w*i/nx,.013));fm=max(fm,BAH(p.y,h*.75,.013));fm=max(fm,BAH(p.y,h*.25,.013));}
  else if(ty==1){float nx=max(2.,floor(w/.55+.5)),ny=max(3.,floor(h/.5+.5));for(float i=1.;i<nx;i++)fm=max(fm,BAR(p.x,w*i/nx,.022));for(float i=1.;i<ny;i++)fm=max(fm,BAH(p.y,h*i/ny,.016));}
  else if(ty==10){float nx=max(2.,floor(w/.2+.5)),ny=max(3.,floor(h/.27+.5));vec2 g=abs(fract(p/vec2(w/nx,h/ny)+.5)-.5)*vec2(w/nx,h/ny);fm=max(fm,.75*max(smoothstep(.012+fw.x,.012-fw.x,g.x),smoothstep(.012+fw.y,.012-fw.y,g.y))*clamp(.06/fw.x,.25,1.));}
  else if(ty==3){fm=max(fm,BAH(p.y,h*.72,.03));if(w>1.6)fm=max(fm,BAR(p.x,w*.5,.03));}
  else if(ty==5){fm=1.-bx(p,vec2(.12,.25),vec2(w-.12,h-.12),fw);fm=max(fm,BAH(p.y,2.15,.05));}
  else if(ty==6){fm=step(p.y,h*.74);float pn=0.;vec2 g=fract(vec2(p.x/w*2.,p.y/(h*.74)*3.));pn=bx(g,vec2(.14,.1),vec2(.86,.9),vec2(.03));fm=max(fm,1.-bx(p,vec2(fo),vec2(w-fo,h-fo),fw));if(p.y<h*.74)fm=.86+.14*pn;}
  // ---- interior ray (tangent space, +z into room)
  vec3 D=vec3(dot(-V,T),-V.y,-dot(-V,N));D.z=max(D.z,.04);
  bool shop=ty==2||ty==5;float dep=shop?6.5:3.2+h11(sd)*1.5;vec2 mrg=shop?vec2(.05,.35):vec2(.9,.55);
  vec3 lo=vec3(-mrg.x,shop?-.5:-.75,0),hi=vec3(w+mrg.x,h+mrg.y,dep);vec3 ro=vec3(p,0.);
  vec3 inv=1./(D+vec3(1e-5));vec3 tm=max((lo-ro)*inv,(hi-ro)*inv);float tt=min(min(tm.x,tm.y),tm.z);vec3 hp=ro+D*tt;
  float lit=step(shop?.0:.52,h11(sd*1.7+3.))*uNight+(shop?.24+.46*uNight:0.);vec3 wc=mix(vec3(.55,.50,.42),vec3(.42,.46,.5),h11(sd+9.))*(.7+.5*h11(sd*3.));
  float dz=hp.z/dep;vec3 ic;
  float day=lm.r*.5*exp(-hp.z*.55)+.012;vec3 warm=mix(vec3(1.,.66,.36),vec3(1.,.86,.68),h11(sd*5.+1.))*1.25;
  if(tm.z<=tm.x&&tm.z<=tm.y){ic=wc; if(shop){vec2 g=hp.xy/vec2(.26,.42);vec2 id=floor(g),f=fract(g);float it=h21(id+sd);vec3 gc=gpal(fract(it*5.3+sd*.07));ic=mix(wc*.42,gc*(.55+.5*h21(id*1.7+sd)),bx(f,vec2(.12+.2*it,.08),vec2(.88-.1*it,.55+.35*h21(id+3.)),vec2(.05)));}
     else{ic*=1.-.5*bx(hp.xy,vec2(w*.3,.3),vec2(w*.7,h*.7),vec2(.02));}}
  else if(tm.y<tm.x){if(D.y<0.){ic=mix(vec3(.23,.16,.10),vec3(.30,.29,.27),h11(sd+2.));if(shop)ic*=.7+.3*step(.5,fract((floor(hp.x*1.6)+floor(hp.z*1.6))*.5));}else{ic=vec3(.7);vec2 g=fract(vec2(hp.x/1.3,hp.z/1.4))-.5;float lp=smoothstep(.16,.10,shop?length(g):max(abs(g.x)*1.0,abs(g.y)*.5));ic+=lp*lit*5.;}}
  else ic=wc*.8;
  ic*=shop?mix(1.,.45,dz*(1.-uNight*.4))*(.42+.58*clamp(hp.y/h,0.,1.)):1.;vec3 inn=ic*(day*uSkyH*1.6+lit*warm*(shop?.62:.75)*(.6+.5*(1.-dz)));
  if(shop&&D.z>.05){ // display plane near the glass
    float z=.62,tp=z/D.z;vec3 dp=ro+D*tp;float kd=sk==7?.9:sk==8?.6:sk==9?.1:h11(sd*4.1+2.);
    if(ty!=5&&dp.x>0.&&dp.x<w){vec3 dc=vec3(0);float da=0.;
      if(kd<.45){float W=w/max(1.,floor(w/.95));float k=floor(dp.x/W);vec2 q=vec2(dp.x-(k+.5)*W+(h21(vec2(k,sd))-.5)*.12,dp.y-.06);float e=.012;
        float hd=smoothstep(e,-e,length((q-vec2(0,1.60))/vec2(.082,.115))*.1-.1);float tw=.085+.10*smoothstep(.95,1.40,q.y)*smoothstep(1.52,1.42,q.y)+.05*smoothstep(1.05,.80,q.y);
        float to=smoothstep(e,-e,abs(q.x)-tw)*step(.62,q.y)*step(q.y,1.50);float ar=smoothstep(e,-e,abs(abs(q.x)-.205-.03*(1.4-q.y))-.036)*step(.86,q.y)*step(q.y,1.42);float lg=smoothstep(e,-e,abs(abs(q.x)-.075)-.055)*step(0.,q.y)*step(q.y,.66);
        float rd=.55+.45*sqrt(max(0.,1.-pow(abs(q.x)/.24,2.)));float r1=h21(vec2(k+3.,sd)),r2=h21(vec2(k+8.,sd));dc=(lg>.5?gpal(r2):gpal(r1))*rd;if(hd>.5)dc=vec3(.62,.58,.52)*rd;da=max(max(hd,to),max(ar,lg));}
      else if(kd<.8){float tr=floor(clamp(dp.y/.34,0.,3.));float ty0=tr*.34,u=dp.x/(.13+.09*h11(tr+sd));float k=floor(u),r1=h21(vec2(k+tr*31.,sd)),hh=(.10+.19*r1)*step(.12,r1);float f=fract(u);
        da=step(dp.y,1.36);dc=vec3(.20,.17,.14)*(.6+.4*smoothstep(0.,.3,dp.y-ty0));float it=smoothstep(.05,.09,f)*smoothstep(.95,.91,f)*step(dp.y-ty0,hh)*step(dp.y,1.32);dc=mix(dc,gpal(h21(vec2(k*3.1+tr,sd)))*(.75+.4*f),it);da*=max(it,step(dp.y-ty0,.035)+step(tr,.5)*.0);}
      else{float k=floor(dp.x/1.15),x=(fract(dp.x/1.15)-.5)*1.15;float tb=max(step(abs(dp.y-.42),.018)*step(abs(x),.36),step(abs(x),.022)*step(dp.y,.42));float ch=max(step(abs(abs(x)-.46),.018)*step(dp.y,.62),step(abs(abs(x)-.38),.09)*step(abs(dp.y-.12),.02));float pl=smoothstep(.01,-.01,length((vec2(x,dp.y)-vec2(0,2.05))/vec2(1.3,1.))-.10);dc=vec3(.10,.07,.05);da=max(tb,ch);if(pl>0.){dc=vec3(1.,.80,.52)*2.6;da=max(da,pl);}}
      inn=mix(inn,dc*(lit*warm*.85+lm.r*uSkyH*.42),da);}
    if(dp.y<.05&&dp.y>-.5)inn*=.7;}
  else{ // curtains / blinds
    float cu=h11(sd*2.3+5.);float zc=.10,tp=zc/D.z;vec2 cp=ro.xy+D.xy*tp;float cv=0.;vec3 cc=mix(vec3(.72,.68,.60),vec3(.45,.40,.36),h11(sd+4.));
    if(cu<.38){float g=.16+.12*h11(sd+6.);cv=step(cp.x,w*g)+step(w*(1.-g),cp.x);cc*=.72+.28*sin(cp.x*62.);}
    else if(cu<.62){cv=step(h*(.35+.5*h11(sd+8.)),cp.y);cc=vec3(.74,.72,.66)*(.9+.1*step(.5,fract(cp.y*18.)));}
    else if(cu<.78&&ty!=0){cv=.75;cc=vec3(.62)*(.55+.45*smoothstep(.1,.5,fract(cp.y*16.)));}
    inn=mix(inn,cc*(lm.r*uSkyH*.42+lit*warm*.34),clamp(cv,0.,1.));}
  // ---- glass surface
  vec2 wq=vec2(vW.x+vW.z,vW.y)+sd;float wob=(sin(wq.x*1.9+1.3*sin(wq.y*1.1))+.6*sin(wq.y*2.7+wq.x*.8)+.3*sin(wq.x*6.1-wq.y*4.3))*(shop||ty==3?.0022:.008);float til=(h11(sd+floor(p.y/max(h*.5,.1))*7.)-.5)*(shop?.004:.03);
  vec3 Ng=normalize(N+T*(wob+til)+vec3(0,wob*.7+til*.6,0));float nv=max(dot(Ng,V),0.);float F=.045+.955*pow(1.-nv,5.);F=min(1.,F*1.8+.03);
  vec3 R=reflect(-V,Ng);vec3 rf=env(vW,R,.02)*mix(.55,1.,vA);
  float s=shadow(vW,N);rf+=specSun(Ng,V,.09,.045)*s*.6;
  vec3 c=inn*(1.-F)*vec3(.92,.96,.94)+rf*F;c*=mix(.93,1.,texture(tAlb,vec3(p*.3,1.)).r*2.);
  // ---- frame shading
  float nl=max(dot(N,uSun),0.);vec3 fc=vC*(lm.r*amb(N)*vA+lm.g*uBnc+lm.b*uLamp*.7+uSunC*nl*s)*(ty==6?.8:.95);
  c=mix(c,fc,clamp(fm,0.,1.));
  o=fin(c,vW,1.);}`;
// ---------------------------------------------------------------- shader-only facades (LOD + the rest of London)
export const FAR_F=`
uniform sampler2DArray tAlb,tNrm;uniform sampler2D tLM;uniform float uTile[23];
in vec3 vW,vN,vC;in vec2 vUv,vLm;in float vA;flat in ivec4 vM;out vec4 o;
void main(){
  vec3 N=normalize(vN),V=normalize(cameraPosition-vW);float fh=float(vM.x)/40.,bw=float(vM.y)/40.,sd=float(vM.z);int fl=vM.w&15,st=vM.w>>4;
  vec3 alb=vC,lm;
#ifdef CITY
  float hg=clamp(vUv.y/22.,0.,1.);lm=vec3(.30+.62*hg,.28,.35*exp(-vUv.y*.22));
#else
  vec3 t=texture(tLM,vLm).rgb;lm=t*t*2.;lm.b/=1.+.7*lm.b;lm.r=sqrt(lm.r*lm.r+.01);
#endif
  float d=length(cameraPosition-vW);
  if(abs(N.y)>.5){ // roof
    float g=texture(tAlb,vec3(vW.xz*.05,4.)).r;alb*=.6+.6*g;float rq=.9;
#ifdef CITY
    if(N.y>.95&&vM.w==255){ // slate slopes, party walls and stacks between the houses: narrow ranges have one ridge, deep ones a slate margin round a lead flat
      float sp=max(float(vM.x)*.25,3.),an=float(vM.y)/255.*6.2832,pz=fwidth(vUv.y)*.7+.03,hw=5.2+mod(sd,5.)*.5,uu=vUv.x/hw,pu=fwidth(uu)*.8,hs=h21(vec2(floor(uu),sd*1.7)),z=vUv.y,w;if(sp>=15.&&sp<23.){sp*=.5;if(z>sp)z-=sp;}w=sp<15.?sp*.5:3.2+hs*2.2;vec2 dr=vec2(cos(an),-sin(an)); // dr: up from the first eaves
      float s0=1.-smoothstep(w-pz,w+pz,z),s1=1.-smoothstep(w-pz,w+pz,sp-z),k=1.-smoothstep(1.2,4.5,pz),hd=1.-smoothstep(.12,.4,pu),tl=sp<15.?.42:.55;if(sp<15.)s1=1.-s0;else if(vM.x==255)s1=0.;
      N=normalize(vec3(dr.x*(s1-s0)*tl*k,1.,dr.y*(s1-s0)*tl*k));vec3 fl2=mix(vec3(.15,.155,.155),vec3(.21,.20,.185),h11(hs*7.))*(.75+.5*hs);alb=mix(fl2,alb*(.8+.45*mix(.5,hs,hd)),clamp(s0+s1,0.,1.));
      if(sp>=15.){float q=(vM.x==255?z:min(z,sp-z))-w;alb*=1.-.3*smoothstep(.5+pz,.0,abs(q))*k;vec2 g=vec2(fract(uu)*hw,mod(z-w,7.5));float b=step(1.2,g.x)*step(g.x,1.2+1.6*hs+.8)*step(2.2,g.y)*step(g.y,4.2)*step(.45,hs)*step(.3,q);alb=mix(alb,hs>.72?vec3(.16,.22,.27):vec3(.30,.29,.28),b*k*hd);}
      float pw=smoothstep(.03+pu,.03-pu,abs(fract(uu)-.5))*hd,e=sp<15.?abs(z-sp*.5):vM.x==255?abs(z-w*.8):min(abs(z-w*.8),abs(sp-z-w*.8)),cs=smoothstep(.09+pu,.09-pu,abs(fract(uu)-.5))*smoothstep(1.1+pz,1.1-pz,e)*hd*k;
      alb=mix(alb,vec3(.20,.16,.13),pw*.5);alb=mix(alb,vec3(.26,.12,.075),cs*.85);}
    else if(N.y>.95)roofD(vUv,sd,d,alb,rq);
#endif
    vec3 c=alb*(amb(N)*.95+uSunC*max(dot(N,uSun),0.)*shadow(vW,N));o=fin(c,vW,1.);return;}
  float gf=st==3?0.:4.5,y=vUv.y,x=vUv.x;float fy=y<gf?y/gf:(y-gf)/fh,row=y<gf?-1.:floor(fy);float v=y<gf?fy:fract(fy),u=fract(x/bw),col=floor(x/bw);
  float ww=st==3?.92:st==4?.74:.44,y0=row<0.?.18:st==3?.06:.2,y1=row<0.?.72:st==3?.94:st==4?.74:.80;if(row<0.)ww=.78;
  vec2 fw=vec2(fwidth(x/bw),fwidth(y/fh))*.75+.0015;float a=smoothstep(.5-ww*.5-fw.x,.5-ww*.5+fw.x,u)*smoothstep(.5+ww*.5+fw.x,.5+ww*.5-fw.x,u)*smoothstep(y0-fw.y,y0+fw.y,v)*smoothstep(y1+fw.y,y1-fw.y,v);
  a*=step(row,float(fl)-1.5);float cov=ww*(y1-y0);float far=smoothstep(.25,.9,max(fw.x,fw.y));a=mix(a,cov*step(row,float(fl)-1.5),far);
  int L=st==1?2:st==2?1:st==4?4:st==3?10:0;vec4 tx=texture(tAlb,vec3(vec2(x,y)/uTile[L],float(L)));alb*=mix(tx.rgb*tx.rgb*2.,vec3(.9),smoothstep(60.,200.,d));
  // trim & courses
  float sur=smoothstep(.5-ww*.5-.09,.5-ww*.5-.08,u)*smoothstep(.5+ww*.5+.09,.5+ww*.5+.08,u)*smoothstep(y0-.07,y0-.06,v)*smoothstep(y1+.07,y1+.06,v);if(st<3)alb=mix(alb,st==1?vec3(.62,.58,.50):alb*1.12,sur*(1.-far));
  alb*=1.-.28*smoothstep(.05,.0,abs(v-.02))*(1.-far)*step(0.,row);
  float s=shadow(vW,N),nl=max(dot(N,uSun),0.);vec3 c=alb*(lm.r*amb(N)+lm.g*uBnc+lm.b*uLamp+uSunC*nl*s);
  // glass
  float id=h21(vec2(col,row)+sd*1.37);float shade=smoothstep(y1,y1-.12,v)*.5+.5;
  vec3 R=reflect(-V,normalize(N+vec3((id-.5)*.05,(h11(id*91.)-.5)*.05,(id-.5)*.05)));float F=.06+.8*pow(1.-max(dot(N,V),0.),5.);
#ifdef CITY
  vec3 rf=skyS(normalize(vec3(R.x,abs(R.y)*.7+.12,R.z)),3.);
#else
  vec3 rf=env(vW,R,.15);
#endif
  float lit=step(row<0.?.35:st==3?.45:.66,id)*uNight;vec3 g=vec3(.035,.04,.045)*uSkyH*1.6+rf*F*(st==3?2.2:1.25)+lit*mix(vec3(1.,.62,.32),vec3(1.,.85,.66),h11(id*37.))*(row<0.?.75:.55)*(.5+.5*id);
  if(row<0.)g+=vec3(.12,.10,.07)*lm.r*(1.-uNight);
  if(id>.55&&st!=3&&row>=0.)g=mix(g,vec3(.30,.28,.25)*lm.r*uSkyH,smoothstep(y0+(y1-y0)*id*.9,y0+(y1-y0)*id*.9+.02,v)*.7*(1.-lit));
  c=mix(c,g*mix(1.,shade,1.-far),a);o=fin(c,vW,1.);}`;
export const SKY_F=`in vec3 vW;out vec4 o;void main(){vec3 d=normalize(vW-cameraPosition);vec3 c=skyS(d,0.);float m=dot(d,uSun);c+=uShOn*vec3(1.,.86,.62)*22.*smoothstep(.99985,.99993,m)+uShOn*vec3(1.,.8,.5)*.8*pow(max(m,0.),900.);
  c=mix(c,uFogC+uFogS*pow(max(m,0.),5.),smoothstep(.055,-.01,d.y)*.8);if(uInline>.5)c=agx(c);o=vec4(c,1.);}`;
export const SKY_V=`out vec3 vW;void main(){vW=position*4000.+cameraPosition;vec4 p=projectionMatrix*viewMatrix*vec4(vW,1.);gl_Position=p.xyww;}`;
export const FGROUND_F=`uniform sampler2D tCls;uniform sampler2DArray tAlb;uniform vec4 uReg[24];uniform int uRegN;in vec3 vW;out vec4 o;
void main(){vec2 u=vec2((vW.x+7800.)/12800.,(-vW.z+4000.)/8600.);float k=texture(tCls,u).r*255.;bool wt=abs(k-160.)<42.;if(wt)discard;for(int i=0;i<uRegN;i++){vec4 g=uReg[i];if(vW.x>g.x&&vW.x<g.z&&-vW.z>g.y&&-vW.z<g.w)discard;}
  float n=texture(tAlb,vec3(vW.xz*.004,4.)).r,n2=texture(tAlb,vec3(vW.xz*.03,7.)).r;vec3 a=k>40.&&k<120.?mix(vec3(.055,.10,.028),vec3(.12,.15,.05),n)*(.6+.7*n2):k>200.?vec3(.13,.11,.10)*(.7+.5*n2):mix(vec3(.058,.060,.066),vec3(.105,.103,.100),n)*(.7+.5*n2);
  vec3 c=a*(amb(vec3(0,1,0))*(k>40.&&k<120.?.8:.5)+uSunC*uSun.y*(k>40.&&k<120.?.8:.45)*uShOn);c+=uNight*vec3(1.,.55,.22)*.05*(k<40.?1.:.1);o=fin(c,vW,1.);}`;
export const WATER_F=`uniform sampler2DArray tNrm;in vec3 vW;out vec4 o;
void main(){vec3 V=normalize(cameraPosition-vW);vec2 p=vW.xz;vec2 a=texture(tNrm,vec3(p*.021,1.)).xy-.5,b=texture(tNrm,vec3(p.yx*.0063+.3,1.)).xy-.5,e=texture(tNrm,vec3(p*.09,11.)).xy-.5;float d=length(cameraPosition-vW);
  vec3 N=normalize(vec3((a.x+b.x*1.5)*.9+e.x*.10,1.,(a.y+b.y*1.5)*.9+e.y*.10));N=normalize(mix(N,vec3(0,1,0),clamp(d/2500.,0.,.75)));float F=.03+.97*pow(1.-max(dot(N,V),0.),5.);vec3 R=reflect(-V,N);R.y=abs(R.y)+.03;
  vec3 c=mix(vec3(.075,.075,.055)*uSkyU*1.3,skyS(normalize(R),2.),F)+specSun(N,V,.16,.03)*uShOn*.6;o=fin(c,vW,1.);}`;
export const WV=`out vec3 vW;void main(){vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}`;
// ---------------------------------------------------------------- post
export const SSAO_F=`precision highp float;uniform sampler2D tD;uniform vec2 uR;uniform mat4 uP,uIP;in vec2 vUv;out vec4 o;${NOISE}
vec3 vp(vec2 u){float z=texture(tD,u).r;vec4 p=uIP*vec4(vec3(u,z)*2.-1.,1.);return p.xyz/p.w;}
void main(){float z=texture(tD,vUv).r;if(z>=1.){o=vec4(1);return;}vec3 P=vp(vUv);vec2 e=1./uR;vec3 a=vp(vUv+vec2(e.x,0))-P,b=P-vp(vUv-vec2(e.x,0)),c=vp(vUv+vec2(0,e.y))-P,d=P-vp(vUv-vec2(0,e.y));vec3 dx=abs(a.z)<abs(b.z)?a:b,dy=abs(c.z)<abs(d.z)?c:d;vec3 N=normalize(cross(dx,dy));
  float R=.9,s=0.;float ang=h21(gl_FragCoord.xy)*6.283;float pr=clamp(R*uP[1][1]*.5/-P.z,.004,.16);const int K=14;for(int i=0;i<K;i++){float f=(float(i)+.5)/float(K);float t=ang+f*6.283*2.618*3.;vec2 u=vUv+vec2(cos(t)*uR.y/uR.x,sin(t))*pr*f;vec3 q=vp(u)-P;float l=length(q);s+=max(0.,dot(q,N)/(l+1e-4)-.09)*smoothstep(R*1.6,.0,l);}
  float ao=clamp(1.-s*2.0/float(K),0.,1.);o=vec4(mix(ao,1.,smoothstep(60.,160.,-P.z)),0,0,1);}`;
export const DOWN_F=`precision highp float;uniform sampler2D tI;uniform vec2 uR;uniform float uT;in vec2 vUv;out vec4 o;void main(){vec2 e=1./uR;vec3 c=vec3(0);for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){vec3 s=clamp(texture(tI,vUv+vec2(x,y)*e*1.2).rgb,0.,24.);c+=s*(2.-float(abs(x)))*(2.-float(abs(y)));}c/=16.;if(uT>0.){float l=max(c.r,max(c.g,c.b));c*=smoothstep(uT*.6,uT*2.,l);}o=vec4(c,1);}`;
export const COMP_F=`precision highp float;uniform sampler2D tI,tAO,tB0,tB1,tB2;uniform float uTime,uBloom;uniform vec2 uR;in vec2 vUv;out vec4 o;`;
export const COMP_M=`void main(){vec2 e=1./vec2(textureSize(tAO,0));float ao=0.;for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++)ao+=texture(tAO,vUv+vec2(x,y)*e).r;ao/=9.;
  vec3 c=texture(tI,vUv).rgb;c*=mix(vec3(1),mix(vec3(.18,.17,.19),vec3(1),ao),.85);c+=(texture(tB0,vUv).rgb*.5+texture(tB1,vUv).rgb*.35+texture(tB2,vUv).rgb*.4)*uBloom;
  vec2 q=vUv-.5;c*=1.-dot(q,q)*.3;c=agx(c);c+=(h21(gl_FragCoord.xy+fract(uTime)*61.)-.5)*.012;o=vec4(c,1);}`;
// ---------------------------------------------------------------- instanced props
export const PROP_V=`
in vec4 aCol,aMat;in vec2 aUv;out vec3 vW,vN,vL,vLN,vC;out vec2 vUv;out float vA;flat out ivec4 vM;flat out float vI;flat out vec3 vCm,vS;
${LIFT}void main(){
#ifdef USE_INSTANCING
  mat4 m=modelMatrix*instanceMatrix;
#else
  mat4 m=modelMatrix;
#endif
#ifdef USE_INSTANCING_COLOR
  vS=instanceColor;
#else
  vS=vec3(.5,1.,0.);
#endif
  vec3 P0=lift(position,m,aMat);vec4 w=m*vec4(P0,1.);vW=w.xyz;vL=P0;vLN=normal;vN=normalize(mat3(m)*normal);vC=aCol.rgb*aCol.rgb;vA=aCol.a;vUv=aUv;vM=ivec4(aMat*255.+.5);vI=fract(m[3].x*7.31+m[3].z*3.17);vec3 e=(cameraPosition-m[3].xyz)*mat3(m);vCm=vec3(e.x/dot(m[0],m[0]),e.y/dot(m[1],m[1]),-e.z/dot(m[2],m[2]));gl_Position=projectionMatrix*viewMatrix*w;}`;
export const PROP_F=`
in vec3 vW,vN,vL,vLN,vC;in vec2 vUv;in float vA;flat in ivec4 vM;flat in float vI;flat in vec3 vCm,vS;out vec4 o;
float rr(vec2 p,vec2 a,vec2 b,float r){vec2 c=(a+b)*.5,h=(b-a)*.5-r;vec2 q=abs(p-c)-h;float d=length(max(q,0.))+min(max(q.x,q.y),0.)-r;float w=fwidth(d)*.7+.002;return smoothstep(w,-w,d);}
vec3 pal(float t){int i=int(t*12.);if(i==0)return vec3(.03,.035,.06);if(i==1)return vec3(.25,.24,.22);if(i==2)return vec3(.07,.09,.16);if(i==3)return vec3(.42,.38,.31);if(i==4)return vec3(.05,.05,.05);if(i==5)return vec3(.28,.06,.05);if(i==6)return vec3(.10,.15,.11);if(i==7)return vec3(.55,.54,.51);if(i==8)return vec3(.16,.12,.09);if(i==9)return vec3(.12,.18,.30);if(i==10)return vec3(.38,.27,.11);return vec3(.10,.10,.11);}
float v2(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+1.),f.x),f.y);}
${VEH_G}${CROWD_G}void main(){
  vec3 N=normalize(vN),V=normalize(cameraPosition-vW),Ln=normalize(vLN);int k=vM.x;vec3 a=vC;float rough=.7,gl=0.,em=0.,al=1.;vec3 E0=vec3(0);vec3 p=vec3(vL.x,vL.y,-vL.z); // p: right, up, forward
  float night=uNight,lmS=clamp(glm(vW).r*1.3,.2,1.);vec3 IN=vec3(0);
  ${VEH_F}else if(k==4)${CROWD_F}else if(k==5){rough=.38;}else if(k==6){em=1.;}
  else if(k==7){ // phone box glazing
    vec2 q=abs(Ln.x)>.5?vec2(p.z,p.y):vec2(p.x,p.y);if(abs(Ln.y)<.5){float g=rr(q,vec2(-.30,.45),vec2(.30,2.08),.01);vec2 c=vec2(q.x/.6+.5,(q.y-.45)/1.63*8.);float fr=smoothstep(.06,.04,abs(fract(c.y+.5)-.5))+smoothstep(.022,.012,min(abs(c.x-.2),abs(c.x-.8)));gl=g*(1.-min(1.,fr));E0+=vec3(1.,.85,.6)*gl*night*.5;}rough=.3;}
  else if(k==8){a*=.75+.5*h21(vec2(floor(p.x*3.),floor(p.y*60.+p.z*60.)));}
  else if(k==12){ // plane bark: olive-grey plates flaking away to cream and green, rougher and darker low on the trunk
    rough=.9;float px=length(fwidth(vL)),near=smoothstep(.12,.02,px);vec2 cs=vec2(cos(vUv.x*6.2832),sin(vUv.x*6.2832))*1.3;vec3 q3=vec3(cs*1.4,p.y*1.15)+vI*9.;
    float n1=v2(q3.xy*1.7+vec2(q3.z*2.1,q3.z*1.3))*.6+v2(q3.yx*3.9-vec2(q3.z*4.3,q3.z*2.9))*.4,n2=v2(q3.xy*2.3+vec2(-q3.z*3.1,q3.z*2.6)+17.)*.6+v2(q3.yx*5.1+vec2(q3.z*5.7,-q3.z*3.3))*.4,fi=v2(vec2(cs.x*14.+cs.y*9.,p.y*16.));
    float up=smoothstep(.6,3.6,p.y),e1=mix(.10,.03,near);vec3 old=mix(vec3(.085,.072,.052),vec3(.150,.138,.104),up),mid=vec3(.155,.158,.098),pale=vec3(.335,.315,.215);
    a=mix(old,mid,smoothstep(.5-e1,.5+e1,n1+up*.06));a=mix(a,pale,smoothstep(.66-e1,.66+e1,n2+up*.10-.05)*(.35+.65*up));a*=mix(1.,.72+.56*fi,near);a*=1.-.25*near*smoothstep(.05,.0,abs(n1+up*.06-.5));
    vec3 t=normalize(cross(N,vec3(0,1,0))+1e-4);N=normalize(N+(t*(n1-.5)+vec3(0,1,0)*(n2-.5))*.5*near);a*=mix(.55,1.,smoothstep(-.1,.5,p.y));}
  else if(k==10){gl=1.;al=.32;}
  else if(k==13){ // bus stop graphics: the flag with its roundel and route tiles, the timetable, and a poster that differs from stop to stop
    rough=.3;vec2 q=vec2(p.z*sign(Ln.x),p.y);float fw=length(fwidth(q))+.0015;a=vec3(.62);
    if(abs(Ln.x)<.5)a=vec3(.05);
    else if(p.x<0.&&p.y>2.){vec2 c=q-vec2(.36*sign(Ln.x),2.80);float r=length(c);a=vec3(.70);a=mix(a,vec3(.52,.012,.012),smoothstep(fw,-fw,abs(r-.118)-.027));a=mix(a,vec3(.52,.012,.012),smoothstep(fw,-fw,max(abs(c.x)-.19,abs(c.y)-.030)));a=mix(a,vec3(.75),smoothstep(fw,-fw,max(abs(c.x)-.10,abs(c.y)-.013))*smoothstep(.2,.9,h11(floor(c.x*60.)+3.)+.35));
      if(q.y<2.60){vec2 g=vec2((c.x+.23)/.153,(q.y-2.28)/.105),i=floor(g),f=fract(g);a=mix(vec3(.70),vec3(.03,.03,.035),step(.1,f.x)*step(f.x,.94)*step(.08,f.y)*step(f.y,.92)*.0);float on=step(h21(i+vI*9.),.78);a=mix(a,vec3(.52,.012,.012),on*step(.22,f.x)*step(f.x,.8)*step(.24,f.y)*step(f.y,.76)*step(.35,h21(floor(g*vec2(7.,6.))+vI)));a*=1.-.5*step(.97,max(f.x,f.y));}}
    else if(p.x<0.){vec2 g=vec2(q.x*26.,p.y*48.);a=mix(vec3(.66),vec3(.12),step(.45,h21(floor(g*vec2(3.,1.))))*step(.5,fract(g.y))*smoothstep(.03,.008,fw)*.8+.12);if(p.y>1.70)a=vec3(.50,.012,.012);}
    else{vec2 c=vec2((q.x+.05*sign(Ln.x))/1.1+.5,(p.y-.46)/1.8);float t=h11(vI*57.3+Ln.x),u=h11(vI*91.7+2.),w=fw;vec3 b=.5+.5*cos(6.283*(t+vec3(0.,.33,.67)));b=mix(b*b*.5,vec3(.55),.12);vec3 d=.5+.5*cos(6.283*(t+.42+u*.3+vec3(0.,.33,.67)));d*=d*.7;
      a=b*(.55+.6*c.y);if(u<.34){float r=length((c-vec2(.5,.56))*vec2(1.1,1.8))-.36;a=mix(a,d,smoothstep(w,-w,r));a=mix(a,b*1.6,smoothstep(w,-w,abs(r+.12)-.03));}else if(u<.67){float e=c.y-.30-.25*sin(c.x*3.1+t*6.)-.1*c.x;a=mix(a,d,smoothstep(w,-w,e));e=c.y-.18-.2*sin(c.x*4.3+u*9.);a=mix(a,d*.35,smoothstep(w,-w,e));a=mix(a,vec3(.8,.72,.5),smoothstep(w,-w,length((c-vec2(.68,.74))*vec2(1.1,1.8))-.13));}else{vec2 g=floor(c*vec2(3.,5.));float z=h21(g+vI*31.);a=mix(a,z<.33?d:z<.6?b*.3:vec3(.68),step(z,.8)*step(c.y,.8));}
      if(c.y>.86||c.y<.10){vec2 g=vec2(c.x*(c.y>.5?13.:30.),c.y*(c.y>.5?22.:60.));a=mix(a,vec3(.72),step(.3,h21(floor(g)+vI))*step(.3,fract(g.y))*step(.08,c.x)*step(c.x,.9)*(c.y>.5?step(.88,c.y)*step(c.y,.965):step(.03,c.y)*step(c.y,.085)));}
      E0+=a*(.10*uSkyH.g+.9*night);}}
  vec3 lm=glm(vW);lm.r=mix(lm.r,1.,clamp((vW.y-glH())*.02,0.,.35));float ao=vA*(.72+.28*smoothstep(-1.,1.,N.y));
  float nl=max(dot(N,uSun),0.),s=nl>0.?shadow(k>0&&k<4||k==11?vW+N*.05:vW,N):0.;
  vec3 c=a*((lm.r*amb(N)*(.62+.38*N.y*.5+.19)+lm.g*uBnc+lm.b*uLamp*(k==4||k<4?1.3:1.))*ao+uSunC*nl*s);
  float F=.04+.96*pow(1.-max(dot(N,V),0.),5.);vec3 R=reflect(-V,N);
  if(rough<.5||gl>0.){vec3 r=env(k>0&&k<4||k==11?wE(R):vW,R,rough*.6)*clamp(lm.r*1.3,.2,1.);c+=r*F*(1.-rough);if(s>0.)c+=specSun(N,V,max(.1,rough),.04)*s;
    if(gl>0.){vec3 g=(k>0&&k<4||k==11?IN:vec3(.012,.014,.015)*uSkyH)+r*(F*1.4+.05);if(s>0.)g+=specSun(N,V,.08,.05)*s;c=mix(c,g,gl);}}
  else if(s>0.)c+=specSun(N,V,.6,.03)*s*.6;
  c+=E0;if(em>0.)c+=(k==6?vC:vec3(1.,.93,.8))*em*(k==6?mix(.35,5.5,uNight):1.);
  o=fin(c,vW,al);}`.replace('glH()','14.');
export const FTREE_V=`uniform sampler2D tOn;in float aO,aOwn;out vec3 vW,vN;out float vO,vI;void main(){mat4 m=modelMatrix*instanceMatrix;vec4 w=m*vec4(position,1.);vW=w.xyz;vN=normalize(mat3(m)*normal);vO=aO;vI=fract(m[3].x*7.31+m[3].z*3.17);gl_Position=projectionMatrix*viewMatrix*w;if(texelFetch(tOn,ivec2(int(aOwn+.5),0),0).r>.5)gl_Position=vec4(2.,2.,2.,1.);}`;
export const FTREE_F=`in vec3 vW,vN;in float vO,vI;out vec4 o;
float h3(vec3 p){p=fract(p*vec3(.1031,.1030,.0973));p+=dot(p,p.yzx+33.33);return fract((p.x+p.y)*p.z);}
float n3(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z);}
void main(){vec3 N=normalize(vN),V=normalize(cameraPosition-vW);bool wood=vO<.2;float px=length(fwidth(vW));
  // leaf clumps of about a metre, sprigs inside them; the rim is eaten away between clumps so that no crown ends in a straight edge
  float k1=smoothstep(1.6,.5,px),k2=smoothstep(.5,.14,px),c1=mix(.5,n3(vW*.95),k1),c2=mix(.5,n3(vW*3.1),k2),c3=mix(.5,n3(vW*9.),smoothstep(.16,.05,px)),f=dot(N,V);
  if(!wood&&f<.14+.62*(c1*.55+c2*.3+c3*.25-.28))discard;
  float h=c1*.5+c2*.33+c3*.3;vec3 g=vec3(n3(vW*.95+vec3(.4,0,0)),n3(vW*.95+vec3(0,.4,0)),n3(vW*.95+vec3(0,0,.4)))-c1;if(!wood)N=normalize(N-g*1.5*k1);
  vec3 a=wood?vec3(.07,.06,.048):mix(vec3(.034,.060,.015),vec3(.086,.122,.030),clamp(vI*.5+(h-.3)*.8,0.,1.))*(.45+1.05*h);float oc=wood?.5:vO*mix(.55,1.1,smoothstep(.3,.75,h));
  float tr=pow(max(dot(-V,uSun),0.),4.)*.5+.16;
  o=fin(a*(amb(N)*oc+uSunC*uShOn*(max(0.,dot(N,uSun))*.9+(wood?0.:tr*.9))*(.35+.65*oc)),vW,1.);}`;
export const LEAF_F=`uniform sampler2D tLeaf;in vec3 vW,vN,vL,vLN,vC;in vec2 vUv;in float vA;flat in ivec4 vM;flat in float vI;out vec4 o;
void main(){vec4 t=texture(tLeaf,vUv);float lod=length(fwidth(vUv))*512.;float al=t.a*(1.+max(0.,log2(max(lod,1.)))*.28);vec3 V=normalize(cameraPosition-vW);al*=smoothstep(.04,.26,abs(dot(normalize(cross(dFdx(vW),dFdy(vW))),V)));if(al<.42)discard;vec3 N=normalize(vN);vec3 a=vC*t.rgb*t.rgb*(.8+.4*vI)*1.15;
  float nl=dot(N,uSun),s=shadow(vW+uSun*.35,uSun);float tr=pow(max(dot(-V,uSun),0.),4.)*.9+.42;
  vec3 g=glm(vW);vec3 c=a*(amb(N)*vA*.85+vec3(g.b)*uLamp*1.1*smoothstep(12.,0.,vL.y)+uSunC*s*max(nl,0.)*.85)+a*vec3(.98,1.34,.42)*uSunC*s*tr*.42*vA;
  o=fin(c,vW,smoothstep(.36,.6,al));}`;
export const DROP_V=`in float aS;uniform float uPx;out float vS;out vec3 vW;void main(){vW=(modelMatrix*vec4(position,1.)).xyz;vec4 p=viewMatrix*vec4(vW,1.);gl_Position=projectionMatrix*p;float s=.030*aS*uPx*projectionMatrix[1][1]*.5/gl_Position.w;vS=min(1.,s/1.6);gl_PointSize=max(1.6,s);}`;
export const DROP_F=`in float vS;in vec3 vW;out vec4 o;void main(){vec2 q=gl_PointCoord*2.-1.;float r=dot(q,q);if(r>1.)discard;vec3 V=normalize(cameraPosition-vW);vec3 c=uSkyH*.75*(.6+.6*smoothstep(.2,1.,r))+uSunC*(.25+1.3*smoothstep(.12,.0,length(q-vec2(-.3,-.35))))*shadow(vW,uSun)+uLamp*.12+uNight*vec3(.22,.85,.80)*1.1;o=fin(c,vW,.62*vS*smoothstep(1.,.75,r));}`;
