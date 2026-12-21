/* sketch 151 (14/dez): jogo ao vivo e pausa.
   1. Três velocidades: Lenta, Normal, Rápida. Lenta é a padrão na Taça e nos 5 primeiros jogos da carreira, até a pessoa escolher.
   2. Na pausa, um cartão de decisão no topo: o auxiliar diz UMA coisa e o botão faz ("Trocar pra contra-ataque" / "Manter").
      A leitura completa continua na aba Auxiliar.
   3. Gênero certo nos planos: "a pressão alta", "a bola na área" (antes "o pressão alta"). */
const SPDK="prancheta-spd";let SPDS=null;/* escolha desta sessão; null = automática */
function spdLoad(){try{const v=localStorage.getItem(SPDK);return v==null?null:+v}catch(e){return null}}
function spdNow(){if(SPDS!=null)return SPDS;const v=spdLoad();if(v!=null)return v;
  if(typeof TC!=="undefined"&&TC)return 0;const car=S&&S.car;if(car&&(car.played||0)<5)return 0;if(S&&!car&&S.mode)return 1;return 1}
function spdSet(v){SPDS=v;try{localStorage.setItem(SPDK,String(v))}catch(e){}fast=v===2}
const SPDT=[1100,520,150],SPDF=[1.6,1,1];
loop=function(){clearTimeout(timer);if(M.done){if(M.pensPending){pkStart();return}endSave();stab="res";go("sumula");return}if(M.paused){tab=M.alert?"time":"aux";render();window.scrollTo(0,0);return}
  const sp=spdNow();fast=sp===2;
  timer=setTimeout(()=>{const lg=M.log.length,gn=M.goals.length;M.sgf=M.gf;M.sga=M.ga;stepTick(S,M);if(typeof refWh==="function"&&!fast)refWh(lg);
    {const c=M.cur;M.ball=[clamp(50+((c.us.ATK/c.th.DEF)-(c.th.ATK/c.us.DEF))*70+(Math.random()*26-13),12,88),15+Math.random()*70]}
    hold=M.log.length-lg;const ng=M.goals.slice(gn);ng.forEach(g=>{g.hid=true});let gi=0;const q=M.ev.map(e=>Object.assign({},e,{g:e.goal?ng[gi++]:null}));
    const after=()=>{if(M.done&&M.pensPending){render();timer=setTimeout(pkStart,900);return}if(M.done){endSave();render();timer=setTimeout(()=>{stab="res";go("sumula")},900);return}if(M.paused){loop();return}render();loop()};
    if(q.length)playFx(q,after);else{hold=0;after()}
  },SPDT[sp]||520)};
playFx=function(q,done){const k=SPDF[spdNow()]||1;
  if(!q.length){fx=null;hold=0;M.sgf=M.gf;M.sga=M.ga;done();return}
  const e=q.shift();fx={ev:e,ph:"pre"};render();
  timer=setTimeout(()=>{if(!fx)return;fx.ph="res";if(e.goal){sfxGoal(e.us,e);if(e.us)M.sgf++;else M.sga++;if(e.g)e.g.hid=false}else if(typeof sfxUuuh==="function")sfxUuuh(e.us);render();if(e.goal&&!fast){fxShake(e.us);if(e.us)confete(70)}
    timer=setTimeout(()=>playFx(q,done),fast?350:k*(e.goal?(rmOn()?1800:3200):(!e.us?1500:900)))},fast?220:850*k)};
const spdBar=()=>{const s=spdNow();return `<div class="spdB" role="group" aria-label="Velocidade do jogo">${["Lenta","Normal","Rápida"].map((t,i)=>`<button class="${s===i?"on":""}" data-act="spd3" data-v="${i}" aria-pressed="${s===i}">${t}</button>`).join("")}</div>`};
{const _ca=clubAct;clubAct=function(a,v,b){
  if(a==="spd3"){spdSet(+v);render();return true}
  if(a==="speed"){spdSet(v==="1"?2:1);render();return true}
  if(a==="v2Keep"&&M){(M.v2k=M.v2k||{})[M.paused||"x"]=1;render();return true}
  return _ca.apply(this,arguments)}}
{const _tn=tcNovo;tcNovo=function(){const r=_tn.apply(this,arguments);if(r){SPDS=spdLoad();fast=false}return r}}
/* artigo certo pra cada plano */
const PLART={pressao:"a pressão alta",posse:"a posse de bola",retranca:"a retranca e contra-ataque",area:"a bola na área",equil:"o jogo equilibrado"};
{const _pt=planTip;planTip=function(){const t=_pt.apply(this,arguments);const F="(pressão alta|posse de bola|bola na área|retranca e contra-ataque)";
  return t.replace(new RegExp("contra o "+F,"g"),"contra a $1").replace(new RegExp("Cuidado: o "+F,"g"),"Cuidado: a $1").replace(new RegExp("cuidado: o "+F,"g"),"cuidado: a $1")
   .replace(new RegExp("para o seu "+F,"g"),"para a sua $1").replace(new RegExp("jogam no "+F,"g"),"jogam na $1").replace(/o equilibrado deles/g,"o jogo equilibrado deles")}}
/* cartão de decisão da pausa */
function v2Dec(){if(!M||!M.paused||M.alert||M.done)return "";if((M.v2k||{})[M.paused])return "";const O=M.opp;if(!O||!O.plan||!COUNTER[O.plan])return "";
  const mine=planOf(S.ins,S,true),c=COUNTER[O.plan],rec=c[0],ok=mine&&c.includes(mine);
  const tired=act(S).filter(s=>s.pos!=="GOL").sort((a,b)=>a.p.sta-b.p.sta)[0],tz=tired&&tired.p.sta<60?tired:null;
  let t,act1="";
  if(!ok){t=`Eles jogam com ${PLART[O.plan]}. Troca pra ${PLANS[rec][0].toLowerCase()}: eles ${WHYP[O.plan]}.`;act1=`<button class="btn" data-act="plan" data-v="${rec}">Trocar pra ${esc(PLANS[rec][0].toLowerCase())}</button>`}
  else if(tz){t=`O plano está certo. ${tz.p.name} está com ${Math.round(tz.p.sta)}% de fôlego: se for trocar alguém, é ele.`;act1=`<button class="btn" data-act="tab" data-v="time">Fazer a troca</button>`}
  else t=`Seu plano encaixa contra ${PLART[O.plan]} deles. Eu manteria.`;
  let ax="Seu auxiliar";try{const n=stf17(S.car,"aux").n;if(n)ax=n}catch(e){}
  return `<div class="card v2Dec"><p class="small muted" style="margin:0 0 4px">${esc(ax)} recomenda</p><p class="v2DecT">${esc(t)}</p><div class="v2DecB">${act1}<button class="btn alt" data-act="v2Keep">${act1?"Manter":"Ok"}</button></div></div>`}
{const _vm=V.match;V.match=function(){let h=_vm.apply(this,arguments);try{
  h=h.replace(/<div class="row" style="margin-top:(8|10)px"><button class="chip" data-act="speed" data-v="0"[\s\S]*?<\/div>/g,m=>{const vb=m.match(/<button[^>]*data-act="vib[^"]*"[\s\S]*?<\/button>/);return spdBar()+(vb?`<div class="row" style="margin-top:4px">${vb[0]}</div>`:"")});
  if(M&&M.paused&&!(typeof fx!=="undefined"&&fx)&&!M.tu2c){const d=v2Dec();if(d){const k=h.indexOf('<div class="tabs');if(k>=0)h=h.slice(0,k)+d+h.slice(k)}
    if(!/class="spdB"/.test(h)){const r=h.lastIndexOf('data-act="resume"');if(r>0){const s=h.lastIndexOf("<",r);h=h.slice(0,s)+spdBar()+h.slice(s)}}}
  }catch(e){logE(e)}return h}}
try{if(typeof document!=="undefined"&&document.head){const st=document.createElement("style");st.textContent=
 ".spdB{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:4px;background:var(--card2,#19222D);border-radius:12px;padding:4px;margin:8px 0}"+
 ".spdB button{min-height:38px;border:0;border-radius:9px;background:transparent;color:var(--muted,#8E9AA7);font:inherit;font-size:.85rem}.spdB button.on{background:#2C3845;color:var(--ink,#E9EEF3);font-weight:700}"+
 ".v2Dec{border:1px solid #3A5A45!important;background:#181E26!important}.v2DecT{margin:0 0 12px;font-stretch:80%;font-weight:800;font-size:1.25rem;line-height:1.2}"+
 ".v2DecB{display:flex;gap:8px}.v2DecB .btn{flex:1;margin:0;min-height:48px;width:auto}";document.head.appendChild(st)}}catch(e){}
