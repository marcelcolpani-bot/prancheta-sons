/* sketch 124: coletiva com impacto claro e números do jogo.
   1. Cada resposta mostra, antes de escolher, o que ela vai causar (moral, torcida, credibilidade, rival).
   2. Provocar depois do jogo não "embala" quem já jogou: o rival guarda a raiva pro próximo encontro, e o jogo diz quando é
      (rodada do returno ou "na próxima vez"). Antes do jogo, a provocação vale pro jogo de hoje, dos dois lados.
   3. Quadro com os números da partida (posse, finalizações, no gol, grandes chances, xG, escanteios, faltas, cartões, notas)
      pra você basear a resposta, e conferir se o fecho que você escolheu é verdade. */
function prNextVs(S,op){try{const T=S.season;if(!T||!T.cal||!op)return null;for(let i=T.step;i<T.cal.length;i++){const e=T.cal[i];if(e.type!=="liga")continue;const o=eventOpp(T,e);if(T.tab[o]&&T.tab[o].name===op){const r=T.cal.slice(0,i+1).filter(x=>x.type==="liga").length;return {i,r}}}}catch(e){}return null}
function prProvTxt(S,P){const op=P.jj&&P.jj.op;if(!op)return "torcida inflamada";if(P.pre||P.k==="big_pre")return "torcida inflamada; o "+op+" entra mais ligado hoje, e o seu grupo também";
  const n=prNextVs(S,op);return n?"torcida inflamada; o "+op+" guarda a raiva pro returno (rodada "+n.r+")":"torcida inflamada; o "+op+" vai querer revanche na próxima vez que se encontrarem"}
function prImp(S,P,t){let F=null;try{F=typeof M!=="undefined"&&M&&!P.pre?prFacts(S,M):null}catch(e){}const a=P.a||"grupo",eu=a==="eu",o=prCred(S),low=o.cred<35;
  const fairBad=F?F.nAll<6.2:false;
  if(t==="prot")return eu?"Grupo +, credibilidade +2":"Moral de quem você protege +";
  if(t==="val")return eu?"Credibilidade −1 (elogiar a si mesmo)":F&&fairBad&&F.gf<=F.ga?"Moral +, mas soa vazio: credibilidade −2":"Moral +, credibilidade +1";
  if(t==="cob")return eu?"Grupo +, credibilidade +2 (autocrítica)":F&&!fairBad?"Injusta com quem jogou bem: moral −, credibilidade −4":"Cobrança justa: credibilidade +2; sensível e vaidoso sentem";
  if(t==="prov")return "Torcida +, grupo + · "+(P.pre||P.k==="big_pre"?"rival mais forte hoje":(()=>{const n=prNextVs(S,P.jj&&P.jj.op);return n?"rival mais forte no returno (rodada "+n.r+")":"rival mais forte no próximo encontro"})());
  if(t==="prom")return low?"Credibilidade baixa: vão desconfiar e cobrar":"Torcida e grupo +; a promessa fica anotada e será cobrada";
  if(t==="desc")return "Nada muda; pode vir pergunta de novo";return ""}
/* resultado da provocação com o contexto certo */
{const _pg=prGo;prGo=function(S,M,P){const prov=P&&P.t==="prov";const r=_pg.apply(this,arguments);try{if(prov&&P.res)P.res=P.res.replace(/(t|T)orcida inflamada, e o .+? vai entrar embalado contra você/,(m,c)=>{const x=prProvTxt(S,P);return c==="T"?x.charAt(0).toUpperCase()+x.slice(1):x})}catch(e){}return r}}
/* números do jogo */
function prStatsH(){try{if(typeof M==="undefined"||!M||!M.stats||!S||!S.season)return "";const st=M.stats,F=prFacts(S,M),pos=Math.round(F.pos),r=(l,a,b,hi)=>`<div class="pkR"><b${hi==="a"?' class="w"':""}>${a}</b><span>${l}</span><b${hi==="b"?' class="w"':""}>${b}</b></div>`,hi=(a,b)=>a>b?"a":b>a?"b":"";
  const xa=(F.xgf||0).toFixed(1).replace(".",","),xb=(F.xga||0).toFixed(1).replace(".",",");const sl=S.slots.filter(z=>z.p&&z.p.nota!=null).map(z=>z.p).sort((a,b)=>b.nota-a.nota),best=sl[0],worst=sl[sl.length-1],nf1=v=>v.toFixed(1).replace(".",",");
  const opn=(M.opp&&M.opp.name)||"Rival";
  return `<details class="pkS" open><summary><b>Números do jogo</b><span class="muted small">Você ${F.gf} x ${F.ga} ${esc(nmShort?nmShort(opn):opn)}</span></summary>
   ${r("Posse",pos+"%",(100-pos)+"%",hi(pos,100-pos))}${r("Finalizações",st.shU,st.shT,hi(st.shU,st.shT))}${r("No gol",st.onU,st.onT,hi(st.onU,st.onT))}${r("Grandes chances",st.bigU,st.bigT,hi(st.bigU,st.bigT))}${r("Gols esperados",xa,xb,hi(F.xgf,F.xga))}${r("Escanteios",st.ckU,st.ckT,hi(st.ckU,st.ckT))}${r("Faltas",st.fU,st.fT,"")}${r("Cartões",st.yU+(st.rU?" + "+st.rU+"V":""),st.yT+(st.rT?" + "+st.rT+"V":""),"")}
   ${best?`<div class="pkN"><span>Melhor nota: <b>${esc(best.short||best.name)} ${nf1(best.nota)}</b></span>${worst&&worst!==best?`<span>Pior: <b>${esc(worst.short||worst.name)} ${nf1(worst.nota)}</b></span>`:""}<span>Média do time: <b>${nf1(F.nAll)}</b></span></div>`:""}</details>`}catch(e){logE(e);return ""}}
{const _pc=prCard;prCard=function(P,pre){let h=_pc.apply(this,arguments);try{
  if(!P.done&&P.c18)P.c18.forEach(t=>{const imp=prImp(S,P,t);if(!imp)return;const re=new RegExp('(<div class="prC" data-act="prT" data-v="'+t+'"[^>]*>[\\s\\S]*?<\\/span>)');h=h.replace(re,`$1<em class="prImp">${esc(imp)}</em>`)});
  if(!pre&&!P.done){const s=prStatsH();if(s){const i=h.indexOf("</p>",h.indexOf("<h3>"));if(i>0)h=h.slice(0,i+4)+s+h.slice(i+4)}}}catch(e){logE(e)}return h}}
try{if(typeof document!=="undefined"&&document.head){const st=document.createElement("style");st.textContent=`
.prImp{display:block;font-style:normal;font-size:11.5px;line-height:1.3;margin-top:6px;color:var(--gold,#E8B54A);opacity:.95}
.pkS{background:rgba(0,0,0,.22);border-radius:12px;padding:8px 12px;margin:0 0 10px}.pkS summary{display:flex;justify-content:space-between;gap:8px;cursor:pointer;list-style:none}.pkS summary::-webkit-details-marker{display:none}
.pkR{display:grid;grid-template-columns:56px 1fr 56px;align-items:center;padding:4px 0;border-top:1px solid rgba(255,255,255,.06);font-size:13px}.pkR span{text-align:center;opacity:.75}.pkR b{font-weight:700;text-align:center}.pkR b.w{color:var(--gold,#E8B54A)}
.pkN{display:flex;flex-wrap:wrap;gap:4px 14px;font-size:12px;opacity:.9;margin-top:6px}`;document.head.appendChild(st)}}catch(e){}
