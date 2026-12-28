// Domain-specific visual summaries, calculated only from the real local draft.
const T=(...s)=>s;
const copy={
 trade:{pending:T('A conferir', 'Pending review', '等待核对'),title:T('Conferência documental','Document reconciliation','单据核对'),caption:T('Cotação e fatura simuladas','Simulated quote and invoice','模拟报价与发票'),total:T('Cotação calculada','Calculated quote','计算报价'),difference:T('Diferença','Difference','差异'),matched:T('Conciliado','Reconciled','已对账'),mismatch:T('Divergência','Discrepancy','存在差异')},
};
const make=(tag,text,cls)=>{const e=document.createElement(tag);if(text!=null)e.textContent=text;if(cls)e.className=cls;return e};
export function renderBrand(kind,ix,r){
 const root=document.querySelector('#brand-figure');if(!root)return;
 const p=copy[kind],t=x=>x[ix],cash=v=>new Intl.NumberFormat(['pt-BR','en-US','zh-CN'][ix],{style:'currency',currency:'BRL'}).format(v/100);
 const row=(a,b)=>{const e=make('div',null,'figure-row');e.append(make('span',a),make('strong',b));root.append(e)};
 const bar=(ratio)=>{const e=make('div',null,'bar'),i=make('i');i.style.width=Math.max(0,Math.min(100,ratio*100))+'%';e.append(i);e.setAttribute('aria-hidden','true');root.append(e)};
 root.replaceChildren(make('span',t(p.title),'figure-label'),make('small',t(p.caption)));
 if(kind==='circular')root.style.setProperty('--recovery',r?(r.rate*100)+'%':'0%');
 if(!r){root.append(make('strong',t(p.pending)));return}
 if(kind==='rotaponte'){root.append(make('strong',cash(r.net)));row(t(p.discount),cash(r.used));row(t(p.travelers),r.people??'—')}
 if(kind==='circular'){root.append(make('strong',(r.rate*100).toFixed(1)+'%'));row(t(p.recovered),r.recovered+' kg');row(t(p.residual),r.residual+' kg');row(t(p.received),r.received+' kg')}
 if(kind==='trade'){root.append(make('strong',t(r.matched?p.matched:p.mismatch)));row(t(p.total),cash(r.total));row(t(p.difference),cash(r.difference))}
 if(kind==='compute'){const max=Math.max(1,...r.all.map(x=>x.minutes));for(const x of r.all){row(x.id,x.minutes+' min');bar(x.minutes/max)}root.append(make('small',t(p.best)+': '+(r.best?.id??t(p.none))))}
 if(kind==='trust'){for(const [label,v] of [[p.integrity,r.integrity],[p.signature,r.signature],[p.revocation,r.revoked]])row(t(label),t(v?p.yes:p.no));root.append(make('strong',t(r.valid?T('Aceita no teste','Accepted in test','测试通过'):T('Rejeitada no teste','Rejected in test','测试未通过'))))}
}
