'use strict';
(function(root){
const bodies={mercury:[3.7,0.39,'Mercury','Mercurio'],venus:[8.87,0.72,'Venus','Venus'],earth:[9.81,1,'Earth','Tierra'],moon:[1.62,null,'Moon','Luna'],mars:[3.71,1.52,'Mars','Marte'],jupiter:[24.79,5.2,'Jupiter','Júpiter'],saturn:[10.44,9.58,'Saturn','Saturno'],uranus:[8.69,19.2,'Uranus','Urano'],neptune:[11.15,30.1,'Neptune','Neptuno']};
const modules={power:[3,'Power','Energía'],air:[3,'Air recycling','Reciclaje de aire'],water:[2,'Water recycling','Reciclaje de agua'],shelter:[4,'Shelter','Refugio'],garden:[3,'Garden','Huerto']};
const training=[[1,1],[2,1],[8,8],[9,7]],samples=[[2,2],[8,7],[5,4]];
const empty=()=>({version:1,gravity:{body:'moon',mass:30},rocket:{mass:4,thrust:60,burn:5},habitat:[],ai:{labels:['rock','rock','plant','plant'],sample:0}});
function gravity(g){return {acceleration:bodies[g.body][0],weight:g.mass*bodies[g.body][0]};}
function rocket(r){const acceleration=r.thrust/r.mass-9.81; if(acceleration<=0)return {lift:false,acceleration,height:0,speed:0,peak:0};const speed=acceleration*r.burn,height=.5*acceleration*r.burn**2;return {lift:true,acceleration,height,speed,peak:height+speed**2/(2*9.81)};}
function habitat(h){const cost=h.reduce((n,k)=>n+modules[k][0],0),missing=['power','air','water','shelter'].filter(k=>!h.includes(k));return {cost,missing,pass:cost<=12&&!missing.length};}
function classify(a){const sample=samples[a.sample],distances=training.map(([x,y],i)=>({i,d:(x-sample[0])**2+(y-sample[1])**2})).sort((a,b)=>a.d-b.d||a.i-b.i);return {label:a.labels[distances[0].i],neighbor:distances[0].i,tie:distances[0].d===distances[1].d};}
const api={bodies,modules,training,samples,empty,gravity,rocket,habitat,classify};if(typeof module!=='undefined')module.exports=api;else root.SpaceLab=api;
})(typeof globalThis!=='undefined'?globalThis:this);
