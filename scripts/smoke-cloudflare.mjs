import assert from 'node:assert/strict';
const base=new URL(process.env.PANAF_SMOKE_URL||'http://127.0.0.1:8787');
if(base.protocol!=='https:'&&!(base.protocol==='http:'&&['127.0.0.1','localhost'].includes(base.hostname)))throw Error('HTTPS or local URL required');
const get=async(path,options={})=>fetch(new URL(path,base),{...options,signal:AbortSignal.timeout(30000)});
for(const [route,pattern] of [['/',/PANAF/i],['/terrains',/Nos terrains/],['/contact?objet=Terrain%20Test',/Terrain Test/]]){
 const r=await get(route);assert.equal(r.status,200,route);assert.match(await r.text(),pattern,route);assert.equal(r.headers.get('x-content-type-options'),'nosniff',route);console.log('OK',route);
}
const image=await get('/api/panaf-media/perspective-batiment.webp');
assert.equal(image.status,200);assert.match(image.headers.get('content-type')||'',/image\/webp/);
const bytes=Buffer.from(await image.arrayBuffer());assert.equal(bytes.toString('ascii',0,4),'RIFF');assert.equal(bytes.toString('ascii',8,12),'WEBP');
assert.equal((await get('/api/panaf-media/nonexistent.webp')).status,404);
for(const path of ["/videos/interieur-preview.mp4","/videos/interieur.mp4","/videos/vie-preview.mp4","/videos/vie.mp4"]){
 const head=await get(path,{method:'HEAD'});assert.equal(head.status,200,path);assert.match(head.headers.get('content-type')||'',/video\/mp4/);assert.equal(head.headers.get('accept-ranges'),'bytes');
 const video=await get(path,{headers:{Range:'bytes=0-1023'}});
 assert.equal(video.status,206,path);assert.match(video.headers.get('content-range')||'',/^bytes 0-1023\/\d+$/);assert.equal((await video.arrayBuffer()).byteLength,1024);
 const suffix=await get(path,{headers:{Range:'bytes=-32'}});assert.equal(suffix.status,206,path);assert.equal((await suffix.arrayBuffer()).byteLength,32);
 const invalid=await get(path,{headers:{Range:'bytes=999999999-'}});assert.equal(invalid.status,416,path);assert.match(invalid.headers.get('content-range')||'',/^bytes \*\/\d+$/);
 console.log('OK streaming',path);
}
const invalid=await get('/api/contact',{method:'POST',headers:{'content-type':'application/json'},body:'{}'});
assert.equal(invalid.status,400);
if(process.env.PANAF_EXPECT_CONTACT_DISABLED==='true'){
 const disabled=await get('/api/contact',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({name:'Test Cloudflare',phone:'600000000',email:'',subject:'Smoke test',message:'Message de validation sans envoi.',website:'',consent:true})});
 assert.equal(disabled.status,503);
}
if(process.env.PANAF_EXPECT_NOINDEX==='true'){const r=await get('/robots.txt');assert.equal(r.status,200);assert.match(await r.text(),/Disallow:\s*\//);}
assert.equal((await get('/not-a-panaf-route')).status,404);
console.log('PANAF Cloudflare smoke checks passed (no email sent).');
