'use strict';
const ExchangeUI=(()=>{
 function receive(){const raw=location.hash.slice(1);if(!raw.startsWith('design='))return null;history.replaceState(null,'',location.pathname);try{return Exchange.decode(raw.slice(7))}catch{const p=document.createElement('p');p.setAttribute('role','alert');p.textContent='Invalid invention transfer / Transferencia inválida.';document.querySelector('main').prepend(p);return null}}
 function link(parent,kind,payload,lang){parent.querySelector('[data-exchange]')?.remove();try{const a=document.createElement('a');a.className='action';a.dataset.exchange='true';a.textContent=lang==='es'?'Enviar al intercambio (solo este diseño)':'Send to invention exchange (this design only)';a.href='exchange.html#design='+Exchange.encode(kind,payload);parent.append(a)}catch{}}
 return {receive,link};
})();
