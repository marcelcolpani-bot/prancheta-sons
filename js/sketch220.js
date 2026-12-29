/* sketch 220: vontade de jogar + movimento no campinho da partida.
   Campinho: jogadores e bola deslizam entre um momento e outro com aceleração e freio (antes pulavam), e os
   jogadores "respiram" parados, cada um no seu tempo (ação sobreposta). Respeita reduzir movimento.
   Vontade de jogar (revisor: "falta um próximo objetivo sempre visível").
   Faixa no topo do Início do hub (Carreira offline): a meta principal do ano, onde você está agora e se está no
   caminho; todas as metas ficam no Clube. */
var M220={};
(function(){
 function strip(S){try{const car=S.car;if(!car||car.ol||car.ch||typeof M204==="undefined"||!M204.bd||!M204.prog)return "";if(M204.temBd&&!M204.temBd(car)){const v=car.goal,pos=standing(S.season).findIndex(r=>r.me)+1;return v?`<div class="ms220 ${pos<=v?"ok":"no"}"><span class="msL">Sua meta como dono</span><b>Terminar a liga em ${v}º ou melhor</b><span class="msN">agora: ${pos}º · ${pos<=v?"no caminho":"abaixo"}</span></div>`:""}const B=M204.bd(car),G=(B.goals||[]).filter(g=>g.y===car.year&&!g.done);if(!G.length)return "";
  const g=G.find(x=>x.k==="liga")||G[0],p=M204.prog(S,g),n=G.length,ok=G.filter(x=>{try{return M204.prog(S,x).ok}catch(e){return false}}).length;
  return `<div class="ms220 ${p.ok?"ok":"no"}"><span class="msL">Meta do ano</span><b>${esc(g.txt.replace(/^Promessa: /,""))}</b><span class="msN">agora: ${esc(String(p.now))} · ${p.ok?"no caminho":"abaixo"}${n>1?` · ${ok} de ${n} metas em dia`:""}</span></div>`}catch(e){return ""}}
 if(typeof V!=="undefined"&&V.hub){const _h=V.hub;V.hub=function(){let h=_h.apply(this,arguments);try{if(typeof htab!=="undefined"&&htab==="jogo"&&S&&S.car){const c=strip(S);if(c){const k=h.indexOf('<div class="card');h=k>=0?h.slice(0,k)+c+h.slice(k):c+h}}}catch(e){logE(e)}return h}}
 M220.strip=strip;
 try{if(typeof document!=="undefined"&&document.head&&document.createElement){const st=document.createElement("style");st.textContent=`
 html body #app .ms220{display:block;width:100%;text-align:left;margin:0 0 12px;padding:10px 14px;border-radius:14px;border:1px solid rgba(255,255,255,.1);background:linear-gradient(90deg,rgba(46,230,196,.10),rgba(46,230,196,.02));color:inherit;font:inherit}
 html body #app .pitch .pd{transition:left .55s cubic-bezier(.3,.1,.2,1),top .55s cubic-bezier(.3,.1,.2,1)!important}
 html body #app .pitch .ball{transition:left .5s cubic-bezier(.2,.7,.2,1),top .5s cubic-bezier(.2,.7,.2,1)!important}
 html body #app .pitch .pd > svg{animation:pd220 1.9s ease-in-out infinite alternate}
 html body #app .pitch .pd:nth-of-type(3n) > svg{animation-duration:2.3s;animation-delay:-.7s}html body #app .pitch .pd:nth-of-type(3n+1) > svg{animation-duration:1.7s;animation-delay:-1.1s}
 @keyframes pd220{from{transform:translate(0,0)}to{transform:translate(.6px,-1.2px)}}
 @media (prefers-reduced-motion:reduce){html body #app .pitch .pd > svg{animation:none}html body #app .pitch .pd,html body #app .pitch .ball{transition:none!important}}
 .ms220 .msL{display:block;font-size:11px;letter-spacing:.14em;text-transform:uppercase;opacity:.6}.ms220 b{display:block;font-size:15px;margin:2px 0}
 .ms220 .msN{font-size:13px;opacity:.85}.ms220.ok .msN{color:#8fe3a8}.ms220.no .msN{color:#ffb1a6}`;document.head.appendChild(st)}}catch(e){}
})();
