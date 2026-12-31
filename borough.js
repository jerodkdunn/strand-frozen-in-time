// The borough as a whole: the street you are on, the big map, and the places to go straight to.
export async function borough({app,st,fetchText,go,$}){
  let W;try{W=JSON.parse(await fetchText('borough.json'))}catch{return null}
  const C=60,G=new Map(),S=W.st;S.forEach((s,k)=>{const l=s[3];for(let i=0;i<l.length-2;i+=2){const a=l[i],b=l[i+1],c=l[i+2],d=l[i+3],n=Math.max(1,Math.ceil(Math.hypot(c-a,d-b)/C*1.5));let o='';for(let j=0;j<=n;j++){const q=Math.floor((a+(c-a)*j/n)/C)+','+Math.floor((b+(d-b)*j/n)/C);if(q!==o){(G.get(q)||G.set(q,[]).get(q)).push(k,i);o=q}}}});
  const seg=(x,y,a,b,c,d)=>{const u=c-a,v=d-b,t=Math.max(0,Math.min(1,((x-a)*u+(y-b)*v)/(u*u+v*v||1)));return Math.hypot(x-a-u*t,y-b-v*t)};
  const nameAt=(x,y)=>{const X=Math.floor(x/C),Y=Math.floor(y/C);let b=null,bd=90;for(let i=-1;i<2;i++)for(let j=-1;j<2;j++){const L=G.get(X+i+','+(Y+j));if(L)for(let k=0;k<L.length;k+=2){const s=S[L[k]],l=s[3],q=L[k+1],d=seg(x,y,l[q],l[q+1],l[q+2],l[q+3])-(s[2]?3:0);if(d<bd){bd=d;b=s}}}return b};
  // the plan, drawn once
  const[x0,y0,x1,y1]=[W.box[0]-60,W.box[1]-60,W.box[2]+60,W.box[3]+60],K=.3,cv=document.createElement('canvas');cv.width=Math.ceil((x1-x0)*K);cv.height=Math.ceil((y1-y0)*K);const c=cv.getContext('2d'),path=(l,close)=>{for(let i=0;i<l.length;i+=2)i?c.lineTo((l[i]-x0)*K,(y1-l[i+1])*K):c.moveTo((l[i]-x0)*K,(y1-l[i+1])*K);if(close)c.closePath()};
  c.fillStyle='#1d2024';c.fillRect(0,0,cv.width,cv.height);c.fillStyle='#34383d';for(const b of W.tiles)c.fillRect((b[0]-x0)*K-.5,(y1-b[3])*K-.5,(b[2]-b[0])*K+1,(b[3]-b[1])*K+1);
  c.fillStyle='#3f5138';for(const p of W.grn){c.beginPath();path(p,1);c.fill()}c.fillStyle='#3a5468';for(const p of W.wat){c.beginPath();path(p,1);c.fill()}
  c.lineJoin=c.lineCap='round';for(const big of[0,1]){c.strokeStyle=big?'#a49f92':'#6d7072';c.lineWidth=big?3.4:1.5;c.beginPath();for(const s of S)if(s[2]===big)path(s[3]);c.stroke()}
  const under=(c2,B,s0)=>{const w=B[2]-B[0],h=B[3]-B[1];c2.drawImage(cv,(B[0]-x0)*K,(y1-B[3])*K,w*K,h*K,0,0,w*s0,h*s0)};
  // the big map
  const w=$('big'),m=$('bigmap'),list=$('places'),dpr=Math.min(2,devicePixelRatio||1);let open=false,near=-1;
  const size=()=>{const a=(x1-x0)/(y1-y0),H=Math.min(innerHeight*.72,620),X=Math.min(innerWidth*.94-(innerWidth>820?330:0),H*a);m.style.width=X+'px';m.style.height=X/a+'px';m.width=X*dpr;m.height=X/a*dpr};
  const draw=()=>{if(!open)return;const g=m.getContext('2d'),k=m.width/(x1-x0),X=x=>(x-x0)*k,Y=y=>(y1-y)*k;g.drawImage(cv,0,0,m.width,m.height);g.font=`${10.5*dpr}px Arial,sans-serif`;g.textBaseline='middle';const put=[];
    W.pl.forEach((p,i)=>{const x=X(p[1]),y=Y(p[2]);g.fillStyle=i===near?'#fff':'#e2262d';g.beginPath();g.arc(x,y,(i===near?4:2.6)*dpr,0,7);g.fill()});W.pl.forEach((p,i)=>{const x=X(p[1])+6*dpr,y=Y(p[2]),l=g.measureText(p[0]).width,b=[x,y-7*dpr,x+l,y+7*dpr];if(b[2]>m.width||put.some(q=>q[0]<b[2]&&q[2]>b[0]&&q[1]<b[3]&&q[3]>b[1]))return;put.push(b);g.strokeStyle='rgba(20,22,26,.85)';g.lineWidth=3*dpr;g.strokeText(p[0],x,y);g.fillStyle=i===near?'#fff':'#e9e4d6';g.fillText(p[0],x,y)});
    g.save();g.translate(X(st.x),Y(st.y));g.rotate(st.yaw);g.scale(dpr,dpr);g.fillStyle='#fff';g.strokeStyle='#14161a';g.lineWidth=1.5;g.beginPath();g.moveTo(0,-9);g.lineTo(6,7);g.lineTo(0,3.4);g.lineTo(-6,7);g.closePath();g.stroke();g.fill();g.restore()};
  const show=v=>{open=v??!open;w.hidden=!open;if(open){size();draw()}};
  W.pl=W.pl.filter(p=>app.areas.some(a=>a.state>=0&&p[1]>=a.box[0]&&p[1]<a.box[2]&&p[2]>=a.box[1]&&p[2]<a.box[3]));
  W.pl.forEach((p,i)=>{const b=document.createElement('button');b.textContent=p[0];b.onclick=()=>{show(false);go(p)};b.onpointerenter=()=>{near=i;draw()};list.append(b)});
  const at=e=>{const r=m.getBoundingClientRect();return[x0+(e.clientX-r.left)/r.width*(x1-x0),y1-(e.clientY-r.top)/r.height*(y1-y0)]};
  m.addEventListener('pointermove',e=>{const[x,y]=at(e);let b=-1,bd=140;W.pl.forEach((p,i)=>{const d=Math.hypot(p[1]-x,p[2]-y);if(d<bd){bd=d;b=i}});if(b!==near){near=b;draw()}});m.addEventListener('click',e=>{const[x,y]=at(e);show(false);near>=0?go(W.pl[near]):go(['',x,y])});
  $('bigb').hidden=false;$('bigb').onclick=()=>show();$('bigx').onclick=()=>show(false);addEventListener('resize',()=>{if(open){size();draw()}});addEventListener('keydown',e=>{if(e.code==='KeyM'&&!e.ctrlKey&&!e.metaKey)show();if(e.code==='Escape')show(false)});
  return{nameAt,under,draw,go,places:W.pl,isOpen:()=>open,ring:W.box}
}
