'use strict';
// Pure mission state: all progress ephemeral; never a mastery credential.
const MissionEngine=(()=>{
 const kinds=new Set(['count','choice','order','canvas']);
 const copy=x=>JSON.parse(JSON.stringify(x));
 function checkSchema(m){if(!m||!kinds.has(m.kind)||!m.transfer||typeof m.id!=='string'||!m.source)throw Error('Invalid mission');for(const v of [m.title,m.objective,m.learn,m.prompt,m.hint,m.transfer.prompt])if(!v||typeof v.en!=='string'||typeof v.es!=='string')throw Error('Missing translation');for(const q of [m,{...m,...m.transfer}]){if(q.kind==='count'&&(!Number.isInteger(q.target)||q.target<1||q.total>20||q.target>q.total))throw Error('Invalid count');if(q.kind==='choice'&&(!q.options||!Number.isInteger(q.answer)||q.answer<0||q.answer>=q.options.length))throw Error('Invalid choice');if(q.kind==='order'&&(!Array.isArray(q.answer)||q.answer.length!==q.options.length||new Set(q.answer).size!==q.options.length||q.answer.some(i=>!Number.isInteger(i)||i<0||i>=q.options.length)))throw Error('Invalid order');}return true;}
 function start(m){checkSchema(m);return {mission:m.id,stage:'learn',data:null,original:null,attempts:0,success:false};}
 function task(m,s){return s.stage==='transfer'?{...m,...m.transfer}:m;}
 function blank(q){return q.kind==='canvas'?Array(16).fill(''):q.kind==='choice'?null:[];}
 function evaluate(q,data,original){if(q.kind==='count')return Array.isArray(data)&&data.length===q.target&&new Set(data).size===q.target&&data.every(i=>Number.isInteger(i)&&i>=0&&i<q.total);if(q.kind==='choice')return data===q.answer;if(q.kind==='order')return JSON.stringify(data)===JSON.stringify(q.answer);if(q.kind==='canvas'){return Array.isArray(data)&&data.length===16&&data.every(c=>['','red','blue','green','yellow'].includes(c))&&data.filter(Boolean).length>=4&&new Set(data.filter(Boolean)).size>=2&&(!original||JSON.stringify(data)!==JSON.stringify(original));}return false;}
 function advance(m,s){if(s.stage==='learn')return {...s,stage:'create',data:blank(m),success:false};if(!s.success)throw Error('Complete the practice check first');if(s.stage==='create'){const q={...m,...m.transfer};return {...s,stage:'transfer',original:m.kind==='canvas'?copy(s.data):null,data:m.kind==='canvas'?copy(s.data):blank(q),success:false};}if(s.stage==='transfer')return {...s,stage:'complete',success:true};throw Error('Invalid stage');}
 function attempt(m,s){if(!['create','transfer'].includes(s.stage))throw Error('Not a challenge');return {...s,attempts:s.attempts+1,success:evaluate(task(m,s),s.data,s.stage==='transfer'?s.original:null)};}
 return {checkSchema,start,task,advance,attempt,evaluate};
})();if(typeof module!=='undefined')module.exports=MissionEngine;
