/* sketch 236 (18/dez): cinemáticas realistas (vídeos curtos do Drive do Marcel) nos grandes momentos:
   pacote aberto na loja, craque lenda saindo no sorteio, jogadores subindo de nível e título/acesso no fim da temporada.
   Cada uma toca uma vez, tem "Pular" e fecha sozinha no fim do vídeo. */
(function(){if(typeof document==="undefined"||typeof document.createElement!=="function")return;
const Q=[];let on=false;
function css(){if(document.getElementById("cine236"))return;const s=document.createElement("style");s.id="cine236";s.textContent=`
.cine{position:fixed;inset:0;z-index:200;background:#05070A;display:flex;align-items:center;justify-content:center;animation:cineIn .25s ease-out}
.cine video{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;animation:cineZ 4s ease-out both}
.cine .cnTx{position:absolute;left:0;right:0;bottom:9%;text-align:center;padding:0 18px;z-index:2}
.cine .cnTx b{display:block;font:800 clamp(2.2rem,11vw,3.6rem)/1 "Space Grotesk",system-ui;color:#fff;letter-spacing:.01em;text-shadow:0 4px 18px rgba(0,0,0,.7);animation:cineT .6s .35s cubic-bezier(.2,1.4,.4,1) both}
.cine .cnTx i{display:block;width:96px;height:4px;margin:12px auto 10px;border-radius:2px;background:#2EE6C4;box-shadow:0 0 14px rgba(46,230,196,.8);animation:cineL .5s .6s ease-out both}
.cine .cnTx span{display:block;font:600 1rem/1.35 "Space Grotesk",system-ui;color:#E9EEF3;text-shadow:0 2px 10px rgba(0,0,0,.8);animation:cineT .5s .75s ease-out both}
.cine .cnSk{position:absolute;top:max(14px,env(safe-area-inset-top));right:14px;z-index:3;padding:7px 14px;border-radius:999px;border:1px solid rgba(46,230,196,.6);background:rgba(11,14,19,.6);color:#E9EEF3;font:700 .8rem "JetBrains Mono",monospace;letter-spacing:.08em}
.cine::after{content:"";position:absolute;inset:0;background:linear-gradient(180deg,transparent 55%,rgba(5,7,10,.85));pointer-events:none;z-index:1}
@keyframes cineZ{from{transform:scale(1.08)}to{transform:scale(1)}}@keyframes cineIn{from{opacity:0}to{opacity:1}}@keyframes cineT{from{opacity:0;transform:translateY(14px) scale(.96)}to{opacity:1;transform:none}}@keyframes cineL{from{width:0}to{width:96px}}
`;document.head.appendChild(s)}
function next(){if(on||!Q.length)return;on=true;css();const c=Q.shift(),el=document.createElement("div");el.className="cine";el.setAttribute("role","dialog");el.setAttribute("aria-label",c.t);
  el.innerHTML=`<video src="img/cine/${c.v}.mp4" poster="img/cine/${c.v}.jpg" autoplay muted playsinline loop preload="auto"></video><button class="cnSk" type="button">PULAR</button><div class="cnTx"><b>${c.t}</b><i></i><span>${c.s||""}</span></div>`;
  let done=false;const close=()=>{if(done)return;done=true;el.style.transition="opacity .3s";el.style.opacity="0";setTimeout(()=>{el.remove();on=false;next()},300)};
  const v=el.querySelector("video");v.addEventListener("error",()=>setTimeout(close,2500));setTimeout(close,3800);
  el.querySelector(".cnSk").addEventListener("click",e=>{e.stopPropagation();close()});
  document.body.appendChild(el);try{const p=v.play();p&&p.catch&&p.catch(()=>{})}catch(e){}
  try{if(typeof sfxInaug==="function"&&c.snd)sfxInaug()}catch(e){}}
window.pbCine=function(v,t,s,opt){try{if(typeof rmOn==="function"&&rmOn())return;if(typeof navigator!=="undefined"&&navigator.webdriver)return;Q.push({v,t,s,snd:opt&&opt.snd});next()}catch(e){}};
const seen=k=>{try{const K="pbCine1",o=JSON.parse(localStorage.getItem(K)||"{}");if(o[k])return true;o[k]=1;const ks=Object.keys(o);if(ks.length>300)delete o[ks[0]];localStorage.setItem(K,JSON.stringify(o));return false}catch(e){return false}};
/* 1) pacote do dia na loja */
if(typeof clubAct==="function"){const _ca=clubAct;clubAct=function(a){const r=_ca.apply(this,arguments);try{if((a==="ljPack"||a==="ljPack2")&&typeof lj!=="undefined"&&lj&&lj.msg&&!/já foi aberto/.test(lj.msg))pbCine("pacote","PACOTE ABERTO",lj.msg.replace(/!.*$/,"!"))}catch(e){}return r}}
/* 2,3,4) olhando a tela depois de cada render */
const _r=render;render=function(){const r=_r.apply(this,arguments);try{
  if(typeof scr!=="undefined"&&scr==="draft"&&typeof S!=="undefined"&&S&&S.offer&&S.offer.players&&typeof cardTier==="function"){
    const L=S.offer.players.find(p=>cardTier(p)==="lenda");if(L&&!seen("rv"+L.id+"|"+(S.car?S.car.year:0)))pbCine("reveal","LENDA",esc(L.name)+" apareceu no sorteio")}
  if(typeof scr!=="undefined"&&scr==="cfim"&&S&&S.car&&S.car.end){const e=S.car.end,k=(S.car.me||"")+"|"+e.y;
    const champ=e.pos===1||e.cup||e.kc||e.km;
    if((champ||e.up)&&!seen("tt"+k))pbCine("titulo",champ?"CAMPEÃO!":"ACESSO!",champ&&e.up?"título e acesso conquistados":champ?(e.pos===1?"campeão da liga":"taça conquistada"):"subiu de divisão",{snd:1});
    const tu=e.tup||[];if(tu.length&&!seen("ev"+k)){const top=tu.find(x=>x.to==="lenda")||tu[tu.length-1],sq=squad(S),p=sq.find(q=>q.id===top.id);
      pbCine("evolucao",top.to==="lenda"?"LENDA":"EVOLUÇÃO",(p?esc(p.name):"Seu jogador")+" subiu pra "+(TIERN[top.to]||top.to).toLowerCase()+(tu.length>1?" e mais "+(tu.length-1):""))}}
 }catch(e){}return r};
})();
