import pack1 from '@/data/enhanced-media/pack-1';
import pack2 from '@/data/enhanced-media/pack-2';
import pack3 from '@/data/enhanced-media/pack-3';
import pack4 from '@/data/enhanced-media/pack-4';
import pack5 from '@/data/enhanced-media/pack-5';
import pack6 from '@/data/enhanced-media/pack-6';
import pack7 from '@/data/enhanced-media/pack-7';

import pack8 from '@/data/enhanced-media/pack-8';
const media={...pack1,...pack2,...pack3,...pack4,...pack5,...pack6,...pack7,...pack8};
export const dynamic='force-static';
export const runtime='nodejs';
export function generateStaticParams(){return Object.keys(media).map(name=>({name}))}
export async function GET(_request:Request,{params}:{params:Promise<{name:string}>}){
 const {name}=await params;
 if(!Object.hasOwn(media,name))return new Response('Image introuvable',{status:404});
 const bytes=new Uint8Array(Buffer.from(media[name],'base64'));
 return new Response(bytes,{headers:{
  'Content-Type':name.endsWith('.png')?'image/png':'image/webp',
  'Cache-Control':'public, max-age=31536000, immutable',
  'Content-Length':String(bytes.byteLength),
  'X-Content-Type-Options':'nosniff'
 }});
}
