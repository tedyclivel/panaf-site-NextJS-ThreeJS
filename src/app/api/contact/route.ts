import {NextResponse} from 'next/server';import {createHmac} from 'node:crypto';import {validateContact} from '@/lib/contact';
const error=(message:string,status:number)=>NextResponse.json({error:message},{status});
export async function POST(req:Request){
 if(!req.headers.get('content-type')?.includes('application/json'))return error('Format invalide.',415);
 if(Number(req.headers.get('content-length')||0)>16000)return error('Message trop long.',413);
 let data:ReturnType<typeof validateContact>;try{const raw=await req.text();if(new TextEncoder().encode(raw).length>16000)return error('Message trop long.',413);data=validateContact(JSON.parse(raw))}catch{return error('Format de demande invalide.',400)}
 if(!data||data.website)return error('Veuillez vérifier les champs.',400);
 const {CONTACT_ENABLED,EMAIL_PROVIDER_API_KEY,CONTACT_TO_EMAIL,CONTACT_FROM_EMAIL,RATE_LIMIT_URL,RATE_LIMIT_TOKEN}=process.env;
 if(CONTACT_ENABLED!=='true'||!EMAIL_PROVIDER_API_KEY||!CONTACT_TO_EMAIL||!CONTACT_FROM_EMAIL||!RATE_LIMIT_URL||!RATE_LIMIT_TOKEN)return error('Formulaire temporairement indisponible. Contactez-nous par téléphone ou e-mail.',503);
 try{
  const ipHeader=process.env.PANAF_CONTACT_PLATFORM==='cloudflare'?'cf-connecting-ip':'x-vercel-forwarded-for';const ip=req.headers.get(ipHeader)?.split(',')[0]?.trim()||'unknown';const key='panaf:contact:'+createHmac('sha256',RATE_LIMIT_TOKEN).update(ip).digest('hex');
  const endpoint=new URL(RATE_LIMIT_URL);if(endpoint.protocol!=='https:')return error('Service temporairement indisponible.',503);
  const limit=await fetch(RATE_LIMIT_URL.replace(/\/$/,'')+'/pipeline',{method:'POST',headers:{Authorization:'Bearer '+RATE_LIMIT_TOKEN,'Content-Type':'application/json'},body:JSON.stringify([['INCR',key],['EXPIRE',key,600,'NX']]),signal:AbortSignal.timeout(5000)});
  if(!limit.ok)return error('Service temporairement indisponible.',503);
  const counters=await limit.json();if(!Array.isArray(counters))return error('Service temporairement indisponible.',503);const count=counters[0]?.result;if(typeof count!=='number'||count<1||counters.some((c:{error?:string})=>c.error))return error('Service temporairement indisponible.',503);
  if(count>5)return error('Trop de demandes. Réessayez plus tard.',429);
  const sent=await fetch('https://api.resend.com/emails',{method:'POST',headers:{Authorization:'Bearer '+EMAIL_PROVIDER_API_KEY,'Content-Type':'application/json'},body:JSON.stringify({from:CONTACT_FROM_EMAIL,to:[CONTACT_TO_EMAIL],subject:'PANAF — '+data.subject.replace(/[\r\n]+/g,' '),text:[data.name,data.phone,data.email,data.message].join('\n'),...(data.email?{reply_to:data.email}:{})}),signal:AbortSignal.timeout(10000)});
  if(!sent.ok)return error('Envoi impossible. Veuillez réessayer ou nous appeler.',502);
  return NextResponse.json({ok:true});
 }catch{return error('Service temporairement indisponible. Veuillez réessayer.',503)}
}
