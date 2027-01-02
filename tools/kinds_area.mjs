// kinds_area.mjs <piece> : which buildings of a piece a landmark (or the Underground's fronts) replaces or alters -> data/kinds-<piece>.json, for roofs.py
import fs from'fs';const t=process.argv[2];const{generateArea}=await import('../src/area.js'),{marksIn}=await import('../src/marks.js');
const D=JSON.parse(fs.readFileSync(`data/area_${t}.json`)),skip=new Set(['sg','n','nh']),o0=new Map(D.b.map(b=>[b.i,structuredClone(b)]));
generateArea(D,()=>[],{low:false,marks:await marksIn(D.box),planOnly:true});
const o={};let n=0;for(const b of D.b){const a=o0.get(b.i),q={};if(!a)q.added=1;else for(const k of new Set([...Object.keys(a),...Object.keys(b)]))if(!skip.has(k)&&JSON.stringify(a[k])!==JSON.stringify(b[k]))q[k]=1;o[b.i]=q;if(Object.keys(q).length)n++}
fs.writeFileSync(`data/kinds-${t}.json`,JSON.stringify(o));console.log('landmarks touch',n,'of',D.b.length,'buildings');process.exit(0)
