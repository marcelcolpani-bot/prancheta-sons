/* sketch 175 (14/dez): pele de jogo no jogo inteiro (Marcel: "quero mais cara de jogo e menos cara de planilha... gostei dos
   botões mais arredondados, mas ainda não parece os jogos que eu baixo").
   Só visual, vale pra todas as telas: fundo com luz de estádio; botões com volume e sombra embaixo que afundam no toque;
   cartões com brilho no topo e profundidade; títulos e números em fonte condensada e pesada; abas e chips com cara de
   botão de jogo; barras de progresso grossas com brilho; menu de baixo com a aba ativa em destaque. */
try{if(typeof document!=="undefined"&&document.head&&document.createElement){const st=document.createElement("style");st.id="skin175";st.textContent=`
body{background:#0B140F radial-gradient(120% 60% at 50% -10%,#1F4A31 0%,#11251A 38%,#0B140F 75%) fixed!important}
body::before{content:"";position:fixed;inset:0;pointer-events:none;z-index:0;background:repeating-linear-gradient(90deg,rgba(255,255,255,.018) 0 44px,transparent 44px 88px);mask-image:linear-gradient(180deg,#000 0%,transparent 55%)}
#app{position:relative;z-index:1}
#app .top h2,#app > h2,#app h2{font-stretch:68%;font-weight:900;letter-spacing:-.01em;text-shadow:0 2px 0 rgba(0,0,0,.35)}
#app .top h2{font-size:2rem}
#app h3,#app summary b,#app .lsSec b{font-stretch:75%;font-weight:900;letter-spacing:.005em}
#app .card,#app details.card{background:linear-gradient(180deg,#1A2920 0%,#141F19 100%)!important;border:1px solid #2A3C31!important;border-radius:20px!important;box-shadow:inset 0 1px 0 rgba(255,255,255,.06),0 6px 16px rgba(0,0,0,.28)!important}
#app .btn{border-radius:16px!important;font-weight:900!important;font-stretch:80%;font-size:1.06rem;letter-spacing:.01em;min-height:50px;border:0!important;
 background:linear-gradient(180deg,#FFDD5C 0%,#F2C230 52%,#DBA81B 100%)!important;color:#1A2A1F!important;box-shadow:0 4px 0 #9C7410,0 10px 20px rgba(0,0,0,.3),inset 0 1px 0 rgba(255,255,255,.55)!important;transition:transform .06s,box-shadow .06s}
#app .btn:active:not(:disabled){transform:translateY(3px);box-shadow:0 1px 0 #9C7410,0 4px 10px rgba(0,0,0,.3),inset 0 1px 0 rgba(255,255,255,.5)!important}
#app .btn.alt{background:linear-gradient(180deg,#2C4135 0%,#22342A 100%)!important;color:#F2EFE4!important;box-shadow:0 4px 0 #0F1A14,0 8px 16px rgba(0,0,0,.28),inset 0 1px 0 rgba(255,255,255,.1)!important}
#app .btn.alt:active:not(:disabled){box-shadow:0 1px 0 #0F1A14,inset 0 1px 0 rgba(255,255,255,.1)!important}
#app .btn:disabled,#app .btn[disabled]{background:#1B2620!important;color:#6F7D73!important;box-shadow:0 3px 0 #0F1A14!important;border:0!important}
#app .dock .btn{min-height:56px;font-size:1.15rem}
#app .chip{border-radius:999px!important;font-weight:800!important;background:linear-gradient(180deg,#24362B,#1C2B22)!important;border:1px solid #2F4337!important;color:#DDE3DE!important;box-shadow:0 2px 0 #0F1A14,inset 0 1px 0 rgba(255,255,255,.06)!important}
#app .chip[aria-pressed="true"],#app .chip.on{background:linear-gradient(180deg,#FFDD5C,#F2C230 60%,#DBA81B)!important;color:#1A2A1F!important;border-color:#F2C230!important;box-shadow:0 2px 0 #9C7410,inset 0 1px 0 rgba(255,255,255,.5)!important}
#app .tabs{background:#0F1A14!important;border:1px solid #24332A!important;border-radius:16px!important;padding:4px!important;box-shadow:inset 0 2px 6px rgba(0,0,0,.35)!important}
#app .tabs button{border-radius:12px!important;font-weight:800!important}
#app .tabs button[aria-selected="true"],#app .lsTabs button[aria-selected="true"]{background:linear-gradient(180deg,#FFDD5C,#F2C230 60%,#DBA81B)!important;color:#1A2A1F!important;box-shadow:0 2px 0 #9C7410,inset 0 1px 0 rgba(255,255,255,.5)!important}
#app .tabs.ic button[aria-selected="true"]{background:linear-gradient(180deg,#FFDD5C,#F2C230 60%,#DBA81B)!important;color:#1A2A1F!important}
#app .v2Seg{background:#0F1A14!important;box-shadow:inset 0 2px 6px rgba(0,0,0,.35)}#app .v2Seg button[aria-selected="true"]{background:#24362B!important;color:#F2C230!important;box-shadow:inset 0 -2px 0 #F2C230,0 2px 0 #0F1A14}
#app .lsTabs{background:#0F1A14!important;box-shadow:inset 0 2px 6px rgba(0,0,0,.35)}
#app .prog,#app .ps4Bar{height:10px!important;border-radius:99px!important;background:#0F1A14!important;box-shadow:inset 0 1px 3px rgba(0,0,0,.5)}
#app .prog i,#app .ps4Bar i{border-radius:99px;background:linear-gradient(90deg,#3DBE74,#7BE3A4)!important;box-shadow:0 0 10px rgba(61,190,116,.45)}
#app .nvNav{background:linear-gradient(180deg,#14211A,#0C1510)!important;border-top:1px solid #2A3C31!important;box-shadow:0 -8px 20px rgba(0,0,0,.35)!important}
#app .nvNav button{position:relative;font-weight:800!important}
#app .nvNav button.on{color:#F2C230!important}
#app .nvNav button.on::before{content:"";position:absolute;top:4px;left:50%;transform:translateX(-50%);width:54px;height:34px;border-radius:12px;background:radial-gradient(closest-side,rgba(242,194,48,.28),rgba(242,194,48,0));z-index:-1}
#app .nvNav button.on svg{filter:drop-shadow(0 0 6px rgba(242,194,48,.55))}
#app .v2St b,#app .v2Stat b,#app .ps4Lv b{font-stretch:68%;font-weight:900}
#app .v2Hero,#app .lsHero,#app .ps4Hero{box-shadow:0 10px 26px rgba(0,0,0,.4),inset 0 1px 0 rgba(255,255,255,.08)!important}
#app .mode,#app .lsF,#app .lsO,#app .lsKit,#app .lsP,#app .abR,#app .lsRow,#app .lsCat,#app .lsEv{box-shadow:inset 0 1px 0 rgba(255,255,255,.06),0 4px 12px rgba(0,0,0,.25)}
#app .muted{color:#9AA79E}
#app input,#app select,#app textarea{border-radius:14px!important}
`;document.head.appendChild(st)}}catch(e){}
