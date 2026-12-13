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
const video=await get('/videos/vie.mp4',{headers:{Range:'bytes=0-1023'}});
assert.equal(video.status,206);assert.match(video.headers.get('content-range')||'',/^bytes 0-1023\//);assert.equal((await video.arrayBuffer()).byteLength,1024);
const invalid=await get('/api/contact',{method:'POST',headers:{'content-type':'application/json'},body:'{}'});
assert.equal(invalid.status,400);
if(process.env.PANAF_EXPECT_CONTACT_DISABLED==='true'){
 const disabled=await get('/api/contact',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({name:'Test Cloudflare',phone:'600000000',email:'',subject:'Smoke test',message:'Message de validation sans envoi.',website:'',consent:true})});
 assert.equal(disabled.status,503);
}
if(process.env.PANAF_EXPECT_NOINDEX==='true'){const r=await get('/robots.txt');assert.equal(r.status,200);assert.match(await r.text(),/Disallow:\s*\//);}
assert.equal((await get('/not-a-panaf-route')).status,404);
console.log('PANAF Cloudflare smoke checks passed (no email sent).');
