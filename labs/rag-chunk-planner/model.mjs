// Whitespace words are a transparent proxy for model tokens, not a tokenization service.
export function planChunks(text, size, overlap, budget) {
  if(typeof text!=='string'||text.length>50000||!text.trim()) throw new Error('Informe texto fictício de até 50.000 caracteres.');
  if(![size,overlap,budget].every(Number.isSafeInteger)||size<2||size>500||overlap<0||overlap>=size||budget<1||budget>10000) throw new Error('Tamanho, sobreposição ou orçamento inválido.');
  const words=text.trim().split(/\s+/u);
  const chunks=[];
  for(let start=0;start<words.length;start+=size-overlap){
    const end=Math.min(start+size,words.length);
    chunks.push({id:chunks.length+1,start:start+1,end,words:end-start,text:words.slice(start,end).join(' ')});
    if(end===words.length)break;
    if(chunks.length>=2000)throw new Error('Muitos segmentos: aumente o tamanho ou reduza a sobreposição.');
  }
  const total=chunks.reduce((sum,chunk)=>sum+chunk.words,0);
  let included=0,consumed=0;
  for(const chunk of chunks){
    if(consumed+chunk.words>budget)break;
    consumed+=chunk.words;included++;
  }
  return {original:words.length,total,repeated:total-words.length,included,consumed,chunks};
}
