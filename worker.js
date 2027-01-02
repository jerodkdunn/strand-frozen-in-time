// Builds an area of the city away from the drawing thread, so walking toward it never stutters.
import{unpack as unpackG}from'./unpack.js?v=4d62eca2';
import{ShapeUtils,Vector2}from'./three.module.min.js?v=4d62eca2';
import{generateArea}from'./area.js?v=4d62eca2';
import{pack,buffers,squeezeAll}from'./pack.js?v=4d62eca2';
import{marksIn}from'./marks.js?v=4d62eca2';
const tri=(p,h)=>ShapeUtils.triangulateShape(p.map(q=>new Vector2(q[0],q[1])),h.map(r=>r.map(q=>new Vector2(q[0],q[1]))));
onmessage=async e=>{const{text,low,keep}=e.data;try{const D=unpackG(JSON.parse(text)),G=generateArea(D,tri,{low,marks:await marksIn(D.box)}),P0=pack(G.B,low),P=keep?P0:await squeezeAll(P0);
  postMessage({P,hc:D.hc,signs:G.signs,colliders:G.colliders,statues:G.statues,glow:G.glow,inst:G.inst,ms:G.ms},buffers(P))}catch(x){postMessage({error:x.stack||String(x)})}};
