/* sketch 177 (14/dez): varredura, lote 2: partida e listas de jogador com cara de jogo.
   - Placar: escudos dos dois times, placar num painel escuro com dígitos grandes; menos texto miúdo.
   - "Chance!", "Perigo!", "Salvou!": cartões escuros com cor por tipo e entrada animada (era um quadro creme).
   - Gritos: cartões com volume; o indicado brilha.
   - Nota de jogador (o número na bolinha): cor por faixa, como em jogo de cartas (ouro 80+, verde 72+, azul 65+,
     cinza abaixo) em todas as listas: elenco, mercado, escalação. */
function ovr177(root){root.querySelectorAll(".pkn,.ovrB,.pkr > b:first-child").forEach(b=>{if(b.dataset.o177)return;const v=parseInt(b.textContent,10);if(!(v>0&&v<100))return;b.dataset.o177=1;b.classList.add("o177",v>=80?"t4":v>=72?"t3":v>=65?"t2":"t1")})}
function sb177(root){const sb=root.querySelector(".sb .sbT");if(!sb||sb.dataset.s177)return;sb.dataset.s177=1;const T=sb.querySelectorAll(".tm");if(T.length<2)return;
  let me="";try{me=S.car?S.car.me:S.mode==="nat"?"":(S.dlNm||"")}catch(e){}const nm=[me,(M&&M.opp&&M.opp.name)||""];
  T.forEach((t,i)=>{if(!nm[i])return;try{t.insertAdjacentHTML("afterbegin",`<span class="sbE">${escH(nm[i],30)}</span>`)}catch(e){}})}
{const _r=render;render=function(){const r=_r.apply(this,arguments);try{if(typeof document==="undefined")return r;const root=document.getElementById("app");if(!root||!root.querySelector||!root.classList||typeof document.createElement!=="function")return r;
  ovr177(root);if(scr==="match"||scr==="sumula")sb177(root)}catch(e){logE(e)}return r}}
try{if(typeof document!=="undefined"&&document.head&&document.createElement){const st=document.createElement("style");st.textContent=`
#app .sb{background:linear-gradient(180deg,#1D252E,#12161C)!important;border:1px solid #2C3845!important;border-radius:20px!important;box-shadow:0 8px 20px rgba(0,0,0,.4),inset 0 1px 0 rgba(255,255,255,.07)!important;padding:10px 12px!important}
#app .sb .sbT{align-items:center}#app .sb .tm{display:flex;flex-direction:column;gap:2px;min-width:0}#app .sb .tm.r{align-items:flex-end}
#app .sbE{display:block;margin-bottom:2px}#app .sb .tm b{font-size:.95rem}#app .sb .tm small{font-size:.66rem}
#app .sb .n{background:#0B0D11;border:1px solid #2C3845;border-radius:14px;padding:4px 12px 2px;font-size:2.8rem!important;color:#2EE6C4!important;text-shadow:0 0 14px rgba(46,230,196,.35);box-shadow:inset 0 2px 8px rgba(0,0,0,.6)}
#app .fx{border-radius:18px!important;border:1px solid #2C3845!important;background:linear-gradient(180deg,#1D252E,#11161D)!important;color:#E9EEF3!important;box-shadow:0 8px 20px rgba(0,0,0,.35)!important;animation:fx177 .28s cubic-bezier(.2,1.4,.4,1)}
#app .fx b{font-stretch:65%!important;font-weight:900!important;font-size:2.3rem!important;font-style:italic;letter-spacing:.01em;text-transform:uppercase}
#app .fx span{color:#C3CCD5!important}
#app .fx.pre b{color:#2EE6C4!important;text-shadow:0 0 18px rgba(46,230,196,.4)}#app .fx.pre{border-color:#16302B!important;background:radial-gradient(90% 90% at 50% 0%,rgba(46,230,196,.18),#11161D 70%)!important}
#app .fx.ms b{color:#C3CCD5!important}#app .fx.gt b{color:#E8865A!important}#app .fx.gu b{color:#5FD38E!important}
@keyframes fx177{from{transform:scale(.85);opacity:0}to{transform:none;opacity:1}}
#app .shG{background:linear-gradient(180deg,#222A34,#1A2129)!important;border:1px solid #2C3845!important;border-radius:16px!important;box-shadow:0 3px 0 #0D1117,inset 0 1px 0 rgba(255,255,255,.06)!important}
#app .shG.best{border-color:#2EE6C4!important;box-shadow:0 3px 0 #12806C,0 0 16px rgba(46,230,196,.18),inset 0 1px 0 rgba(255,255,255,.08)!important}
#app .shG:disabled{opacity:.45}
#app .chip[data-act="vibT"]{background:transparent!important;box-shadow:none!important;border:1px solid #2F3843!important;color:#9AA79E!important;font-weight:700!important;min-height:36px}
.o177{display:inline-flex!important;align-items:center;justify-content:center;border-radius:12px!important;font-stretch:70%;font-weight:900!important;border:0!important;box-shadow:inset 0 1px 0 rgba(255,255,255,.35),0 2px 0 rgba(0,0,0,.35)}
.o177.t4{background:linear-gradient(160deg,#A6F9E9,#1FBF9F 60%,#12806C)!important;color:#16302B!important}
.o177.t3{background:linear-gradient(160deg,#7FE3A8,#2FA862 60%,#1E7A45)!important;color:#06200F!important}
.o177.t2{background:linear-gradient(160deg,#8CC4FF,#3C82D6 60%,#2A5FA3)!important;color:#061529!important}
.o177.t1{background:linear-gradient(160deg,#C9D0CB,#8E9992 60%,#69736C)!important;color:#13161A!important}
`;document.head.appendChild(st)}}catch(e){}
