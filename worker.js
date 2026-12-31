// Builds an area of the city away from the drawing thread, so walking toward it never stutters.
import{ShapeUtils,Vector2}from'./three.module.min.js?v=e4b4dfd6';
import{generateArea}from'./area.js?v=e4b4dfd6';
import{pack,buffers}from'./pack.js?v=e4b4dfd6';
const tri=(p,h)=>ShapeUtils.triangulateShape(p.map(q=>new Vector2(q[0],q[1])),h.map(r=>r.map(q=>new Vector2(q[0],q[1]))));
onmessage=async e=>{const{text,low}=e.data;try{const D=JSON.parse(text),G=generateArea(D,tri,{low}),P=pack(G.B,low);
  postMessage({P,signs:G.signs,colliders:G.colliders,statues:G.statues,glow:G.glow,inst:G.inst,ms:G.ms},buffers(P))}catch(x){postMessage({error:x.stack||String(x)})}};
