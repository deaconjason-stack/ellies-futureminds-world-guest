'use strict';
// Only nonidentifying interface preferences. No accounts, work or progress here.
const FMPreferences=(()=>{const key='fm-interface-v1';let p={language:'en',motion:'system',quality:'balanced'};function get(){return {...p}}function set(k,v){if(!({language:['en','es'],motion:['system','still'],quality:['balanced','low']}[k]||[]).includes(v))return;p={...p,[k]:v};apply();document.dispatchEvent(new CustomEvent('fm-preferences',{detail:get()}))}function apply(){document.documentElement.classList.toggle('fm-still',p.motion==='still');}apply();return {get,set}})();
