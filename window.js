// The web page itself, in stereo. A headset's browser shows a page flat, so this hangs the same page in your own room (passthrough): the
// view has real depth behind the glass, and the page's own buttons lie on it. A pinch, a fingertip or a trigger becomes the mouse, sent to
// the real page underneath, so everything works as it does on a desktop. All in rig space, which is the room.
export function pane({THREE,rig,cam,R}){
  const V=(x=0,y=0,z=0)=>new THREE.Vector3(x,y,z),clamp=(x,a,b)=>Math.max(a,Math.min(b,x)),g=new THREE.Group();g.rotation.order='YXZ';g.visible=false;rig.add(g);
  const quad=new THREE.PlaneGeometry(1,1),K=THREE.CustomBlending,Z=THREE.ZeroFactor,O=THREE.OneFactor;
  const mat=(z,out,o)=>new THREE.ShaderMaterial({vertexShader:`void main(){gl_Position=${z};}`,fragmentShader:`void main(){gl_FragColor=${out};}`,depthFunc:THREE.AlwaysDepth,side:THREE.DoubleSide,...o});
  const at='projectionMatrix*modelViewMatrix*vec4(position,1.)',add=(m,o,p=g)=>{const q=new THREE.Mesh(quad,m);q.frustumCulled=false;q.renderOrder=o;p.add(q);return q};
  // shut everything out by depth, then open the pane. No stencil, and the rest of the view costs almost nothing to draw
  add(mat('vec4(position.xy*2.,-1.,1.)','vec4(0.)',{colorWrite:false}),-1000);
  const hole=add(new THREE.ShaderMaterial({vertexShader:`void main(){vec4 p=${at};p.z=p.w;gl_Position=p;}`,fragmentShader:'void main(){gl_FragColor=vec4(0.,0.,0.,1.);}',depthFunc:THREE.AlwaysDepth,side:THREE.DoubleSide}),-999);
  // solid glass: whatever was drawn, the pane hides the room behind it
  const seal=add(mat(at,'vec4(0.,0.,0.,1.)',{transparent:true,depthTest:false,depthWrite:false,blending:K,blendSrc:Z,blendDst:O,blendSrcAlpha:O,blendDstAlpha:Z}),44);
  const flat=o=>new THREE.MeshBasicMaterial({transparent:true,toneMapped:false,depthTest:false,depthWrite:false,...o});
  add(mat('vec4(position.xy*2.,1.,1.)','vec4(0.)',{transparent:true,colorWrite:false,depthWrite:true}),49);
  // frame, a bar to carry it by and corners to stretch it
  const line=()=>flat({color:0xf7f5ee,opacity:.9}),edge=[0,1,2,3].map(()=>add(line(),50)),bar=add(line(),50),knob=[0,1,2,3].map(()=>add(line(),50));
  const keep=()=>{try{return localStorage.getItem('strand.pane2').split(',').map(Number)}catch{}};
  const w={on:false,W:.78,H:.45,D:.66,far:.66,eye:1.6,yaw:0,home:V(),g,iw:1280,ih:720};{const k=keep();if(k?.[0]>.35&&k[1]>.35){w.W=Math.min(4.5,k[0]);w.far=clamp(k[1],.4,4)}}
  const inv=new THREE.Matrix4(),a=V(),b=V();
  // ---- the page's own interface, drawn from the live document. What changes all the time has a small picture of its own; the rest is redrawn only when it changes
  const $=i=>document.getElementById(i),cv=document.createElement('canvas'),cx=cv.getContext('2d'),tex=c=>{const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.NoColorSpace;t.anisotropy=4;return t};let zm=1;const zoom=v=>{zm=v?clamp(w.iw/1100,1,1.5):1;const s=document.body.style;v?s.setProperty('--z',zm.toFixed(3)):s.removeProperty('--z')};let ut=null,busy=false,dirty=true,wait=0,css='',shot=0;
  const skin=add(flat({map:null}),45);skin.visible=false;
  const LIVE=['map','bar2','tm','alt','nub'],live=LIVE.map(id=>{const c=document.createElement('canvas'),m=add(flat({map:null}),46);m.visible=false;return{id,c,x:c.getContext('2d'),m,t:null,key:''}});
  const lit=add(flat({color:0xffffff,opacity:.16}),47),dots=[0,1].map(()=>{const m=new THREE.Mesh(new THREE.CircleGeometry(.009,24),flat({color:0xffffff,opacity:.95}));m.frustumCulled=false;m.renderOrder=48;m.visible=false;g.add(m);return m});lit.visible=false;
  const spot=(m,x,y,W,H)=>{m.position.set(((x+W/2)/w.iw-.5)*w.W,(.5-(y+H/2)/w.ih)*w.H,0);m.scale.set(W/w.iw*w.W,H/w.ih*w.H,1)};
  const shown=e=>{const r=e.getBoundingClientRect();return r.width>1&&r.height>1&&!document.body.classList.contains('bare')?r:null};
  async function snap(){busy=true;dirty=false;let T=performance.now();try{
      css||=[...document.querySelectorAll('style')].map(s=>s.textContent).join('\n')+'\nhtml,body{background:none!important}*{transition:none!important;animation:none!important}#c,#load,#hint,script{display:none!important}#map,#scrub,#tm,#alt,#nub{visibility:hidden!important}';
      const src=document.body,n=src.cloneNode(true),A=src.querySelectorAll('*'),B=n.querySelectorAll('*');A.forEach((e,i)=>{if(e.scrollLeft||e.scrollTop)for(const c of B[i].children)c.style.translate=`${-e.scrollLeft}px ${-e.scrollTop}px`});n.querySelectorAll('script,#load,#c').forEach(e=>e.remove());const st=document.createElement('style');st.textContent=css;n.prepend(st);
      const k=clamp(2048/w.iw,1,2.5),X=new XMLSerializer().serializeToString(n),svg=`<svg xmlns="http://www.w3.org/2000/svg" width="${w.iw}" height="${w.ih}"><foreignObject x="0" y="0" width="100%" height="100%">${X}</foreignObject></svg>`,im=new Image();im.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg);const T1=performance.now();await im.decode();const T2=performance.now();
      const W=Math.round(w.iw*k),H=Math.round(w.ih*k);if(cv.width!==W||cv.height!==H||!ut){cv.width=W;cv.height=H;ut?.dispose();ut=tex(cv);skin.material.map=ut;skin.material.needsUpdate=true}cx.clearRect(0,0,W,H);cx.drawImage(im,0,0,W,H);ut.needsUpdate=true;skin.visible=w.on;w.shots=++shot;w.ms=[T1-T,performance.now()-T2]}catch(e){w.fail=String(e)}busy=false}
  const plain=s=>(s||'').replace(/\bdrag\b/,'').trim(),seen=new MutationObserver(l=>{for(const m of l){const e=m.target.nodeType===1?m.target:m.target.parentElement;if(!e||e.closest('#tm,#alt,#scrub,#nub,#load'))continue;if(m.type==='attributes'){const v=e.getAttribute(m.attributeName);if(v===m.oldValue||e===document.body&&plain(v)===plain(m.oldValue))continue}dirty=true;return}}),scrolled=()=>{dirty=true};
  function draw(){const k=clamp(2048/w.iw,1,2.5);for(const l of live){const e=$(l.id),r=e&&shown(e);if(!r||l.id==='map'&&!$('help').hidden&&$('help').getBoundingClientRect().top<r.bottom){l.m.visible=false;l.key='';continue}
      const s=getComputedStyle(e),z=r.width/(e.offsetWidth||r.width),key=[r.left,r.top,r.width,l.id==='map'?performance.now():l.id==='bar2'?($('scrub').value/2|0):e.textContent].join();spot(l.m,r.left,r.top,r.width,r.height);l.m.visible=w.on;if(key===l.key)continue;l.key=key;
      const W=Math.ceil(r.width*k),H=Math.ceil(r.height*k),c=l.c,x=l.x;if(!l.t||c.width!==W||c.height!==H){c.width=W;c.height=H;l.t?.dispose();l.t=tex(c);l.m.material.map=l.t;l.m.material.needsUpdate=true}x.setTransform(1,0,0,1,0,0);x.clearRect(0,0,W,H);
      if(l.id==='map')x.drawImage(e,0,0,W,H);else{x.scale(k*z,k*z);const rw=r.width/z,rh=r.height/z;if(l.id==='bar2'){const p=7+$('scrub').value/1000*(rw-14),y=17;x.fillStyle='rgba(255,255,255,.28)';x.fillRect(p,y-1.5,rw-p,3);x.fillStyle='#e2262d';x.fillRect(0,y-1.5,p,3);x.fillStyle='#fff';x.beginPath();x.arc(p,y,7,0,7);x.fill()}
        else if(l.id==='nub'){x.fillStyle='rgba(255,255,255,.75)';x.beginPath();x.arc(rw/2,rh/2,rw/2,0,7);x.fill()}
        else{x.font=`${s.fontSize} Arial,sans-serif`;x.textBaseline='middle';x.fillStyle=s.color;if(l.id==='alt'){x.shadowColor='#000';x.shadowBlur=4*k}x.fillText(e.textContent,0,rh/2+1)}}l.t.needsUpdate=true}}
  // ---- fingers to mouse
  const TAP='button,input,#map,#joy,a',P=[0,1].map(i=>({id:71+i,down:null,x:0,y:0}));
  // whatever else lies over the page, only its own interface and the view count
  const under=(x,y)=>document.elementsFromPoint(clamp(x,1,w.iw-2),clamp(y,1,w.ih-2)).find(e=>e.closest('.hud'))??$('c');
  const send=(e,t,p)=>e.dispatchEvent(new PointerEvent(t,{bubbles:true,cancelable:true,pointerId:p.id,pointerType:'touch',isPrimary:p.id===71,clientX:p.x,clientY:p.y,button:0,buttons:t==='pointerup'?0:1}));
  const slide=(e,p)=>{const r=e.getBoundingClientRect(),v=Math.round(clamp((p.x-r.left-7*zm)/(r.width-14*zm),0,1)*1000);if(+e.value!==v){e.value=v;e.dispatchEvent(new Event('input',{bubbles:true}))}};
  const px=h=>[(h[0]/w.W+.5)*w.iw,(.5-h[1]/w.H)*w.ih];
  w.press=(i,h)=>{const p=P[i];[p.x,p.y]=px(h);const e=under(p.x,p.y);Object.assign(p,{down:e,x0:p.x,y0:p.y,mv:false,sc:e.closest('#chips,#help')});if(e.id==='scrub')slide(e,p);else if(!p.sc)send(e,'pointerdown',p)};
  w.move=(i,h,dt)=>{const p=P[i];if(!p.down)return;const[x,y]=px(h),f=1-Math.exp(-dt*24),ox=p.x,oy=p.y;
    // closing the fingers nudges the aim: a tap stays a tap until it has clearly become a drag
    if(!p.mv){if(Math.hypot(x-p.x0,y-p.y0)<w.iw*.011)return;p.mv=true;p.kx=x-p.x0;p.ky=y-p.y0}p.kx*=1-f*.2;p.ky*=1-f*.2;p.x+=(x-p.kx-p.x)*f;p.y+=(y-p.ky-p.y)*f;if(p.down.id==='scrub'){slide(p.down,p);return}if(p.sc){p.sc.scrollLeft-=(p.x-ox)/zm;p.sc.scrollTop-=(p.y-oy)/zm;return}send(p.down,'pointermove',p)};
  w.release=(i,lost)=>{const p=P[i],e=p.down;if(!e)return;p.down=null;if(e.id==='scrub')return;if(!p.sc)send(e,lost?'pointercancel':'pointerup',p);const t=e.closest(TAP);if(!lost&&!p.mv&&t&&t.id!=='joy')t.dispatchEvent(new MouseEvent('click',{bubbles:true,cancelable:true,clientX:p.x,clientY:p.y}));dirty=true};
  w.pressed=i=>!!P[i].down;
  // ---- the pane in the room
  let u=1;
  function size(){w.H=w.W*w.ih/w.iw;for(const q of[hole,seal,skin])q.scale.set(w.W,w.H,1);u=clamp(w.W/1.8,.42,1);const t=.01*u;w.bar=w.H/2+.075*u;edge.forEach((e,i)=>{const h=i<2,s=i%2?1:-1;e.position.set(h?0:s*(w.W+t)/2,h?s*(w.H+t)/2:0,0);e.scale.set(h?w.W+2*t:t,h?t:w.H,1)});bar.position.set(0,-w.bar,0);bar.scale.set(Math.min(.5,w.W*.4),.022*u,1);knob.forEach((k,i)=>{k.position.set((i&1?1:-1)*w.W/2,(i&2?1:-1)*w.H/2,0);k.scale.set(.05*u,.05*u,1)});for(const l of live)l.key=''}
  // the page's view is taken from where you sat when the pane was hung; leaning away from there shifts it, as with a real window
  function pose(p){g.position.copy(p);const x=p.x-cam.position.x,y=p.y-cam.position.y,z=p.z-cam.position.z,l=Math.max(.3,Math.hypot(x,z));w.yaw=Math.atan2(x,-z);w.D=l;w.eye=cam.position.y;g.rotation.set(clamp(Math.atan2(y,l)*.9,-.9,.9),-w.yaw,0);w.home.set(p.x-Math.sin(w.yaw)*l,p.y,p.z+Math.cos(w.yaw)*l);g.updateMatrix();inv.copy(g.matrix).invert()}
  w.place=()=>{w.iw=innerWidth;w.ih=innerHeight;w.W=clamp(w.W,.35,Math.min(4.5,2.4*w.iw/w.ih));a.set(0,0,-1).applyQuaternion(cam.quaternion);const y=Math.atan2(a.x,-a.z);pose(a.set(cam.position.x+Math.sin(y)*w.far,cam.position.y-.08*Math.min(1,w.far),cam.position.z-Math.cos(y)*w.far));size()};
  // the page's camera, carried over to the room: the room turns about the wearer's place, the pane stays put
  const q1=new THREE.Quaternion(),q2=new THREE.Quaternion(),e1=new THREE.Euler(0,0,0,'YXZ');
  w.look=(x,y,z,pitch,yaw)=>{q1.setFromEuler(e1.set(pitch,-yaw,0));q2.setFromEuler(e1.set(0,w.yaw,0));rig.quaternion.copy(q1).multiply(q2);rig.position.set(x,y,z).sub(a.copy(w.home).applyQuaternion(rig.quaternion))};
  w.rad=()=>w.W/w.iw/w.D;
  w.show=v=>{w.on=g.visible=v;for(const q of[hole,seal,bar,...edge])q.visible=v;skin.visible=v&&!!ut;for(const o of[...live.map(l=>l.m),...knob,...dots,lit])o.visible=false;for(const p of P)p.down=null;seen.disconnect();document.removeEventListener('scroll',scrolled,true);zoom(v);if(v){dirty=true;wait=0;for(const l of live)l.key='';seen.observe(document.body,{subtree:true,childList:true,characterData:true,attributes:true,attributeOldValue:true,attributeFilter:['class','hidden','aria-pressed','aria-current','data-mode','aria-label']});document.addEventListener('scroll',scrolled,true)}};
  // nothing but the room, for the moment before the page is hung
  w.blank=()=>{w.show(false);g.visible=true};
  w.ray=(o,d)=>{a.copy(o).applyMatrix4(inv);b.copy(d).transformDirection(inv);if(a.z*b.z>=0)return null;const t=-a.z/b.z;return[a.x+b.x*t,a.y+b.y*t,t]};
  // a fingertip against the glass: where, and how far in front
  w.near=p=>{a.copy(p).applyMatrix4(inv);return Math.abs(a.x)<w.W/2&&Math.abs(a.y)<w.H/2?[a.x,a.y,a.z]:null};
  // what a ray meets: the bar, a corner, or the page
  w.zone=(o,d)=>{const h=w.ray(o,d);if(!h)return null;const X=Math.abs(h[0]),Y=Math.abs(h[1]),c=Math.hypot(X-w.W/2,Y-w.H/2);if(c<.10*u&&(X>w.W/2-.02*u||Y>w.H/2-.02*u))return{k:'corner',h};if(X<bar.scale.x/2+.12*u&&h[1]<-w.H/2-.015*u&&h[1]>-w.H/2-.17*u)return{k:'bar',h};return X<w.W/2&&Y<w.H/2?{k:'page',h}:null};
  w.grab=(z,o,d)=>{const t=z.h[2];return{k:z.k,t,r:Math.hypot(o.x-cam.position.x,o.z-cam.position.z)||.3,off:V().copy(o).addScaledVector(d,t).sub(g.position).negate(),p:g.position.clone()}};
  // carry it: point to move, reach out or draw in to push it away or bring it near
  w.drag=(q,o,d,dt)=>{const e=1-Math.exp(-dt*14);if(q.k==='corner'){const h=w.ray(o,d);if(!h)return;w.W+=(clamp(2*w.W*(Math.abs(h[0])*w.W+Math.abs(h[1])*w.H)/(w.W*w.W+w.H*w.H),.35,Math.min(4.5,2.4*w.iw/w.ih))-w.W)*e;size();return}
    const r=Math.hypot(o.x-cam.position.x,o.z-cam.position.z),t=q.t*Math.pow(clamp(r/q.r,.4,2.5),1.7);a.copy(o).addScaledVector(d,t).add(q.off).sub(cam.position);const l=a.length();a.multiplyScalar(clamp(l,.4,4)/l).add(cam.position);q.p.lerp(a,e);pose(V().copy(q.p))};
  w.drop=()=>{try{localStorage.setItem('strand.pane2',[w.W.toFixed(3),w.D.toFixed(3)])}catch{}};
  // each frame: what is pointed at, the marks on the glass, and any redraw that is due
  w.tick=(dt,hs)=>{let z=null,mark=null;dots.forEach((m,i)=>{const h=hs[i];m.visible=!!h&&h.k==='page';if(h)z=h.k==='page'?z:h.k;if(m.visible){m.position.set(h.h[0],h.h[1],0);m.scale.setScalar((P[i].down?.7:1)*w.D/1.35);const[x,y]=px(h.h);mark=P[i].down?.closest(TAP)??under(x,y).closest(TAP)??mark}});
    lit.visible=!!mark&&mark.tagName==='BUTTON';if(lit.visible){const r=mark.getBoundingClientRect(),q=mark.closest('#chips')?.getBoundingClientRect(),l=Math.max(r.left,q?.left??0),e=Math.min(r.right,q?.right??1e5);lit.visible=e>l;spot(lit,l,r.top,Math.max(1,e-l),r.height);lit.material.opacity=P.some(p=>p.down&&!p.mv)?.38:.16}w.mark=mark;
    bar.material.color.setHex(z==='bar'?0xe2262d:0xf7f5ee);bar.material.opacity=z==='bar'?1:.75;for(const k of knob){k.visible=z==='corner';k.material.color.setHex(0xe2262d)}
    if(innerWidth!==w.iw||innerHeight!==w.ih){w.iw=innerWidth;w.ih=innerHeight;zoom(true);size();dirty=true}
    wait-=dt;if(dirty&&!busy&&wait<=0){wait=.12;snap()}};
  w.draw=draw;w.nubs=()=>{const l=live[4],e=$('nub'),r=l.m.visible&&shown(e);if(r)spot(l.m,r.left,r.top,r.width,r.height)};
  w.probe=async()=>{await snap();return w.ms};
  // for the tests: a point on the page, in rig space
  w.point=(x,y)=>V((x/w.iw-.5)*w.W,(.5-y/w.ih)*w.H,0).applyMatrix4(g.matrix);
  size();return w}
