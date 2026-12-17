/* sketch 126: estatísticas nas paradas.
   Antes os números do jogo só apareciam na súmula, depois do apito final. Agora toda parada (25', intervalo, 75',
   expulsão ou lesão) ganha a aba Estatísticas, com os mesmos números da súmula até aquele minuto. */
function pzStatsH(){
  const st=M.stats||{},n=x=>x||0;
  const pos=clamp(50+(n(st.mid)/18-0.5)*130+(S.ins.ritmo<0?3:S.ins.ritmo>0?-3:0)+(typeof possAdj==="function"?possAdj(S,M):0),28,72);
  const pct=x=>Math.round(x)+"%";
  return `<div class="card pzSt"><h3>Números até os ${M.min}’</h3>${dcap("Você",M.opp.name)}
 ${duel("Posse de bola",pos,100-pos,{fmt:pct})}${duel("Finalizações",n(st.shU),n(st.shT))}${duel("Chutes no gol",n(st.onU),n(st.onT))}${duel("Chances claras",n(st.bigU),n(st.bigT))}${duel("Gol esperado",M.xgf||0,M.xga||0,{fmt:f1})}
 ${duel("Escanteios",n(st.ckU),n(st.ckT),{n:1})}${duel("Faltas cometidas",n(st.fU),n(st.fT),{n:1})}${duel("Cartões amarelos",n(st.yU),n(st.yT),{n:1})}${duel("Cartões vermelhos",n(st.rU),n(st.rT),{n:1})}</div>`}
{const _vm=V.match;V.match=function(){let h=_vm.apply(this,arguments);
  try{if(!M||!M.paused||(typeof fx!=="undefined"&&fx))return h;
    const re=/(<div class="tabs ic" role="tablist">(?:(?!<\/div>)[\s\S])*?data-act="tab"(?:(?!<\/div>)[\s\S])*?)<\/div>/;
    if(!re.test(h))return h;
    h=h.replace(re,(m,a)=>a+`<button role="tab" data-act="tab" data-v="est" aria-selected="${tab==="est"}">${tabIc2("tab","est")}<span>Números</span></button></div>`);
    if(tab==="est"){const card=pzStatsH(),k=h.indexOf('<details class="card"><summary>Lances');h=k>=0?h.slice(0,k)+card+h.slice(k):h.replace(/<div class="dock">/,card+'<div class="dock">')}
  }catch(e){if(typeof logE==="function")logE(e)}
  return h}}
