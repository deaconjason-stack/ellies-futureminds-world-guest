'use strict';
(function(root){
const missions=[{start:[0,5,0],goal:[3,1],walls:[[0,2],[1,2],[2,4]]},{start:[0,5,0],goal:[5,0],walls:[[0,3],[1,3],[2,3],[3,1],[4,1]]},{start:[1,5,0],goal:[4,0],walls:[[1,4],[2,2],[3,2],[4,2],[5,4]]}];
const parts=['battery','left','right','sensor'],commands=['forward','left','right','sense'];
const empty=()=>({version:1,robot:{parts:[],program:[],mission:0},bridge:{deck:Array(6).fill(false),piers:Array(5).fill(false),material:'wood',load:2}});
function robot(r){const m=missions[r.mission];let [x,y,d]=m.start;const trace=[{x,y,d,event:'start'}];const result=(outcome)=>({outcome,trace});if(!parts.slice(0,3).every(p=>r.parts.includes(p)))return result('missing');if(r.program.includes('sense')&&!r.parts.includes('sensor'))return result('sensor');if(!r.program.length)return result('empty');const dirs=[[0,-1],[1,0],[0,1],[-1,0]];for(const cmd of r.program){const [dx,dy]=dirs[d],nx=x+dx,ny=y+dy;const blocked=nx<0||nx>5||ny<0||ny>5||m.walls.some(([a,b])=>a===nx&&b===ny);let event=cmd;if(cmd==='left')d=(d+3)%4;else if(cmd==='right')d=(d+1)%4;else if(cmd==='sense'&&blocked){d=(d+1)%4;event='detour';}else if(blocked){trace.push({x,y,d,event:'collision'});return result('collision');}else{x=nx;y=ny;}trace.push({x,y,d,event});if(x===m.goal[0]&&y===m.goal[1])return result('success');}return result('unfinished');}
// Ideal independent simply-supported spans. Unit cell = 1 m; uniformly distributed load (kN/m).
// Fictional section capacities are illustrative, not real construction guidance.
function bridge(b){const supports=[0,...b.piers.flatMap((v,i)=>v?[i+1]:[]),6];const spans=supports.slice(1).map((v,i)=>v-supports[i]);const maxSpan=Math.max(...spans),moment=b.load*maxSpan**2/8,capacity=b.material==='wood'?6:18;return {outcome:!b.deck.every(Boolean)?'gap':moment>capacity?'overload':'success',maxSpan,moment,capacity,spans};}
const api={missions,parts,commands,empty,robot,bridge};if(typeof module!=='undefined')module.exports=api;else root.Engineering=api;
})(globalThis);
