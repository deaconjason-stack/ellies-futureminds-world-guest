'use strict';
// Bounded educational models only. No physical equipment, storage or network.
const Young=(()=>{
const size=8,dirs=[[1,0],[0,1],[-1,0],[0,-1]],inside=(x,z)=>Number.isInteger(x)&&Number.isInteger(z)&&x>=0&&z>=0&&x<size&&z<size;
const start=()=>({arm:{x:3,z:3,length:2,angle:0,attached:false,load:false,blocks:[],tests:[]},robot:{x:0,z:0,heading:0,sensor:false,program:[],pc:0,remaining:0,steps:0,status:'ready'},trials:[]});
function footprint(a,angle=a.angle){if(!a.attached)return [[a.x,a.z]];const [dx,dz]=dirs[angle];return Array.from({length:a.length+1},(_,i)=>[a.x+dx*i,a.z+dz*i]);}
function valid(a){return footprint(a).every(([x,z])=>inside(x,z)&&!a.blocks.some(b=>b.x===x&&b.z===z));}
function armEdit(s,patch){const next={...s.arm,...patch};if(!inside(next.x,next.z)||!Number.isInteger(next.length)||next.length<1||next.length>4||!Number.isInteger(next.angle)||next.angle<0||next.angle>3||next.blocks.length>20||!valid(next))return false;s.arm=next;return true;}
function block(s,x,z){if(!inside(x,z))return false;let b=s.arm.blocks;const found=b.some(q=>q.x===x&&q.z===z);return armEdit(s,{blocks:found?b.filter(q=>q.x!==x||q.z!==z):[...b,{x,z}]});}
function turn(s){if(!s.arm.attached)return false;const a=s.arm,next=(a.angle+1)%4; // Conservative square swept-area clearance, not real dynamics.
const [dx,dz]=dirs[a.angle],[ex,ez]=dirs[next];for(let i=0;i<=a.length;i++)for(let j=0;j<=a.length;j++){const x=a.x+dx*i+ex*j,z=a.z+dz*i+ez*j;if(i*i+j*j>a.length*a.length)continue;if(!inside(x,z)||a.blocks.some(b=>b.x===x&&b.z===z))return false;}return armEdit(s,{angle:next});}
function testArm(s){const copy={arm:{...s.arm,blocks:s.arm.blocks.slice()}};let turns=0;if(copy.arm.attached)for(let i=0;i<4;i++){if(!turn(copy))break;turns++;}const t={length:s.arm.length,loaded:s.arm.load,turns,reach:s.arm.attached?s.arm.length:0};s.arm.tests=[...s.arm.tests.slice(-19),t];return t;}
const obstacles=[[2,0],[2,1],[4,3]];
function ahead(r){const [dx,dz]=dirs[r.heading],x=r.x+dx,z=r.z+dz;return {x,z,blocked:!inside(x,z)||obstacles.some(([a,b])=>a===x&&b===z)};}
function resetRobot(r){Object.assign(r,{x:0,z:0,heading:0,pc:0,remaining:0,steps:0,status:'ready'});}
function add(r,op,n){if(!['forward','right','left','ifClear'].includes(op)||!Number.isInteger(n)||n<1||n>8||r.program.length>=24)return false;r.program.push({op,n});resetRobot(r);return true;}
function step(r){if(!['ready','running'].includes(r.status))return false;if(r.steps>=192||r.pc>=r.program.length){r.status='finished';return false;}const q=r.program[r.pc];if(!r.remaining)r.remaining=q.n;let op=q.op;if(op==='ifClear'){if(!r.sensor){r.status='sensorRequired';return false;}op=ahead(r).blocked?'right':'forward';}if(op==='forward'){const a=ahead(r);if(a.blocked){r.status='blocked';return false;}r.x=a.x;r.z=a.z;}else r.heading=(r.heading+(op==='right'?1:3))%4;r.steps++;r.remaining--;if(!r.remaining)r.pc++;r.status=r.pc===r.program.length?'finished':'running';return true;}
function measure(s,mode,a,b,c){if(s.trials.length>=40||![a,b,c].every(Number.isFinite))return null;let t;if(mode==='motion'&&[1,2,3,4].includes(a)&&[1,2,3].includes(b))t={mode,a,b,c:0,value:a*b,unit:'m',formula:'d = v × t'};else if(mode==='force'&&[1,2,4].includes(a)&&[2,4,8].includes(b))t={mode,a,b,c:0,value:b/a,unit:'m/s²',formula:'a = F / m'};else if(mode==='energy'&&[1,2,4].includes(a)&&[1,2,3].includes(b))t={mode,a,b,c:0,value:.5*a*b*b,unit:'J',formula:'KE = ½mv²'};else if(mode==='magnet'&&[1,2,3,4].includes(a)&&[-1,1].includes(b))t={mode,a,b,c:0,value:b/(a*a*a),unit:'relative',formula:'signed relative dipole-field model = ±1/r³'};else return null;s.trials.push(t);return t;}
return {size,dirs,start,footprint,armEdit,block,turn,testArm,obstacles,ahead,resetRobot,add,step,measure};
})();if(typeof module!=='undefined')module.exports=Young;
