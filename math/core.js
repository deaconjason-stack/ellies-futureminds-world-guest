'use strict';
(function(root){
const tiles={empty:{cost:0,supply:0,demand:0},house:{cost:2,supply:0,demand:2},school:{cost:4,supply:0,demand:3},park:{cost:1,supply:0,demand:0},solar:{cost:3,supply:4,demand:0},wind:{cost:4,supply:6,demand:0}};
const empty=()=>({version:1,city:Array(16).fill('empty'),energy:{panels:2,sun:4,homes:2},geometry:{width:4,length:6,height:3},algebra:{problem:0,answer:0}});
function city(c){let cost=0,supply=0,demand=0;const counts=Object.fromEntries(Object.keys(tiles).map(k=>[k,0]));for(const t of c){const v=tiles[t];cost+=v.cost;supply+=v.supply;demand+=v.demand;counts[t]++}return {cost,supply,demand,counts,pass:cost<=24&&supply>=demand&&counts.house>=2&&counts.school>=1&&counts.park>=1};}
function energy(e){const supply=e.panels*e.sun*.4,demand=e.homes*3;return {supply,demand,balance:supply-demand,pass:supply+1e-9>=demand};}
function geometry(g){return {area:g.width*g.length,perimeter:2*(g.width+g.length),volume:g.width*g.length*g.height,surface:2*(g.width*g.length+g.width*g.height+g.length*g.height)};}
const puzzles=[{a:3,b:2,c:17,solution:5},{a:4,b:5,c:33,solution:7},{a:2,b:6,c:30,solution:12}];
function algebra(a){const p=puzzles[a.problem],left=p.a*a.answer+p.b;return {...p,left,pass:left===p.c};}
const api={tiles,empty,city,energy,geometry,puzzles,algebra};if(typeof module!=='undefined')module.exports=api;else root.MathLab=api;
})(typeof globalThis!=='undefined'?globalThis:this);
