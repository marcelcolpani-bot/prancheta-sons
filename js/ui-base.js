const $=document.getElementById("app");
/* ---- som: batucada no menu, torcida no jogo, feito no próprio navegador ---- */
let AC=null,mG=null,nzB=null,crG=null,musI=null,musN=0,musT=0,sndOn=(()=>{try{return localStorage.getItem("prancheta-som")!=="0"}catch(e){return true}})();
function ac(){if(!AC){try{AC=new (window.AudioContext||window.webkitAudioContext)();mG=AC.createGain();mG.gain.value=0.55;mG.connect(AC.destination);
    nzB=AC.createBuffer(1,AC.sampleRate*2,AC.sampleRate);const d=nzB.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1}catch(e){AC=null;return null}}
  if(AC.state==="suspended")AC.resume();return AC}
function hit(t,o){const g=AC.createGain();g.gain.setValueAtTime(o.g,t);g.gain.exponentialRampToValueAtTime(0.0008,t+o.d);g.connect(mG);
  if(o.nz){const s=AC.createBufferSource(),f=AC.createBiquadFilter();s.buffer=nzB;f.type=o.bp?"bandpass":"highpass";f.frequency.value=o.f;f.Q.value=o.q||1;s.connect(f);f.connect(g);s.start(t,Math.random());s.stop(t+o.d+.02)}
  else{const s=AC.createOscillator();s.type=o.w||"sine";s.frequency.setValueAtTime(o.f,t);if(o.f2)s.frequency.exponentialRampToValueAtTime(o.f2,t+o.d);s.connect(g);s.start(t);s.stop(t+o.d+.02)}}
const PAT={surdo:[1,0,0,0,.5,0,0,.4,1,0,0,0,.5,0,.6,0],tamb:[1,0,1,1,0,1,0,1,1,0,1,0,1,1,0,1],caixa:[.5,.2,.2,.5,.2,.2,.5,.2,.5,.2,.2,.5,.2,.5,.2,.2],agoH:[1,0,0,1,0,0,1,0,0,0,0,0,0,0,0,0],agoL:[0,0,0,0,0,0,0,0,1,0,1,0,1,0,0,1],gan:[0,0,1,0,0,0,1,0,0,0,1,0,0,0,1,0]};
function musStep(t,n){const i=n%16,bar=Math.floor(n/16)%4,v=PAT;
  if(v.surdo[i])hit(t,{f:i===8||i===0?78:92,f2:48,d:.34,g:.5*v.surdo[i]});
  if(v.caixa[i])hit(t,{nz:1,f:2600,d:.07,g:.11*v.caixa[i]});
  if(bar>0&&v.tamb[i])hit(t,{nz:1,bp:1,f:5200,q:3,d:.045,g:.2});
  if(bar>1&&v.agoH[i])hit(t,{w:"square",f:880,d:.12,g:.05});
  if(bar>1&&v.agoL[i])hit(t,{w:"square",f:660,d:.12,g:.05});
  if(v.gan[i])hit(t,{nz:1,f:7000,d:.05,g:.05})}
function musTick(){if(!AC)return;while(musT<AC.currentTime+0.25){musStep(musT,musN++);musT+=0.138+(musN%2?0.012:-0.012)}}
function crowdSet(v,dt){if(!AC)return;if(!crG){const s=AC.createBufferSource(),f=AC.createBiquadFilter(),f2=AC.createBiquadFilter();s.buffer=nzB;s.loop=true;f.type="bandpass";f.frequency.value=850;f.Q.value=.5;f2.type="lowpass";f2.frequency.value=2400;
    crG=AC.createGain();crG.gain.value=0;const l=AC.createOscillator(),lg=AC.createGain();l.frequency.value=.23;lg.gain.value=180;l.connect(lg);lg.connect(f.frequency);l.start();s.connect(f);f.connect(f2);f2.connect(crG);crG.connect(mG);s.start()}
  const t=AC.currentTime;crG.gain.cancelScheduledValues(t);crG.gain.setTargetAtTime(v,t,dt||.4)}
function sfxWhistle(n){if(!sndOn||!ac())return;for(let k=0;k<(n||1);k++){const t=AC.currentTime+k*.42,o=AC.createOscillator(),l=AC.createOscillator(),lg=AC.createGain(),g=AC.createGain();o.frequency.value=2250;l.frequency.value=38;lg.gain.value=160;l.connect(lg);lg.connect(o.frequency);
    g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.16,t+.02);g.gain.setValueAtTime(.16,t+(k===(n||1)-1?.5:.22));g.gain.linearRampToValueAtTime(0,t+(k===(n||1)-1?.58:.28));o.connect(g);g.connect(mG);o.start(t);l.start(t);o.stop(t+.7);l.stop(t+.7)}}
function sfxGoal(us,e){if(!sndOn||!ac())return;const t=AC.currentTime;if(us&&typeof sfxGolMus==="function")sfxGolMus(e);crowdSet(us?.75:.05,.12);setTimeout(()=>{if(scr==="match"||scr==="pens")crowdSet(.16,1.4)},us?2200:1400);
  if(us)[523,659,784].forEach((f,i)=>hit(t+i*.09,{w:"triangle",f,d:.5,g:.09}));else hit(t,{f:160,f2:70,d:.7,g:.18})}
function sndSync(){const game=scr==="match"||scr==="pens";
  if(!sndOn||!AC){if(musI){clearInterval(musI);musI=null}if(AC&&crG)crowdSet(0,.1);if(typeof musSync==="function")musSync();return}
  if(musI){clearInterval(musI);musI=null} // sketch 52: a batucada feita em código deu lugar à trilha (musSync, no ui-fx.js)
  if(game)crowdSet(.16,.6);else crowdSet(0,.5);if(typeof musSync==="function")musSync()}
document.addEventListener("visibilitychange",()=>{if(!AC)return;if(document.hidden)AC.suspend();else if(sndOn)AC.resume()});
let rsel=null,mk={tab:"buy",src:"all",club:"",pos:"",sort:"ovr",sel:null},wsel=null,S=null,M=null,scr="home",setup={form:"4-4-2",ins:Z(),mode:"copa",len:"curta"},timer=null,sub=null,swp=null,fine=false,tab="aux",ptab="adv",stab="res",htab="jogo",fx=null,hold=0,fmsg="",pk=null;
const SK="prancheta-save-v1";
const SKM=m=>SK+"-"+m,SMODES=["carr","temp","copa","ol"];
const slotOf=X=>X&&X.car&&X.car.ol?"ol":X.mode;
try{const old=localStorage.getItem(SK);if(old){const d=JSON.parse(old);if(d&&d.S&&d.S.mode&&!localStorage.getItem(SKM(d.S.mode)))localStorage.setItem(SKM(d.S.mode),old);localStorage.removeItem(SK)}}catch(e){logE(e)}
/* sketch 76: save enxuto. Jogador com campos no valor padrão (estatística zerada, fôlego 100, moral 0, sem lenda, sem gol,
   país igual ao clube) sai do texto e volta na leitura. _z marca o que saiu; save sem _z (antigo) lê igual a antes. */
const MSK=["g","a","sh","kp","df","er","sv","y","r","f"];
const msZ=m=>{const k=Object.keys(m);return k.length===10&&MSK.every(x=>m[x]===0)};
function svRep(k,v){if(v&&typeof v==="object"&&v.a&&v.pos&&v.id!=null&&v._z==null){let z=0;const o=Object.assign({},v);
  if(v.ms&&msZ(v.ms)){delete o.ms;z|=1}if(v.sta===100){delete o.sta;z|=2}if(v.moral===0){delete o.moral;z|=4}if(v.leg===false){delete o.leg;z|=8}if(v.sg===0){delete o.sg;z|=16}if(v.country!=null&&v.country===v.team){delete o.country;z|=32}
  if(z){o._z=z;return o}}return v}
function svRev(k,v){if(v&&typeof v==="object"&&v._z!=null&&v.pos){const z=v._z;delete v._z;if(z&1){v.ms={};MSK.forEach(x=>v.ms[x]=0)}if(z&2)v.sta=100;if(z&4)v.moral=0;if(z&8)v.leg=false;if(z&16)v.sg=0;if(z&32)v.country=v.team}return v}
const svStr=o=>JSON.stringify(o,svRep),svParse=s=>JSON.parse(s,svRev);
let SVFAIL=false;
/* sketch 88: todo save passa por aqui. Hoje é o armazenamento do aparelho; com o servidor, troca só este objeto pra nuvem. */
const SAVEIO={get:k=>localStorage.getItem(k),set:(k,v)=>localStorage.setItem(k,v),del:k=>localStorage.removeItem(k),size:v=>v?v.length:0};
const mem={},memI={};function save(){try{const X=CS||S,t=Date.now(),str=svStr({S:X,uid:UID,t}),sm=slotOf(X);mem[sm]=str;memI[sm]={t,lb:saveLabel({S:X})};try{SAVEIO.set(SKM(sm),str);SVFAIL=false}catch(e){SVFAIL=true}cloudQ(X.mode)}catch(e){logE(e)}}
function loadSave(m){try{let s=mem[m];if(!s){try{s=SAVEIO.get(SKM(m))}catch(e){logE(e)}}return svParse(s||"null")}catch(e){return null}}
function clearSave(){const m=slotOf(S);delete mem[m];delete memI[m];try{SAVEIO.del(SKM(m))}catch(e){logE(e)}cloudDel(m)}
function saveLabel(d){try{const X=d.S;if(X.mode==="carr")return (X.car.ol?"Campeonato online, ":"Carreira, ")+X.car.me+", "+(X.car.pais&&X.car.pais!=="BR"?CT[X.car.pais].n+", ":"")+divNm(X.car.pais,X.car.div)+", ano "+X.car.year;if(X.mode==="temp"){const ev=X.season.cal[X.season.step];return "Temporada "+X.season.len+", "+(ev?evLabel(ev).toLowerCase():"fim")}return "Copa Mundial, "+(X.grp&&!X.grp.done?"grupo, jogo "+(X.grp.round+1):STAGES[X.stage].toLowerCase())}catch(e){return ""}}
let fast=false;
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const curIns=()=>{const i=scr==="setup"?setup.ins:S.ins;if(i&&i.area==null)i.area=0;return i}; // sketch 46: save antigo não tem a instrução "Bola na área"; nasce em Mista
const nc=n=>n>=7.5?"g":n>=6?"m":"b";
const pct=x=>rd(x)+"%";
function duel(lb,a,b,o={}){const t=(a+b)||1,f=o.fmt||rd;
  return `<div class="duel"><b class="${o.n||a>=b?"w":""}">${f(a)}</b><div class="dl"><span>${lb}</span>${o.sub?`<small>${o.sub}</small>`:""}<div class="db"><i style="width:${clamp(a/t*100,4,96)}%"></i></div></div><b class="${o.n||b>a?"w":""}">${f(b)}</b></div>`}
const dcap=(a,b)=>`<div class="dcap"><span>${a}</span><span>${b}</span></div>`;
