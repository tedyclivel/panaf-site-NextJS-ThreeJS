export const siteUrl=process.env.NEXT_PUBLIC_SITE_URL;
const production=process.env.VERCEL_ENV==='production'||(process.env.PANAF_DEPLOY_ENV==='production'&&!process.env.VERCEL_ENV);
export const indexable=production&&process.env.SITE_INDEXABLE==='true'&&Boolean(siteUrl);
export function canonical(path:string){return siteUrl?new URL(path,siteUrl).href:undefined}
