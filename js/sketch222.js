/* sketch 222: revisão geral, rodada 3 (notas do revisor: hub 7,6, bugs 7,9, luz 8,0, coletiva 8,3, lance 8,3).
   - Hub com o sorteio aberto: só o cabeçalho, o sorteio e a navegação. Nada de patrocínio, semana, meta, rodapé
     de avançar ou "Pular" brigando com "Fechar o sorteio". Lista do sorteio aparece rápido (sem buraco vazio).
   - Depois do sorteio: a reunião com o presidente vem logo depois da meta; auxiliar e scouting ficam em "Mais da semana".
   - Meta do ano antes do 1º jogo da liga: "começa na 1ª rodada" (antes dizia "agora: 1º").
   - Súmula: "Compartilhar o resultado" vira link pequeno (uma luz: Continuar).
   - Coletiva: frase duplicada some; "Goleada sobre a União"; réplica "a defesa foi bem" sai; efeitos todos em português de vestiário.
   - Início: sem "Nome provisório"; "Novo nesta versão" e "Rever as dicas" num "Mais" só.
   - Lance: a bola fica sempre no pé de quem está com ela; botão "Automático até o fim do jogo"; o resultado diz o efeito da mira. */
var M222={};
(function(){
 const has=()=>typeof document!=="undefined"&&document.getElementById&&document.createElement&&document.body;
 /* ---------- hub ---------- */
 const KEEP=["v2Top","v2St","drwO","saveC","nvNav","nvOld"];
 function hub(app){if(typeof htab!=="undefined"&&htab!=="jogo")return;const draw=app.querySelector('[data-act="drawOk"]');
  if(draw){draw.classList.remove("g1o");[...app.children].forEach(c=>{if(c.contains(draw)||KEEP.some(k=>c.classList&&c.classList.contains(k)))return;c.classList.add("w218")});return}
  const ms=app.querySelector(":scope > .ms220"),bdc=app.querySelector(":scope > .bdC");if(ms&&bdc&&ms.nextElementSibling!==bdc)ms.after(bdc);
  if(!app.querySelector(".more222")){const items=[app.querySelector(":scope > .v2Ax"),app.querySelector(":scope > .axD"),app.querySelector(":scope > .scS")].filter(Boolean);if(items.length){const d=document.createElement("details");d.className="card more222";d.innerHTML="<summary>Mais da semana <small class=\"muted\">dicas do auxiliar e scouting</small></summary>";items[0].before(d);items.forEach(i=>{i.classList.remove("card");d.appendChild(i)})}}}
 /* ---------- súmula ---------- */
 function sum(app){app.querySelectorAll("button").forEach(b=>{if(/^Compartilhar o resultado/.test(b.textContent.trim())){b.classList.add("sh222");["background","background-image","box-shadow","border"].forEach(k=>b.style.setProperty(k,k==="background"?"transparent":"none","important"));const p=b.parentElement;if(p&&p!==app&&p.querySelectorAll("button,a").length===1)p.classList.add("shp222")}})}
 /* ---------- Início ---------- */
 function home(app){app.querySelectorAll("p").forEach(p=>{if(/Nome provisório/.test(p.textContent))p.textContent=p.textContent.replace(/Nome provisório\.\s*/,"")});
  if(!app.querySelector(".mais222")){const nov=app.querySelector(":scope > .v2Nov"),tut=[...app.querySelectorAll(":scope > button.chip")].find(b=>/Rever as dicas/.test(b.textContent));
   if(nov&&tut){const d=document.createElement("details");d.className="card mais222";d.innerHTML="<summary>Mais</summary>";nov.before(d);nov.classList.remove("card");d.appendChild(nov);d.appendChild(tut)}}const m=app.querySelector(":scope > .mais222"),ft=[...app.querySelectorAll(":scope > p")].pop();if(m&&ft&&m.nextElementSibling!==ft)ft.before(m)}
 const _r=render;render=function(){const r=_r.apply(this,arguments);try{if(!has())return r;const app=document.getElementById("app");if(!app||!app.querySelector||!app.classList)return r;const s=typeof scr!=="undefined"?scr:"";
   if(s==="hub")hub(app);if(s==="sumula")sum(app);if(s==="home")home(app)}catch(e){logE(e)}return r};
 /* ---------- meta antes do 1º jogo ---------- */
 if(typeof M220!=="undefined"&&M220.strip&&typeof V!=="undefined"&&V.hub){const _h=V.hub;V.hub=function(){let h=_h.apply(this,arguments);try{const me=S&&S.season&&S.season.tab&&S.season.tab.find(r=>r.me);if(me&&(me.w+me.d+me.l)===0)h=h.replace(/<span class="msN">[^<]*<\/span>/,'<span class="msN">começa na 1ª rodada da liga</span>').replace('class="ms220 no"','class="ms220"').replace('class="ms220 ok"','class="ms220"')}catch(e){logE(e)}return h}}
 /* ---------- coletiva ---------- */
 if(typeof cvF==="function"){const _f=cvF;cvF=function(s,c){let o=_f.apply(this,arguments);try{o=String(o).replace(/([^.?!]{6,}[?!.])\s+\1/g,"$1")}catch(e){}return o}}
 if(typeof CVQ!=="undefined"){const q=CVQ.find(x=>x.id==="o_gol_w");if(q&&Array.isArray(q.q))q.q=q.q.map(s=>s.replace(/\{no_op\}/g,"sobre {o_op}"));
  CVQ.forEach(x=>{if(Array.isArray(x.q))x.q=x.q.map(s=>s.replace("Derrota por {pl} e adeus {ao_comp}. Como você explica? Como você explica?","Derrota por {pl} e adeus {ao_comp}. Como você explica?"))})}
 if(typeof CVREP!=="undefined"&&CVREP[0]&&CVREP[0].x)CVREP[0].x=CVREP[0].x.filter(s=>s!=="No conjunto, a defesa foi bem. Mantenho.");
 const CVL2=[[/^Moral (d[aoe]s? .+) \+$/,"$1 se anima"],[/^Moral (d[aoe]s? .+) [−-]$/,"$1 sente"],[/^Soa vazio: credibilidade [−-](\d+)$/,"soa vazio (credibilidade −$1)"],[/^Cobrança justa: credibilidade \+(\d+)$/,"cobrança justa (credibilidade +$1)"],[/^Cobrança injusta: (.+)$/,"cobrança injusta: $1"]];
 const _r2=render;render=function(){const r=_r2.apply(this,arguments);try{if(!has())return r;const c=document.getElementById("cv181");if(c)c.querySelectorAll(".cvA em i").forEach(i=>{const t=i.textContent.trim();for(const [re,to] of CVL2){if(re.test(t)){i.textContent=t.replace(re,to);break}}})}catch(e){}return r};
 /* ---------- lance ---------- */
 if(typeof M211!=="undefined"&&M211.mount){
  const _c=clubAct;clubAct=function(a,v,b){if(a==="tqAll"&&typeof M!=="undefined"&&M){M.tqOffGame=1;return clubAct("tqGo","auto",b)}return _c.apply(this,arguments)};
  const _st=stepTick;stepTick=function(Sx,Mx){if(Mx&&Mx.tqOffGame&&Mx.tqC==null){const r=_st.apply(this,arguments);try{if(Mx.tqC&&Mx.paused==="tq"&&!Mx.tqC.busy){M211.sim(Mx,"auto")}}catch(e){}return r}return _st.apply(this,arguments)};
  if(typeof V!=="undefined"&&V.match){const _vm=V.match;V.match=function(){let h=_vm.apply(this,arguments);try{h=h.replace('<button class="tqAuto" data-act="tqGo" data-v="auto">Deixar no automático</button>','<div class="tqAr"><button class="tqAuto" data-act="tqGo" data-v="auto">Deixar este no automático</button><button class="tqAuto" data-act="tqAll">Automático até o fim do jogo</button></div>')}catch(e){}return h}}
 }
 try{if(typeof document!=="undefined"&&document.head&&document.createElement){const st=document.createElement("style");st.textContent=`
 html body #app .drwL .drwP{animation-duration:.25s!important}html body #app .drwL .drwP:nth-child(n+2){animation-delay:.35s!important}html body #app .drwL .drwP:nth-child(n+6){animation-delay:.5s!important}html body #app .drwMe{animation-delay:.25s!important}
 html body #app .more222 > summary,html body #app .mais222 > summary{cursor:pointer;font-weight:800}html body #app .more222 > *:not(summary){margin-top:8px}
 html body #app button.sh222{background:transparent!important;background-image:none!important;border:0!important;box-shadow:none!important;color:inherit!important;opacity:.7;text-decoration:underline;font-size:14px!important;min-height:36px!important}
 html body #app .shp222{background:transparent!important;border:0!important;box-shadow:none!important;padding:0!important}
 .tq211 .tqAr{display:flex;gap:8px;flex-wrap:wrap;justify-content:center}`;document.head.appendChild(st)}}catch(e){}
})();
