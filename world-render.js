'use strict';
(function(root){
function rgb(hex){return [1,3,5].map(i=>parseInt(hex.slice(i,i+2),16)/255);}
function mesh(room,stage=0,assembly=null,invention=null){const v=[];function quad(a,b,c,d,col,shade=1){const color=rgb(col).map(x=>x*shade);for(const p of [a,b,c,a,c,d])v.push(...p,...color);}
function box(x,y,z,w,h,d,col){const a=x-w/2,b=x+w/2,c=z-d/2,e=z+d/2,t=y+h;quad([a,y,e],[b,y,e],[b,t,e],[a,t,e],col,.96);quad([b,y,c],[a,y,c],[a,t,c],[b,t,c],col,.72);quad([a,y,c],[a,y,e],[a,t,e],[a,t,c],col,.82);quad([b,y,e],[b,y,c],[b,t,c],[b,t,e],col,.65);quad([a,t,e],[b,t,e],[b,t,c],[a,t,c],col,1);quad([a,y,c],[b,y,c],[b,y,e],[a,y,e],col,.6);}
function ground(x,z,w,d,color,y=0){quad([x-w/2,y,z+d/2],[x+w/2,y,z+d/2],[x+w/2,y,z-d/2],[x-w/2,y,z-d/2],color);}
function tree(x,z){box(x,0,z,.65,2.5,.65,'#886b4c');box(x,1.8,z,2.1,1.7,2.1,'#46875a');box(x,3.2,z,1.5,1.15,1.5,'#70a86a');}
function building(b){box(b.x,0,b.z,b.w,4.2,b.d,b.color);box(b.x,4.2,b.z,b.w+.6,.3,b.d+.6,b.accent);const f=b.z+b.d/2;box(b.x,.015,f+.04,1.8,2.45,.12,'#203b4a');box(b.x,2.55,f+.14,3.2,.45,.22,b.accent);for(const x of [b.x-2.7,b.x+2.7]){box(x,1.6,f+.07,1.7,1.45,.16,'#bfebf0');box(x,2.28,f+.17,1.8,.11,.07,'#e8f4e9');box(x,1.55,f+.17,1.8,.10,.07,'#e8f4e9');box(x,1.62,f+.19,.09,1.4,.05,'#e8f4e9');}box(b.x,0,f+.7,3,.12,1.3,'#d2cbb8');}
if(!room){ground(0,0,70,54,'#8cb77d');ground(0,0,5,52,'#e3d2aa',.015);for(const z of [-8,5,18])ground(0,z,65,2.7,'#e3d2aa',.02);ground(0,19,7,7,'#d7c7a4',.03);for(const b of WorldCore.rooms)building(b);for(const t of WorldCore.trees)tree(t.x,t.z);for(const z of [-19,-6,7,20])for(const x of [-3.4,3.4]){box(x,0,z,.13,2.7,.13,'#385e58');box(x,2.6,z,.5,.25,.5,'#fff1ba');}for(const x of [-33.8,33.8])box(x,0,0,.35,.65,52,'#658e65');for(const z of [-25.8,25.8])box(0,0,z,68,.65,.35,'#658e65');}
else{const b=WorldCore.rooms.find(x=>x.id===room);ground(0,0,12,10,'#d9e3dd');box(0,0,-5,12,3.5,.18,b.color);box(-6,0,0,.18,3.5,10,b.color);box(6,0,0,.18,3.5,10,b.color);box(-3.5,0,5,5,3.5,.18,b.color);box(3.5,0,5,5,3.5,.18,b.color);box(0,2.65,5,2,.85,.18,b.accent);box(0,1.15,-4.83,6,1.8,.16,'#244857');box(0,2.6,-4.7,5.5,.12,.05,b.accent);for(const f of WorldCore.furniture){box(f.x,.68,f.z,f.w,.17,f.d,'#a98561');for(const dx of [-.86,.86])for(const dz of [-.48,.48])box(f.x+dx,0,f.z+dz,.15,.68,.15,'#65726c');if(room==='tech'||room==='hq'){box(f.x,.85,f.z-.15,.12,.27,.12,'#324a53');box(f.x,1.12,f.z-.25,1.15,.65,.14,'#263c4b');box(f.x,1.18,f.z-.16,.95,.46,.04,'#8ddac9');}else if(room==='science'){box(f.x,.85,f.z,.75,.08,.65,'#d9edf1');if(f.x<0){box(f.x,.93,f.z,.6,.46,.55,'#7abac8');box(f.x,.93,f.z,.28,.2,.25,'#d6ad66');}else{box(f.x,.93,f.z,.55,.16,.35,'#d6ad66');box(f.x+.3,.85,f.z,.08,.9,.08,'#647a85');box(f.x,.1+1.6,f.z,.65,.07,.07,'#647a85');}}else{box(f.x,.85,f.z,.75,.22,.65,b.accent);box(f.x,1.07,f.z,.28,.45,.28,b.color);}}}
if(room&&WorldCore.equipment[room]&&!assembly){
 box(0,0,-.2,1.8,.85,1.2,'#826c55');
 if(room==='reading'){box(0,.85,-.2,1.25,.11,.82,'#734e91');if(stage===1||stage===2){box(-.32,.97,-.2,.61,.08,.72,'#fff1cf');box(.32,.97,-.2,.61,.08,.72,'#fff1cf');for(let i=0;i<4;i++)box(.31,1.06,-.44+i*.14,.42,.015,.025,stage===2?'#518b5b':'#826c55');}else box(0,.96,-.2,1.1,.08,.7,'#d4b18d');}
 if(room==='language'){box(0,.85,-.2,1.2,1.0,.22,'#264451');box(0,.98,-.07,.94,.7,.05,['#b9e2ed','#e7cc7e','#b6e2a4','#f1bfbb'][stage]);for(let i=0;i<stage;i++)box(-.36+i*.35,1.15,-.03,.18,.32,.04,'#34556a');}
 if(room==='arts'){for(let i=0;i<2;i++)box(-.6+i*.4,.85,-.2,.27,.35,.27,i===0?'#f4cf42':'#3276c3');box(.42,.85,-.2,.55,.09,.55,'#f0e4c7');if(stage)box(.42,.95,-.2,.42,.05,.42,['#f0e4c7','#f4cf42','#80a0b3','#4d9654'][stage]);}
 if(room==='health'){box(0,.85,-.2,1.45,.15,.95,'#d3e4e3');box(0,1.0,-.2,.78,.06,.58,stage===0?'#9aadb0':stage===1?'#68b5d5':stage===2?'#f6f6f3':'#d3e4e3');box(0,1.0,-.55,.1,.5,.1,'#718a91');box(0,1.43,-.38,.1,.1,.35,'#718a91');box(.56,1,-.45,.24,.35,.22,'#6fbb90');}
 }
 if(room&&WorldCore.equipment[room]){
 const back=-4.65;
 if(room==='reading'){for(const x of [-4.8,4.8]){box(x,0,back,.9,2.8,.5,'#9a6f4f');for(let y=.4;y<2.7;y+=.65){box(x,y,back,1.2,.09,.6,'#e4c797');for(let j=0;j<4;j++)box(x-.43+j*.27,y+.1,back,.18,.43,.36,['#7a5a9b','#dc9b57','#42936c','#4a83ae'][j]);}}ground(0,2,4,2.5,'#b6a7cf',.02);}
 if(room==='language'){for(let i=0;i<5;i++)box(-2.1+i*1.05,1.5,-4.61,.78,1,.08,['#dbc077','#95bdca','#b8d59d','#ca9fc3','#dfaa8e'][i]);}
 if(room==='arts'){for(const x of [-4.8,4.8]){box(x,0,back,.16,2.5,.18,'#a58155');box(x,1.05,back+.2,1.25,1.25,.12,'#fff5d8');for(let i=0;i<4;i++)box(x-.42+i*.28,1.5,back+.28,.22,.45,.04,['#da647d','#eac35f','#4b8cbb','#78ad85'][i]);}}
 if(room==='health'){for(const x of [-4.8,4.8]){box(x,0,back,1.2,1,.5,'#b8d8d0');box(x,1.55,back,1.2,.75,.16,'#d8eeed');box(x,1.9,back+.1,.68,.12,.04,'#47967e');}}
 }
 if(assembly){
 box(0,0,.12,3.4,1.0,2.65,'#826c55');box(0,1.0,.12,3.35,.10,2.6,'#c9b28e');
 const pos=(x,z)=>[(x-1)*.94,1.06-z*.94];
 for(let z=0;z<3;z++)for(let x=0;x<3;x++){const [a,b]=pos(x,z);box(a,1.1,b,.85,.025,.85,z===2?'#75ad8c':'#ece2ce');}
 for(const q of assembly.parts){const [x,z]=pos(q.x,q.z),y=1.14+(assembly.held===q.id?.24:0);const start=v.length;
 box(x,y,z,.55,.22,.33,q.color);box(x+.18,y+.22,z-.06,.16,.12,.18,'#fdf1c8');if(q.locked)box(x,y+.025,z,.68,.045,.48,'#367b56');
 const a=q.angle*Math.PI/180;for(let i=start;i<v.length;i+=6){const dx=v[i]-x,dz=v[i+2]-z;v[i]=x+dx*Math.cos(a)-dz*Math.sin(a);v[i+2]=z+dx*Math.sin(a)+dz*Math.cos(a);}
 }
 }
 if(invention&&invention.tab!=='young'&&invention.tab!=='energy'&&invention.tab!=='city'){
 const pos=(x,z)=>[(x-2)*.58,1.65-z*.58];
 box(0,0,.5,3.15,.91,3.15,'#826c55');box(0,.91,.5,3.15,.1,3.15,'#cfb899');
 for(let z=0;z<5;z++)for(let x=0;x<5;x++){const [a,b]=pos(x,z);box(a,1.01,b,.54,.025,.54,invention.tab==='robot'&&x===2&&z===1?'#ba675b':'#d8e6dc');}
 if(invention.tab==='build'){for(const p of invention.parts){const t=Invention.types[p.type],cells=Invention.cells(p);for(const [x,z,y] of cells){const [a,b]=pos(x,z),h=1.05+y*.37;box(a,h,b,.54,.35,.54,t.color);box(a,h+.35,b,.2,.025,.2,'#f3e6b8');}}}
 if(invention.tab==='robot'){const r=invention.robot,[x,z]=pos(r.x,r.z);if(r.parts.includes('chassis'))box(x,1.05,z,.48,.22,.38,'#5995bd');if(r.parts.includes('motor'))for(const dx of [-.22,.22])box(x+dx,1.02,z,.14,.19,.48,'#35434c');if(r.parts.includes('battery'))box(x,1.27,z,.25,.15,.24,'#d5b85b');if(r.parts.includes('sensor'))box(x,1.44,z,.12,.25,.12,'#71bca2');const [dx,dz]=[[1,0],[0,-1],[-1,0],[0,1]][r.heading];box(x+dx*.18,1.45,z+dz*.18,.12,.12,.12,'#fff2c6');}
 if(invention.tab==='science'){const t=invention.trials.at(-1);box(-.9,1.05,.6,.52,.42,.36,'#4c7094');box(.9,1.05,.6,.5,.3,.36,'#d2a65e');box(0,1.05,-.5,.65,.38,.36,t?.closed?'#6db881':'#8b999c');for(const x of [-.9,.9])box(x,1.05,0,.07,.07,1.15,'#b65f50');box(0,1.05,-.55,1.8,.07,.07,'#b65f50');if(t){const h=Math.min(.65,t.currentMa/150);box(0,1.05,.75,.22,Math.max(.015,h),.22,'#3a827c');}}
 }
 if(invention?.young){
 const q=invention.young,pos=(x,z)=>[(x-3.5)*.40,1.65-z*.40];
 box(0,0,.25,3.4,.88,3.4,'#826c55');box(0,.88,.25,3.4,.12,3.4,'#cfb899');
 for(let z=0;z<8;z++)for(let x=0;x<8;x++){const [a,b]=pos(x,z);const blocked=q.tab==='arm'?q.arm.blocks.some(o=>o.x===x&&o.z===z):q.tab==='robot'&&Young.obstacles.some(o=>o[0]===x&&o[1]===z);box(a,1,b,.38,.025,.38,blocked?'#ba675b':'#d8e6dc');}
 if(q.tab==='arm'){const a=q.arm,[x,z]=pos(a.x,a.z);box(x,1.03,z,.36,.23,.36,'#426d8a');box(x,1.26,z,.18,.15,.18,'#c8a15b');if(a.attached){const fp=Young.footprint(a);for(const [i,c] of fp.entries()){const [u,w]=pos(...c);box(u,1.40,w,.40,.12,.23,a.angle%2?'#d49d49':'#d4b24e');if(i===fp.length-1&&a.load)box(u,1.52,w,.23,.24,.23,'#6eac80');}}}
 if(q.tab==='robot'){const r=q.robot,[x,z]=pos(r.x,r.z);box(x,1.04,z,.35,.21,.29,'#5892b7');for(const dx of [-.15,.15])box(x+dx,1.03,z,.10,.18,.34,'#35434c');if(r.sensor)box(x,1.27,z,.13,.20,.13,'#76bca0');const [dx,dz]=Young.dirs[r.heading];box(x+dx*.15,1.28,z-dz*.15,.09,.1,.09,'#fff2c6');}
 if(q.tab==='science'){const t=q.last;box(-.85,1.05,.6,.5,.35,.48,'#567da0');box(.85,1.05,.6,.5,.35,.48,'#d2a65e');if(t){const h=Math.min(.95,Math.abs(t.value)/12);box(0,1.06,.6,.25,Math.max(.02,h),.25,t.value<0?'#b16a78':'#3a827c');if(t.mode==='magnet'){box(-.6,1.05,-.5,.45,.25,.35,'#b96366');box(.6,1.05,-.5,.45,.25,.35,'#547cba');}else{box(0,1.04,-.5,2.5,.08,.33,'#a1b3b5');box(Math.min(1,t.value/12),1.14,-.5,.32,.25,.30,'#6193bd');}}}
 }
 if(invention?.energy){
 const {design:d,result:r}=invention.energy;
 box(0,0,.25,3.7,.88,3.45,'#826c55');box(0,.88,.25,3.7,.12,3.45,'#cfb899');
 for(let i=0;i<d.solar;i++){const x=-1.35+(i%3)*.48,z=1.2-Math.floor(i/3)*.7;box(x,1.03,z,.08,.30,.08,'#697b80');box(x,1.33,z,.43,.06,.55,'#274e7f');for(let j=0;j<3;j++)box(x-.13+j*.13,1.395,z,.018,.012,.52,'#93baca');}
 for(let i=0;i<d.wind;i++){const x=.3+(i%3)*.54,z=-.25-Math.floor(i/3)*.65;box(x,1.02,z,.07,.95,.07,'#d4dce2');box(x,1.96,z,.18,.16,.13,'#91adb4');for(let j=0;j<3;j++){const a=j*Math.PI*2/3;const start=v.length;box(x,2.04,z+.08,.065,.36,.05,'#eef4ed');for(let k=start;k<v.length;k+=6){const dx=v[k]-x,dy=v[k+1]-2.04;v[k]=x+dx*Math.cos(a)-dy*Math.sin(a);v[k+1]=2.04+dx*Math.sin(a)+dy*Math.cos(a);}}}
 for(let i=0;i<d.battery;i++){const x=.4+(i%3)*.48,z=1.2-Math.floor(i/3)*.5;box(x,1.02,z,.39,.30,.35,'#4d927d');box(x,1.32,z,.16,.05,.15,'#d4e9d6');}
 box(-1.25,1.02,-.8,.5,.52,.45,'#547d92');box(-1.25,1.55,-.8,.56,.12,.51,'#d6e1df');box(-.65,1.03,-.8,.23,Math.max(.025,r.reliability/100*.75),.23,r.pass?'#3f9f74':'#dcaa53');
 }
 if(invention?.city){
 const {design:d,result:r}=invention.city;
 box(0,0,.25,3.9,.83,3.6,'#826c55');box(0,.83,.25,3.9,.12,3.6,'#a2b995');
 for(let i=0;i<d.tiles.length;i++){const t=d.tiles[i],x=(i%7-3)*.52,z=1.45-Math.floor(i/7)*.52,connected=r.connected.includes(i);
 box(x,.95,z,.50,.025,.50,t==='road'||t==='depot'?(r.route.path.includes(i)?'#d7b96c':'#778b91'):connected?'#b5c8ac':'#ccd0bb');
 if(t==='home'||t==='school'){box(x,.98,z,.38,t==='school'?.52:.32,.38,t==='school'?'#749ac0':'#e1bd8e');box(x,t==='school'?1.50:1.30,z,.41,.09,.41,'#657e83');}
 if(t==='water'){box(x,.98,z,.30,.42,.30,'#59a9cb');box(x,1.4,z,.35,.10,.35,'#d5e7ea');}
 if(t==='farm'){for(let j=0;j<3;j++){box(x-.13+j*.13,.98,z,.11,.045,.39,'#927350');box(x-.13+j*.13,1.025,z,.09,.12,.32,'#4d9459');}}if(t==='recycle'){box(x,.98,z,.38,.32,.36,'#508f77');for(let j=0;j<3;j++)box(x-.12+j*.12,1.30,z,.10,.06,.31,['#6da4c5','#e4ba65','#92b982'][j]);}if(t==='park'){box(x,.98,z,.09,.22,.09,'#7c6852');box(x,1.2,z,.32,.28,.32,'#548858');}
 if(t==='solar'){box(x,.98,z,.08,.20,.08,'#607980');box(x,1.18,z,.41,.045,.36,'#254e80');}
 if(t==='wind'){box(x,.98,z,.06,.66,.06,'#e7eee8');box(x,1.64,z,.33,.065,.08,'#f4f5f0');box(x,1.49,z,.065,.34,.08,'#f4f5f0');}
 if(t==='battery')box(x,.98,z,.34,.25,.32,'#478b76');
 if(t==='depot'){box(x,1.01,z,.36,.21,.30,'#c89249');box(x,1.22,z,.27,.07,.26,'#d5e8e8');}
 if(t!=='empty'&&!connected)box(x-.17,.99,z+.17,.10,.10,.10,'#c0804e');if(!invention.city.motion&&invention.city.tripIndex>=0&&r.route.path[invention.city.tripIndex]===i){box(x,1.00,z,.33,.18,.23,'#e7ac46');box(x,1.18,z,.24,.11,.19,'#b8dbe8');for(const dx of [-.11,.11])box(x+dx,.98,z,.08,.10,.27,'#34444b');if(invention.city.vehicle?.code?.startsWith('1-'))box(x,1.29,z,.075,.10,.075,'#71bd91');}
 }
 }
 if(invention?.city?.motion){const m=invention.city.motion,x=(m.x-3)*.52,z=1.45-m.z*.52;box(x,1,z,.33,.18,.23,'#e7ac46');box(x,1.18,z,.24,.11,.19,'#b8dbe8');for(const dx of [-.11,.11])box(x+dx,.98,z,.08,.10,.27,'#34444b');if(invention.city.vehicle?.code?.startsWith('1-'))box(x,1.29,z,.075,.10,.075,'#71bd91');}
 if(invention?.interior){
 const t=invention.interior.type;
 box(0,0,0,2.4,.75,1.5,'#a38d70');box(0,.75,0,2.5,.10,1.6,'#d8c7aa');
 if(t==='home'){box(0,.85,0,1.8,.38,.8,'#8bb1c5');box(0,1.23,-.35,1.8,.36,.18,'#7398b0');}
 if(t==='school'){for(let j=0;j<3;j++){box(-.7+j*.7,.85,0,.54,.08,.55,'#eee5c6');box(-.7+j*.7,.93,-.1,.46,.05,.30,'#5d8cb1');}}
 if(t==='farm'||t==='park'){for(let j=0;j<3;j++){box(-.8+j*.8,.85,0,.66,.18,1.05,'#8b6c49');for(let k=0;k<3;k++)box(-.8+j*.8,1.03,-.33+k*.33,.25,.25,.24,t==='farm'?'#6cab59':'#4b946b');}box(-1.0,1.02,.59,2,.05,.05,'#75bad1');}
 if(t==='recycle'){for(let j=0;j<3;j++){box(-.8+j*.8,.85,0,.65,.63,.75,['#548fb4','#d8b55b','#5b9973'][j]);box(-.8+j*.8,1.48,0,.67,.08,.79,'#cddad3');}}
 if(t==='water'){box(-.65,.85,0,.8,.95,.75,'#5fa6ca');box(.65,.85,0,.55,.40,.58,'#6c8790');box(0,1.14,0,1.2,.08,.08,'#85c5da');}
 if(t==='solar'){box(0,.85,0,1.95,.13,1.1,'#285481');for(let j=0;j<6;j++)box(-.8+j*.32,.98,0,.025,.02,1.05,'#afcdd9');}
 if(t==='wind'){box(0,.85,0,.10,.85,.10,'#b7c8cd');box(0,1.70,0,.9,.10,.12,'#edf0e7');box(0,1.30,0,.10,.9,.12,'#edf0e7');}
 if(t==='battery'){for(let j=0;j<3;j++){box(-.7+j*.7,.85,0,.55,.55,.65,'#4d967c');box(-.7+j*.7,1.4,0,.19,.06,.19,'#e2efd8');}}
 if(t==='depot'){box(0,.85,0,1.7,.28,.9,'#d9b361');box(0,1.13,0,.95,.45,.82,'#7c9eae');for(const x of [-.57,.57])box(x,.85,0,.26,.25,1,'#37454d');}
 }
 return new Float32Array(v);}
function create(canvas){const gl=canvas.getContext('webgl',{alpha:false,antialias:true,preserveDrawingBuffer:false});if(!gl)throw Error('WebGL unavailable');function shader(type,source){const s=gl.createShader(type);gl.shaderSource(s,source);gl.compileShader(s);if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(s));return s;}
const vs=shader(gl.VERTEX_SHADER,`attribute vec3 pos;attribute vec3 color;uniform vec3 eye;uniform vec2 heading;uniform float aspect;varying vec3 col;varying float dist;void main(){vec3 q=pos-eye;float x=q.x*heading.y+q.z*heading.x;float d=q.x*heading.x-q.z*heading.y;float y=q.y*0.985+d*0.174;float z=d*0.985-q.y*0.174;gl_Position=vec4(x*1.37/aspect,y*1.37,z*1.002-0.20,z);col=color;dist=z;}`);
const fs=shader(gl.FRAGMENT_SHADER,`precision mediump float;varying vec3 col;varying float dist;void main(){float fog=clamp((dist-28.0)/55.0,0.0,0.65);gl_FragColor=vec4(mix(col,vec3(0.72,0.86,0.91),fog),1.0);}`);const p=gl.createProgram();gl.attachShader(p,vs);gl.attachShader(p,fs);gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(p));gl.useProgram(p);const buffer=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,buffer);for(const [name,offset] of [['pos',0],['color',12]]){const loc=gl.getAttribLocation(p,name);gl.enableVertexAttribArray(loc);gl.vertexAttribPointer(loc,3,gl.FLOAT,false,24,offset);}const eye=gl.getUniformLocation(p,'eye'),heading=gl.getUniformLocation(p,'heading'),aspect=gl.getUniformLocation(p,'aspect');gl.enable(gl.DEPTH_TEST);let current='unset',count=0,characterCount=0,characterTime=-Infinity,characterRoom='unset',characterExpression='',characterReduced=null;const characterBuffer=gl.createBuffer();function bind(buf){gl.bindBuffer(gl.ARRAY_BUFFER,buf);for(const [name,offset] of [['pos',0],['color',12]])gl.vertexAttribPointer(gl.getAttribLocation(p,name),3,gl.FLOAT,false,24,offset);}
return {draw(s,now=0,expression='point',reduced=false){bind(buffer);const meshKey=String(s.room)+':'+s.equipmentStage+':'+(s.assembly?JSON.stringify(s.assembly):'')+':'+(s.invention?JSON.stringify(s.invention):'');if(current!==meshKey){current=meshKey;const data=mesh(s.room,s.equipmentStage,s.assembly,s.invention);gl.bufferData(gl.ARRAY_BUFFER,data,gl.STATIC_DRAW);count=data.length/6;}const low=window.FMQuality==='low',scale=Math.min(window.devicePixelRatio||1,low?0.75:1.5),w=Math.max(1,Math.min(low?720:1400,Math.round(canvas.clientWidth*scale))),h=Math.max(1,Math.min(low?480:900,Math.round(canvas.clientHeight*scale)));if(canvas.width!==w||canvas.height!==h){canvas.width=w;canvas.height=h;}gl.viewport(0,0,w,h);gl.clearColor(.72,.86,.91,1);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);gl.uniform3f(eye,s.x,s.assembly||(s.invention&&s.invention.tab!=='interior')?2.65:1.65,s.z);gl.uniform2f(heading,Math.sin(s.yaw),Math.cos(s.yaw));gl.uniform1f(aspect,w/h);gl.drawArrays(gl.TRIANGLES,0,count);if(typeof EllieCharacter!=='undefined'){bind(characterBuffer);if(characterRoom!==s.room||characterExpression!==expression||characterReduced!==reduced||(!reduced&&now-characterTime>=100)){const data=EllieCharacter.mesh(s.room,now/1000,expression,reduced);gl.bufferData(gl.ARRAY_BUFFER,data,gl.DYNAMIC_DRAW);characterCount=data.length/6;characterTime=now;characterRoom=s.room;characterExpression=expression;characterReduced=reduced;}gl.drawArrays(gl.TRIANGLES,0,characterCount);}}};}
const api={mesh,create};if(typeof module!=='undefined')module.exports=api;else root.WorldRender=api;
})(typeof globalThis!=='undefined'?globalThis:this);
