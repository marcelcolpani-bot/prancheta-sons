/* sketch 252 (21/dez, Marcel): técnico rival que está ganhando não se expõe.
   O problema: você perdendo, o rival lia o seu plano e trocava pro que encaixava contra ele, mesmo que fosse a pressão
   alta (linha lá em cima). Aí você ia pra retranca e contra-ataque, achava o espaço nas costas e virava o jogo.
   Futebol de verdade é o contrário: quem está na frente fecha o time e quem está atrás é que tem que se abrir.
   Agora, com o rival na frente do placar:
   - ele não troca pra pressão alta; escolhe outro encaixe contra o seu plano ou só recua o time;
   - se ele já estava na pressão, a partir dos 60' (ou na primeira mudança depois de abrir 2 gols) ele fecha o time
     (retranca ou equilibrado) pra segurar o resultado;
   - nunca "adianta o time" estando na frente.
   Em jogo de volta de copa, "na frente" é pelo agregado (ver o fim do arquivo).
   Assim, retranca e contra-ataque continua sendo a arma de quem está na frente (ou empatado contra quem se lança),
   e quem está atrás precisa propor o jogo pra virar. Nada muda no motor da partida: só a cabeça do técnico rival. */
(function(){
 if(typeof oppPick!=="function"||typeof oppDo!=="function")return;
 const safe=(O,L)=>{const c=L.filter(k=>k!=="pressao"&&PLANS[k]&&(typeof planFits!=="function"||planFits(k,O.form)));return c};
 const _op=oppPick;oppPick=function(S,M){const r=_op.apply(this,arguments);
  try{const O=M.opp,d=M.ga-M.gf;if(!O||d<=0)return r;
   const mine=typeof planOf==="function"?planOf(S.ins,S,true):null;
   if(r&&r.k==="plan"&&r.v==="pressao"){const alt=safe(O,COUNTER[r.mine]||[]);if(alt.length)return Object.assign({},r,{v:pick(alt)});
    return O.plan==="pressao"?{k:"plan",v:safe(O,["retranca","equil"])[0]||"equil",mine,hold:1}:{k:"ment-"}}
   if(r&&r.k==="ment+")return {k:"ment-"};
   if(O.plan==="pressao"&&(M.tick>=12||d>=2)&&!(r&&r.k==="plan"))return {k:"plan",v:safe(O,["retranca","equil"])[0]||"equil",mine,hold:1};
  }catch(e){logE(e)}return r};
 /* a mudança é escolhida na parada (olheiro avisa) e aplicada minutos depois: confere o placar de novo na hora de aplicar */
 const _od=oppDo;oppDo=function(S,M,c){try{const O=M.opp,d=M.ga-M.gf;if(O&&d>0&&c){if(c.k==="plan"&&c.v==="pressao"){const alt=safe(O,COUNTER[c.mine]||[]);c=alt.length?Object.assign({},c,{v:pick(alt)}):{k:"ment-"}}else if(c.k==="ment+")c={k:"ment-"}}}catch(e){logE(e)}
  const r=_od.call(this,S,M,c);
  try{if(c&&c.hold&&M.log&&M.log[0]&&M.log[0].c==="opp")M.log[0].t="O técnico do "+M.opp.name+" fechou o time pra segurar o resultado: saiu da pressão e foi para "+PLANS[c.v][0].toLowerCase()}catch(e){logE(e)}return r};
 /* 21/dez (Marcel): "a não ser que seja copa e ele precise do placar". No jogo de volta o técnico rival decide pelo agregado:
    ganhando o jogo mas fora no agregado, ele se abre e vai pra cima; perdendo o jogo mas classificado, ele fecha.
    Vale pra tudo que o técnico rival decide na parada (plano, formação, recuar/adiantar, trocas). */
 if(typeof oppAI2==="function"){const _ai=oppAI2;oppAI2=function(S,M){const l1=M&&M.leg===2&&M.l1&&M.l1.gf!=null?M.l1:null;
   if(!l1){/* 1ª fase da Copa Nacional: jogo único em que o empate classifica o visitante. Empatado, quem está fora de casa já está passando. */
    let v=0;try{const e=S&&S.season&&S.car&&!S.car.ol&&M&&!M.league&&M.gf===M.ga&&M.home!=null?seasonEvent(S.season,S):null;if(e&&e.type==="nac"&&e.stage===0)v=M.home?-1:1}catch(x){}
    if(!v)return _ai.apply(this,arguments);if(v>0)M.gf++;else M.ga++;try{return _ai.apply(this,arguments)}finally{if(v>0)M.gf--;else M.ga--}}
   M.gf+=l1.gf;M.ga+=l1.ga;M.l1={gf:0,ga:0,opp:l1.opp};
   try{return _ai.apply(this,arguments)}finally{M.gf-=l1.gf;M.ga-=l1.ga;M.l1=l1}}}
})();
