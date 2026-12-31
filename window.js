// London through a window hung in your own room. The headset shows the room itself (passthrough); only the pane is drawn, in true stereo,
// so you can lean and look round its edges. Everything here is in rig space, which is the room.
export function pane({THREE,rig,cam,anchor}){
  const V=(x=0,y=0,z=0)=>new THREE.Vector3(x,y,z),clamp=(x,a,b)=>Math.max(a,Math.min(b,x)),g=new THREE.Group();g.rotation.order='YXZ';g.visible=false;rig.add(g);
  const quad=new THREE.PlaneGeometry(1,1),K=THREE.CustomBlending,Z=THREE.ZeroFactor,O=THREE.OneFactor;
  const mat=(z,out,o)=>new THREE.ShaderMaterial({vertexShader:`void main(){gl_Position=${z};}`,fragmentShader:`void main(){gl_FragColor=${out};}`,depthFunc:THREE.AlwaysDepth,side:THREE.DoubleSide,...o});
  const at='projectionMatrix*modelViewMatrix*vec4(position,1.)',add=(m,o,p=g)=>{const q=new THREE.Mesh(quad,m);q.frustumCulled=false;q.renderOrder=o;p.add(q);return q};
  // shut everything out by depth, then open the pane. No stencil, and the rest of the view costs almost nothing to draw
  add(mat('vec4(position.xy*2.,-1.,1.)','vec4(0.)',{colorWrite:false}),-1000);
  const hole=add(new THREE.ShaderMaterial({vertexShader:`void main(){vec4 p=${at};p.z=p.w;gl_Position=p;}`,fragmentShader:'void main(){gl_FragColor=vec4(0.,0.,0.,1.);}',depthFunc:THREE.AlwaysDepth,side:THREE.DoubleSide}),-999);
  // solid glass: whatever was drawn, the pane hides the room behind it
  const seal=add(mat(at,'vec4(0.,0.,0.,1.)',{transparent:true,depthTest:false,depthWrite:false,blending:K,blendSrc:Z,blendDst:O,blendSrcAlpha:O,blendDstAlpha:Z}),44);
  const shade=add(new THREE.MeshBasicMaterial({color:0,transparent:true,opacity:0,depthTest:false,depthWrite:false}),45);
  add(mat('vec4(position.xy*2.,1.,1.)','vec4(0.)',{transparent:true,colorWrite:false,depthWrite:true}),46);
  // frame, a bar to carry it by and corners to stretch it
  const line=()=>new THREE.MeshBasicMaterial({color:0xf7f5ee,transparent:true,opacity:.9,depthTest:false,depthWrite:false}),edge=[0,1,2,3].map(()=>add(line(),47)),bar=add(line(),47),knob=[0,1,2,3].map(()=>add(line(),47));
  const keep=()=>{try{return JSON.parse(localStorage.getItem('strand.pane'))}catch{}};
  const w={on:false,W:2.2,H:1.3,D:1.35,yaw:0,home:V(),g,ar:false,hover:null};{const k=keep();if(k&&k[0]>.6&&k[1]>.4){w.W=Math.min(4.5,k[0]);w.H=Math.min(3,k[1])}}
  const inv=new THREE.Matrix4(),a=V(),b=V();
  function size(){for(const q of[hole,seal,shade])q.scale.set(w.W,w.H,1);const t=.012;edge.forEach((e,i)=>{const h=i<2,s=i%2?1:-1;e.position.set(h?0:s*(w.W+t)/2,h?s*(w.H+t)/2:0,0);e.scale.set(h?w.W+2*t:t,h?t:w.H,1)});bar.position.set(0,-w.H/2-.075,0);bar.scale.set(Math.min(.5,w.W*.4),.022,1);knob.forEach((k,i)=>{k.position.set((i&1?1:-1)*w.W/2,(i&2?1:-1)*w.H/2,0);k.scale.set(.05,.05,1)})}
  // where the view is taken from: the spot you stood when the window was hung. Leaning away from it shifts what you see, as with a real one
  function pose(p){g.position.copy(p);const x=p.x-cam.position.x,y=p.y-cam.position.y,z=p.z-cam.position.z,l=Math.max(.3,Math.hypot(x,z));w.yaw=Math.atan2(x,-z);w.D=l;g.rotation.set(clamp(Math.atan2(y,l)*.9,-.9,.9),-w.yaw,0);w.home.set(p.x-Math.sin(w.yaw)*l,p.y,p.z+Math.cos(w.yaw)*l);g.updateMatrix();inv.copy(g.matrix).invert()}
  w.place=yaw=>{pose(a.set(cam.position.x+Math.sin(yaw)*1.35,cam.position.y-.06,cam.position.z-Math.cos(yaw)*1.35));size()};
  w.show=v=>{w.on=g.visible=v;for(const q of[hole,seal,shade,bar,...edge])q.visible=v};
  // nothing but the room, for the moment before the window is hung
  w.blank=()=>{w.show(false);g.visible=true};
  w.ray=(o,d)=>{a.copy(o).applyMatrix4(inv);b.copy(d).transformDirection(inv);if(a.z*b.z>=0)return null;const t=-a.z/b.z;return[a.x+b.x*t,a.y+b.y*t,t]};
  // what a ray meets: the bar, a corner, or the view itself
  w.zone=(o,d)=>{const h=w.ray(o,d);if(!h)return null;const X=Math.abs(h[0]),Y=Math.abs(h[1]);if(Math.hypot(X-w.W/2,Y-w.H/2)<.11)return{k:'corner',h};if(X<bar.scale.x/2+.12&&h[1]<-w.H/2-.015&&h[1]>-w.H/2-.17)return{k:'bar',h};return X<w.W/2&&Y<w.H/2?{k:'view',h}:null};
  w.grab=(z,o,d)=>{const t=z.h[2];return{k:z.k,t,r:Math.hypot(o.x-cam.position.x,o.z-cam.position.z)||.3,off:V().copy(o).addScaledVector(d,t).sub(g.position).negate(),p:g.position.clone()}};
  // carry it: point to move, reach out or draw in to push it away or bring it near
  w.drag=(q,o,d,dt)=>anchor(()=>{const e=1-Math.exp(-dt*14);if(q.k==='corner'){const h=w.ray(o,d);if(!h)return;w.W+=(clamp(2*Math.abs(h[0]),.7,4.5)-w.W)*e;w.H+=(clamp(2*Math.abs(h[1]),.45,3)-w.H)*e;size();return}
    const r=Math.hypot(o.x-cam.position.x,o.z-cam.position.z),t=q.t*Math.pow(clamp(r/q.r,.4,2.5),1.7);a.copy(o).addScaledVector(d,t).add(q.off).sub(cam.position);const l=a.length();a.multiplyScalar(clamp(l,.55,4)/l).add(cam.position);q.p.lerp(a,e);pose(V().copy(q.p))});
  w.drop=()=>{try{localStorage.setItem('strand.pane',JSON.stringify([w.W,w.H]))}catch{}};
  w.tick=(hover,dark)=>{bar.material.color.setHex(hover==='bar'?0xe2262d:0xf7f5ee);bar.material.opacity=hover==='bar'?1:.75;for(const k of knob){k.visible=hover==='corner';k.material.color.setHex(0xe2262d)}shade.visible=dark>.004;shade.material.opacity=dark};
  size();return w}
