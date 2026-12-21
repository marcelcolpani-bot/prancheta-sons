/* sketch 218: revisão geral, leva 3 (ok do Marcel, 17/dez).
   1. Online em 3 portas: Meu clube online (Campeonato online + Seu Clube), Contra amigos (Duelo por código + Liga de
      amigos), Ranking e desafios (Liga de ranking + Desafio diário). Cada porta explica em uma frase e abre os 2 modos.
      Os extras (Patrocínio, Vestiário) ficam num bloco próprio; Loja e Duelo saem do "Pra você" duplicado.
   2. Primeiro hub, uma coisa por vez: enquanto o sorteio da copa está aberto, reunião, treino, auxiliar, prêmio e
      scouting esperam (aviso de uma linha). Fechou o sorteio, aparecem.
   3. Coletiva dirigida: flashes de câmera e clique ao entrar, painel de patrocínio atrás, pergunta digitada, respostas
      entrando em cascata, toque na pergunta completa o texto.
   4. Gol com suspense: na "Chance!" do seu time o resto da tela apaga, o cartão aproxima e a torcida sobe.
   5. Textos cortados: cards de modo mostram o texto inteiro.
   6. O convite de "Primeira vez aqui?" some quando já existe um jogo pra continuar. */
var M218={};
(function(){
 const has=()=>typeof document!=="undefined"&&document.getElementById&&document.createElement&&document.body;
 /* ---------- 1. portas do online ---------- */
 const DOORS=[["Meu clube online","Seu clube, seu elenco, uma partida por dia com hora marcada, ligas e copas do mês. Todo mundo começa igual.",[["olcNew","Campeonato online"],["go:seuclube","Seu Clube"]],"modo-online"],
  ["Contra amigos","Seu time contra o dos amigos: num duelo por código ou numa liga só de vocês.",[["dlOpen","Duelo por código"],["olOpen","Liga de amigos"]],null],
  ["Ranking e desafios","Partidas rápidas valendo faixa e ranking da semana, e um desafio igual pra todo mundo por dia.",[["rkOpen","Liga de ranking"],["diaOpen","Desafio diário"]],null]];
 function firstTime(app){const t=app.querySelector(":scope > .tu2Ofe");if(!t)return;const cont=[...app.querySelectorAll("button")].some(b=>/^Continuar/.test((b.textContent||"").trim())&&!t.contains(b));if(cont)t.style.display="none"}
 function doors(app){firstTime(app);if(app.querySelector(".dr218"))return;const g=app.querySelector(":scope > .v2Grid");if(!g)return;
  const img=a=>{const b=g.querySelector('[data-act="'+a+'"] .banI');return b?b.getAttribute("style")||"":""};
  const box=document.createElement("div");box.className="dr218";
  box.innerHTML=DOORS.map((d,i)=>`<div class="drD"><i class="drI" style="${img(d[2][0][0])}"></i><div class="drT"><b>${d[0]}</b><span>${d[1]}</span></div><div class="drB">${d[2].map(x=>x[0].startsWith("go:")?`<button class="chip" data-act="go" data-to="${x[0].slice(3)}">${x[1]}</button>`:`<button class="chip" data-act="${x[0]}">${x[1]}</button>`).join("")}</div></div>`).join("");
  ["olcNew","rkOpen","dlOpen","diaOpen","olOpen","ljOpen"].forEach(a=>{const b=g.querySelector(':scope > [data-act="'+a+'"]');if(b)b.remove()});
  const sc=app.querySelector(":scope > .scBtn");if(sc)sc.remove();const ol=app.querySelector(":scope > .olExp");if(ol)ol.remove();
  const h=[...app.querySelectorAll(":scope > h3.sec")].find(x=>/Online/.test(x.textContent));if(h){h.textContent="Online";h.after(box)}else g.before(box);
  const hx=document.createElement("h3");hx.className="sec";hx.textContent="Extras";g.before(hx);
  const pv=app.querySelector(".pvC");if(pv)pv.querySelectorAll('[data-act="dlOpen"]').forEach(b=>b.remove())}
 /* ---------- 2. primeiro hub ---------- */
 function hubOne(app){if(typeof htab!=="undefined"&&htab!=="jogo")return;const draw=app.querySelector('[data-act="drawOk"]');app.querySelectorAll(".w218").forEach(e=>{e.classList.remove("w218")});const n=app.querySelector(".wn218");if(n)n.remove();if(!draw)return;
  const card=draw.closest(".card");const later=[...app.querySelectorAll(":scope > .card, :scope > details, :scope > div")].filter(c=>c!==card&&!c.contains(draw)&&!c.classList.contains("dock")&&!c.classList.contains("nvNav")&&(c.classList.contains("bdC")||c.classList.contains("aula")||/^(Deixar com o auxiliar|Prêmio do dia|Scouting sugere|Pré-temporada · lição|Treino da semana)/.test((c.textContent||"").trim())));
  if(!later.length)return;later.forEach(c=>c.classList.add("w218"));const t=document.createElement("p");t.className="small muted wn218";t.textContent="Feche o sorteio: depois aparecem a reunião com o presidente, o treino e o resto da semana.";(card||draw).after(t)}
 /* ---------- 3. coletiva ---------- */
 let cvLast=null;
 function shutter(){try{if(typeof sndOn!=="undefined"&&sndOn&&typeof ac==="function"&&ac()){const t=AC.currentTime;hit(t,{nz:1,f:3200,d:.05,g:.09});hit(t+.07,{nz:1,f:2200,d:.04,g:.06})}}catch(e){}}
 function cv(app){const c=app.querySelector("#cv181");if(!c||typeof M==="undefined"||!M||!M.cv)return;const key=(M.cv.log||[]).length+":"+(M.cv.done?1:0);if(key===cvLast)return;const first=cvLast==null;cvLast=key;
  const rm=typeof rmOn==="function"&&rmOn();c.classList.remove("cvFl");void c.offsetWidth;if(!rm){c.classList.add("cvFl");shutter();if(first)setTimeout(shutter,220)}
  const q=c.querySelector(".cvQ");const as=c.querySelectorAll(".cvA");if(!q||rm)return;const full=q.textContent;q.textContent="";q.classList.add("cvTyping");as.forEach(a=>a.classList.add("cvWait"));
  let i=0;const done=()=>{clearInterval(tm);q.textContent=full;q.classList.remove("cvTyping");as.forEach((a,k)=>{a.style.animationDelay=(k*0.08)+"s";a.classList.remove("cvWait");a.classList.add("cvIn")})};
  const tm=setInterval(()=>{i+=2;q.textContent=full.slice(0,i);if(i>=full.length)done()},22);q.addEventListener("click",done,{once:true})}
 /* ---------- 4. suspense do gol ---------- */
 let susOn=false;
 function sus(app){const pre=typeof fx!=="undefined"&&fx&&fx.ph==="pre"&&fx.ev&&fx.ev.us&&!(typeof fast!=="undefined"&&fast);app.classList.toggle("fxSus",!!pre);
  if(pre&&!susOn){susOn=true;try{if(typeof crowdSet==="function")crowdSet(.6,.7)}catch(e){}}if(!pre&&susOn){susOn=false}}
 const _r=render;render=function(){const r=_r.apply(this,arguments);try{if(!has())return r;const app=document.getElementById("app");if(!app||!app.querySelector)return r;const s=typeof scr!=="undefined"?scr:"";
   if(s==="home")doors(app);if(s==="hub")hubOne(app);if(s==="sumula")cv(app);else cvLast=null;if(s==="match")sus(app);else app.classList.remove("fxSus")}catch(e){logE(e)}return r};
 try{if(typeof document!=="undefined"&&document.head&&document.createElement){const st=document.createElement("style");st.textContent=`
 .dr218{display:flex;flex-direction:column;gap:10px;margin:0 0 14px}
 .dr218 .drD{position:relative;overflow:hidden;border-radius:18px;border:1px solid rgba(255,255,255,.08);background:linear-gradient(180deg,rgba(255,255,255,.05),rgba(255,255,255,.02));padding:16px 16px 14px}
 .dr218 .drI{position:absolute;inset:0;background-size:cover;background-position:center;opacity:.22;filter:saturate(.9);pointer-events:none}
 .dr218 .drT,.dr218 .drB{position:relative}.dr218 .drT b{display:block;font-size:20px;color:#2EE6C4;margin-bottom:4px}.dr218 .drT span{display:block;font-size:14px;line-height:1.35;opacity:.85}
 .dr218 .drB{display:flex;gap:8px;margin-top:12px}.dr218 .drB .chip{flex:1;min-height:44px;border-radius:12px;font-weight:800}
 html body #app .w218{display:none!important}.wn218{margin:6px 2px 12px}
 .v2Grid .mode span:not(.olTag){display:block!important;-webkit-line-clamp:unset!important;overflow:visible!important;white-space:normal!important;text-overflow:clip!important;max-height:none!important}
 .rp218 summary{cursor:pointer;margin-top:8px;color:#2EE6C4}
 .cv181{position:relative}.cv181 .cvWall{height:64px!important;background:repeating-linear-gradient(45deg,rgba(255,255,255,.03) 0 18px,rgba(255,255,255,0) 18px 36px),linear-gradient(180deg,#1b2a3f,#13202f)!important;display:flex;align-items:center;font-size:11px;letter-spacing:.22em;color:rgba(46,230,196,.45)!important}
 .cv181.cvFl::after{content:"";position:absolute;inset:0;background:#fff;pointer-events:none;border-radius:inherit;animation:cvFl .5s ease-out both}
 @keyframes cvFl{0%{opacity:.55}20%{opacity:0}35%{opacity:.35}100%{opacity:0}}
 .cv181 .cvTyping::after{content:"▍";opacity:.6;animation:cvCur .6s steps(1) infinite}@keyframes cvCur{50%{opacity:0}}
 .cv181 .cvA.cvWait{opacity:0;transform:translateY(8px)}.cv181 .cvA.cvIn{animation:cvAin .38s cubic-bezier(.2,.9,.3,1.2) both}
 @keyframes cvAin{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:none}}
 #app.fxSus > *:not(.fx):not(.sb):not(.sb2){filter:brightness(.4) saturate(.7);transition:filter .25s}
 #app.fxSus .fx.pre{animation:sus218 .85s cubic-bezier(.3,.1,.2,1) both;box-shadow:0 0 0 2px rgba(46,230,196,.5),0 0 40px rgba(46,230,196,.25)}
 @keyframes sus218{0%{transform:scale(.96)}60%{transform:scale(1.05)}100%{transform:scale(1.07)}}
 @media (prefers-reduced-motion:reduce){.cv181.cvFl::after,#app.fxSus .fx.pre{animation:none}}`;document.head.appendChild(st)}}catch(e){}
})();
