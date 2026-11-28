'use strict';
// Fictional, deterministic energy-design exercise. Units are kW and kWh.
const FutureEnergy=(()=>{
 const scenarios={sunny:{sun:[0,.8,1,.5],wind:[.5,.4,.3,.6],demand:[4,6,7,5]},cloudy:{sun:[0,.25,.35,.1],wind:[.5,.6,.6,.5],demand:[4,6,7,5]},windy:{sun:[0,.4,.5,.1],wind:[.8,.9,.7,.9],demand:[4,6,7,5]}};
 const costs={solar:3,wind:5,battery:2},budget=30;
 const copy=x=>JSON.parse(JSON.stringify(x));
 function valid(d){return !!d&&['solar','wind','battery'].every(k=>Number.isInteger(d[k])&&d[k]>=0&&d[k]<=6)&&Object.hasOwn(scenarios,d.weather);}
 function simulate(d){if(!valid(d))throw Error('Invalid design');let stored=0;const cap=d.battery*2;let generated=0,served=0,needed=0,spill=0;const rows=scenarios[d.weather].demand.map((need,i)=>{
 // Each period represents one model hour; no losses or grid backup.
 const solar=d.solar*scenarios[d.weather].sun[i],wind=d.wind*2*scenarios[d.weather].wind[i],g=solar+wind,direct=Math.min(need,g),discharge=Math.min(stored,need-direct);
 stored-=discharge;const charge=Math.min(cap-stored,g-direct);stored+=charge;const waste=g-direct-charge;generated+=g;served+=direct+discharge;needed+=need;spill+=waste;
 return {period:i+1,solar,wind,generated:g,demand:need,served:direct+discharge,stored,spill:waste};
 });const cost=d.solar*costs.solar+d.wind*costs.wind+d.battery*costs.battery;return {rows,generated,served,needed,spill,stored,cost,reliability:100*served/needed,pass:cost<=budget&&served>=.9*needed-1e-9};}
 const start=()=>({design:{solar:2,wind:1,battery:1,weather:'sunny'},runs:[],exhibits:[],next:1});
 function run(s){if(s.runs.length>=30)return null;const design=copy(s.design),result=simulate(design),entry={id:s.next++,design,result};s.runs.push(entry);return entry;}
 function exhibit(s,id){if(s.exhibits.length>=8||s.exhibits.some(e=>e.id===id))return false;const r=s.runs.find(r=>r.id===id);if(!r)return false;s.exhibits.push(copy({id:r.id,design:r.design,result:simulate(r.design)}));return true;}
 function remove(s,id){const old=s.exhibits.length;s.exhibits=s.exhibits.filter(e=>e.id!==id);return s.exhibits.length!==old;}
 return {scenarios,costs,budget,start,valid,simulate,run,exhibit,remove};
})();if(typeof module!=='undefined')module.exports=FutureEnergy;
