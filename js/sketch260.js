/* sketch 260 (22/dez, Marcel: "moral e torcida mudam algo no online?" e "pode ser [explicar], só na carreira online").
   No Campeonato online, tocar em moral ou torcida (topo do Início) abre uma tela curta: quanto vale agora, o que mexeu e como melhorar.
   No ranking, duelo, desafio e liga de amigos a torcida não existe e a moral só vale dentro do jogo: a conversa do intervalo avisa isso. */
var M260={};
(function(){
 if(typeof V==="undefined"||typeof carMoral!=="function")return;
 const isO=X=>!!(X&&X.car&&X.car.ol),n1=v=>(Math.round(v*10)/10).toString().replace(".",","),sg=v=>(v>0?"+":"")+n1(v);
 /* diário da moral: últimos jogos */
 {const _cm=carMoral;carMoral=function(S,M){const o=isO(S),L=o?squad(S):[],a=L.map(p=>p.moral||0),r=_cm.apply(this,arguments);try{if(o&&L.length){const d=L.reduce((x,p,i)=>x+(p.moral||0)-a[i],0)/L.length,res=M.gf>M.ga?"Vitória":M.gf<M.ga?"Derrota":"Empate";
  S.car.moL=[{t:res+" contra o "+(M.opp&&M.opp.name||"adversário"),d:Math.round(d*100)/100}].concat(S.car.moL||[]).slice(0,5)}}catch(e){logE(e)}return r}}
 const linha=(t,d,u)=>`<li><span>${esc(t)}</span><b class="${d>0?"up":d<0?"dn":""}">${d?(d>0?"▲ ":"▼ ")+n1(Math.abs(d))+(u||""):"igual"}</b></li>`;
 const vale=(a,b)=>`<div class="vl260"><b class="${/^\+/.test(a)?"up":/^-/.test(a)?"dn":""}">${a.replace("-","−")}</b><small>${b}</small></div>`;
 function moral(){const L=squad(S),T=S.slots.filter(z=>z.p&&!z.abs).map(z=>z.p),m=L.reduce((a,p)=>a+(p.moral||0),0)/Math.max(1,L.length),pm=S.pm||0,ef=T.reduce((a,p)=>a+vMor(p.moral||0,pm)*100,0)/Math.max(1,T.length),up=L.filter(p=>(p.moral||0)>=1).length,dn=L.filter(p=>(p.moral||0)<=-1),H=S.car.moL||[];
  return `<div class="card main"><small class="muted">Moral do elenco</small><h3 class="nm260">${cap(moralTxt(m))}</h3><div class="br260 mo"><i style="left:${(m+5)*10}%"></i></div><div class="ex260"><small>no chão</small><small>normal</small><small>nas alturas</small></div>
   <div class="g260">${vale(Math.abs(ef)<.05?"0%":sg(ef)+"%","rendimento dos titulares")}${vale(String(up),up===1?"jogador evolui 20% mais":"jogadores evoluem 20% mais")}${vale(String(dn.length),dn.length===1?"jogador evolui 25% menos":"jogadores evoluem 25% menos")}</div></div>
   ${dn.length?`<div class="card"><h3>Quem está pra baixo</h3><ul class="ls260">${dn.slice().sort((a,b)=>a.moral-b.moral).slice(0,5).map(p=>`<li><span>${esc(p.short||p.name)} <small class="muted">${T.includes(p)?"titular":"não está jogando"}</small></span><b class="dn">${moralTxt(p.moral)}</b></li>`).join("")}</ul></div>`:""}
   <div class="card"><h3>O que mexeu</h3>${H.length?`<ul class="ls260">${H.map(x=>linha(x.t,x.d)).join("")}</ul>`:`<p class="small muted">Aparece aqui depois do próximo jogo.</p>`}</div>
   <div class="card"><h3>Como subir</h3><ul class="dc260"><li><b>Vencer, fazer gol e jogar bem.</b> Nota 7,5 ou mais sobe, 5,2 ou menos cai.</li><li><b>Jogar ao vivo e conversar no vestiário.</b> Depois de derrota, apoiar costuma render mais que cobrar.</li><li><b>Rodar o elenco.</b> Quem fica sem jogar perde moral a cada rodada.</li></ul></div>`}
 function torcida(){const car=S.car,f=typeof fanG==="function"?fanG(car):50,k=(f-50)/50,on=Math.abs(k)>=.2,H=car.fanL||[],casa=2*(.8+f/250);
  return `<div class="card main"><small class="muted">Apoio da torcida</small><h3 class="nm260">${esc(typeof fanTxt==="function"?fanTxt(f):"")} <span>${Math.round(f)} de 100</span></h3><div class="br260"><i style="left:${f}%"></i></div>
   <div class="g260">${vale("+"+n1(casa)+"%","rendimento nos jogos em casa")}${vale(on?sg(8*k)+"%":"0%","bilheteria")}${vale(on?sg(5*k)+"%":"0%","dinheiro dos sócios")}</div></div>
   <div class="card"><h3>O que mexeu</h3>${H.length?`<ul class="ls260">${H.slice(0,5).map(x=>linha(x.t,x.d)).join("")}</ul>`:`<p class="small muted">Aparece aqui depois do próximo jogo.</p>`}</div>
   <div class="card"><h3>Como subir</h3><ul class="dc260"><li><b>Vencer.</b> Cada vitória dá perto de 3 pontos, e derrota tira 3.</li><li><b>Emendar vitórias e golear.</b> Quatro seguidas ou 3 gols de diferença valem 1 a mais.</li><li><b>Ganhar clássico, subir de divisão e ser campeão.</b> O título dá 15.</li></ul><p class="small muted">A cada jogo ela puxa um pouco de volta pra 50.</p></div>`}
 const cap=s=>s.charAt(0).toUpperCase()+s.slice(1);
 let TAB="mo";
 V.mt260=function(){if(!isO(S)||!S.season)return `<div class="top"><h2>Moral e torcida</h2><button class="back" data-act="go" data-to="home">Voltar</button></div>`;
  return `<div class="top"><h2>Moral e torcida</h2><button class="back" data-act="mt260b">Voltar</button></div><div class="tb260" role="tablist">${[["mo","Moral"],["to","Torcida"]].map(([k,n])=>`<button role="tab" data-act="mt260" data-v="${k}" aria-selected="${TAB===k}">${n}</button>`).join("")}</div>${TAB==="mo"?moral():torcida()}<p class="small muted" style="margin:0 6px 20px">Vale só no Campeonato online. No ranking e no desafio diário todo mundo começa igual.</p>`};
 {const _ca=clubAct;clubAct=function(a,v,b){if(a==="mt260"&&isO(S)){TAB=v==="to"?"to":"mo";if(scr!=="mt260")go("mt260");else render();return true}
  if(a==="mt260b"){htab="jogo";go("hub");return true}return _ca.apply(this,arguments)}}
 /* conversa do intervalo fora da carreira: diz até onde a moral vale */
 if(typeof vestCard==="function"){const _v=vestCard;vestCard=function(X){let h=_v.apply(this,arguments);try{if(X&&!X.car&&X.mode==="duel"){const i=h.indexOf("</h3>");if(i>=0)h=h.slice(0,i+5)+'<p class="small muted nt260" style="margin:2px 0 8px">Aqui todo mundo começa com moral normal. A conversa vale só até o fim deste jogo.</p>'+h.slice(i+5)}}catch(e){logE(e)}return h}}
 try{if(typeof document!=="undefined"&&document.head&&document.createElement){const s=document.createElement("style");s.textContent=`
 #app .tb260{display:grid;grid-template-columns:1fr 1fr;gap:4px;padding:4px;border-radius:14px;background:#0B0E13;margin-bottom:12px}#app .tb260 button{font:inherit;font-weight:700;padding:11px 4px;border:0;border-radius:10px;background:transparent;color:#C3CCD5}#app .tb260 button[aria-selected=true]{background:#2EE6C4;color:#0B0E13}
 #app .nm260{margin:2px 0 14px;font-size:1.6rem}#app .nm260 span{font-size:.95rem;font-weight:500;opacity:.65;margin-left:6px}
 #app .br260{position:relative;height:10px;border-radius:6px;background:linear-gradient(90deg,#B8473F,#C98A2B 38%,#6C7A88 50%,#1FB8A0 72%,#2EE6C4)}#app .br260 i{position:absolute;top:-4px;width:6px;height:18px;margin-left:-3px;border-radius:4px;background:#fff;box-shadow:0 0 0 3px #141B24}#app .ex260{display:flex;justify-content:space-between;margin-top:6px}#app .ex260 small{font-size:.74rem;opacity:.6}
 #app .g260{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-top:16px}#app .vl260{background:rgba(255,255,255,.05);border-radius:12px;padding:10px 6px;text-align:center}#app .vl260 b{display:block;font-size:1.25rem}#app .vl260 small{display:block;font-size:.72rem;opacity:.75;line-height:1.25;margin-top:2px}
 #app .ls260,#app .dc260{list-style:none;margin:6px 0 0;padding:0}#app .ls260 li{display:flex;justify-content:space-between;gap:12px;padding:9px 0;font-size:.92rem}#app .ls260 li+li{border-top:1px solid rgba(255,255,255,.06)}#app .ls260 b{flex:none}#app .mo260up,#app .ls260 .up,#app .vl260 .up{color:#2EE6C4}#app .ls260 .dn,#app .vl260 .dn{color:#FF8A73}#app .dc260 li{padding:7px 0;font-size:.92rem;line-height:1.4}`;document.head.appendChild(s)}}catch(e){}
})();
