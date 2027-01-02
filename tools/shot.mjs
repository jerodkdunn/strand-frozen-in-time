// usage: node tools/shot.mjs out look W H view:x,y,e,yaw,pitch[,fov] ...
import{createRequire}from'module';const require=createRequire('/usr/local/lib/node_modules/');let pw;try{pw=require('playwright')}catch{pw=(await import('playwright')).default}
import http from'http';import fs from'fs';
const T={js:'text/javascript',html:'text/html',json:'application/json',png:'image/png',webp:'image/webp'};
const s=http.createServer((q,r)=>{const f='dist'+(q.url.split('?')[0]==='/'?'/index.html':q.url.split('?')[0]);if(!fs.existsSync(f)){r.writeHead(404);return r.end()}r.writeHead(200,{'content-type':T[f.split('.').pop()]||'application/octet-stream'});fs.createReadStream(f).pipe(r)}).listen(0);
const[,,out,look,W,H,...v]=process.argv;const b=await pw.chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
const p=await b.newPage({viewport:{width:+W,height:+H}});p.on('console',m=>{const t=m.text();if(!/GPU stall|swiftshader/i.test(t))console.log('[c]',t.slice(0,1500))});p.on('pageerror',e=>console.log('[err]',e.stack?.slice(0,800)));
const t=Date.now();await p.goto(`http://localhost:${s.address().port}/?still&aa=${process.env.AA??0}&sky=1024&tex=${process.env.TEX||512}&sh=4096&look=${look}${process.env.Q||''}`);
await p.waitForFunction(()=>window.STRAND?.ready||document.getElementById('lt')?.textContent.startsWith('Could'),null,{timeout:170000}).catch(e=>console.log('timeout'));console.log('ready',Date.now()-t);
await p.evaluate(()=>Promise.resolve(STRAND.fm).then(()=>1));
if(process.env.AREA){for(const n of process.env.AREA.split(','))await p.evaluate(n=>STRAND.need(n),n);console.log('area',Date.now()-t,await p.evaluate(()=>STRAND.areas.filter(a=>a.state>0).map(a=>[a.name,a.state,a.r?.ms])))}for(let i=0;i<v.length;i++){const a=v[i].split(',').map(Number);const st=await p.evaluate(async a=>{STRAND.view(...a);STRAND.draw();await STRAND.settle?.();STRAND.draw();STRAND.R.getContext().finish();return STRAND.stats},a);const d=await p.evaluate(()=>{STRAND.draw();return document.getElementById('c').toDataURL('image/jpeg',.92)});fs.writeFileSync(`${out}_${i}.jpg`,Buffer.from(d.split(',')[1],'base64'));console.log(i,JSON.stringify(st),Date.now()-t)}
await b.close();s.close();
