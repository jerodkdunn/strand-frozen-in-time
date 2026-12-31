// Two joysticks standing in front of the page, at hand height. Close a hand on one (a grip or a pinch), tilt it, let go and it springs back.
// Left moves you, right turns your head, so flying goes where you look: pull back to look up, as in a plane. All in rig space, which is the room.
export function joysticks({THREE,parent,cam,win}){
  const V=(x=0,y=0,z=0)=>new THREE.Vector3(x,y,z),clamp=(x,a,b)=>Math.max(a,Math.min(b,x)),root=new THREE.Group();root.visible=false;parent.add(root);
  const mat=c=>new THREE.ShaderMaterial({transparent:true,uniforms:{c:{value:new THREE.Color(c)}},vertexShader:'varying vec3 n,e;void main(){vec4 p=modelViewMatrix*vec4(position,1.);e=-p.xyz;n=normalMatrix*normal;gl_Position=projectionMatrix*p;}',
    fragmentShader:'varying vec3 n,e;uniform vec3 c;void main(){vec3 m=normalize(n);float s=pow(max(0.,dot(m,normalize(normalize(e)+vec3(.2,.9,.4)))),40.);gl_FragColor=vec4(c*(.42+.62*max(0.,dot(m,normalize(vec3(.2,.9,.4)))))+s*.35,1.);}'});
  const G=THREE,prof=p=>new G.LatheGeometry(p.map(q=>new G.Vector2(q[0],q[1])),36),base=prof([[0,-.012],[.036,-.012],[.040,-.008],[.040,.002],[.034,.008],[.018,.011],[0,.012]]),stem=new G.CylinderGeometry(.0055,.007,.062,16).translate(0,.031,0),ball=new G.SphereGeometry(.0225,28,20).translate(0,.072,0);
  const word=t=>{const c=document.createElement('canvas');c.width=256;c.height=64;const x=c.getContext('2d');x.font='700 40px Arial,sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillStyle='#f7f5ee';x.shadowColor='#000';x.shadowBlur=8;x.fillText(t,128,33);const m=new G.CanvasTexture(c);m.colorSpace=G.NoColorSpace;return m};
  const RED=new G.Color(0xe2262d),PALE=new G.Color(0xf2efe6),HOT=new G.Color(0xff6a6f),S=[-1,1].map(sd=>{const g=new G.Group(),lean=new G.Group(),km=mat(PALE),mk=(q,m,p)=>{const o=new G.Mesh(q,m);o.frustumCulled=false;o.renderOrder=52;p.add(o);return o};mk(base,mat(0x4a505a),g);mk(stem,mat(0x9a9ea4),lean);mk(ball,km,lean);g.add(lean);
    const l=mk(new G.PlaneGeometry(.056,.014),new G.MeshBasicMaterial({map:word(sd<0?'Move':'Look'),transparent:true,toneMapped:false,depthWrite:false}),g);l.position.set(0,-.012,.056);l.rotation.x=-.8;root.add(g);return{sd,g,lean,km,x:0,y:0,e:null,k:V(),from:V(),lost:0}});
  const a=V(),b=V(),TRAVEL=.088;
  const tip=(e,n)=>{const j=e.hand.joints?.[n];return j?.visible?j.position:null};
  // how far the fingers are curled, against the size of this hand: about 2 when open, 1 in a fist
  const curl=e=>{const w=tip(e,'wrist');if(!w)return null;let s=0,n=0;for(const f of['middle','ring']){const t=tip(e,f+'-finger-tip'),p=tip(e,f+'-finger-phalanx-proximal');if(t&&p){s+=t.distanceTo(w)/Math.max(.03,p.distanceTo(w));n++}}return n?s/n:null};
  const gap=e=>{const t=tip(e,'thumb-tip'),i=tip(e,'index-finger-tip');return t&&i?t.distanceTo(i):null};
  // the places on a hand that could be holding the knob: between thumb and finger, or the hollow of the palm
  const grips=e=>{if(!e.src?.hand)return[e.grip.visible?e.grip.position:e.ray.position];const r=[],t=tip(e,'thumb-tip'),i=tip(e,'index-finger-tip'),p=tip(e,'middle-finger-phalanx-proximal'),m=tip(e,'middle-finger-phalanx-intermediate');if(t&&i)r.push(V().addVectors(t,i).multiplyScalar(.5));if(p&&m)r.push(V().addVectors(p,m).multiplyScalar(.5));return r};
  // what is followed while holding: the knuckle, which the closing fingers hardly move
  const anchor=e=>e.src?.hand?tip(e,'index-finger-phalanx-proximal'):e.src?e.ray.position:null;
  const reach=(e,s)=>{let d=9;for(const p of grips(e))d=Math.min(d,p.distanceTo(s.k));return d};
  const free=e=>S.filter(s=>!s.e).map(s=>[reach(e,s),s]).sort((p,q)=>p[0]-q[0])[0];
  function take(e,s){const p=anchor(e);if(!p)return false;s.e=e;s.from.copy(p);s.lost=0;e.stick=s;return true}
  const drop=s=>{if(s.e)s.e.stick=null;s.e=null};
  const w={root,S,
    // a pinch or trigger that starts at a knob takes it
    grab(e){if(e.stick)return true;const n=free(e);return!!n&&n[0]<.058&&take(e,n[1])},
    let(e){if(e.stick&&!e.src?.hand)drop(e.stick)},
    show(v){root.visible=v;if(!v)for(const s of S){drop(s);s.x=s.y=0}},
    // they stand by the wearer, not the page, so they stay in reach wherever the page is put
    step(hs,dt){const cs=Math.cos(win.yaw),sn=Math.sin(win.yaw),f=clamp(win.D-.17,.27,.44);root.position.set(win.home.x+sn*f,win.eye-.36,win.home.z-cs*f);root.rotation.y=-win.yaw;root.updateMatrix();
      for(const s of S){s.g.position.set(s.sd*.155,0,0);s.k.set(s.sd*.155,.072,0).applyMatrix4(root.matrix)}
      for(const e of hs){const c=e.src?.hand?curl(e):null,o=e.src?.hand?gap(e):null,shut=c!==null&&c<1.38||o!==null&&o<.016;
        if(!e.stick&&!e.ges&&!win.pressed(e.i)&&e.src?.hand){const n=free(e),near=n&&n[0]<.07;if(near&&shut&&e.ripe)take(e,n[1]);
          // the hand has to arrive open, so a closed hand passing by takes nothing
          if(!shut)e.ripe=true;else if(!near)e.ripe=false}
        const s=e.stick;if(!s)continue;const p=e.src?anchor(e):null;if(!p){s.lost+=dt;if(s.lost>.35)drop(s);continue}s.lost=0;if(e.src.hand&&!(c!==null&&c<1.6||o!==null&&o<.034)){drop(s);continue}
        a.copy(p).sub(s.from);const X=(a.x*cs+a.z*sn)/TRAVEL,Y=-(a.x*sn-a.z*cs)/TRAVEL,l=Math.max(1,Math.hypot(X,Y)),k=1-Math.exp(-dt*15);s.x+=(X/l-s.x)*k;s.y+=(Y/l-s.y)*k}
      for(const s of S){if(!s.e){const k=Math.exp(-dt*16);s.x*=k;s.y*=k;if(Math.hypot(s.x,s.y)<.01)s.x=s.y=0}s.lean.rotation.set(s.y*.5,0,-s.x*.5);const near=!s.e&&hs.some(e=>e.src&&!e.stick&&reach(e,s)<.075);s.km.uniforms.c.value.copy(s.e?RED:near?HOT:PALE)}},
    // past a small dead middle, each has its own curve. Move: slow and exact for most of the way, then it opens right up.
    // Look: lively near the middle, easing off towards the edge. y is towards you
    get(i){const s=S[i],m=Math.hypot(s.x,s.y);if(m<.09)return[0,0,0];const q=Math.min(1,(m-.09)/.87),k=(i?q*(1.28-.28*q):q*(.14+.16*q+.70*q*q))/m;return[s.x*k,s.y*k,q]}};
  return w}
