'use strict';
// Bounded tabletop construction: identical model for WebGL and text controls.
const Classroom=(()=>{
 const bi=(en,es)=>({en,es}), configs={
 reading:{title:bi('Storybook Village · story board','Aldea de cuentos · tablero'),parts:[['seed','Seed','Semilla','#ad8255'],['pot','Pot','Maceta','#a05d40'],['sprout','Sprout','Brote','#4d9654']],goal:bi('Arrange seed, pot, sprout from left to right.','Ordena semilla, maceta, brote de izquierda a derecha.')},
 language:{title:bi('Language World · word board','Mundo de idiomas · tablero'),parts:[['hola','Hola','Hola','#527ba4'],['porfavor','Por favor','Por favor','#d6a95d'],['gracias','Gracias','Gracias','#579780']],goal:bi('Arrange the greeting, polite request and thanks.','Ordena el saludo, la petición cortés y el agradecimiento.')},
 arts:{title:bi('Creative Arts · sculpture studio','Artes creativas · escultura'),parts:[['base','Base','Base','#d7a43a'],['beam','Beam','Viga','#397bb7'],['cap','Cap','Remate','#ac607a']],goal:bi('Build a sculpture: base, beam, cap. Try turning each piece.','Construye una escultura: base, viga, remate. Gira cada pieza.')},
 health:{title:bi('Health & Wellness · routine board','Salud y bienestar · tablero'),parts:[['water','Water','Agua','#5aa8d4'],['soap','Soap','Jabón','#e2b85a'],['towel','Towel','Toalla','#79ad8b']],goal:bi('Arrange water, soap, and towel. In real handwashing: wet, soap, scrub for 20 seconds, rinse, dry.','Ordena agua, jabón y toalla. En el lavado real: moja, enjabona, frota 20 segundos, enjuaga y seca.')}
 };
 const valid=r=>Object.prototype.hasOwnProperty.call(configs,r);
 function start(room){if(!valid(room))throw Error('Unknown room');return {room,held:null,version:0,parts:configs[room].parts.map(([id,en,es,color],i)=>({id,en,es,color,x:2-i,z:0,angle:90,locked:false}))};}
 function piece(s,id){return s.parts.find(p=>p.id===id);}
 function act(s,action,id){const p=piece(s,id);if(action==='pick'){if(!p||s.held||p.locked)return false;s.held=id;}
 else {const h=piece(s,s.held);if(!h)return false;const steps={left:[-1,0],right:[1,0],forward:[0,1],back:[0,-1]};if(steps[action]){const [dx,dz]=steps[action],x=h.x+dx,z=h.z+dz;if(x<0||x>2||z<0||z>2||s.parts.some(q=>q!==h&&q.x===x&&q.z===z))return false;h.x=x;h.z=z;}else if(action==='rotate'){h.angle=(h.angle+90)%360;}else if(action==='drop'){s.held=null;}else if(action==='snap'){if(h.x!==s.parts.indexOf(h)||h.z!==2||h.angle!==0)return false;h.locked=true;s.held=null;}else return false;}
 s.version++;return true;}
 function complete(s){return s.parts.every(p=>p.locked);}
 return {configs,valid,start,act,complete};
})();if(typeof module!=='undefined')module.exports=Classroom;
