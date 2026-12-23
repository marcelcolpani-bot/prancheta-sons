/* 23/dez (feedback da Copa no Jogo Rápido): "Salvar e sair" no pré-jogo e na súmula, e dois botões no fim (jogar outra / voltar ao menu).
   A Copa já salvava sozinha e o Início já oferecia "Continuar"; faltava a porta de saída. */
(function(){if(typeof V==="undefined"||typeof clubAct!=="function")return;
 const rap=()=>typeof S!=="undefined"&&S&&!S.car&&(S.mode==="copa"||S.mode==="temp"),FIM=/<button class="btn"([^>]*)data-act="go" data-to="home"([^>]*)>Jogar de novo<\/button>/;
 const dois=h=>h.replace(FIM,()=>`<button class="btn" data-act="cpOutra">${S.mode==="copa"?"Jogar outra Copa":"Jogar outra temporada"}</button><button class="btn alt" data-act="go" data-to="home" style="margin-top:8px">Voltar ao menu</button>`);
 const sai=`<div class="cpSai"><button class="back exS" data-act="cpSair"><img class="bIc" src="img/i12/sair.webp" alt="">Salvar e sair</button></div>`;
 for(const k of["pre","sumula","fim","match"])if(V[k]){const _v=V[k];V[k]=function(){let h=_v.apply(this,arguments);try{if(rap()){const fim=FIM.test(h);h=dois(h);if(!fim&&S.mode==="copa"&&(k==="pre"||k==="sumula"&&/data-act="cont"/.test(h)))h=sai+h}}catch(e){logE(e)}return h}}
 const _c=clubAct;clubAct=function(a,v,b){
  if(a==="cpOutra"){const m=S&&S.mode||"copa";M=null;setup.mode=m;setup.ins=Z();go("setup");return true}
  if(a==="cpSair"){clearTimeout(timer);if(scr==="sumula"&&rap()&&S.mode==="copa"){act({act:"cont"})}save();M=null;go("home");return true}
  return _c.apply(this,arguments)};
 /* avança pro próximo jogo antes de sair da súmula, pra não repetir a partida que acabou */
 function act(d){afterMatch(S);if(!S.grp.done)return;if(!M.league){S.used=(S.used||[]).concat(M.opp.key);S.stage++}}
 if(typeof document!=="undefined"&&document.head&&document.createElement){const s=document.createElement("style");s.textContent=".cpSai{display:flex;justify-content:flex-end;margin:0 0 6px}";document.head.appendChild(s)}
})();
