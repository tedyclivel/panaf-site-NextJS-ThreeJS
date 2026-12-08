export type LandFilterItem={title:string;area:number;usage:string};
export function totalPrice(area:number, unitPrice:number|null):number|null {if(!Number.isFinite(area)||area<=0||unitPrice===null||!Number.isFinite(unitPrice)||unitPrice<=0)return null;return area*unitPrice;}
export function formatPrice(price:number|null):string{return price===null?'À confirmer':new Intl.NumberFormat('fr-FR').format(price)+' FCFA'}
export function filterLands<T extends LandFilterItem>(items:readonly T[],query:string,min:number,usage:string):T[]{return items.filter(l=>l.area>=min&&(usage==='all'||l.usage===usage)&&l.title.toLocaleLowerCase('fr').includes(query.trim().toLocaleLowerCase('fr')))}
