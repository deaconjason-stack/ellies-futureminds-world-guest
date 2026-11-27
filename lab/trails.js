(async()=>{let initial;try{await FM.student();initial=await FM.api("state");await FMOutbox.init()}catch(e){document.getElementById("saveStatus").textContent="Guest activity unavailable: "+e.message;return}

const $=i=>document.getElementById(i),esc=s=>s.replace(/[&<>]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;"}[c]));
const L=[
{t:"Meet the terminal",e:"🐾",s:[
["Hi, I’m Ellie! This dark box is the terminal, where you talk to a computer with words. Let’s ask where we are: type pwd and press Enter.","pwd",/^pwd$/],
["That’s your home folder! Now look around with ls.","ls",/^ls\b/],
["I see a folder called Documents. Step inside with cd Documents","cd Documents",/^cd \S*Documents\/?$/],
["Look around again with ls. What’s inside?","ls",/^ls\b/],
["Time to head back. cd .. means “go up one folder”.","cd ..",/^cd \.\.\/?$/]]},
{t:"Files & folders",e:"🌱",s:[
["Let’s plant a garden! Make a folder with mkdir garden","mkdir garden",/^mkdir \S+$/],
["Now create an empty file inside it: touch garden/seeds.txt","touch garden/seeds.txt",/^touch \S+$/],
["Copy a file with cp. Try cp hello.txt garden","cp hello.txt garden",/^cp \S+ \S+$/],
["Rename with mv (move). Try mv garden/seeds.txt garden/flowers.txt","mv garden/seeds.txt garden/flowers.txt",/^mv \S+ \S+$/],
["Careful: rm deletes for good, with no trash can! Remove it: rm garden/flowers.txt","rm garden/flowers.txt",/^rm \S+$/]]},
{t:"Read & find",e:"🔎",s:[
["Let’s read a file. cat prints what’s inside: cat hello.txt","cat hello.txt",/^cat \S+$/],
["Now search inside a file. grep shows only the lines with your word: grep elephant Documents/trunk-facts.txt","grep elephant Documents/trunk-facts.txt",/^grep \S+ \S+/],
["Last trick: find hunts for files by name. Try find . -name \"*.txt\"","find . -name \"*.txt\"",/^find \S* ?-name \S+$/]]}];
L.push(
{t:"Permissions",e:"🔐",s:[
["Every file has a lock label saying who may read (r), write (w), or run (x) it. See them with ls -l","ls -l",/^ls -l$/],
["Ellie’s diary is readable by everyone! Make it private: chmod 600 secret-diary.txt","chmod 600 secret-diary.txt",/^chmod 600 secret-diary\.txt$/],
["Check the new lock with ls -l. Look for -rw------- on the diary!","ls -l",/^ls -l$/]]},
{t:"Pipes & redirects",e:"🚰",s:[
["A pipe | sends one command’s output into the next, like a water slide. Try cat Documents/trunk-facts.txt | grep elephant","cat Documents/trunk-facts.txt | grep elephant",/^cat \S+ \| grep \S+$/],
["Count lines with wc -l. How many ERROR lines are in the log? cat log.txt | grep ERROR | wc -l","cat log.txt | grep ERROR | wc -l",/\|\s*wc/],
["Use > to save output into a file: echo Hello Ellie > greeting.txt","echo Hello Ellie > greeting.txt",/^echo .+ > \S+$/],
["Read your new file with cat greeting.txt","cat greeting.txt",/^cat \S+$/]]},
{t:"Your first script",e:"📜",s:[
["A script is a text file of commands. Write one: echo 'echo Hello from my first script!' > hello.sh","echo 'echo Hello from my first script!' > hello.sh",/^echo .+ > hello\.sh$/],
["Try ./hello.sh first: Permission denied! Scripts need the x lock. Fix it: chmod +x hello.sh","chmod +x hello.sh",/^chmod \+x hello\.sh$/],
["Now run your program with ./hello.sh","./hello.sh",/^\.\/hello\.sh$/]]},
{t:"Processes & security",e:"🛡️",s:[
["Running programs are processes. See them with ps","ps",/^ps$/],
["Uh oh, sleepy-sloth is hogging the computer! Stop it with kill 4242","kill 4242",/^kill 4242$/],
["Check that it’s gone with ps","ps",/^ps$/],
["Computers talk over networks. Say hello with ping ellie.academy","ping ellie.academy",/^ping \S+$/],
["Detective time! Someone failed to log in. Spot them: grep ERROR log.txt","grep ERROR log.txt",/^grep ERROR log\.txt$/],
["Last one: Ellie never forgets! See everything you typed with history","history",/^history$/]]});
const I=["Welcome to the trail! Type help anytime. Tip: the terminal is just a conversation made of words.","Files and folders are how Linux organizes everything. Today you’ll build, copy, rename, and delete.","Reading and searching text is a superpower. Real engineers use grep every single day.","Linux decides who can read, write, or run each file. Learn the locks and you learn security.","Small tools plus pipes equals big power. Chain commands like building blocks.","Automate it once, run it forever. Every script starts as a few lines of text.","Hunt processes, test the network, and read a log like a security detective."];
L.push(
{t:"ssh & firewalls",e:"🚪",s:[
["Real servers live far away. ssh lets you step inside securely. Connect with ssh ellie@academy-server","ssh ellie@academy-server",/^ssh \S+@\S+$/],
["You’re on the server now! Notice the new prompt. Look around with ls","ls",/^ls\b/],
["Read the admin’s note: cat server-notes.txt","cat server-notes.txt",/^cat server-notes\.txt$/],
["Port 23 is an unsafe open door! Leave the server first with exit","exit",/^exit$/],
["A firewall decides which doors (ports) are open. Check yours with ufw status","ufw status",/^ufw status$/],
["Close the unsafe door: ufw deny 23","ufw deny 23",/^ufw deny 23$/]]},
{t:"Rescue Mission",e:"🏆",x:()=>{fs.home.ellie.vault={"decoy.txt":"Nothing here. Keep digging!\n",deep:{"ellie.flag":"FLAG{trunk-never-forgets}\n","map.txt":"Locked treasure? chmod can unlock it.\n"}};modes["home/ellie/vault/deep/ellie.flag"]="----------"},s:[
["Final mission! Somewhere in this house hides a secret flag file. Hunt it with find . -name \"*.flag\"","find . -name \"*.flag\"",/^find \S* ?-name \S+$/],
["Found it! Try cat vault/deep/ellie.flag first. It’s locked! Unlock it: chmod 644 vault/deep/ellie.flag","chmod 644 vault/deep/ellie.flag",/^chmod \S+ \S*ellie\.flag$/],
["Now read the flag: cat vault/deep/ellie.flag","cat vault/deep/ellie.flag",/^cat \S*ellie\.flag$/],
["Hand it in to complete the mission: submit FLAG{trunk-never-forgets}","submit FLAG{trunk-never-forgets}",/^submit FLAG\{trunk-never-forgets\}$/]]});
I.push("Servers are just computers somewhere else. ssh is the secure tunnel, and firewalls guard the doors.","Everything you learned comes together. Find, unlock, read, and capture the flag!");
L.forEach((l,i)=>l.i=I[i]);
let fs,cwd,li=0,si=0,hist=[],hi=0,done=[];
const storageStatus=t=>$("saveStatus").textContent=t;
let draftName=null,recovering=false;
let active=false,blocked=false,pending=null,saving=false,conflict=false,revision=initial.revision,store=initial.state;
done=[...new Set(store.stars)];
function controls(){const off=blocked||saving||!!pending||conflict;$("inp").disabled=off;$("go").disabled=off;for(const b of document.querySelectorAll("#tabs button,#chips button"))b.disabled=off;$("retry").hidden=!pending||saving||blocked||conflict;$("recover").hidden=!conflict||saving||blocked;}
function lock(msg){blocked=true;$("O").replaceChildren();$("say").textContent="Session locked. Return to Headquarters.";$("inp").value="";$("chips").replaceChildren();$("tabs").replaceChildren();store=null;fs=null;hist=[];pending=null;storageStatus(msg);controls()}
async function flush(){if(saving||blocked||conflict||!pending)return;saving=true;controls();try{const p=pending;if(!draftName){draftName=await FMOutbox.put(p);if(blocked)return;storageStatus('Applying temporary practice edit…')}const r=await FM.api('state',p);if(blocked)return;if(r.revision!==p.base+1||JSON.stringify(stable(r.state))!==JSON.stringify(stable(p.state)))throw Error('Save readback mismatch');revision=r.revision;FMOutbox.remove(draftName);draftName=null;pending=null;if(recovering){window.location.reload();return}storageStatus('Temporary practice revision '+revision)}catch(e){if(e.status===401||e.status===403||e.message.includes('Session changed')){lock('Session no longer authorized. No permanent work is stored.');return}if(e.status===409){conflict=true;storageStatus('Save conflict — newer work protected. Your pending edit exists only in this page.');return}storageStatus('Temporary update failed — retry. '+e.message)}finally{saving=false;controls()}}
function stable(x){return Array.isArray(x)?x.map(stable):x&&typeof x==='object'?Object.fromEntries(Object.keys(x).sort().map(k=>[k,stable(x[k])])):x}
const save=()=>{if(!active||blocked||pending)return;try{store.trails[li]=JSON.parse(JSON.stringify({version:1,li,si,fs,cwd,modes,procs,loc,ufw,hist:[]}));store.stars=[...done];store.last=li;const copy=JSON.parse(JSON.stringify(store));pending={base:revision,request:FM.id(),state:copy};storageStatus('Updating temporary practice…');void flush()}catch(e){blocked=true;storageStatus('Checkpoint cannot be saved. Keep this page open.');controls()}};
function restore(i){const d=store.trails[i];if(!d)return false;const copy=JSON.parse(JSON.stringify(d));({si,fs,cwd,modes,procs,loc,ufw,hist}=copy);hi=hist.length;return true}
$("retry").onclick=()=>void flush();
$("recover").onclick=async()=>{if(!conflict||saving||blocked||!pending)return;if(!confirm('Save your pending work as the newest version? The other saved version will remain in version history.'))return;saving=true;controls();try{await FM.guard();const latest=await FM.api('state');if(blocked)return;revision=latest.revision;const next={base:revision,request:FM.id(),state:pending.state};const nextName=await FMOutbox.put(next);if(blocked)return;FMOutbox.remove(draftName);draftName=nextName;pending=next;conflict=false;}catch(e){if(e.status===401||e.status===403||e.message.includes('Session changed'))lock('Session no longer authorized.');else storageStatus('Recovery not confirmed. '+e.message)}finally{saving=false;controls()}if(!conflict&&!blocked)void flush()};window.addEventListener('beforeunload',e=>{if(pending){e.preventDefault();e.returnValue=''}});FM.watch(()=>lock('Guest activity ended.'));
function fresh(){modes={};procs=[4242];loc=null;ufw={22:1,80:1,23:1};fs={home:{ellie:{"hello.txt":"Hello from Ellie the elephant!\nElephants never forget a command.\n",Documents:{"notes.txt":"Practice a little every day.\n","trunk-facts.txt":"An elephant can smell water from miles away.\nElephant ears help keep them cool.\nA baby elephant is called a calf.\n"},Pictures:{"peanut.png":"[a picture of a peanut]\n"},"secret-diary.txt":"Ellie’s password hint: it is NOT peanut123!\n","log.txt":"ok\nok\nERROR bad login from 203.0.113.9\nok\nERROR bad login from 203.0.113.9\nok\n"}}};cwd=["home","ellie"]}
const res=p=>{let a=p[0]=="/"?[]:p[0]=="~"?["home","ellie"]:[...cwd];p=p.replace(/^~/,"");for(const s of p.split("/")){if(!s||s==".")continue;s==".."?a.pop():a.push(s)}return a};
const get=a=>{let x=fs;for(const s of a){if(x&&typeof x=="object"&&Object.hasOwn(x,s))x=x[s];else return}return x};
const good=h=>({o:h,ok:1}),bad=m=>({o:"<span class=e>"+esc(m)+"</span>",ok:0});
function cp(a,mv){if(a.length<2)return bad("missing file operand");const sr=res(a[0]),x=get(sr);if(x===undefined)return bad(a[0]+": No such file or directory");if(typeof x=="object")return bad("folders need extra flags (a later trail!)");const dr=res(a[1]),d=get(dr);let nm=sr[sr.length-1];if(typeof d=="object")d[nm]=x;else{nm=dr.pop();const p=get(dr);if(typeof p!="object")return bad(a[1]+": No such file or directory");p[nm]=x}if(mv&&!(d===get(sr.slice(0,-1))&&nm==sr[sr.length-1]))delete get(sr.slice(0,-1))[sr[sr.length-1]];return good("")}
function walk(n,pre,rx,o){for(const k in n){const q=pre+"/"+k;if(rx.test(k))o.push(q);if(typeof n[k]=="object")walk(n[k],q,rx,o)}}
const C={
pwd:()=>good(esc("/"+cwd.join("/"))),
whoami:()=>good("ellie"),
help:()=>good("Commands: pwd ls cd cat mkdir touch cp mv rm grep find echo clear whoami"),
clear:()=>{$("O").innerHTML="";return{ok:1}},
echo:a=>good(esc(a.join(" "))),
ls:a=>{const p=a.find(x=>x[0]!="-")||".",x=get(res(p));if(x===undefined)return bad("ls: cannot access ‘"+p+"’: No such file or directory");if(typeof x=="string")return good(esc(p));return good(Object.keys(x).map(k=>typeof x[k]=="object"?"<b class=d>"+esc(k)+"/</b>":esc(k)).join("  "))},
cd:a=>{const p=a[0]||"~",r=res(p),x=get(r);if(x===undefined)return bad("cd: "+p+": No such file or directory");if(typeof x=="string")return bad("cd: "+p+": Not a directory");cwd=r;return good("")},
cat:a=>{if(!a[0])return bad("cat: missing file");const x=get(res(a[0]));if(x===undefined)return bad("cat: "+a[0]+": No such file or directory");if(typeof x=="object")return bad("cat: "+a[0]+": Is a directory");return good(esc(x.trimEnd()))},
mkdir:a=>{if(!a[0])return bad("mkdir: missing name");const r=res(a[0]),nm=r.pop(),p=get(r);if(typeof p!="object")return bad("mkdir: no such parent folder");if(nm in p)return bad("mkdir: ‘"+nm+"’ already exists");p[nm]={};return good("")},
touch:a=>{if(!a[0])return bad("touch: missing name");const r=res(a[0]),nm=r.pop(),p=get(r);if(typeof p!="object")return bad("touch: "+a[0]+": No such file or directory");if(!(nm in p))p[nm]="";return good("")},
rm:a=>{if(!a[0])return bad("rm: missing file");const r=res(a[0]),x=get(r);if(x===undefined)return bad("rm: "+a[0]+": No such file or directory");if(typeof x=="object")return bad("rm: "+a[0]+": is a folder (needs extra flags, so be careful!)");delete get(r.slice(0,-1))[r.pop()];return good("")},
cp:a=>cp(a,0),mv:a=>cp(a,1),
grep:a=>{if(a.length<2)return bad("usage: grep word file");const x=get(res(a[1]));if(typeof x!="string")return bad("grep: "+a[1]+": No such file");const w=a[0],o=x.split("\n").filter(l=>l.toLowerCase().includes(w.toLowerCase())).map(l=>esc(l).replace(new RegExp(w.replace(/[^\w]/g,""),"ig"),m=>"<mark>"+m+"</mark>"));return good(o.join("\n"))},
find:a=>{const i=a.indexOf("-name"),st=i>0?a[0]:".",pat=a[i+1];if(i<0||!pat)return bad("usage: find . -name \"*.txt\"");const x=get(res(st)),o=[];if(typeof x!="object")return bad("find: "+st+": No such folder");walk(x,st.replace(/\/$/,""),new RegExp("^"+pat.replace(/[.+?^${}()|[\]\\]/g,"\\$&").replace(/\*/g,".*")+"$"),o);return good(esc(o.join("\n")))}};
let modes={},procs=[4242];
const mode=(r,d)=>modes[r.join("/")]||(d?"drwxr-xr-x":"-rw-r--r--");
const rows=(a,inp)=>{const f=a.filter(x=>x[0]!="-").pop(),x=f===undefined?inp:get(res(f));return typeof x=="string"?x.split("\n").filter(Boolean):null};
const tok=s=>(s.match(/"[^"]*"|'[^']*'|\S+/g)||[]).map(x=>x.replace(/^(["'])(.*)\1$/,"$2"));
Object.assign(C,{
help:()=>good("Commands: pwd ls ls -l cd cat head tail grep wc sort find mkdir touch cp mv rm chmod echo > | ps kill ping history whoami clear"),
history:()=>good(esc(hist.map((h,i)=>(i+1)+"  "+h).join("\n"))),
ls:a=>{const p=a.find(x=>x[0]!="-")||".",r=res(p),x=get(r);if(x===undefined)return bad("ls: cannot access ‘"+p+"’: No such file or directory");if(typeof x=="string")return good(esc(p));const k=Object.keys(x),nm=n=>typeof x[n]=="object"?"<b class=d>"+esc(n)+"/</b>":esc(n);return good(a.includes("-l")?k.map(n=>esc(mode(r.concat(n),typeof x[n]=="object"))+" ellie "+String(typeof x[n]=="object"?4096:x[n].length).padStart(5)+" "+nm(n)).join("\n"):k.map(nm).join("  "))},
chmod:a=>{if(a.length<2)return bad("usage: chmod 600 file (or +x file)");const r=res(a[1]),x=get(r);if(x===undefined)return bad("chmod: "+a[1]+": No such file");const d=typeof x=="object",c=mode(r,d);let m;if(a[0]=="+x")m=c.replace(/^(.)(..).(..).(..)./,"$1$2x$3x$4x");else if(/^[0-7]{3}$/.test(a[0]))m=(d?"d":"-")+[...a[0]].map(n=>"rwx".split("").map((q,i)=>n&(4>>i)?q:"-").join("")).join("");else return bad("chmod: try +x or numbers like 755 or 600");modes[r.join("/")]=m;return good("")},
grep:(a,inp)=>{if(!a[0])return bad("usage: grep word file");const o=rows(a.slice(1),inp);if(!o)return bad("grep: no such file");const w=a[0];return good(o.filter(l=>l.toLowerCase().includes(w.toLowerCase())).map(l=>esc(l).replace(new RegExp(w.replace(/[^\w]/g,""),"ig"),m=>"<mark>"+m+"</mark>")).join("\n"))},
wc:(a,inp)=>{const o=rows(a,inp);return o?good(String(o.length)):bad("wc: no such file")},
sort:(a,inp)=>{const o=rows(a,inp);return o?good(esc(o.sort().join("\n"))):bad("sort: no such file")},
head:(a,inp)=>{const o=rows(a,inp);return o?good(esc(o.slice(0,3).join("\n"))):bad("head: no such file")},
tail:(a,inp)=>{const o=rows(a,inp);return o?good(esc(o.slice(-3).join("\n"))):bad("tail: no such file")},
ps:()=>good("  PID CMD\n  101 bash\n"+procs.map(p=>esc(String(p).padStart(5))+" sleepy-sloth\n").join("")+" 4300 ps"),
kill:a=>{const p=+a[0];if(!procs.includes(p))return bad("kill: ("+a[0]+") - No such process");procs=procs.filter(x=>x!=p);return good("Process "+p+" stopped. Phew!")},
ping:a=>a[0]?good("PING "+esc(a[0])+"\n"+[1,2,3].map(i=>"64 bytes from "+esc(a[0])+": time="+(10+i*3)+" ms").join("\n")+"\n3 packets sent, 3 received"):bad("usage: ping host")});
let budget=0;
function exec(v){if(--budget<0)return bad("Practice command limit reached.");if(v.length>512||/(?:__proto__|constructor|prototype)/i.test(v))return bad("Reserved practice input.");const m=v.match(/^(.*?)\s*>\s*(\S+)$/);let red,inp=null,r;if(m&&m[1]&&!m[1].includes("|")){v=m[1];red=m[2]}
for(const seg of v.split("|")){const t=tok(seg.trim());let f=Object.hasOwn(C,t[0])?C[t[0]]:undefined;if(t[0]&&t[0].startsWith("./"))f=()=>{const q=res(t[0]),x=get(q);if(typeof x!="string")return bad(t[0]+": No such file");if(mode(q,0)[3]!="x")return bad("bash: "+t[0]+": Permission denied");const o=[];for(const l of x.split("\n").filter(Boolean)){const z=exec(l);if(!z.ok)return z;if(z.o)o.push(z.o)}return good(o.join("\n"))};
if(!f)return bad((t[0]||"")+": command not found. Try help");r=f(t.slice(1),inp);if(!r.ok)return r;const d=document.createElement("div");d.innerHTML=r.o||"";inp=d.textContent}
if(red){const q=res(red),nm=q.pop(),p=get(q);if(typeof p!="object")return bad(red+": No such folder");p[nm]=(inp||"")+"\n";return good("")}return r}
let loc=null,ufw={22:1,80:1,23:1},AC,snd=false,voice=false;
function tone(f,d,ty,g,at){if(!snd)return;try{AC=AC||new(window.AudioContext||window.webkitAudioContext)();const o=AC.createOscillator(),v=AC.createGain(),t=AC.currentTime+(at||0);o.type=ty||"sine";o.frequency.value=f;v.gain.setValueAtTime(g||.06,t);v.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(v);v.connect(AC.destination);o.start(t);o.stop(t+d)}catch(e){}}
const sfx={key:()=>tone(900+Math.random()*200,.03,"square",.015),ok:()=>{tone(660,.12,"triangle",.08);tone(880,.18,"triangle",.08,.1)},err:()=>tone(140,.25,"sawtooth",.05),win:()=>[523,659,784,1047,1319].forEach((f,i)=>tone(f,.28,"triangle",.09,i*.11))};
const fnv=s=>{let h=2166136261;for(const b of new TextEncoder().encode(s)){h^=b;h=Math.imul(h,16777619)>>>0}return h.toString(16).padStart(8,"0")};
function speak(h){}
const RM=matchMedia("(prefers-reduced-motion:reduce)").matches;
function boom(){if(RM)return;const c=document.createElement("canvas");c.style.cssText="position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:9";c.width=innerWidth;c.height=innerHeight;document.body.appendChild(c);const x=c.getContext("2d"),P=Array.from({length:110},()=>({x:c.width/2,y:c.height*.4,vx:(Math.random()-.5)*14,vy:-Math.random()*13-3,r:4+Math.random()*5,c:["#ff5fa2","#ffb347","#6ee7c8","#8ab4ff","#fff"][Math.random()*5|0],a:Math.random()*6}));let n=0;(function f(){x.clearRect(0,0,c.width,c.height);P.forEach(p=>{p.x+=p.vx;p.y+=p.vy;p.vy+=.35;p.a+=.2;x.fillStyle=p.c;x.save();x.translate(p.x,p.y);x.rotate(p.a);x.fillRect(-p.r,-p.r/2,p.r*2,p.r);x.restore()});++n<110?requestAnimationFrame(f):c.remove()})()}
function cut(t,s){const d=document.createElement("div");d.className="cut";d.innerHTML="<b>"+t+"</b><span>"+s+"</span>";document.body.appendChild(d);setTimeout(()=>d.remove(),2200)}
Object.assign(C,{
help:()=>good("Commands: pwd ls ls -l cd cat head tail grep wc sort find mkdir touch cp mv rm chmod echo > | ps kill ping ssh exit ufw submit history whoami clear"),
cat:a=>{if(!a[0])return bad("cat: missing file");const r=res(a[0]),x=get(r);if(x===undefined)return bad("cat: "+a[0]+": No such file or directory");if(typeof x=="object")return bad("cat: "+a[0]+": Is a directory");if(mode(r,0)[1]=="-")return bad("cat: "+a[0]+": Permission denied. Hint: chmod changes the lock!");return good(esc(x.trimEnd()))},
ssh:a=>{if(loc)return bad("You’re already connected. Type exit to leave.");const h=(a[0]||"").split("@")[1];if(h!="academy-server")return bad("ssh: could not resolve ‘"+(a[0]||"")+"’. Try ssh ellie@academy-server");loc={fs,cwd,pr:"ellie@"+h};fs={home:{ellie:{"server-notes.txt":"Welcome to the academy server!\nWARNING: port 23 (telnet) is open. Telnet is NOT encrypted.\n",logs:{"auth.log":"ok\nERROR bad login from 203.0.113.9\nok\n"}}}};cwd=["home","ellie"];return good("🔒 Simulated encrypted connection to "+h+" established.")},
exit:()=>{if(!loc)return bad("Nothing to exit. You’re already on your own computer!");fs=loc.fs;cwd=loc.cwd;loc=null;return good("Connection closed.")},
ufw:a=>{const N={22:"ssh",80:"http",23:"telnet"};if(a[0]=="status")return good("Status: active\n"+Object.keys(N).map(k=>(k+"/"+N[k]).padEnd(12)+(ufw[k]?"ALLOW":"DENY")+(k==23&&ufw[k]?"  ⚠️ unsafe":"")).join("\n"));if((a[0]=="deny"||a[0]=="allow")&&N[a[1]]){ufw[a[1]]=a[0]=="allow"?1:0;return good("Rule updated: "+a[1]+" "+a[0].toUpperCase())}return bad("usage: ufw status | ufw deny 23")},
submit:a=>a[0]=="FLAG{trunk-never-forgets}"?good("🏆 FLAG CAPTURED! Mission complete!"):bad("Not quite. Flags look like FLAG{...}. Keep hunting!")});
$("inp").addEventListener("input",()=>sfx.key());
$("bs").onclick=e=>{snd=!snd;e.currentTarget.classList.toggle("on",snd);sfx.ok()};
$("bv").disabled=true;
const ps=()=>(loc?loc.pr:"ellie@trail")+":"+("/"+cwd.join("/")).replace("/home/ellie","~")+"$";
function line(h){const d=document.createElement("div");d.className="l";d.innerHTML=h;$("O").appendChild(d);$("term").scrollTop=1e5}
function say(h,hop){$("say").innerHTML=h;speak(h);if(hop){const e=$("ell");e.classList.remove("hop");void e.getBoundingClientRect();e.classList.add("hop")}}
const fmt=(t,c)=>esc(t).replace(esc(c),"<code>"+esc(c)+"</code>");
function show(){const s=L[li].s[si];$("ps").textContent=ps();$("bar").style.width=si/L[li].s.length*100+"%";say(fmt(s[0],s[1]));const c=$("chips");c.innerHTML="";const b=document.createElement("button");b.textContent=s[1];b.onclick=()=>{$("inp").value=s[1];$("inp").focus()};c.append(b,Object.assign(document.createElement("small"),{textContent:"tap to type it for me"}))}
function tabs(){$("tabs").innerHTML="";L.forEach((l,i)=>{const b=document.createElement("button");b.className=i==li?"on":"";b.textContent=(done.includes(i)?"⭐ ":l.e+" ")+(i+1)+". "+l.t;b.onclick=()=>start(i);$("tabs").appendChild(b)})}
function start(i){if(blocked||pending||saving)return;li=i;si=0;hist=[];hi=0;fresh();L[li].x&&L[li].x();$("O").innerHTML="";let restored=false;try{restored=restore(i)}catch(e){blocked=true;storageStatus("Checkpoint unreadable. Existing data will not be overwritten.")}active=true;line("<span class=m>"+(restored?"Temporary checkpoint restored within this page.":L[li].i)+"</span>");tabs();$("ps").textContent=ps();if(si>=L[li].s.length)completeView();else show();save();$("inp").focus()}
function win(){sfx.win();boom();if(!done.includes(li))done.push(li);completeView()}
function completeView(){tabs();$("bar").style.width="100%";const all=done.length==L.length;say("🎉 <b>Trail complete!</b> "+(all?"You finished all nine trails, so you’re officially a Terminal Explorer! ⭐⭐⭐":"You earned a star! Ready for the next trail?"),1);const c=$("chips");c.innerHTML="";if(li<L.length-1){const b=document.createElement("button");b.className="nx";b.textContent="Next trail →";b.onclick=()=>start(li+1);c.append(b)}}
function runCommand(){const inp=$("inp"),v=inp.value.trim();if(v!==L[li].s[si]?.[1])return;inp.value="";line("<span class=p>"+esc(ps())+"</span> "+esc(v));if(!v)return;hist.push(v);if(hist.length>100)hist.shift();hi=hist.length;budget=64;let r;try{r=exec(v)}catch(e){r=bad("Practice command could not be completed.")}if(r.o)line(r.o);if(!r.ok)sfx.err();$("ps").textContent=ps();if(si>=L[li].s.length)return;const s=L[li].s[si];if(r.ok&&v===s[1]&&s[2].test(v)){si++;sfx.ok();if(si>=L[li].s.length)return win();const c=["Yes!","Nice one!","You got it!","Trunk-tastic!"][Math.random()*4|0];show();say("<b>"+c+"</b> "+$("say").innerHTML,1)}else if(v!="clear"&&v!="help"){say("Fun exploring! When you’re ready: "+fmt(s[1],s[1]))}}
function run(){if(blocked||pending||saving)return;try{runCommand()}finally{save()}}
$("inp").addEventListener("keydown",e=>{if(e.key=="Enter")run();else if(e.key=="ArrowUp"&&hist.length){hi=Math.max(0,hi-1);e.target.value=hist[hi];e.preventDefault()}else if(e.key=="ArrowDown"){hi=Math.min(hist.length,hi+1);e.target.value=hist[hi]||"";e.preventDefault()}});
$("go").onclick=()=>{run();$("inp").focus()};
$("term").onclick=()=>$("inp").focus();
try{const draft=await FMOutbox.first();if(draft){recovering=true;pending=draft.pending;draftName=draft.name;storageStatus("Opening temporary practice…");controls();await flush();}else start(store.last);}catch(e){blocked=true;storageStatus("Recovery could not be opened. Existing work was not overwritten. "+e.message);controls();}
})().catch(()=>{document.getElementById("saveStatus").textContent="Lab could not load safely."});
