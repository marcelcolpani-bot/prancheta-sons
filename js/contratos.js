/* 336 (28/dez, Silvinho): "3 contratos acabam no fim do ano" abria o elenco, e a renovação só aparecia tocando em cada jogador.
   Agora o aviso abre uma tela só de contratos: quem acaba, quanto pede, por quantos anos e o botão de renovar ali mesmo. */
(function(){
 if(typeof V==="undefined"||typeof renEH!=="function")return;
 const lista=S=>squad(S).filter(p=>p.ct!=null&&p.ct<=1&&!p.lin).sort((a,b)=>b.ovr-a.ovr),on=S=>!!(S.car&&S.car.ol);
 const pode=S=>lista(S).filter(p=>!p.sad&&renEOk(S,p)),dif=(S,L)=>L.reduce((a,p)=>a+wage(p)*renRaise(renEAsk(S,p)),0);
 V.contr=function(){const car=S.car,L=lista(S),P=pode(S),d=dif(S,P);
  return `<div class="top"><h2>Contratos</h2><button class="back" data-act="ctVolta">Voltar</button></div>
  <div class="card" style="margin-top:0"><div class="mkT"><div><small>Folha de salários por ano</small><b>${money(payroll(S))}</b></div><div><small>Caixa</small><b class="${car.cash<0?"neg":""}">${car.cash<0?"-":""}${money(Math.abs(car.cash))}</b></div></div>
  <p class="small" style="margin:10px 0 0">${!L.length?"Nenhum contrato acaba no fim "+(on(S)?"da temporada":"do ano")+". Tudo resolvido.":on(S)?"No online, a conversa de renovação acontece no fechamento da temporada, no dia 28. Estes são os jogadores que vão sentar com você:":"Renovar agora sai mais barato do que esperar a virada do ano. Quem ficar sem acordo decide no fim do ano."}</p>${fmsg?`<p class="small planst">${esc(fmsg)}</p>`:""}
  ${P.length>1?`<button class="btn alt" data-act="ctTodos" style="margin-top:10px">Renovar os ${P.length}: folha ${d<0?"cai":"sobe"} ${money(Math.abs(d))} por ano</button>`:""}</div>
  ${L.map(p=>`<div class="card ctC"><div class="mkD">${fig(p,{tag:"span",sm:true,sub:ageTxt(p)})}<div><p style="margin:0 0 4px"><b>${esc(p.name)}</b></p><p class="small muted" style="margin:0">Força ${p.ovr}, ${p.pos.join(" ")}. ${pl((p.gp||0)-(p.gp0||0),"jogo","jogos")} e ${pl(p.sg||0,"gol","gols")} nesta temporada. Ganha ${money(wage(p))} por ano, vale ${money(cval(p))}.</p></div></div>${p.sad?renEH(S,p).replace("<h4>Renovar agora","<h4>Não quer conversar agora"):renEH(S,p)}</div>`).join("")}`};
 const sai=()=>{fmsg="";htab="jogo";go("hub")};
 const _c=clubAct;clubAct=function(a,v,b){
  if(a==="ctAbre"&&S&&S.car){fmsg="";go("contr");return true}
  if(a==="ctVolta"){sai();return true}
  if(a==="ctTodos"&&S&&S.car){const P=pode(S),n=P.length;P.forEach(p=>renEDo(S,p.id));fmsg=pl(n,"contrato renovado","contratos renovados")+". Folha agora: "+money(payroll(S))+" por ano.";save();render();return true}
  return _c.apply(this,arguments)};
 const _n=nvNeedsH;nvNeedsH=function(){return _n.apply(this,arguments).replace(/data-act="htab" data-v="elenco"(><span><b>\d+ contratos? acabam? )/g,'data-act="ctAbre"$1')};
})();
