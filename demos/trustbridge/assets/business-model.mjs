// Illustrative monthly B2B operating scenarios, not revenue forecasts or financial advice.
export const profiles=Object.freeze({
 trust:{clients:12,price:199,variable:49,fixed:2000,unit:['organizações assinantes','subscribing organizations','订阅组织']}
});
const fields=['clients','price','variable','fixed'];
export function calculate(input){
 if(!input||!fields.every(k=>Number.isSafeInteger(input[k])&&input[k]>=0&&input[k]<=1000000))throw new RangeError('invalid assumptions');
 return evaluate(input);
}
function evaluate(input){
 const {clients,price,variable,fixed}=input;
 const revenue=clients*price,variableTotal=clients*variable,contribution=revenue-variableTotal,operating=contribution-fixed;
 const unitMargin=price-variable;
 return {revenue,variableTotal,contribution,operating,breakEven:unitMargin>0?Math.ceil(fixed/unitMargin):fixed===0&&unitMargin>=0?0:null,margin:revenue>0?Math.round(contribution/revenue*1000)/10:null};
}
export function sensitivity(input){
 calculate(input);
 return [Math.floor(input.clients*.6),input.clients,Math.ceil(input.clients*1.4)].map(clients=>({clients,...evaluate({...input,clients})}));
}
