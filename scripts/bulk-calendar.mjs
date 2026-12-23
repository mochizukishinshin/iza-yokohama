// Japanese daily publication date planner shared by the local approval service.
export function validDate(d){
 if(!/^\d{4}-\d{2}-\d{2}$/.test(d||''))return false;
 const dt=new Date(d+'T00:00:00Z');
 return !Number.isNaN(dt.valueOf())&&dt.toISOString().slice(0,10)===d;
}
export function nextDay(d){
 const dt=new Date(d+'T00:00:00Z');dt.setUTCDate(dt.getUTCDate()+1);
 return dt.toISOString().slice(0,10);
}
export function proposedDays(count,startDate,occupied,nowMillis=Date.now()){
 if(!validDate(startDate)||!Number.isInteger(count)||count<1||count>14)throw Error('開始日または記事数が不正です');
 const result=[];let d=startDate;
 for(let i=0;i<count;i++){
  for(let attempt=0;attempt<370;attempt++){
   if((occupied.get(d)||0)<2&&Date.parse(d+'T07:00:00+09:00')>nowMillis+60000)break;
   d=nextDay(d);
  }
  if((occupied.get(d)||0)>=2||Date.parse(d+'T07:00:00+09:00')<=nowMillis+60000)throw Error('空いている公開日を確保できません');
  result.push(d);occupied.set(d,(occupied.get(d)||0)+1);if(occupied.get(d)>=2)d=nextDay(d);
 }
 return result;
}
