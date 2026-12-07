export function totalPrice(area:number, unitPrice:number|null):number|null {
 if(!Number.isFinite(area)||area<=0||unitPrice===null||!Number.isFinite(unitPrice)||unitPrice<=0)return null;
 return area*unitPrice;
}
export function formatPrice(price:number|null):string {return price===null?'À confirmer':new Intl.NumberFormat('fr-FR').format(price)+' FCFA';}
