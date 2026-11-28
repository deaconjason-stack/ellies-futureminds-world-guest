'use strict';
// Canonical, bounded guest interchange. No identity, persistence, or executable code.
const Exchange=(()=>{
const version=1,copy=x=>JSON.parse(JSON.stringify(x)),exact=(x,k)=>x&&typeof x==='object'&&!Array.isArray(x)&&Object.keys(x).length===k.length&&k.every(a=>Object.hasOwn(x,a)),int=(n,a,b)=>Number.isInteger(n)&&n>=a&&n<=b;
function clean(kind,p){
 if(kind==='construction'){if(!Array.isArray(p)||p.length>50||!p.every(q=>exact(q,['type','x','y','z','angle'])&&Object.hasOwn(Invention.types,q.type)&&int(q.x,0,4)&&int(q.z,0,4)&&int(q.y,0,2)&&[0,90,180,270].includes(q.angle))||!Invention.valid(p))throw Error('Invalid construction');return copy(p);}
 if(kind==='rover'){if(!exact(p,['code'])||!Sustainable.vehicle(p.code))throw Error('Invalid rover');return {code:p.code};}
 if(kind==='energy'){if(!exact(p,['solar','wind','battery','weather'])||!FutureEnergy.valid(p))throw Error('Invalid energy');return copy(p);}
 if(kind==='city'){if(!exact(p,['tiles','program','weather'])||!City.valid(p))throw Error('Invalid city');return copy(p);}
 if(kind==='sustainable'){if(!exact(p,['tiles','program','weather','event','irrigation','sorting','vehicle'])||!Object.hasOwn(FutureEnergy.scenarios,p.weather)||!Sustainable.valid(p)||(p.vehicle!==null&&!exact(p.vehicle,['code'])))throw Error('Invalid sustainable city');return copy(p);}
 if(kind==='arm'){if(!exact(p,['x','z','length','angle','attached','load','blocks'])||!int(p.x,0,7)||!int(p.z,0,7)||!int(p.length,1,4)||!int(p.angle,0,3)||typeof p.attached!=='boolean'||typeof p.load!=='boolean'||p.load&&!p.attached||!Array.isArray(p.blocks)||p.blocks.length>20||!p.blocks.every(b=>exact(b,['x','z'])&&int(b.x,0,7)&&int(b.z,0,7))||new Set(p.blocks.map(b=>b.x+','+b.z)).size!==p.blocks.length)throw Error('Invalid arm');const s=Young.start();if(!Young.armEdit(s,p))throw Error('Invalid arm geometry');return copy(p);}
 if(kind==='classroom'){if(!exact(p,['room','parts'])||!Classroom.valid(p.room)||!Array.isArray(p.parts)||p.parts.length!==3)throw Error('Invalid classroom');const s=Classroom.start(p.room),seen=new Set();for(const [i,q] of p.parts.entries()){if(!exact(q,['id','x','z','angle','locked'])||q.id!==s.parts[i].id||!int(q.x,0,2)||!int(q.z,0,2)||![0,90,180,270].includes(q.angle)||typeof q.locked!=='boolean'||q.locked&&(q.x!==i||q.z!==2||q.angle!==0)||seen.has(q.x+','+q.z))throw Error('Invalid piece');seen.add(q.x+','+q.z);}return copy(p);}
 throw Error('Unsupported workshop');
}
function packet(kind,p){return {version,kind,payload:clean(kind,p)};}
function encode(kind,p){return encodeURIComponent(JSON.stringify(packet(kind,p)));}
function decode(raw){if(typeof raw!=='string'||raw.length>18000)throw Error('Transfer too large');const p=JSON.parse(decodeURIComponent(raw));if(!exact(p,['version','kind','payload'])||p.version!==version)throw Error('Unsupported envelope');return packet(p.kind,p.payload);}
function intoCity(d,p,slots){if(!exact(p,['version','kind','payload'])||p.version!==version)throw Error('Invalid envelope');const data=clean(p.kind,p.payload),next=copy(d);
 if(p.kind==='rover'){if(!Sustainable.importVehicle(next,data.code))throw Error('Invalid rover');}
 else if(p.kind==='energy'){const kinds=['solar','wind','battery'],required=kinds.reduce((n,k)=>n+data[k],0);if(!Array.isArray(slots)||slots.length!==required||new Set(slots).size!==required||slots.some(i=>!int(i,0,41)||next.tiles[i]!=='empty'))throw Error('Select distinct empty tiles');let j=0;for(const k of kinds)for(let i=0;i<data[k];i++)if(!Sustainable.place(next,slots[j++],k))throw Error('Invalid tile');}
 else throw Error('No functional city adapter for this type');
 Sustainable.simulate(next);return next;}
return {packet,encode,decode,intoCity};
})();if(typeof module!=='undefined')module.exports=Exchange;
