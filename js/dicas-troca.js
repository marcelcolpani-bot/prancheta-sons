/* 23/dez (feedback do Silvinho): 1) a dica da troca diz o que dá pra fazer com o titular tocado (reserva entra no lugar ou troca de posição);
   lesionado, suspenso ou fora fala só da substituição; sem substituições, só da posição. Reservas da posição ganham destaque.
   2) o Desafio da semana conta as rodadas que faltam de verdade. Só texto e destaque: nenhuma regra muda. */
var DICA={};
(function(){
 DICA.txt=(z,jogo)=>{const p=z&&z.p;if(!p)return "";const n=esc(p.short||p.name),rest=jogo&&M?MAXSUB-M.subs:1,vaga=jogo&&S.slots.some(x=>x.hole);
  const pos=vaga?"Toque em outro titular para trocar de posição, ou na vaga aberta para deslocar ele.":"Toque em outro titular para trocar os dois de posição.";
  if(rest<=0)return "As substituições acabaram. "+pos;
  if(p.hurt||p.unav>0)return `Toque num reserva para ele entrar no lugar de <b>${n}</b>.`;
  return `Toque num reserva para ele entrar no lugar de <b>${n}</b>, ou em outro titular para trocar os dois de posição${vaga?", ou na vaga aberta para deslocar ele":""}.`};
 DICA.nada=()=>M&&M.subs>=MAXSUB&&!(M.und||[]).some(e=>e.tick===M.tick)?"As substituições acabaram. Dois titulares: troca de posição. Essas mudanças valem só neste jogo.":"";
 const _r=render;render=function(){const r=_r.apply(this,arguments);try{
  if(typeof swp!=="undefined"&&swp!==null&&sub===null&&S&&S.slots[swp]&&S.slots[swp].p&&document.querySelectorAll&&!(scr==="match"&&M&&M.subs>=MAXSUB)){const pos=S.slots[swp].pos;
   document.querySelectorAll('[data-act="subIn"]').forEach(e=>{const q=S.bench[+e.dataset.i];if(q&&!q.left&&!(q.unav>0)&&canPlay(q,pos))e.classList.add("dcOk")})}}catch(e){logE(e)}return r};
 /* rodadas da liga que ainda faltam */
 DICA.rod=(d,S2)=>{let n=null;try{const T=S2.season;if(T&&T.cal)n=T.cal.slice(T.step).filter(e=>e.type==="liga").length}catch(e){}
  if(n==null)return d;return d.replace(/^Faltam 10 rodadas/,n>1?"Faltam "+n+" rodadas":n===1?"Última rodada":"Fim das 10 rodadas")};
 if(document.head&&document.createElement){const s=document.createElement("style");s.textContent=`.dcOk{outline:2px solid #2EE6C4!important;outline-offset:2px;border-radius:14px;animation:dcOk 1.3s ease-in-out infinite}
@keyframes dcOk{0%,100%{box-shadow:0 0 0 0 rgba(46,230,196,0)}50%{box-shadow:0 0 16px 2px rgba(46,230,196,.45)}}
.lsPrem ul.lj332{grid-template-columns:1fr;gap:9px}.lj332 li{line-height:1.4}.lj332N{margin:0 0 12px;padding:10px 12px;border-radius:12px;background:rgba(255,255,255,.05);font-size:.86rem;line-height:1.45}.lj332N .chip{margin-top:8px;display:block}
html[data-rm="1"] .dcOk{animation:none}@media (prefers-reduced-motion:reduce){.dcOk{animation:none}}`;document.head.appendChild(s)}
})();
