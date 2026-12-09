export function parseInvoice(text){
 const header=text.match(/Invoice\s+No\.\s*(\S+)\s+(\d{1,2})-([A-Za-z]{3})-(\d{2,4})\s+Dated/i);
 const months=['jan','feb','mar','apr','may','jun','jul','aug','sep','oct','nov','dec'];
 const ref=header?.[1]||'';let day='';if(header){const month=months.indexOf(header[3].toLowerCase())+1;const year=header[4].length===2?'20'+header[4]:header[4];if(month)day=`${year}-${String(month).padStart(2,'0')}-${header[2].padStart(2,'0')}`;}
 const numeric='[\\d,]+(?:\\.\\d+)?';const regex=new RegExp(`^\\s*(\\d{1,4})\\s+(.+?)\\s+(${numeric})\\s+([A-Za-z]+)\\s+(${numeric})\\s+(${numeric})\\s+([A-Za-z]+)(?:\\s+\\(([^)]+)\\))?\\s*$`,'gm');
 const lines=[];const norm=text.replace(/\r/g,'').split('\n');let buffer='';for(const line of norm){if(/^\s*\d{1,4}\s+\S/.test(line)){if(buffer)parse(buffer);buffer=line.trim();}else if(buffer&&!/continued|Invoice No\.|Computer Generated|Grand Total/i.test(line)){buffer+=' '+line.trim();}else if(buffer){parse(buffer);buffer='';}}if(buffer)parse(buffer);
 function parse(line){regex.lastIndex=0;const m=regex.exec(line);if(!m)return;const n=s=>Number(s.replaceAll(',',''));const qty=n(m[6]),rate=n(m[5]),amount=n(m[3]);if(!qty||Math.abs(qty*rate-amount)>0.03||m[4].toUpperCase()!==m[7].toUpperCase())return;const name=m[2].trim();lines.push({no:Number(m[1]),name,unit:m[7].toUpperCase(),qty,rate,amount,packNote:m[8]||''});}
 const max=Math.max(0,...lines.map(x=>x.no));const missing=Array.from({length:max},(_,i)=>i+1).filter(n=>!lines.some(x=>x.no===n));return {ref,day,lines,missing,warnings:lines.length?'Review quantities, unit, taxes and invoice total before posting.':'No reliable item rows were detected. Enter rows manually.'};
}
