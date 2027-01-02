// Headset interface. With hands: one hand holds a pinch to open the menu, slides to a button and lets go; the other pinches
// to go to a spot or to travel. With controllers or no hands, a panel by the hip takes the trigger or a long look. All in rig space.
import{joysticks}from'./sticks.js?v=89e9b3a4';
export function handsUI(c){
  const{THREE,R,rig,cam,scene,st,GH}=c,V=(x=0,y=0,z=0)=>new THREE.Vector3(x,y,z),DEG=Math.PI/180,clamp=(x,a,b)=>Math.max(a,Math.min(b,x)),wrap=a=>Math.atan2(Math.sin(a),Math.cos(a));
  const CW=1040,CH=640,W=.52,H=W*CH/CW,G=12,bw=(CW-40-4*G)/5;
  const cell=(i,row)=>[20+i*(bw+G),row?368:260,bw,96],BT={prev:cell(0,0),mid:cell(1,0),next:cell(2,0),left:cell(3,0),right:cell(4,0),tour:cell(0,1),walk:cell(1,1),fly:cell(2,1),light:cell(3,1),exit:cell(4,1),sp0:[20+2*(bw+G),478,bw,54],sp1:[20+3*(bw+G),478,bw,54],sp2:[20+4*(bw+G),478,bw,54],map:0,side:0,ease:0,more:[20,478,bw,54]},win=c.win;
  // the second face of the menu: every place in Westminster. Rest on Places for a moment and it turns over
  const PG={back:[20,20,bw,54]};let more=false,rest=0;const PL=()=>c.app.borough?.places||[],turnTo=v=>{more=v&&PL().length>0;rest=0;if(more)PL().slice(0,44).forEach((_,i)=>PG['pl'+i]=[20+(i+1)%5*(bw+G),20+((i+1)/5|0)*67,bw,57]);draw()};
  // the text sits where the menu opens under the hand, and the map on the far side
  let TX=364;const lay=l=>{TX=l?26:364;BT.map=[l?CW-340:20,20,320,217];BT.side=[TX+256,76,190,44];BT.ease=[TX+458,76,198,44];return[l?.13*CW:.87*CW,196]};let home=lay(true);
  const cv=document.createElement('canvas');cv.width=CW;cv.height=CH;const x=cv.getContext('2d');
  const tx=new THREE.CanvasTexture(cv);tx.colorSpace=THREE.NoColorSpace;tx.generateMipmaps=false;tx.minFilter=THREE.LinearFilter;
  const basic=o=>new THREE.MeshBasicMaterial({transparent:true,toneMapped:false,depthTest:false,...o}),quad=new THREE.PlaneGeometry(1,1),mesh=(g,m,o)=>{const q=new THREE.Mesh(g,m);q.renderOrder=o;q.frustumCulled=false;return q};
  const root=new THREE.Group();root.visible=false;
  const panel=new THREE.Group();panel.rotation.order='YXZ';const face=mesh(quad,basic({map:tx,depthWrite:true}),50);face.scale.set(W,H,1);
  const glow=mesh(quad,basic({color:0xffffff,opacity:.2,depthWrite:false}),51),dot=mesh(new THREE.CircleGeometry(.0045,20),basic({color:0xffffff,depthWrite:false}),53);panel.add(face,glow,dot);root.add(panel);
  const lid=mesh(new THREE.SphereGeometry(.3,12,8),basic({color:0,opacity:0,side:THREE.BackSide,depthWrite:false}),90);root.add(lid);
  // a soft dark edge while you travel: less rushing past in the corner of the eye, less queasiness
  const veil=mesh(new THREE.SphereGeometry(1,36,14,0,Math.PI*2,.36,1.2).rotateX(-Math.PI/2),new THREE.ShaderMaterial({transparent:true,depthTest:false,depthWrite:false,side:THREE.DoubleSide,uniforms:{k:{value:0}},vertexShader:'varying vec3 p;void main(){p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'varying vec3 p;uniform float k;void main(){float a=acos(clamp(-normalize(p).z,-1.,1.)),i=mix(1.0,.64,k);gl_FragColor=vec4(0.,0.,0.,smoothstep(i,i+.30,a)*min(1.,k*1.6)*.8);}'}),45);veil.visible=false;root.add(veil);
  const ring=mesh(new THREE.RingGeometry(.26,.34,40).rotateX(-Math.PI/2),basic({color:0xffffff,opacity:.85,depthWrite:false}),40);ring.visible=false;scene.add(ring);
  // ---- hands drawn from their tracked joints: no model to download
  const skin=new THREE.ShaderMaterial({transparent:true,vertexShader:'varying vec3 n;void main(){n=normalize(mat3(modelViewMatrix)*mat3(instanceMatrix)*normal);gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);}',fragmentShader:'varying vec3 n;void main(){vec3 m=normalize(n);gl_FragColor=vec4(mix(vec3(.36,.39,.44),vec3(.93,.92,.88),.5+.5*dot(m,normalize(vec3(.2,.8,.55)))),1.);}'});
  const F=['thumb','index-finger','middle-finger','ring-finger','pinky-finger'],SEG=['metacarpal','phalanx-proximal','phalanx-intermediate','phalanx-distal','tip'],J=['wrist'],BONE=[];for(const f of F){let p='wrist';for(const s of SEG){if(f==='thumb'&&s==='phalanx-intermediate')continue;const n=f+'-'+s;J.push(n);BONE.push([p,n]);p=n}}
  // over the page your real hands show: these shapes only cut them out of the picture
  const cut=new THREE.ShaderMaterial({transparent:true,blending:THREE.NoBlending,vertexShader:'void main(){gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);}',fragmentShader:'void main(){gl_FragColor=vec4(0.);}'});
  const balls=new THREE.InstancedMesh(new THREE.IcosahedronGeometry(1,2),skin,J.length*2),bones=new THREE.InstancedMesh(new THREE.CylinderGeometry(1,1,1,10,1,true),skin,BONE.length*2);for(const q of[balls,bones]){q.frustumCulled=false;q.renderOrder=60;root.add(q)}
  const sticks=[0,1].map(()=>{const m=mesh(new THREE.CapsuleGeometry(.016,.08,4,10).rotateX(Math.PI/2),new THREE.MeshBasicMaterial({color:0x70767d}),0);m.visible=false;root.add(m);return m});
  const beams=[0,1].map(()=>{const m=mesh(new THREE.CylinderGeometry(.0011,.0011,1,6,1,true).translate(0,.5,0).rotateX(-Math.PI/2),basic({color:0xffffff,opacity:.55,depthWrite:false}),54);m.visible=false;root.add(m);return m});
  // the menu mark that rides by the pinching fingers
  const bc=document.createElement('canvas');bc.width=bc.height=96;{const g=bc.getContext('2d');g.fillStyle='#17191d';g.beginPath();g.arc(48,48,46,0,7);g.fill();g.fillStyle='#f7f5ee';for(const y of[29,44,59])g.fillRect(26,y,44,8)}
  const badge=mesh(quad,basic({map:new THREE.CanvasTexture(bc),depthWrite:false,opacity:0}),61);badge.scale.set(.034,.034,1);badge.visible=false;badge.rotation.order='YXZ';root.add(badge);
  rig.add(root);const stk=joysticks({THREE,parent:root,cam,win});
  // ---- state
  const h=[0,1].map(i=>({i,ray:R.xr.getController(i),grip:R.xr.getControllerGrip(i),hand:R.xr.getHand(i),src:null,ges:null,o:V(),d:V(),hit:null}));
  const keep=(k,d)=>{try{return localStorage.getItem('strand.'+k)??d}catch{return d}},save=(k,v)=>{try{localStorage.setItem('strand.'+k,v)}catch{}};let side=+keep('side',-1),ease=+keep('ease',1),spd=clamp(+keep('speed',1)||0,0,2),mn=null,armed=true,lhy=0,turnV=0,still=0,seen=null,vk=0,clock=0;
  let aimN=0,aim0=null,on=false,yaw=0,moving=true,aim=null,active=0,fade=null,flash=0,mapAt=[1e9,0],anyHand=false,anyPad=false,looking=false,glance=false;const po=V(),gz=V(),m4=new THREE.Matrix4(),inv=new THREE.Matrix4(),q4=new THREE.Quaternion(),UP=V(0,1,0),ZN=V(0,0,-1),a=V(),b=V(),s3=V();
  home=lay(side<0);
  // which way the head faces in the room; looking straight down says nothing, so the last answer stands
  const facing=()=>{a.copy(ZN).applyQuaternion(cam.quaternion);return Math.abs(a.y)>.94?lhy:Math.atan2(a.x,-a.z)};
  const blink=f=>{if(fade&&fade.f)fade.f();fade={t:0,f}};
  const stopIx=k=>{const S=c.STOPS,n=S.length;if(st.mode==='tour'){if(k>0){const i=S.findIndex(s=>s.t0>st.t+1);return i<0?0:i}let i=n-1;while(i>0&&S[i].t0>st.t-4)i--;return i}return(c.curStop()[0]+k+n)%n};
  const ACT={prev:()=>{const i=stopIx(-1);blink(()=>c.go(i))},next:()=>{const i=stopIx(1);blink(()=>c.go(i))},mid:()=>{if(st.mode==='tour')c.toggle();else st.auto=!st.auto},left:()=>c.turn(-30*DEG),right:()=>c.turn(30*DEG),tour:()=>{if(st.mode==='tour')c.toggle();else blink(()=>c.setMode('tour'))},walk:()=>blink(()=>c.setMode('walk')),fly:()=>c.setMode('fly'),light:c.nextLook,...Object.fromEntries([0,1,2].map(i=>['sp'+i,()=>{spd=i;save('speed',i)}])),side:()=>{side=-side;save('side',side);home=lay(side<0);armed=false},ease:()=>{if(win.ar)blink(()=>c.toPage());else{ease=1-ease;save('ease',ease)}},exit:()=>R.xr.getSession()?.end(),
    map:(u,v)=>blink(()=>c.jump(...c.mapXY(u,v)))};
  function press(k,p){if(k==='more'||k==='back'){flash=.22;turnTo(k==='more');return}if(more){const i=+k.slice(2);turnTo(false);blink(()=>c.place(PL()[i]));return}if(k!=='mid'&&k[1]!=='p')st.auto=false;const r=BT[k];ACT[k]((p[0]-r[0])/r[2],(p[1]-r[1])/r[3]);flash=.22;draw()}
  function drawMore(){x.clearRect(0,0,CW,CH);x.fillStyle='#17191d';x.beginPath();x.roundRect(0,0,CW,CH,26);x.fill();x.textAlign='center';x.textBaseline='middle';for(const k in PG){const[X,Y,w,H]=PG[k],t=k==='back'?'Back':PL()[+k.slice(2)][0];x.fillStyle=k==='back'?'#4b5059':'#2a2e34';x.beginPath();x.roundRect(X,Y,w,H,12);x.fill();x.fillStyle='#f7f5ee';let f=25;do{x.font=`700 ${f}px Arial,sans-serif`;f--}while(x.measureText(t).width>w-12);x.fillText(t,X+w/2,Y+H/2+1)}tx.needsUpdate=true}
  function draw(){if(more)return drawMore();const L=c.label(),name=st.mode==='tour'?(st.play?'Tour playing':'Tour paused'):st.auto?(st.mode==='walk'?'Walking where you look':'Flying where you look'):st.mode==='walk'?'Walking':'Flying';
    x.clearRect(0,0,CW,CH);x.fillStyle='#17191d';x.beginPath();x.roundRect(0,0,CW,CH,26);x.fill();x.drawImage(c.map,...BT.map);mapAt=[st.x,st.y];
    x.textAlign='left';x.textBaseline='alphabetic';let fs=46;do{x.font=`700 ${fs}px "Arial Narrow","Roboto Condensed",Arial,sans-serif`;fs-=2}while(x.measureText(L.name).width>560);x.fillStyle='#f7f5ee';x.fillText(L.name,TX,62);const w=x.measureText(L.name).width;x.fillStyle='#ff5a5f';x.font='700 28px Arial,sans-serif';x.fillText(L.pc,TX+w+14,62);x.fillStyle='#c9c7be';x.font='26px Arial,sans-serif';x.fillText(name,TX,104);
    x.fillStyle='#f4f1e8';let y=149,l='';for(const t of(L.cap||'').split(' ')){if(x.measureText(l+t).width>650){x.fillText(l,TX,y);y+=31;l=''}l+=t+' '}x.fillText(l,TX,y);
    const tour=st.mode==='tour',T={prev:'Previous stop',next:'Next stop',mid:tour?(st.play?'Pause':'Play'):st.auto?'Stop':st.mode==='walk'?'Walk ahead':'Fly ahead',left:'Turn left',right:'Turn right',tour:'Tour',walk:'Walk',fly:'Fly',light:'Light: '+c.lookName(),exit:'Leave VR',more:'Places',sp0:'Slow',sp1:'Medium',sp2:'Fast',side:anyHand?(side<0?'Menu: left hand':'Menu: right hand'):side<0?'To right hip':'To left hip',ease:win.ar?'Back to the page':ease?'Comfort on':'Comfort off'};
    x.textAlign='center';x.textBaseline='middle';for(const k in T){const[X,Y,w,H]=BT[k],lit=k===st.mode||k==='sp'+spd||k==='ease'&&(win.ar||ease)||k==='mid'&&(tour?st.play:st.auto);x.fillStyle=lit?'#f7f5ee':'#34383f';x.beginPath();x.roundRect(X,Y,w,H,12);x.fill();x.fillStyle=lit?'#14161a':'#f7f5ee';let f=H<60?23:28;do{x.font=`700 ${f}px Arial,sans-serif`;f--}while(x.measureText(T[k]).width>w-16);x.fillText(T[k],X+w/2,Y+H/2+1)}
    x.fillStyle='#f7f5ee';x.font='700 26px Arial,sans-serif';x.textAlign='left';x.fillText('Flying speed',28+bw+G,506);x.textAlign='center';x.fillStyle='#c9c7be';x.font='25px Arial,sans-serif';const tips=anyHand?['Slide to a button and let go. Let go anywhere else to close.',(side<0?'Right':'Left')+(tour?' hand: pinch to pause or play. Pinch, hold and push to travel.':st.mode==='walk'?' hand: pinch at the ground to go there. Pinch, hold and push to travel.':' hand: pinch, hold and push to fly. Push further to go faster, raise it to climb.')]:anyPad?['Trigger presses a button. Left stick moves, right stick turns and climbs.','Put the controllers down to use your hands.']:['Hold up your hands to begin.',''];tips.forEach((t,i)=>x.fillText(t,CW/2,564+i*36));tx.needsUpdate=true}
  // ---- hits
  const over=(o,d,m=.02)=>{a.copy(o).applyMatrix4(inv);b.copy(d).transformDirection(inv);if(a.z<=0||b.z>=-.02)return null;const t=-a.z/b.z,X=a.x+b.x*t,Y=a.y+b.y*t;if(Math.abs(X)>W/2+m||Math.abs(Y)>H/2+m)return null;return{t,p:[(X/W+.5)*CW,(.5-Y/H)*CH],X,Y}};
  const at=p=>{const T=more?PG:BT;for(const k in T){const r=T[k];if(p[0]>r[0]-5&&p[0]<r[0]+r[2]+5&&p[1]>r[1]-5&&p[1]<r[1]+r[3]+5)return k}return null};
  function ground(o,d){const k=Math.cos(st.vrYaw),s=Math.sin(st.vrYaw),X=st.x+o.x*k-o.z*s,Y=st.y-(o.x*s+o.z*k),Z=(st.fl??st.h)+o.y,dx=d.x*k-d.z*s,dy=-(d.x*s+d.z*k);if(d.y>-.03)return null;for(let t=.4;t<48;t+=.2+t*.03){const x=X+dx*t,y=Y+dy*t,z=Z+d.y*t;if(z<GH(x,y)+.02){if(Math.hypot(x-X,y-Y)<.5)return null;if(c.free(x,y))return[x,y,t];const n=c.near(x,y,2.5);return n&&Math.hypot(n[0]-x,n[1]-y)<2.5?[...n,t]:null}if(z<c.roofAt(x,y))return null}return null}
  // the wrist when it is a tracked hand, the controller otherwise; nothing while tracking is lost, so travel holds steady instead of jumping
  const place=e=>{if(e.src?.hand){const w=e.hand.joints?.wrist;return w?.visible?w.position:null}return e.src?e.ray.position:null};
  const open=e=>{const j=e.hand.joints,t=j?.['thumb-tip'],i=j?.['index-finger-tip'];return!e.src?.hand||!t?.visible||!i?.visible?null:t.position.distanceTo(i.position)};
  // where thumb and finger meet
  const pinchAt=e=>{const j=e.hand.joints,t=j?.['thumb-tip'],i=j?.['index-finger-tip'];return t?.visible&&i?.visible?V().addVectors(t.position,i.position).multiplyScalar(.5):null},menuHand=e=>!!e.src?.hand&&e.src.handedness===(side<0?'left':'right');
  const REACH=.16,FLY=.21,DEAD=.014,LEASH=.27;
  // Flying takes the joysticks' curve over a longer push: slow and exact for the first half, then it opens right up. Top speed rises with height.
  const curve=q=>q*(.14+.16*q+.70*q*q),SPEED=[.3,1,1.7],topFly=()=>(26+34*clamp((st.h-GH(st.x,st.y)-6)/40,0,1))*SPEED[spd];
  // where the hand closed: the still point you push away from and come back to
  const zero=mesh(new THREE.SphereGeometry(.007,14,10),basic({color:0xffffff,opacity:.8,depthWrite:false}),55);zero.visible=false;root.add(zero);
  // start to travel: the hand closes here, and pushes away from here
  function begin(e,loose=0){const w=place(e);if(!w)return;
    // an arm that is already stretched has less room to push, so it counts for more
    const ext=Math.hypot(w.x-cam.position.x,w.z-cam.position.z);e.ges={p:w.clone(),v:V(),t:0,go:false,loose,who:e.src?.handedness,room:clamp(.60-ext,.07,FLY),off:(e.src?.hand&&pinchAt(e)||w.clone()).sub(w),aim:st.mode==='walk'&&!loose?ground(e.o,e.d):null}}
  // the headset may put a hand down under one number and pick it up under the other: what it was doing goes with it
  for(const e of h){e.ray.addEventListener('connected',v=>{e.src=v.data;const o=h[1-e.i];if(!o.src&&o.ges?.go&&o.ges.who===e.src.handedness&&!e.ges){e.ges=o.ges;e.ges.loose=1e-3;e.ges.new=.12;o.ges=null}kinds()});e.ray.addEventListener('disconnected',()=>{e.src=null;win.release(e.i,true);e.touch=null;if(e.stick)stk.let(e);if(e.ges?.grab)win.drop();if(e.ges?.go)e.ges.loose=1e-3;else e.ges=null;e.hit=null;kinds()});
    e.ray.addEventListener('selectstart',()=>{if(!on)return;if(win.on){if(stk.grab(e)||e.touch)return;cast(e);const z=win.zone(e.o,e.d);if(z?.k==='page')win.press(e.i,z.h);else if(z)e.ges={grab:win.grab(z,e.o,e.d)};return}if(menuHand(e)){if(!mn)openMenu(e);return}if(mn?.open&&!mn.lost)return;if(e.ges?.loose){e.ges.loose=0;return}active=e.i;e.ready=false;cast(e);if(e.hit){const k=at(e.hit.p);if(k)press(k,e.hit.p);return}begin(e)});
    e.ray.addEventListener('selectend',()=>{if(win.on){stk.let(e);if(e.ges?.grab)win.drop();e.ges=null;if(!e.touch)win.release(e.i);return}if(mn?.e===e){mn.up=true;return}const g=e.ges;if(!g)return;if(g.go){const o=open(e);if(o===null?!!e.src?.hand:o<.032){g.loose=1e-3;return}e.ges=null;return}e.ges=null;if(g.t>.7)return;if(st.auto){st.auto=false;draw()}else if(st.mode==='tour'){c.toggle();draw()}else if(g.aim)blink(()=>c.stand(g.aim[0],g.aim[1]))})}
  function kinds(){const n=h.some(e=>e.src?.hand),p=h.some(e=>e.src&&!e.src.hand&&e.src.targetRayMode==='tracked-pointer');if(n!==anyHand||p!==anyPad){anyHand=n;anyPad=p;if(on)draw()}}
  // turn something square to the wearer's eyes, upright, about its own middle
  function toEyes(o){a.copy(cam.position).sub(o.position);const flat=Math.hypot(a.x,a.z);if(flat+Math.abs(a.y)<.02)return;o.rotation.set(-Math.atan2(a.y,flat),flat>.03?Math.atan2(a.x,a.z):o.rotation.y,0);o.updateMatrix()}
  // ---- the menu: hold a pinch and it opens under the hand, slide over a button, let go to choose it
  // A hand resting in the lap often has its fingers together, and the headset goes on guessing at it once it is out of sight:
  // so the menu opens only where the wearer can see it, and shuts when it has been out of sight for a moment
  const inSight=(p,k)=>b.copy(p).sub(cam.position).normalize().dot(s3.copy(ZN).applyQuaternion(cam.quaternion))>k;
  function openMenu(e){const p=pinchAt(e);if(!p||!inSight(p,.57))return;more=false;rest=0;armed=false;mn={e,t:0,open:false,p,lost:0,up:false,hist:[]}}
  function menu(dt){const e=h.find(menuHand),gap=e?open(e):null;if(gap!==null&&gap>.03)armed=true;
    // some pinches never arrive as a select, because the headset keeps the palm-up one for itself: the fingers themselves are the truth
    if(!mn&&e&&armed&&gap!==null&&gap<.012)openMenu(e);
    const p=e&&pinchAt(e);if(badge.visible=!!p&&!mn){a.copy(cam.position).sub(p).normalize();badge.position.copy(p).addScaledVector(a,.02);badge.position.y+=.045;toEyes(badge);b.copy(p).sub(cam.position).normalize();badge.material.opacity=.95*clamp((b.dot(gz)-.70)/.12,0,1);badge.visible=badge.material.opacity>.02}
    if(!mn)return null;mn.t+=dt;if(!p||mn.e!==e||!inSight(p,.42)){mn.lost+=dt;if(mn.lost>.4)mn=null;return null}mn.lost=0;
    if(!mn.open){if(gap>.03||mn.up&&gap>.018){mn=null;return null}if(mn.t<.16)return null;mn.open=true;mn.p.copy(p);
      // the hand holds one spot on the panel while the panel's middle faces you, so settle the two together
      panel.scale.setScalar(.82);panel.position.copy(p);for(let i=0;i<6;i++){toEyes(panel);b.set((home[0]/CW-.5)*W,(.5-home[1]/CH)*H,-.01).applyMatrix4(panel.matrix).sub(panel.position);panel.position.copy(p).sub(b)}draw()}
    toEyes(panel);inv.copy(panel.matrix).invert();    a.copy(p).applyMatrix4(inv);const q=[(a.x/W+.5)*CW,(.5-a.y/H)*CH],k=Math.abs(a.z)<.22?at(q):null;if(k==='more'||k==='back'){rest+=dt;if(rest>.45){turnTo(k==='more');mn.hist.length=0;return{k:null,x:a.x,y:a.y}}}else rest=0;mn.hist.push([mn.t,k,q]);while(mn.hist.length>1&&mn.hist[0][0]<mn.t-.3)mn.hist.shift();
    // opening the fingers nudges the hand, so what counts is where it was just before
    if(gap>.032||mn.up&&gap>.02){let i=mn.hist.length-1;while(i>0&&mn.hist[i][0]>mn.t-.07)i--;const s=mn.hist[i];mn=null;if(s?.[1]&&s[1]!=='back')press(s[1],s[2]);return null}
    return{k,x:a.x,y:a.y}}
  const cast=e=>{e.o.copy(e.ray.position);e.d.copy(ZN).applyQuaternion(e.ray.quaternion);e.hit=e.src&&!e.src.hand&&e.ray.visible&&glance?over(e.o,e.d):null};
  const put=(m,i,p,q,x,y,z)=>{m4.compose(p,q,s3.set(x,y,z));m.setMatrixAt(i,m4)};
  function drawHands(){let nb=0,nc=0;const fat=win.on?1.3:1;balls.material=bones.material=win.on?cut:skin;for(const e of h){const j=e.hand.joints;sticks[e.i].visible=!!e.src&&!e.src.hand&&e.grip.visible;if(sticks[e.i].visible){sticks[e.i].position.copy(e.grip.position);sticks[e.i].quaternion.copy(e.grip.quaternion)}
      if(!e.src?.hand||!j?.wrist?.visible||mn?.open&&mn.e===e)continue;const r=n=>Math.max(.004,(j[n].jointRadius||.008)*(n==='wrist'?.8:.92)*fat);for(const n of J)if(j[n])put(balls,nb++,j[n].position,q4.identity(),r(n),r(n),r(n));for(const[p,n]of BONE){if(!j[p]||!j[n])continue;a.copy(j[p].position);b.copy(j[n].position).sub(a);const l=b.length();if(l<1e-4)continue;a.addScaledVector(b,.5);q4.setFromUnitVectors(UP,b.multiplyScalar(1/l));const k=Math.min(r(p),r(n));put(bones,nc++,a,q4,k,l,k)}}
    balls.count=nb;bones.count=nc;balls.instanceMatrix.needsUpdate=bones.instanceMatrix.needsUpdate=true;balls.visible=nb>0;bones.visible=nc>0}
  // ---- every frame; returns the travel asked for
  function frame(dt){if(stk.root.visible)stk.show(false);const out={f:0,s:0,u:0,run:false,pitch:0,top:0},hy=facing();gz.copy(ZN).applyQuaternion(cam.quaternion);
    // The panel hangs by your hip. It goes with your body, not your head: a headset only reports the head, so the hands and
    // how long you have faced a new way tell whether you turned round or are just looking
    turnV+=(Math.abs(wrap(hy-lhy))/Math.max(dt,.004)-turnV)*(1-Math.exp(-dt*8));lhy=hy;clock+=dt;
    let df=wrap(hy-yaw),hx=0,hz=0,nh=0;for(const e of h){const w=place(e);if(w){const X=w.x-cam.position.x,Z=w.z-cam.position.z,l=Math.hypot(X,Z);if(l>.16){hx+=X/l;hz+=Z/l;nh++}}}
    if(Math.abs(df)>85*DEG&&!glance){yaw+=df-Math.sign(df)*85*DEG;df=Math.sign(df)*85*DEG}
    if(Math.abs(df)>20*DEG&&turnV<35*DEG&&!glance){still+=dt;const ha=nh?Math.atan2(hx,-hz):null,with_=ha!==null&&Math.abs(wrap(ha-hy))<Math.abs(wrap(ha-yaw));if(still>(with_?.5:ha===null?(Math.abs(df)>66*DEG?.9:3):Math.abs(df)>66*DEG?3:6))moving=true}else if(!moving)still=0;
    if(glance)moving=false;if(moving){yaw+=df*(1-Math.exp(-dt*5));if(Math.abs(df)<3*DEG){moving=false;still=0}}
    // steady enough to touch: small sways of the head don't move it
    b.copy(cam.position).sub(po);const far=b.length(),slack=.12;if(far>.6)po.copy(cam.position);else if(far>slack)po.addScaledVector(b,(1-slack/far)*(1-Math.exp(-dt*8)));
    const m=menu(dt);let hot=null,cur=null,hands=false;const hip=anyPad,up=!!mn?.open;
    if(!up&&hip){const cs=Math.cos(yaw),sn=Math.sin(yaw),r=side*.42,f=.25,dn=.54;a.set(r*cs+f*sn,-dn,r*sn-f*cs);panel.scale.setScalar(1);panel.position.copy(po).add(a);toEyes(panel);inv.copy(panel.matrix).invert()}
    {const was=glance;glance=up||hip&&(!!over(cam.position,gz)||a.copy(panel.position).sub(cam.position).normalize().dot(gz)>(was?.74:.80));if(glance&&!was)draw()}
    if(m){hands=true;hot=m.k;cur=[clamp(m.x,-W/2,W/2),clamp(m.y,-H/2,H/2)]}
    for(const e of h){cast(e);if(e.hit&&!e.ges){hands=true;hot??=at(e.hit.p);cur??=[e.hit.X,e.hit.Y]}}
    const g=hip&&!up?over(cam.position,gz):null;looking=!!g;
    if(g&&!hands){cur=[g.X,g.Y]}
    flash=Math.max(0,flash-dt);const br=hot&&(more?PG:BT)[hot];glow.visible=!!br;if(br){glow.scale.set(br[2]/CW*W,br[3]/CH*H,1);glow.position.set(((br[0]+br[2]/2)/CW-.5)*W,(.5-(br[1]+br[3]/2)/CH)*H,.001);glow.material.color.setHex(up?0xe2262d:0xffffff);glow.material.opacity=flash>0?.6:up?.42:.18}
    dot.visible=!!cur&&!(up&&hot&&hot!=='map');if(cur){dot.position.set(cur[0],cur[1],.003);dot.scale.setScalar(up?2.4:1);dot.material.color.setHex(up?0xff5a5f:0xffffff)}const want=up||glance&&hip?1:hip?.6:0;panel.visible=up||hip;if(up)face.material.opacity=Math.max(.5,face.material.opacity);face.material.opacity+=(want-face.material.opacity)*(1-Math.exp(-dt*8));
    // Travel: how far the pinched hand has moved from where it closed, on one smooth curve: a nudge creeps, a full push flies.
    // The start point is on a short leash, so coming back always slows you at once
    // Some pinches never arrive as a select, above all when the other hand comes and goes: then the fingers are the truth here too
    for(const e of h){if(!e.src?.hand||menuHand(e)){e.ready=false;continue}const o=open(e);if(o===null)continue;if(o>.032)e.ready=true;e.shut=o<.011?(e.shut||0)+dt:0;if(e.ready&&e.shut>.12&&!e.ges&&!(mn?.open&&!mn.lost)){e.ready=false;active=e.i;begin(e,1e-3)}}
    for(const e of h){const g=e.ges;if(!g)continue;g.t+=dt;const w=place(e);
      if(g.new>0)g.new-=dt;else if(g.loose){g.loose+=dt;const o=open(e);if(o!==null&&o>.04||g.loose>(w&&o!==null?1.5:.35)){if(!w)e.ready=true;e.ges=null;continue}if(o!==null&&o<.02)g.loose=1e-3}
      if(w){b.copy(w).sub(g.p);const l=b.length();if(l>LEASH){g.p.addScaledVector(b,1-LEASH/l);b.multiplyScalar(LEASH/l)}g.v.lerp(b,1-Math.exp(-dt*(st.mode==='fly'?9+13*clamp(b.length()/.12,0,1):22)))}
      if(!g.go&&g.v.length()>.035){g.go=true;st.auto=false;if(st.mode==='tour')c.setMode('walk');draw()}
      if(g.go){const cs=Math.cos(hy),sn=Math.sin(hy),fly=st.mode==='fly';let F=g.v.x*sn-g.v.z*cs,S=g.v.x*cs+g.v.z*sn,U=fly?g.v.y:0;const L=fly?FLY:REACH;if(F>0)F*=L/Math.min(L,g.room);const m=Math.hypot(F,S,U),q=clamp((m-DEAD)/(L-DEAD),0,1),k=m>1e-4?(fly?curve(q):q*q*.88+q*.12)/m:0;
        out.f=F*k;out.s=S*k;out.u=U*k*.6;out.top=fly?topFly():6;break}}
    if(st.auto){if(st.mode==='tour')st.auto=false;else if(!looking){out.f=st.mode==='walk'?.55:[.2,.6,1][spd];out.pitch=st.mode==='fly'?Math.asin(clamp(gz.y,-1,1)):0}}
    // where a pinch would take you
    const e=[h[active],h[1-active]].find(q=>q.src&&!menuHand(q))||h[active];aim=null;if(st.mode==='walk'&&!mn&&!menuHand(e)&&e.src&&e.ray.visible&&!e.hit&&!e.ges&&!glance){if((aimN=(aimN+1)%3)===0||!aim0)aim0=ground(e.o,e.d);aim=aim0}else aim0=null;ring.visible=!!aim;if(aim)ring.position.set(aim[0],GH(aim[0],aim[1])+.04,-aim[1]);
    for(const q of h){const m=beams[q.i],l=q.hit?q.hit.t:q===e&&aim?aim[2]:0;m.visible=l>0&&!q.ges;if(m.visible){m.position.copy(q.o);m.quaternion.copy(q.ray.quaternion);m.scale.set(1,1,l)}}
    zero.visible=false;for(const q of h)if(q.ges?.go&&st.mode==='fly'){const g=q.ges,m=beams[q.i],l=g.v.length();zero.visible=true;zero.position.copy(g.p).add(g.off);if(l>.02){m.visible=true;m.position.copy(zero.position);m.quaternion.setFromUnitVectors(ZN,b.copy(g.v).multiplyScalar(1/l));m.scale.set(1.6,1.6,l)}break}
    drawHands();lid.position.copy(cam.position);if(fade){fade.t+=dt;if(fade.f&&fade.t>.12){const f=fade.f;fade.f=null;f();po.copy(cam.position);draw()}lid.material.opacity=fade.t<.12?fade.t/.12:clamp(1-(fade.t-.14)/.2,0,1);if(!fade.f&&fade.t>.36)fade=null}lid.visible=!!fade;
    // comfort edge: how fast the nearest things are going by
    {const X=st.x,Y=st.y,Z=st.h;let v=0;if(seen){const d=Math.hypot(X-seen[0],Y-seen[1],Z-seen[2]);if(d<6)v=d/Math.max(dt,.004)}seen=[X,Y,Z];const al=Math.max(0,Z-GH(X,Y)),want=ease?clamp((v/(2.6+al)-.12)/.9,0,st.mode==='tour'?.45:1):0;vk+=(want-vk)*(1-Math.exp(-dt*(want>vk?5:3)));veil.visible=vk>.03;if(veil.visible){veil.material.uniforms.k.value=vk;veil.position.copy(cam.position);veil.quaternion.copy(cam.quaternion)}}
    // redraw the panel only when it is being looked at: uploading it mid-flight costs a frame
    if(glance&&clock>.5&&Math.hypot(st.x-mapAt[0],st.y-mapAt[1])>4){clock=0;draw()}return out}
  // ---- over the page: a pinch, a trigger or a fingertip on the glass works it like a mouse
  function page(dt){stk.root.visible=true;stk.step(h,dt);for(const m of[zero,panel,badge,veil,lid,ring,...beams])m.visible=false;fade=null;mn=null;glance=false;
    const hs=h.map(e=>{e.o.copy(e.ray.position);e.d.copy(ZN).applyQuaternion(e.ray.quaternion);e.hit=null;if(!e.src)return null;if(e.stick){if(e.touch||win.pressed(e.i)){win.release(e.i,true);e.touch=null}return null}if(e.ges?.grab){win.drag(e.ges.grab,e.o,e.d,dt);return{k:e.ges.grab.k,h:[0,0]}}
      const t=e.src.hand&&e.hand.joints?.['index-finger-tip'],n=t?.visible?win.near(t.position):null,was=e.touch;
      if(n&&n[2]<.10&&n[2]>-.12&&(was||n[2]>.004&&!win.pressed(e.i))){e.touch=n;if(win.pressed(e.i)){if(n[2]>.014)win.release(e.i);else win.move(e.i,n,dt)}else if(n[2]<.004&&was&&was[2]>=.004)win.press(e.i,n);return{k:'page',h:n}}
      if(was){win.release(e.i,true);e.touch=null}if(!e.ray.visible&&!win.pressed(e.i))return null;if(win.pressed(e.i)){const r=win.ray(e.o,e.d);if(r)win.move(e.i,r,dt);return r?{k:'page',h:r}:null}return win.zone(e.o,e.d)});
    win.tick(dt,hs);drawHands()}
  c.app.hzRay=i=>h[i];
  return{frame,page,curve,topFly,sticks:stk,blink,busy:()=>glance,recentre:()=>{yaw=lhy=facing();po.copy(cam.position);moving=false;still=0;seen=null},draw:()=>{if(on&&!win.on)draw()},enter(){on=true;st.auto=false;root.visible=true;po.set(0,-9,0);moving=false;still=0;seen=null;vk=0;mn=null;yaw=lhy=facing();kinds();draw()},leave(){on=false;stk.show(false);st.auto=false;root.visible=ring.visible=false;fade=null;mn=null;for(const e of h)e.ges=null},tip:H=>pinchAt(h.find(e=>e.src?.handedness===H)),
    // for the tests: where a button is, in rig space
    spot(k){const r=(more?PG:BT)[k];return V(((r[0]+r[2]/2)/CW-.5)*W,(.5-(r[1]+r[3]/2)/CH)*H,0).applyMatrix4(panel.matrix)},normal:()=>V(0,0,1).transformDirection(panel.matrix),middle:()=>panel.position.clone(),across:()=>V(1,0,0).transformDirection(panel.matrix),home:()=>V((home[0]/CW-.5)*W,(.5-home[1]/CH)*H,0).applyMatrix4(panel.matrix),get info(){return{spd,menu:!!mn?.open,menuHot:mn?.open?mn.hist.at(-1)?.[1]:null,panel:panel.visible,veil:vk,side,glance,top:clock,anyHand,anyPad,aim,yaw,looking}}}
}
