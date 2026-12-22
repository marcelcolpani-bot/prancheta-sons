/* sketch 152 (14/dez): tutorial guiado de verdade (Marcel: "guiando o olhar do jogador, escurecendo a tela e literalmente
   ensinando"). No 1º jogo da Taça a tela escurece e só o botão da vez fica aceso, com uma frase curta. A história:
   começa cruzando a bola contra um time fechado, perde o 1º tempo, no intervalo o tutorial leva até a Tática e troca
   pra posse de bola: quem está atrás vai pra cima, e o jogo vira (roteiro do sketch 94). Aos 70', na frente e com o rival
   se abrindo, o tutorial ensina a outra metade: fechar com retranca e contra-ataque. Jogo em velocidade lenta.
   21/dez (Marcel): antes ele ensinava a se fechar perdendo, que é o contrário do futebol e do que o jogo faz agora. */
const CM={on:false,id:null,el:null,hold:false};
const cmT=()=>typeof TC!=="undefined"&&TC&&TC.round===0;
const cmM=()=>cmT()&&typeof M!=="undefined"&&M&&M.tu2===1&&scr==="match";
const CMSTEPS=[
 {id:"adv",when:()=>cmT()&&scr==="tut2"&&TC.step==="abre",sel:".tcOp .advG",ok:"Entendi",t:"Esse é o seu primeiro adversário. Olhe o plano que ele mais usa: <b>retranca e contra-ataque</b>. Ele fica atrás e espera o seu erro."},
 {id:"posse",when:()=>cmT()&&scr==="tut2"&&TC.step==="abre"&&!TC.plan,sel:'[data-act="tcPlan"][data-v="area"]',t:"Vamos começar cruzando na área. Toque em <b>Bola na área</b>."},
 {id:"kick",when:()=>cmT()&&scr==="tut2"&&TC.step==="abre"&&!!TC.plan,sel:'[data-act="tcKick"]',t:"Plano escolhido. Agora é com o time: <b>comece o jogo</b>."},
 {id:"sb",when:()=>cmM()&&!M.paused&&!fx&&M.min<=10,sel:".sb",ok:"Bora",pause:1,t:"Aqui fica o placar. O jogo roda sozinho e para em 3 momentos pra você decidir: aos 25 minutos, no intervalo e aos 70."},
 {id:"grito",when:()=>cmM()&&M.paused==="p1"&&!(M.shP&&Object.keys(M.shP).some(k=>/^p1/.test(k))),sel:'.shG.best',t:"Parada técnica. Dá pra dar um grito pro time, e ele vale nos 10 minutos seguintes. Toque no grito <b>indicado</b> pro placar de agora."},
 {id:"volta1",when:()=>cmM()&&M.paused==="p1",sel:'[data-act="resume"]',t:"Grito dado. <b>Volte pro jogo</b>."},
 {id:"tat",when:()=>cmM()&&M.paused==="ht"&&tab!=="tat"&&!TC.cmPl,sel:'[data-act="tab"][data-v="tat"]',t:"Intervalo, e vocês estão perdendo. Eles se fecharam e os cruzamentos morrem na zaga. <b>Quem está atrás vai pra cima</b>: toque em <b>Tática</b>."},
 {id:"ret",when:()=>cmM()&&M.paused==="ht"&&tab==="tat"&&!TC.cmPl,sel:'[data-act="plan"][data-v="posse"]',t:"Contra time fechado, o que funciona é trocar passe até abrir espaço. Toque em <b>Posse de bola</b>."},
 {id:"volta2",when:()=>cmM()&&M.paused==="ht"&&!!TC.cmPl,sel:'[data-act="resume"]',t:"Plano trocado. <b>Volte pro jogo</b> e veja a diferença."},
 {id:"vira",when:()=>cmM()&&M.paused==="p2"&&M.gf>M.ga,sel:".sb",ok:"E agora?",t:"Virou! Agora quem precisa do gol são eles: saíram da retranca e vêm na <b>pressão alta</b>."},
 {id:"vira0",when:()=>cmM()&&M.paused==="p2"&&M.gf<=M.ga,sel:".sb",ok:"Boa",t:"Seu time cresceu depois da mudança. Continue em cima: daqui até o fim é com você."},
 {id:"tat2",when:()=>cmM()&&M.paused==="p2"&&M.gf>M.ga&&tab!=="tat"&&!TC.cmPl2,sel:'[data-act="tab"][data-v="tat"]',t:"<b>Quem está na frente não precisa se expor.</b> Toque em <b>Tática</b> de novo."},
 {id:"fecha",when:()=>cmM()&&M.paused==="p2"&&M.gf>M.ga&&tab==="tat"&&!TC.cmPl2,sel:'[data-act="plan"][data-v="retranca"]',t:"Eles subiram e deixaram espaço nas costas. Toque em <b>Retranca e contra-ataque</b>: fecha a casa e sai na velocidade."},
 {id:"volta3",when:()=>cmM()&&M.paused==="p2"&&!!TC.cmPl2,sel:'[data-act="resume"]',t:"Pronto. <b>Volte pro jogo</b>: daqui até o fim é com você."},
 {id:"lance",when:()=>cmM()&&M.paused==="tq"&&!!M.tqC,sel:"#tqOv .tqPitch",t:"<b>Lance de perigo!</b> Nas chances boas o jogo para e quem chuta é você. <b>Arraste a bola até o gol</b>, longe do goleiro (o laranja). Perto da linha sai colocado, no fundo da rede sai forte. Dentro do gol a mira fica fina, olhe a lupa. Também dá pra arrastar até um companheiro pra tocar."}
];
function cmDone(id){TC&&((TC.cmD=TC.cmD||{})[id]=1)}
function cmStep(){if(!cmT())return null;const D=TC.cmD||{};return CMSTEPS.find(s=>!D[s.id]&&s.when())||null}
function cmUI(){let o=document.getElementById("cmO");if(o)return o;o=document.createElement("div");o.id="cmO";
  o.innerHTML='<div class="cmB cmB1"></div><div class="cmB cmB2"></div><div class="cmB cmB3"></div><div class="cmB cmB4"></div><div class="cmR"></div><div class="cmP" role="dialog" aria-live="polite"><div class="cmH"><span class="cmN"></span><button class="cmSk" type="button">Pular tutorial</button></div><p class="cmX"></p><button class="cmOk btn" type="button"></button></div>';
  document.body.appendChild(o);
  o.querySelector(".cmOk").addEventListener("click",()=>{const s=cmStep();if(s){cmDone(s.id);if(CM.hold){CM.hold=false;try{loop()}catch(e){}}cmUpdate()}});
  o.querySelector(".cmSk").addEventListener("click",()=>{o.style.display="none";CM.on=false;if(CM.hold){CM.hold=false}try{clubAct("tu2Pular","",document.body)}catch(e){}});
  return o}
function cmHide(){const o=document.getElementById&&document.getElementById("cmO");if(o&&o.style)o.style.display="none";CM.on=false;CM.id=null;CM.el=null}
function cmUpdate(){if(typeof document==="undefined"||!document.querySelector||!document.body||!document.body.appendChild||typeof requestAnimationFrame==="undefined")return;const s=cmStep();if(!s){cmHide();return}
  const el=document.querySelector(s.sel);if(!el){cmHide();return}
  const o=cmUI();o.style.display="block";CM.on=true;CM.el=el;
  if(CM.id!==s.id){CM.id=s.id;try{el.scrollIntoView({block:"center"})}catch(e){}
    if(s.pause&&typeof timer!=="undefined"){clearTimeout(timer);CM.hold=true}}
  requestAnimationFrame(()=>{const r=el.getBoundingClientRect(),W=innerWidth,H=innerHeight,p=8,x0=Math.max(0,r.left-p),y0=Math.max(0,r.top-p),x1=Math.min(W,r.right+p),y1=Math.min(H,r.bottom+p);
    const B=o.querySelectorAll(".cmB");const set=(e,l,t,w,h)=>{e.style.left=l+"px";e.style.top=t+"px";e.style.width=Math.max(0,w)+"px";e.style.height=Math.max(0,h)+"px"};
    set(B[0],0,0,W,y0);set(B[1],0,y1,W,H-y1);set(B[2],0,y0,x0,y1-y0);set(B[3],x1,y0,W-x1,y1-y0);
    const R=o.querySelector(".cmR");set(R,x0,y0,x1-x0,y1-y0);
    /* sem botão "ok", o próprio alvo é o botão: o anel deixa o toque passar */
    R.style.pointerEvents="none";
    const P=o.querySelector(".cmP"),LS=CMSTEPS.filter(x=>x.id!=="vira0"),n=(s.id==="vira0"?LS.findIndex(x=>x.id==="vira"):LS.indexOf(s))+1;o.querySelector(".cmN").textContent=`Passo ${n} de ${LS.length}`;o.querySelector(".cmX").innerHTML=s.t;
    const ok=o.querySelector(".cmOk");ok.style.display=s.ok?"block":"none";ok.textContent=s.ok||"";
    /* também bloqueia o próprio alvo quando o passo é de ler (tem "ok") */
    R.style.pointerEvents=s.ok?"auto":"none";
    const below=y1+16,ph=P.offsetHeight||150;P.style.top=(below+ph<H-12?below:Math.max(12,y0-16-ph))+"px"})}
/* o toque no alvo conclui o passo (deixa o clique seguir pro jogo) */
if(typeof document!=="undefined"&&document.addEventListener)document.addEventListener("click",e=>{if(!CM.on||!CM.el)return;const s=cmStep();if(!s||s.ok)return;if(CM.el.contains(e.target)){cmDone(s.id);if(s.id==="ret")TC.cmPl=1;if(s.id==="fecha")TC.cmPl2=1;setTimeout(cmUpdate,30)}},true);
{const _r=render;render=function(){const r=_r.apply(this,arguments);try{if(typeof document!=="undefined"){if(cmT()){setTimeout(cmUpdate,0);setTimeout(cmUpdate,350)}else cmHide()}}catch(e){logE(e)}return r}}
if(typeof window!=="undefined"&&window.addEventListener){window.addEventListener("resize",()=>{if(CM.on)cmUpdate()});window.addEventListener("scroll",()=>{if(CM.on)cmUpdate()},{passive:true})}
/* o jogo não anda enquanto um passo de leitura está na tela */
{const _st=stepTick;stepTick=function(X,Mm){if(CM.hold&&Mm&&Mm.tu2===1){return}return _st.apply(this,arguments)}}
/* sem os balões antigos e sem o cartão de decisão no 1º jogo: quem guia é o tutorial */
{const _tj=tcJogo;tcJogo=function(n){const r=_tj.apply(this,arguments);try{if(n===0&&M){M.tu2c=1;TC.ens[0]=9}}catch(e){}return r}}
try{if(typeof document!=="undefined"&&document.head){const st=document.createElement("style");st.textContent=
 "#cmO{position:fixed;inset:0;z-index:200;display:none;pointer-events:none}#cmO .cmB{position:fixed;background:rgba(4,5,7,.8);pointer-events:auto}"+
 "#cmO .cmR{position:fixed;border:2px solid #2EE6C4;border-radius:14px;box-shadow:0 0 0 6px rgba(46,230,196,.22),0 0 28px rgba(46,230,196,.45);animation:cmP 1.6s ease-in-out infinite}"+
 "@keyframes cmP{50%{box-shadow:0 0 0 10px rgba(46,230,196,.12),0 0 36px rgba(46,230,196,.55)}}"+
 "#cmO .cmP{position:fixed;left:14px;right:14px;max-width:460px;margin:0 auto;background:#E9EEF3;color:#0B0E13;border-radius:18px;padding:14px 16px 16px;pointer-events:auto;box-shadow:0 12px 32px rgba(0,0,0,.5)}"+
 "#cmO .cmH{display:flex;justify-content:space-between;align-items:center;margin-bottom:6px}#cmO .cmN{font-size:.72rem;letter-spacing:.12em;text-transform:uppercase;font-weight:700;color:#5B6B60}"+
 "#cmO .cmSk{border:0;background:none;color:#5B6B60;font:inherit;font-size:.8rem;min-height:32px;text-decoration:underline}"+
 "#cmO .cmX{margin:0;font-size:1rem;line-height:1.45}#cmO .cmX b{font-weight:800}#cmO .cmOk{margin-top:12px;width:100%;background:#0B0E13!important;color:#2EE6C4!important;border:0!important}";
 document.head.appendChild(st)}}catch(e){}
