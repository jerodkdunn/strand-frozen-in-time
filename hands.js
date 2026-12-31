// Headset interface without controllers: a floating panel worked by pinch, fingertip or gaze,
// pinch at the ground to go there, pinch and drag to travel. Everything here is in rig space.
export function handsUI(c){
  const{THREE,R,rig,cam,scene,st,GH}=c,V=(x=0,y=0,z=0)=>new THREE.Vector3(x,y,z),DEG=Math.PI/180,clamp=(x,a,b)=>Math.max(a,Math.min(b,x)),wrap=a=>Math.atan2(Math.sin(a),Math.cos(a));
  const CW=1040,CH=580,W=.52,H=W*CH/CW,G=12,bw=(CW-40-4*G)/5;
  const cell=(i,row)=>[20+i*(bw+G),row?368:260,bw,96],BT={prev:cell(0,0),mid:cell(1,0),next:cell(2,0),left:cell(3,0),right:cell(4,0),tour:cell(0,1),walk:cell(1,1),fly:cell(2,1),light:cell(3,1),exit:cell(4,1),map:[20,20,320,217]};
  const cv=document.createElement('canvas');cv.width=CW;cv.height=CH;const x=cv.getContext('2d');
  const tx=new THREE.CanvasTexture(cv);tx.colorSpace=THREE.NoColorSpace;tx.generateMipmaps=false;tx.minFilter=THREE.LinearFilter;
  const basic=o=>new THREE.MeshBasicMaterial({transparent:true,toneMapped:false,depthTest:false,...o}),quad=new THREE.PlaneGeometry(1,1),mesh=(g,m,o)=>{const q=new THREE.Mesh(g,m);q.renderOrder=o;q.frustumCulled=false;return q};
  const root=new THREE.Group();root.visible=false;
  const panel=new THREE.Group();panel.rotation.order='YXZ';const face=mesh(quad,basic({map:tx,depthWrite:true}),50);face.scale.set(W,H,1);
  const glow=mesh(quad,basic({color:0xffffff,opacity:.2,depthWrite:false}),51),bar=mesh(quad,basic({color:0xe2262d,depthWrite:false}),52),dot=mesh(new THREE.CircleGeometry(.0045,20),basic({color:0xffffff,depthWrite:false}),53);panel.add(face,glow,bar,dot);root.add(panel);
  const lid=mesh(new THREE.SphereGeometry(.3,12,8),basic({color:0,opacity:0,side:THREE.BackSide,depthWrite:false}),90);root.add(lid);
  const ring=mesh(new THREE.RingGeometry(.26,.34,40).rotateX(-Math.PI/2),basic({color:0xffffff,opacity:.85,depthWrite:false}),40);ring.visible=false;scene.add(ring);
  // ---- hands drawn from their tracked joints: no model to download
  const skin=new THREE.ShaderMaterial({transparent:true,vertexShader:'varying vec3 n;void main(){n=normalize(mat3(modelViewMatrix)*mat3(instanceMatrix)*normal);gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);}',fragmentShader:'varying vec3 n;void main(){vec3 m=normalize(n);gl_FragColor=vec4(mix(vec3(.36,.39,.44),vec3(.93,.92,.88),.5+.5*dot(m,normalize(vec3(.2,.8,.55)))),1.);}'});
  const F=['thumb','index-finger','middle-finger','ring-finger','pinky-finger'],SEG=['metacarpal','phalanx-proximal','phalanx-intermediate','phalanx-distal','tip'],J=['wrist'],BONE=[];for(const f of F){let p='wrist';for(const s of SEG){if(f==='thumb'&&s==='phalanx-intermediate')continue;const n=f+'-'+s;J.push(n);BONE.push([p,n]);p=n}}
  const balls=new THREE.InstancedMesh(new THREE.IcosahedronGeometry(1,2),skin,J.length*2),bones=new THREE.InstancedMesh(new THREE.CylinderGeometry(1,1,1,10,1,true),skin,BONE.length*2);for(const q of[balls,bones]){q.frustumCulled=false;q.renderOrder=60;root.add(q)}
  const sticks=[0,1].map(()=>{const m=mesh(new THREE.CapsuleGeometry(.016,.08,4,10).rotateX(Math.PI/2),new THREE.MeshBasicMaterial({color:0x70767d}),0);m.visible=false;root.add(m);return m});
  const beams=[0,1].map(()=>{const m=mesh(new THREE.CylinderGeometry(.0011,.0011,1,6,1,true).translate(0,.5,0).rotateX(-Math.PI/2),basic({color:0xffffff,opacity:.55,depthWrite:false}),54);m.visible=false;root.add(m);return m});
  rig.add(root);
  // ---- state
  const h=[0,1].map(i=>({i,ray:R.xr.getController(i),grip:R.xr.getControllerGrip(i),hand:R.xr.getHand(i),src:null,ges:null,poke:false,near:false,o:V(),d:V(),hit:null}));
  let on=false,yaw=0,moving=true,aim=null,active=0,fade=null,dwell={k:null,t:0,done:null},flash=0,mapAt=[1e9,0],anyHand=false,anyPad=false,looking=false,glance=false;const po=V(),gz=V(),m4=new THREE.Matrix4(),inv=new THREE.Matrix4(),q4=new THREE.Quaternion(),UP=V(0,1,0),ZN=V(0,0,-1),a=V(),b=V(),s3=V();
  const blink=f=>{if(fade&&fade.f)fade.f();fade={t:0,f}};
  const stopIx=k=>{const S=c.STOPS,n=S.length;if(st.mode==='tour'){if(k>0){const i=S.findIndex(s=>s.t0>st.t+1);return i<0?0:i}let i=n-1;while(i>0&&S[i].t0>st.t-4)i--;return i}return(c.curStop()[0]+k+n)%n};
  const ACT={prev:()=>{const i=stopIx(-1);blink(()=>c.go(i))},next:()=>{const i=stopIx(1);blink(()=>c.go(i))},mid:()=>{if(st.mode==='tour')c.toggle();else st.auto=!st.auto},left:()=>c.turn(-30*DEG),right:()=>c.turn(30*DEG),tour:()=>{if(st.mode==='tour')c.toggle();else blink(()=>c.setMode('tour'))},walk:()=>blink(()=>c.setMode('walk')),fly:()=>c.setMode('fly'),light:c.nextLook,exit:()=>R.xr.getSession()?.end(),
    map:(u,v)=>blink(()=>c.jump(...c.mapXY(u,v)))};
  function press(k,p){if(k!=='mid')st.auto=false;const r=BT[k];ACT[k]((p[0]-r[0])/r[2],(p[1]-r[1])/r[3]);flash=.22;dwell={k,t:0,done:k};draw()}
  function draw(){const L=c.label(),name=st.mode==='tour'?(st.play?'Tour playing':'Tour paused'):st.auto?(st.mode==='walk'?'Walking where you look':'Flying where you look'):st.mode==='walk'?'Walking':'Flying';
    x.clearRect(0,0,CW,CH);x.fillStyle='#17191d';x.beginPath();x.roundRect(0,0,CW,CH,26);x.fill();x.drawImage(c.map,...BT.map);mapAt=[st.x,st.y];
    x.textAlign='left';x.textBaseline='alphabetic';let fs=46;do{x.font=`700 ${fs}px "Arial Narrow","Roboto Condensed",Arial,sans-serif`;fs-=2}while(x.measureText(L.name).width>560);x.fillStyle='#f7f5ee';x.fillText(L.name,364,62);const w=x.measureText(L.name).width;x.fillStyle='#ff5a5f';x.font='700 28px Arial,sans-serif';x.fillText(L.pc,364+w+14,62);x.fillStyle='#c9c7be';x.font='26px Arial,sans-serif';x.fillText(name,364,100);
    x.fillStyle='#f4f1e8';let y=142,l='';for(const t of(L.cap||'').split(' ')){if(x.measureText(l+t).width>650){x.fillText(l,364,y);y+=33;l=''}l+=t+' '}x.fillText(l,364,y);
    const tour=st.mode==='tour',T={prev:'Previous stop',next:'Next stop',mid:tour?(st.play?'Pause':'Play'):st.auto?'Stop':st.mode==='walk'?'Walk ahead':'Fly ahead',left:'Turn left',right:'Turn right',tour:'Tour',walk:'Walk',fly:'Fly',light:'Light: '+c.lookName(),exit:'Leave VR'};
    x.textAlign='center';x.textBaseline='middle';for(const k in T){const[X,Y,w,H]=BT[k],lit=k===st.mode||k==='mid'&&(tour?st.play:st.auto);x.fillStyle=lit?'#f7f5ee':'#34383f';x.beginPath();x.roundRect(X,Y,w,H,12);x.fill();x.fillStyle=lit?'#14161a':'#f7f5ee';let f=28;do{x.font=`700 ${f}px Arial,sans-serif`;f--}while(x.measureText(T[k]).width>w-16);x.fillText(T[k],X+w/2,Y+H/2+1)}
    x.fillStyle='#c9c7be';x.font='25px Arial,sans-serif';const tips=anyHand?[tour?'Pinch anywhere to pause or play.':st.mode==='walk'?'Point at the ground and pinch to go there.':'Pinch, hold and move your hand to fly.','Pinch, hold and move your hand to travel. Touch or pinch these buttons.']:anyPad?['Trigger presses a button. Left stick moves, right stick turns and climbs.','Put the controllers down to use your hands.']:['No hands needed: keep looking at a button to press it.','Hold up your hands to pinch and point instead.'];if(st.mode==='fly'&&anyHand)tips[1]='Raise or lower it to climb or sink. Touch or pinch these buttons.';tips.forEach((t,i)=>x.fillText(t,CW/2,500+i*36));tx.needsUpdate=true}
  // ---- hits
  const over=(o,d,m=.02)=>{a.copy(o).applyMatrix4(inv);b.copy(d).transformDirection(inv);if(a.z<=0||b.z>=-.02)return null;const t=-a.z/b.z,X=a.x+b.x*t,Y=a.y+b.y*t;if(Math.abs(X)>W/2+m||Math.abs(Y)>H/2+m)return null;return{t,p:[(X/W+.5)*CW,(.5-Y/H)*CH],X,Y}};
  const at=p=>{for(const k in BT){const r=BT[k];if(p[0]>r[0]-5&&p[0]<r[0]+r[2]+5&&p[1]>r[1]-5&&p[1]<r[1]+r[3]+5)return k}return null};
  function ground(o,d){const k=Math.cos(st.vrYaw),s=Math.sin(st.vrYaw),X=st.x+o.x*k-o.z*s,Y=st.y-(o.x*s+o.z*k),Z=st.h+o.y,dx=d.x*k-d.z*s,dy=-(d.x*s+d.z*k);if(d.y>-.03)return null;for(let t=.4;t<48;t+=.2+t*.03){const x=X+dx*t,y=Y+dy*t,z=Z+d.y*t;if(z<GH(x,y)+.02){if(Math.hypot(x-X,y-Y)<.5)return null;if(c.free(x,y))return[x,y,t];const n=c.near(x,y);return Math.hypot(n[0]-x,n[1]-y)<2.5?[...n,t]:null}if(z<c.roofAt(x,y))return null}return null}
  const place=e=>{const w=e.hand.joints?.wrist;return e.src?.hand&&w?.visible?w.position:e.ray.position};
  for(const e of h){e.ray.addEventListener('connected',v=>{e.src=v.data;kinds()});e.ray.addEventListener('disconnected',()=>{e.src=null;e.ges=null;e.hit=null;kinds()});
    e.ray.addEventListener('selectstart',()=>{if(!on||e.near)return;active=e.i;cast(e);if(e.hit){const k=at(e.hit.p);if(k)press(k,e.hit.p);return}e.ges={p:place(e).clone(),t:0,go:false,aim:st.mode==='walk'?ground(e.o,e.d):null}});
    e.ray.addEventListener('selectend',()=>{const g=e.ges;e.ges=null;if(!g||g.go||g.t>.7)return;if(st.auto){st.auto=false;draw()}else if(st.mode==='tour'){c.toggle();draw()}else if(g.aim)blink(()=>c.stand(g.aim[0],g.aim[1]))})}
  function kinds(){const n=h.some(e=>e.src?.hand),p=h.some(e=>e.src&&!e.src.hand&&e.src.targetRayMode==='tracked-pointer');if(n!==anyHand||p!==anyPad){anyHand=n;anyPad=p;if(on)draw()}}
  const cast=e=>{e.o.copy(e.ray.position);e.d.copy(ZN).applyQuaternion(e.ray.quaternion);e.hit=e.src&&e.ray.visible&&glance?over(e.o,e.d):null};
  const put=(m,i,p,q,x,y,z)=>{m4.compose(p,q,s3.set(x,y,z));m.setMatrixAt(i,m4)};
  function drawHands(){let nb=0,nc=0;for(const e of h){const j=e.hand.joints;sticks[e.i].visible=!!e.src&&!e.src.hand&&e.grip.visible;if(sticks[e.i].visible){sticks[e.i].position.copy(e.grip.position);sticks[e.i].quaternion.copy(e.grip.quaternion)}
      if(!e.src?.hand||!j?.wrist?.visible)continue;const r=n=>Math.max(.004,(j[n].jointRadius||.008)*(n==='wrist'?.8:.92));for(const n of J)if(j[n])put(balls,nb++,j[n].position,q4.identity(),r(n),r(n),r(n));for(const[p,n]of BONE){if(!j[p]||!j[n])continue;a.copy(j[p].position);b.copy(j[n].position).sub(a);const l=b.length();if(l<1e-4)continue;a.addScaledVector(b,.5);q4.setFromUnitVectors(UP,b.multiplyScalar(1/l));const k=Math.min(r(p),r(n));put(bones,nc++,a,q4,k,l,k)}}
    balls.count=nb;bones.count=nc;balls.instanceMatrix.needsUpdate=bones.instanceMatrix.needsUpdate=true;balls.visible=nb>0;bones.visible=nc>0}
  // ---- every frame; returns the travel asked for
  function frame(dt){const out={f:0,s:0,u:0,run:false,pitch:0},hy=wrap(c.headYaw()-st.vrYaw);gz.copy(ZN).applyQuaternion(cam.quaternion);
    // the panel waits below eye level and comes round when you turn away from it
    const df=wrap(hy-yaw);if(Math.abs(df)>38*DEG)moving=true;if(moving){yaw+=df*(1-Math.exp(-dt*5));if(Math.abs(df)<3*DEG)moving=false}
    const k=1-Math.exp(-dt*6);if(po.distanceTo(cam.position)>.6)po.copy(cam.position);else po.lerp(cam.position,k);panel.position.set(po.x+Math.sin(yaw)*.58,po.y-.43,po.z-Math.cos(yaw)*.58);panel.rotation.set(-38*DEG,-yaw,0);panel.updateMatrix();inv.copy(panel.matrix).invert();
    // pointing passes through the panel unless you are looking its way, so the ground behind it stays reachable
    glance=!!over(cam.position,gz,.05);let hot=null,cur=null,hands=false;
    for(const e of h){cast(e);e.near=false;const tip=e.src?.hand&&e.hand.joints?.['index-finger-tip'];if(tip?.visible){a.copy(tip.position).applyMatrix4(inv);const z=a.z-(tip.jointRadius||.007);if(Math.abs(a.x)<W/2+.02&&Math.abs(a.y)<H/2+.02&&z>-.06&&z<.07){e.near=true;hands=true;const p=[(a.x/W+.5)*CW,(.5-a.y/H)*CH],b=at(p);hot=b;cur=[a.x,a.y];if(e.poke&&z<0){e.poke=false;if(b)press(b,p)}else if(z>.012)e.poke=true}else e.poke=false}
      if(!e.near&&e.hit&&!e.ges){hands=true;hot??=at(e.hit.p);cur??=[e.hit.X,e.hit.Y]}}
    const g=over(cam.position,gz);looking=!!g;
    // gaze: rest on a button until the red line fills
    if(g&&!hands){const b=at(g.p);cur=[g.X,g.Y];if(b!==dwell.done)dwell.done=null;if(b&&b!=='map'&&b!==dwell.done){if(b!==dwell.k)dwell={k:b,t:0,done:null};dwell.t+=dt;hot=b;const need=(anyHand||anyPad?2.2:1.3)*(b==='exit'?2:1);if(dwell.t>=need)press(b,g.p)}else{dwell.k=null;dwell.t=0}}else{dwell={k:null,t:0,done:null}}
    flash=Math.max(0,flash-dt);const br=hot&&BT[hot];glow.visible=!!br;if(br){glow.scale.set(br[2]/CW*W,br[3]/CH*H,1);glow.position.set(((br[0]+br[2]/2)/CW-.5)*W,(.5-(br[1]+br[3]/2)/CH)*H,.001);glow.material.opacity=flash>0?.55:.18}
    const f=dwell.k&&br?clamp(dwell.t/((anyHand||anyPad?2.2:1.3)*(dwell.k==='exit'?2:1)),0,1):0;bar.visible=f>.12;if(bar.visible){const w=br[2]/CW*W*f;bar.scale.set(w,.005,1);bar.position.set((br[0]/CW-.5)*W+w/2,(.5-(br[1]+br[3]-5)/CH)*H,.002)}
    dot.visible=!!cur;if(cur)dot.position.set(cur[0],cur[1],.003);const want=looking||hands?1:.5;face.material.opacity+=(want-face.material.opacity)*(1-Math.exp(-dt*8));
    // travel: how far the pinched hand has moved from where it closed
    for(const e of h){const g=e.ges;if(!g)continue;g.t+=dt;b.copy(place(e)).sub(g.p);if(!g.go&&b.length()>.04){g.go=true;st.auto=false;if(st.mode==='tour')c.setMode('walk');draw()}if(g.go){const cs=Math.cos(hy),sn=Math.sin(hy),dz=v=>Math.abs(v)<.03?0:clamp((v-Math.sign(v)*.03)/.11,-1,1);const F=b.x*sn-b.z*cs,S=b.x*cs+b.z*sn;out.f=dz(F);out.s=dz(S);out.u=st.mode==='fly'?dz(b.y):0;out.run=Math.max(Math.abs(F),Math.abs(S),st.mode==='fly'?Math.abs(b.y):0)>.24;break}}
    if(st.auto){if(st.mode==='tour')st.auto=false;else if(!looking){out.f=st.mode==='walk'?.55:.6;out.pitch=st.mode==='fly'?Math.asin(clamp(gz.y,-1,1)):0}}
    // where a pinch would take you
    const e=h[active].src?h[active]:h[1-active];aim=null;if(st.mode==='walk'&&e.src&&e.ray.visible&&!e.hit&&!e.near&&!e.ges)aim=ground(e.o,e.d);ring.visible=!!aim;if(aim)ring.position.set(aim[0],GH(aim[0],aim[1])+.04,-aim[1]);
    for(const q of h){const m=beams[q.i],l=q.hit&&!q.near?q.hit.t:q===e&&aim?aim[2]:0;m.visible=l>0&&!q.ges;if(m.visible){m.position.copy(q.o);m.quaternion.copy(q.ray.quaternion);m.scale.set(1,1,l)}}
    drawHands();lid.position.copy(cam.position);if(fade){fade.t+=dt;if(fade.f&&fade.t>.12){const f=fade.f;fade.f=null;f();po.copy(cam.position);draw()}lid.material.opacity=fade.t<.12?fade.t/.12:clamp(1-(fade.t-.14)/.2,0,1);if(!fade.f&&fade.t>.36)fade=null}lid.visible=!!fade;
    if(Math.hypot(st.x-mapAt[0],st.y-mapAt[1])>9)draw();return out}
  c.app.hzRay=i=>h[i];
  return{frame,draw:()=>{if(on)draw()},enter(){on=true;st.auto=false;root.visible=true;po.set(0,-9,0);moving=true;kinds();draw()},leave(){on=false;st.auto=false;root.visible=ring.visible=false;fade=null;for(const e of h)e.ges=null},
    // for the tests: where a button is, in rig space
    spot(k){const r=BT[k];return V(((r[0]+r[2]/2)/CW-.5)*W,(.5-(r[1]+r[3]/2)/CH)*H,0).applyMatrix4(panel.matrix)},get info(){return{hot:dwell.k,anyHand,anyPad,aim,yaw,looking}}}
}
