/* sketch 154 (14/dez): gritos que se entendem (Marcel: "não sei pra que serve incentivar, o cobrar nunca funciona,
   e não consigo clicar em pra cima em algumas táticas").
   - Cada grito tem uma linha dizendo o que faz, e o indicado pro placar de agora ganha um selo.
   - "Pra cima" e "Segurar" travados explicam o porquê (o plano já está no máximo).
   - Efeito mais forte e visível: incentivar +3% (perdendo ou empatando), cobrar +4% perdendo, +2% empatando,
     -1% ganhando; acalmar +2% ganhando. Dez minutos depois, o jogo conta o que aconteceu: chances e gols no período. */
const SHTX={inc:"Mais confiança. Rende mais perdendo ou empatando.",cob:"Acorda o time quando está perdendo. Ganhando, irrita.",calm:"Segura o ritmo quando está ganhando.",up:"Todo mundo pra frente: ataca mais, defende menos.",seg:"Fecha atrás: defende mais, ataca menos."};
function shBest(){const d=M.gf-M.ga;const b=d<0?(M.min>=70?"up":"cob"):d===0?"inc":(M.min>=70?"seg":"calm");return !shLock(b)?b:d<0?"cob":"calm"/* 348: nunca indicar grito travado */}
function shLock(k){const m=(S.ins&&S.ins.ment)||0;if(k==="up"&&m>=1)return "Seu plano já está no máximo de ataque.";if(k==="seg"&&m<=-1)return "Seu plano já está no máximo de defesa.";return ""}
{const _sd=shoutDo;shoutDo=function(k){if(!M||M.done)return _sd.apply(this,arguments);if(shLock(k))return;const s0=M.sh;const st=M.stats||{};
  const r=_sd.apply(this,arguments);
  try{if(M.sh&&M.sh!==s0){const d=M.gf-M.ga;if(k==="inc")M.sh.b=d<=0?0.03:0.015;if(k==="cob")M.sh.b=d<0?0.04:d===0?0.02:-0.01;if(k==="calm")M.sh.b=d>0?0.02:0.006;
    M.shX={k,u:M.sh.u,shU:st.shU||0,shT:st.shT||0,gf:M.gf,ga:M.ga,m:M.min}}}catch(e){logE(e)}return r}}
{const _st=stepTick;stepTick=function(X,Mm){const r=_st.apply(this,arguments);try{if(Mm&&Mm.shX&&Mm.tick>=Mm.shX.u&&X===S){const x=Mm.shX,s=Mm.stats||{};Mm.shX=null;
  const nm=(SHK.find(z=>z[0]===x.k)||[0,"Grito"])[1].replace("!","").toLowerCase(),cu=(s.shU||0)-x.shU,ct=(s.shT||0)-x.shT,gu=Mm.gf-x.gf,gt=Mm.ga-x.ga;
  Mm.log.unshift({m:Mm.min,c:cu>ct||gu>gt?"good":"",t:`Depois do grito (${nm}): ${cu} ${cu===1?"chance nossa":"chances nossas"} x ${ct} deles${gu||gt?`, ${gu} x ${gt} em gols`:""}`});Mm.shLast={nm,cu,ct,gu,gt}}}catch(e){}return r}}
shS134=function(){M.shP=M.shP||{};const key=shKey134(),u=M.shP[key],best=shBest();
  const nm=u?(SHK.find(x=>x[0]===u)||[0,""])[1]:"";
  const head=u?`Você gritou: ${esc(nm.toLowerCase().replace("!",""))}. Vale até a próxima parada.`:"Um grito por parada. Vale até a próxima.";
  const last=M.shLast?`<p class="small shLast">Último grito (${esc(M.shLast.nm)}): ${M.shLast.cu} x ${M.shLast.ct} em chances${M.shLast.gu||M.shLast.gt?`, ${M.shLast.gu} x ${M.shLast.gt} em gols`:""}.</p>`:"";
  const btn=([k,n])=>{const lk=shLock(k);return `<button class="shG${k===best&&!u?" best":""}" data-act="shout" data-v="${k}" aria-pressed="${u===k}" ${u||lk?"disabled":""}><b>${n}${k===best&&!u?' <i>indicado</i>':""}</b><small>${esc(lk||SHTX[k])}</small></button>`};
  return `<div class="shS shS2"><div class="shT"><b>Grito</b><span>${head}</span></div>${last}<div class="shG2">${SHK.map(btn).join("")}</div></div>`};
try{if(typeof document!=="undefined"&&document.head){const st=document.createElement("style");st.textContent=
 ".shS2 .shG2{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:6px;margin-top:8px}.shS2 .shG2 .shG:last-child{grid-column:1/-1}"+
 ".shG{display:flex;flex-direction:column;align-items:flex-start;gap:2px;text-align:left;padding:8px 10px;min-height:56px;border-radius:12px;border:1px solid #2C3845;background:#19222D;color:var(--ink,#E9EEF3);font:inherit}"+
 ".shG b{font-size:.9rem}.shG b i{font-style:normal;font-size:.68rem;font-weight:700;background:#2EE6C4;color:#0B0E13;border-radius:6px;padding:1px 5px;margin-left:4px;vertical-align:1px}"+
 ".shG small{font-size:.74rem;line-height:1.3;color:#8E9AA7}.shG.best{border-color:#2EE6C4}.shG[aria-pressed=\"true\"]{background:#2EE6C4;color:#0B0E13}.shG[aria-pressed=\"true\"] small{color:#2B313A}"+
 ".shG:disabled{opacity:.55}.shG[aria-pressed=\"true\"]:disabled{opacity:1}.shLast{margin:6px 0 0;color:#8E9AA7}";document.head.appendChild(st)}}catch(e){}
