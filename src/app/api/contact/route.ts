import {NextResponse} from 'next/server';import {validateContact} from '@/lib/contact';
export async function POST(req:Request){try{
if(!req.headers.get('content-type')?.includes('application/json'))return NextResponse.json({error:'Format invalide.'},{status:415});
const raw=await req.text();if(raw.length>12000)return NextResponse.json({error:'Message trop long.'},{status:413});
const data=validateContact(JSON.parse(raw));if(!data||data.website)return NextResponse.json({error:'Veuillez vérifier les champs.'},{status:400});
const {EMAIL_PROVIDER_API_KEY,CONTACT_TO_EMAIL,CONTACT_FROM_EMAIL,RATE_LIMIT_URL,RATE_LIMIT_TOKEN}=process.env;
if(!EMAIL_PROVIDER_API_KEY||!CONTACT_TO_EMAIL||!CONTACT_FROM_EMAIL||!RATE_LIMIT_URL||!RATE_LIMIT_TOKEN)return NextResponse.json({error:'Formulaire temporairement indisponible. Contactez-nous par téléphone ou e-mail.'},{status:503});
const ip=req.headers.get('x-vercel-forwarded-for')?.split(',')[0]?.trim()||'unknown';
const key='panaf:contact:'+ip.replace(/[^a-zA-Z0-9:._-]/g,'').slice(0,80);
const limit=await fetch(RATE_LIMIT_URL.replace(/\/$/, '')+'/pipeline',{method:'POST',headers:{Authorization:'Bearer '+RATE_LIMIT_TOKEN,'Content-Type':'application/json'},body:JSON.stringify([['INCR',key],['EXPIRE',key,600,'NX']]),signal:AbortSignal.timeout(5000)});
if(!limit.ok)return NextResponse.json({error:'Service temporairement indisponible.'},{status:503});
const counters=await limit.json();const count=counters?.[0]?.result;if(typeof count!=='number'||count<1||counters.some((c:{error?:string})=>c.error))return NextResponse.json({error:'Service temporairement indisponible.'},{status:503});
if(count>5)return NextResponse.json({error:'Trop de demandes. Réessayez plus tard.'},{status:429});
const sent=await fetch('https://api.resend.com/emails',{method:'POST',headers:{Authorization:'Bearer '+EMAIL_PROVIDER_API_KEY,'Content-Type':'application/json'},body:JSON.stringify({from:CONTACT_FROM_EMAIL,to:[CONTACT_TO_EMAIL],subject:'PANAF — '+data.subject,text:[data.name,data.phone,data.email,data.message].join('\n'),...(data.email?{reply_to:data.email}:{})}),signal:AbortSignal.timeout(10000)});
if(!sent.ok)return NextResponse.json({error:'Envoi impossible. Veuillez réessayer ou nous appeler.'},{status:502});
return NextResponse.json({ok:true});
}catch{return NextResponse.json({error:'La demande n’a pas pu être traitée.'},{status:400})}}
