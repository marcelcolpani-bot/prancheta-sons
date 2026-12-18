/* sketch 127: o botão "Emprestar até o fim do ano" no Mercado (Vender ou emprestar) parecia morto.
   Desde o sketch 101 ele põe o jogador na lista de empréstimo (os clubes mandam propostas), mas o botão não mudava
   e o aviso aparecia lá em cima, fora da tela. Agora o botão mostra o estado, tira da lista com um toque
   e o aviso aparece logo embaixo dele. */
{const _vh=V.hub;V.hub=function(){let h=_vh.apply(this,arguments);
  try{if(!S||!S.car||htab!=="merc"||typeof mk==="undefined"||mk.tab!=="sell"||mk.sel==null)return h;
    const p=squad(S).find(x=>x.id===mk.sel);if(!p)return h;
    const re=/<button class="btn alt" data-act="loan"([^>]*)>Emprestar até o fim do ano<\/button><p class="muted small"[^>]*>[^<]*<\/p>/;
    if(!re.test(h))return h;
    const on=lstOf(p,S.car.year)==="emp",wi=winInfo(S),dis=/disabled/.test(h.match(re)[1]);
    const n=(S.car.lof||[]).filter(o=>o.id===p.id).length;
    const txt=dis?(h.match(re)[0].match(/<p[^>]*>([^<]*)<\/p>/)||[,""])[1]
      :on?(n?pl(n,"clube mandou proposta","clubes mandaram propostas")+". Elas aparecem no topo do Mercado, em Suas listas. ":wi.open?"Os clubes vão mandar propostas nos próximos dias. Elas aparecem no topo do Mercado, em Suas listas. ":"A janela está fechada: as propostas chegam quando ela abrir. ")+"Toque de novo pra tirar da lista."
      :"Ele entra na lista de empréstimo e os clubes mandam propostas (quanto do salário pagam, se ele joga de titular, opção de compra). Nada sai sem você aceitar.";
    const btn=`<button class="btn alt${on?" on":""}" data-act="lstEmp" data-id="${p.id}" aria-pressed="${on}" style="margin-top:10px" ${dis?"disabled":""}>${on?"Na lista de empréstimo ✓":"Pôr na lista de empréstimo"}</button>`;
        h=h.replace(re,btn+`<p class="muted small" style="margin:6px 0 0;font-weight:400">${txt}</p>`)
  }catch(e){if(typeof logE==="function")logE(e)}
  return h}}
