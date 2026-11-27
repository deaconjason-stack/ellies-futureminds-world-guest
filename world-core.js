'use strict';
(function(root){
const rooms=[
{id:'tech',name:'Technology Lab',x:-12,z:-13,w:9,d:8,color:'#398b9b',accent:'#f5cf71',url:'/ellies-futureminds-world-guest/lab/index.html',description:'Nine guided Linux and defensive computing trails. Try the guided guest trails.'},
{id:'hq',name:'Student Headquarters',x:12,z:-13,w:9,d:8,color:'#7969a7',accent:'#efd2ff',url:'/ellies-futureminds-world-guest/#about',description:'Learn about the Academy and planned student portfolios.'},
{id:'science',name:'Discovery Labs',x:-12,z:0,w:9,d:8,color:'#4e8d73',accent:'#cceca2',url:'/ellies-futureminds-world-guest/science/index.html',description:'Three interactive science workbenches. Try the simulated equipment.'},
{id:'robot',name:'Robotics Village',x:12,z:0,w:9,d:8,color:'#c58053',accent:'#ffe0a5',url:'/ellies-futureminds-world-guest/engineering/index.html#robotTitle',description:'Assemble and program robots in the guest workshop.'},
{id:'engineering',name:'Engineering Island',x:-12,z:13,w:9,d:8,color:'#a75d68',accent:'#ffd7c6',url:'/ellies-futureminds-world-guest/engineering/index.html#bridgeTitle',description:'Construct and test bridges in the guest workshop.'},
{id:'space',name:'Space & Innovation Center',x:12,z:13,w:9,d:8,color:'#5474ad',accent:'#b5d9ff',url:'/ellies-futureminds-world-guest/space/index.html',description:'Explore gravity, rockets, lunar habitats and AI patterns in Mission Control.'},
{id:'math',name:'Mathematics City',x:0,z:-18,w:7,d:6,color:'#397f89',accent:'#f2d187',url:'/ellies-futureminds-world-guest/math/index.html',description:'Design a city, balance energy and solve geometry and algebra challenges.'}];
const furniture=[{x:-3,z:-2,w:2.2,d:1.4},{x:3,z:-2,w:2.2,d:1.4},{x:-3,z:2,w:2.2,d:1.4},{x:3,z:2,w:2.2,d:1.4}];
const trees=[];for(const x of [-21,-5,5,21])for(const z of [-20,-7,6,19])trees.push({x,z,w:.9,d:.9});
function start(){return {x:0,z:19,yaw:0,room:null,avatar:0};}
function blocked(s,x,z){const limit=s.room?5.6:23; const zLimit=s.room?4.6:23;if(Math.abs(x)>limit||Math.abs(z)>zLimit)return true;const ellie=s.room?{x:0,z:-2.8,w:1.4,d:.9}:{x:1.4,z:15.5,w:1.4,d:.9};return (s.room?[...furniture,ellie]:[...rooms,...trees,ellie]).some(b=>Math.abs(x-b.x)<b.w/2+.35&&Math.abs(z-b.z)<b.d/2+.35);}
function move(s,forward,side,turn,dt){if(![forward,side,turn,dt].every(Number.isFinite))return;dt=Math.max(0,Math.min(.05,dt));s.yaw=(s.yaw+Math.max(-1,Math.min(1,turn))*2.1*dt)%(2*Math.PI);const n=Math.max(1,Math.hypot(forward,side)),f=forward/n*5*dt,r=side/n*5*dt;const dx=Math.sin(s.yaw)*f+Math.cos(s.yaw)*r,dz=-Math.cos(s.yaw)*f+Math.sin(s.yaw)*r;if(!blocked(s,s.x+dx,s.z))s.x+=dx;if(!blocked(s,s.x,s.z+dz))s.z+=dz;}
function nearby(s){if(s.room)return Math.abs(s.x)<1.8&&s.z>3.0?{id:'exit',name:'Return to campus'}:null;return rooms.find(b=>Math.abs(s.x-b.x)<1.85&&s.z>b.z+b.d/2+.3&&s.z<b.z+b.d/2+2.6)||null;}
function interact(s){const b=nearby(s);if(!b)return false;if(b.id==='exit'){const old=rooms.find(r=>r.id===s.room);s.room=null;s.x=old.x;s.z=old.z+old.d/2+1.2;s.yaw=Math.PI;}else{s.room=b.id;s.x=0;s.z=3.6;s.yaw=0;}return true;}
function reset(s){const avatar=s.avatar;Object.assign(s,start(),{avatar});}
const api={rooms,furniture,trees,start,blocked,move,nearby,interact,reset};if(typeof module!=='undefined')module.exports=api;else root.WorldCore=api;
})(typeof globalThis!=='undefined'?globalThis:this);
