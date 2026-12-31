/* 348 (30/dez, Marcel: "faz uma busca de todos esses errinhos... mede o tamanho de tudo"): acabamento das telas no celular.
   Só visual e ordem das peças: nada aqui mexe em regra nem em sorteio. Nasceu de uma varredura de umas 550 telas, medidas em 390, 360 e 320 px.
   1. RODAPÉ: tela sem o menu de baixo guardava 68px pra ele. Agora o botão encosta na borda, respeitando a área segura.
   2. ORDEM: aviso e "Primeira vez aqui" não empurram mais as abas; no Patrocínio, as três propostas vêm antes do resto.
   3. ESPAÇO, CORTE E TAMANHO: peças coladas, nomes cortados, textos espremidos ao lado de botão largo. */
var A348={};
(function(){
 const real=typeof document!=="undefined"&&!!document.head&&!!document.body&&typeof document.createElement==="function"&&typeof document.querySelector==="function";
 if(!real||typeof render!=="function")return;
 const app=()=>document.getElementById("app");
 function ordem(R){if(!R||!R.children)return;
  /* abas do hub sempre no topo */
  if(scr==="hub"){const n=R.querySelector(":scope > .nvSub");if(n){const L=[n];let x=n.nextElementSibling;while(x&&x.matches(".v2Seg,.cpK,.nvOld")){L.push(x);x=x.nextElementSibling}
     const s=R.querySelector(":scope > .v2Seg");if(s&&!L.includes(s))L.push(s);let ref=R.firstElementChild;if(ref!==n||L.some((e,i)=>R.children[i]!==e))L.reverse().forEach(e=>R.insertBefore(e,R.firstElementChild))}
   /* patrocínio: a escolha primeiro */
   const sp=R.querySelector('[data-act="spon"]'),top=R.querySelector(":scope > .top");if(sp&&top){let bl=sp;while(bl.parentElement&&bl.parentElement!==R)bl=bl.parentElement;
     let ref=bl;for(const e of [...R.children]){if(e===bl)break;if(e.matches(".mchS,.card,details,.ms220")&&!e.contains(sp)&&!e.matches(".in241")){ref.after(e);ref=e}}}}
  /* compartilhar fica dentro da rolagem, não debaixo do rodapé */
  if(scr==="sumula"){const d=R.querySelector(":scope > .dock"),c=R.querySelector(":scope > .sh222");if(d&&c&&(d.compareDocumentPosition(c)&4))d.before(c)}
  /* conquistas: a aba escolhida aparece */
  if(scr==="conq"){const t=R.querySelector(".cqT"),o=t&&t.querySelector('[aria-selected="true"]');if(o&&t.scrollWidth>t.clientWidth)t.scrollLeft=Math.max(0,o.offsetLeft-t.offsetLeft-(t.clientWidth-o.offsetWidth)/2)}}
 A348.ordem=ordem;
 {const _r=render;render=function(){const r=_r.apply(this,arguments);try{ordem(app())}catch(e){try{logE(e)}catch(x){}}return r}}
 const st=document.createElement("style");st.textContent=`
 /* 1. rodapé */
 body.nv #app:has(>.dock):not(:has(>.nvNav)){padding-bottom:0;margin-bottom:calc(-1*env(safe-area-inset-bottom,0px))}
 body.nv #app:not(:has(>.nvNav))>.dock{bottom:0;padding-bottom:calc(max(env(safe-area-inset-bottom,0px),6px) + 4px)}
 body.nv #app:has(>.nvNav):has(>.dock){padding-bottom:calc(68px - env(safe-area-inset-bottom,0px))}
 body.nv #app:not(:has(>.dock)):not(:has(>.nvNav)){padding-bottom:28px}
 #app .dock .btn{min-height:50px}
 /* 2. respiro entre peças que encostavam */
 #app>.mchS,#app>.ms220,#app>.dr218.off219,#app>.nvSec,#app>.mk2W,#app>.pvC{margin-top:12px!important}
 #app>.card+.tabs,#app>.shS+.tabs,#app>.sb+.tabs{margin-top:12px}
 #app>.card+.row.pvCh{margin-top:12px}#app>.row+.row{margin-top:8px}
 #app>.cvBan,#app>.card+.mk3F,#app>.card+button:not(.ach219){margin-top:12px}
 #app>.card+p.small.muted{margin-top:12px!important}#app>.card+.plnR{margin-top:12px}
 #app>.nvSub:first-child{margin-top:4px}#app>.exK{margin-top:8px}#app>.v2Seg{margin-top:8px;margin-bottom:0}#app>.v2Seg+.card,#app>.card.in241+.card{margin-top:12px!important}
 /* 3. nomes de time inteiros: duas linhas em vez de reticências */
 #app .tab .tn>span:last-child{white-space:normal;overflow:hidden;display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:3;line-height:1.12;text-overflow:clip}
 .tq211 .tqSc span{white-space:normal;line-height:1.15}
 /* vestiário: o aviso não gruda na fala */
 #app .vf .chip{gap:8px;padding-left:10px;padding-right:10px}#app .vf .chip .vRk{margin:0;line-height:1.15;text-align:left}#app .vf .chip[aria-pressed="true"] .vRk{color:#3A1D00}
 /* loja: texto ganha a linha, botão só o que precisa */
 #app .solC .row>div,#app .edC .row>div{flex:1 1 0;min-width:0}#app .solC .row>.chip,#app .edC .row>.chip{flex:0 0 auto;width:auto;max-width:42%;padding-left:14px;padding-right:14px}
 /* duelo: o anel do escudo não cobre o texto */
 #app .dlT{gap:24px;padding-left:10px}
 /* comparar no mercado: barras de verdade */
 #app .cmpC table,#app .cmpC tbody{display:block}#app .cmpC tr{display:grid;grid-template-columns:54px minmax(0,1fr) 108px minmax(0,1fr) 54px;align-items:center;column-gap:4px}#app .cmpC td{display:block;width:auto!important}
 #app .cmpC tr:first-child td:first-child{grid-column:1/3}#app .cmpC tr:first-child td:last-child{grid-column:4/6}#app .cmpC .bar{width:100%}
 /* mercado: ficha ao lado do resumo, botões na largura toda */
 #app .mkD:has(.btn){display:block}#app .mkD:has(.btn)>.fig{float:left;width:138px;margin:0 14px 10px 0}#app .mkD:has(.btn) .btn{clear:both}#app .mkD:has(.btn)::after{content:"";display:block;clear:both}
 /* conquistas: a barra repetia o anel e espremia o texto */
 #app:has(.cqT) .card>.pvB{display:none}
 /* campinho ao vivo */
 .pbTv .pbDir{font-size:11px;letter-spacing:.06em;right:8px;bottom:5px;padding:4px 8px;border-radius:7px;background:rgba(9,12,16,.78);z-index:3}.pbTv .pbLive{font-size:11px}
 /* carta grande: idade e nomes dos atributos legíveis */
 #app .fig.img .cG i{font-size:max(5.4cqw,8px)!important;letter-spacing:.02em;opacity:.85!important}
 #app .fig.img .cAge{font-size:max(7.4cqw,11px)!important}#app .fig.img .cAge small{font-size:max(6cqw,9px)!important}#app .fig.img .cAge em{font-size:max(5.4cqw,8px)!important}
 #app .fig.img .cAge{max-width:none!important;overflow:visible!important}
 /* campos de texto com a letra do jogo */
 #app input,#app textarea,#app select{font-family:"Space Grotesk",sans-serif}
 /* linha do tempo: o nome do jogo não cola no 0' */
 #app .tlx{gap:10px}#app .tlx span:nth-child(2){text-align:center;flex:1}
 html body #app .more222>summary,html body #app .mais222>summary{font-size:1rem!important;line-height:1.3!important}
 #app .v2HelpB{position:relative}#app .v2HelpB::after{content:"";position:absolute;inset:-6px 0}
 #app>.sec+.exd219,#app>.drCov+.drHint{margin-top:2px!important}#app>.pvCh{margin-top:10px!important}
 #app .pk2{margin-top:12px}#app>.pill+.tabs,#app>.row+.tabs,#app>.top+.tabs{margin-top:10px}
 #app>.evL+.tabs{margin-top:10px}#app .mkT b{font-size:1.3rem;white-space:nowrap}
 #app .tabs.ic img.tIc[src*="abas-1-2"],#app .tabs.ic img.tIc[src*="abas-2-1"]{transform:scale(1.8)}#app .tabs.ic [aria-selected="true"] img.tIc{filter:brightness(0) opacity(.75)}
 /* amostras de cor maiores pro dedo */
 #app .pc{min-height:40px}
 `;document.head.appendChild(st);
})();
