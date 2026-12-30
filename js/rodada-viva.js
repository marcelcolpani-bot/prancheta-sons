/* 343 (30/dez, Marcel): RODADA AO VIVO na Carreira offline. A partida segue com o visual de hoje; embaixo entra um cartão
   com os outros jogos da liga e a sua posição com os placares de agora. "Ver todos" abre a lista.
   O placar final de cada jogo é sorteado no apito inicial (ev.rl) pela mesma conta de sempre (simLg) e é ele que vale na tabela.
   O minuto de cada gol sai do nome dos clubes, sem gastar sorteio. */
var RV343={};
(function(){
 if(typeof simLg!=="function"||typeof seasonApply!=="function")return;
 let ABERTA=false;
 const ok=()=>{try{return !!(S&&S.car&&!S.car.ol&&S.mode==="carr"&&S.season&&M&&!M.tu2)}catch(e){return false}};
 const evL=()=>{const T=S.season,e=T&&T.cal&&T.cal[T.step];return e&&e.type==="liga"&&e.pairs?e:null};
 RV343.arma=()=>{if(!ok())return;const T=S.season,ev=evL();if(!ev||ev.rl)return;const o={};ev.pairs.forEach(([i,j])=>{if(i===0||j===0)return;let r=null;try{r=grpFixRes(S,T.tab[i].name,T.tab[j].name,ev.r)}catch(e){}r=r||simLg(T,i,j,ev);o[i+"-"+j]=[r[0],r[1]]});ev.rl=o};
 {const _s=simLg;simLg=function(T,i,j,ev){const r=ev&&ev.rl&&ev.rl[i+"-"+j];return r?r.slice():_s.apply(this,arguments)}}
 {const _a=seasonApply;seasonApply=function(T){const ev=T&&T.cal&&T.cal[T.step],r=_a.apply(this,arguments);if(ev&&ev.rl)delete ev.rl;return r}}
 {const _c=clubAct;clubAct=function(a){if(a==="kick")try{RV343.arma()}catch(e){logE(e)}if(a==="rv343"){ABERTA=!ABERTA;render();return true}return _c.apply(this,arguments)}}
 const hs=t=>{let h=2166136261;for(let i=0;i<t.length;i++){h^=t.charCodeAt(i);h=Math.imul(h,16777619)}h^=h>>>15;h=Math.imul(h,2246822507);return (h^h>>>13)>>>0};
 const mins=(n,o,r,q)=>Array.from({length:q},(_,k)=>1+hs(n+"|"+o+"|"+r+"|"+S.car.year+"|"+k)%90).sort((a,b)=>a-b);
 /* como está a rodada no minuto t */
 RV343.agora=(t,gf,ga)=>{const T=S.season,ev=evL();if(!ev||!ev.rl)return null;const R=T.tab.map(r=>({n:r.name,me:!!r.me,pts:r.pts,gf:r.gf,ga:r.ga})),J=[],G=[];
  const soma=(a,b,x,y)=>{a.gf+=x;a.ga+=y;b.gf+=y;b.ga+=x;if(x>y)a.pts+=3;else if(y>x)b.pts+=3;else{a.pts++;b.pts++}};
  ev.pairs.forEach(([i,j])=>{const a=R[i],b=R[j];if(i===0||j===0){const o=i===0?b:a;soma(R[0],o,gf,ga);return}
   const f=ev.rl[i+"-"+j];if(!f)return;const A=mins(a.n,b.n,ev.r,f[0]),B=mins(b.n,a.n,ev.r,f[1]),x=A.filter(m=>m<=t).length,y=B.filter(m=>m<=t).length;soma(a,b,x,y);
   const fora=ev.hm&&ev.hm[i+"-"+j],g=fora?{h:b.n,v:a.n,x:y,y:x}:{h:a.n,v:b.n,x,y};g.u=Math.max(0,...A.concat(B).filter(m=>m<=t));J.push(g);
   A.forEach(m=>{if(m<=t)G.push({m,n:a.n,g})});B.forEach(m=>{if(m<=t)G.push({m,n:b.n,g})})});
  const or=(a,b)=>b.pts-a.pts||(b.gf-b.ga)-(a.gf-a.ga)||b.gf-a.gf,tb=R.slice().sort(or),pos=tb.findIndex(r=>r.me)+1,an=ev.r?standing(T).findIndex(r=>r.me)+1:0;G.sort((a,b)=>b.m-a.m);return {J,G,tb,pos,an,r:ev.r}};
 const sh=n=>esc(typeof nmShort==="function"?nmShort(n):n);
 RV343.cartao=()=>{const t=M.min||0,X=RV343.agora(t,M.sgf!=null&&!M.paused?M.sgf:M.gf,M.sga!=null&&!M.paused?M.sga:M.ga);if(!X||!X.J.length)return "";const u=X.G[0],d=X.an?X.an-X.pos:0;
  return `<div class="card rv3"><div class="rv3T"><b>Rodada ao vivo</b><span class="rv3P">Você: <b>${X.pos}º</b>${d?` <i class="${d>0?"ok":"no"}">${d>0?"subindo":"caindo"}, era ${X.an}º</i>`:""}</span></div>
   <p class="small rv3G">${u?`${u.m}’ Gol do ${sh(u.n)}: ${sh(u.g.h)} <b>${u.g.x} x ${u.g.y}</b> ${sh(u.g.v)}`:"Ainda sem gols nos outros jogos."}</p>
   ${ABERTA?`<div class="rv3L">${X.J.map(g=>`<div class="rdL${t-g.u<=5&&g.u?" rv3N":""}"><span class="h">${sh(g.h)}</span><b>${g.x} x ${g.y}</b><span>${sh(g.v)}</span></div>`).join("")}</div>`:""}
   <button class="chip" data-act="rv343" aria-expanded="${ABERTA}">${ABERTA?"Fechar a lista":"Ver os "+X.J.length+" jogos"}</button></div>`};
 if(V.match){const _v=V.match;V.match=function(){let h=_v.apply(this,arguments);try{if(!ok()||M.done&&!M.min||M.paused&&tab!=="aux"||["pk","tq"].includes(M.paused))return h;const c=RV343.cartao();if(!c)return h;/* bola rolando: logo depois da narração, pra ver sem rolar a tela; na parada: no fim da aba Auxiliar */
   const s=h.lastIndexOf('<div class="spdB"'),q=!M.paused&&s>0?h.lastIndexOf('<div class="card',s):-1,i=q>=0?q:h.lastIndexOf('<details class="card"><summary>Lances');h=i>=0?h.slice(0,i)+c+h.slice(i):h}catch(e){logE(e)}return h}}
 try{if(typeof document!=="undefined"&&document.head&&document.createElement){const st=document.createElement("style");st.textContent=`
 .rv3T{display:flex;justify-content:space-between;align-items:baseline;gap:10px;flex-wrap:wrap}.rv3P{font-size:.9rem}.rv3P i{font-style:normal;color:#9AA7B4}.rv3P i.ok{color:#2EE6C4}.rv3P i.no{color:#FF9A8F}.rv3G{margin:6px 0 8px!important}.rv3L{margin:0 0 10px}.rv3N b{color:#2EE6C4}.rv3 .chip{width:100%}
 `;document.head.appendChild(st)}}catch(e){}
})();
