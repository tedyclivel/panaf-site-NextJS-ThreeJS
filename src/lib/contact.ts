export type ContactInput={name:string;phone:string;email:string;subject:string;message:string;consent:boolean;website:string};
export function validateContact(value:unknown):ContactInput|null{
if(typeof value!=='object'||value===null)return null;
const v=value as Record<string,unknown>;const keys=['name','phone','email','subject','message','website'] as const;
if(keys.some(k=>typeof v[k]!=='string')||v.consent!==true)return null;
const c=Object.fromEntries(keys.map(k=>[k,(v[k] as string).trim()])) as Omit<ContactInput,'consent'>;
if(c.name.length<2||c.name.length>100||!/^\+?[0-9 ()-]{7,24}$/.test(c.phone)||c.email.length>254||(c.email&&!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(c.email))||c.subject.length<2||c.subject.length>150||c.message.length<10||c.message.length>3000||c.website.length>200)return null;
return {...c,consent:true};}
