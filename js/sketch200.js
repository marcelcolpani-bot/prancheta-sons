/* sketch 200 (Lote 2, mercado e jogadores): conversa com o jogador insatisfeito.
   Marcel: "precisa ter um jeito de conversar com o jogador e tirar a insatisfação; o jogo não pode me obrigar a vender".
   Na ficha do insatisfeito (e no aviso do Início) aparecem 4 saídas, cada uma com a chance de ele topar:
   1) Prometer a venda na próxima janela: ele topa quase sempre. Na janela prometida chega proposta por ele;
      se a janela fechar e ele continuar aqui, a promessa quebra: fica chateado (forte), a moral cai e ele
      não acredita mais em promessa.
   2) Aumento (15% ou 30%): o mercenário topa fácil, o ambicioso menos. Custa salário até o fim do contrato.
   3) Minutos: prometer ser titular em 3 dos próximos 4 jogos (só pra quem não é titular). Quebrou, piora.
   4) Papel no time: virar uma das referências do elenco. Pesa idade, nível e perfil; o veterano gosta.
   Cada saída pode ser tentada uma vez por janela. Se não topar, nada muda (e a moral dele cai um pouco).
   A proposta pelos seus jogadores agora diz se ele quer ir, por quê e quanto ele fica chateado se você recusar. */
(function(){
 if(typeof M198==="undefined")return;
 const wk=S=>M198.wkey(S),SADL=M198.SADL;
 function nextKey(S){const car=S.car,k=wk(S);if(k==="pre")return (car.phase==="end"?car.year+1:car.year)+":a";if(k&&k.endsWith(":a"))return car.year+":b";if(k)return (car.year+1)+":a";
  const r=M198.rnd(S),W=M198.wins(S.season);if(r!=null&&r<W[1][0])return car.year+":b";return (car.year+1)+":a"}
 const isTit=(S,p)=>S.slots.some(z=>z.p===p);
 const tk=(S,p,o)=>{const k=wk(S)||("f"+nextKey(S));p.tk=p.tk||{};return p.tk[o]===k};
 const mark=(S,p,o)=>{const k=wk(S)||("f"+nextKey(S));p.tk=p.tk||{};p.tk[o]=k};
 function chance(S,p,o){const L=p.sadL||2,pf=pfOf(p),a=p.age||26,lie=p.prB?0.3:0,sq=squad(S),top3=sq.slice().sort((x,y)=>y.ovr-x.ovr).slice(0,3).includes(p);
  if(o==="venda")return p.prB?0.35:0.92;
  if(o==="aum15")return clamp([0,0.8,0.55,0.3][L]+(pf==="M"?0.15:pf==="A"?-0.05:0)-lie,0.05,0.95);
  if(o==="aum30")return clamp([0,0.95,0.78,0.52][L]+(pf==="M"?0.15:pf==="A"?-0.05:0)-lie,0.05,0.97);
  if(o==="min")return clamp([0,0.88,0.72,0.5][L]-lie,0.05,0.95);
  if(o==="papel")return clamp(0.3+(a>=27?0.2:0)+(top3?0.2:0)+(pf==="V"||pf==="L"?0.15:pf==="M"?-0.2:pf==="A"?0.05:0)-(L-2)*0.1-lie,0.05,0.9);
  return 0}
 const chTxt=c=>c>=0.75?"alta":c>=0.45?"média":"baixa";
 function clear(S,p,txt){p.sad=false;p.sadL=0;p.sadN=0;p.moral=clamp((p.moral||0)+0.5,-5,5);return txt}
 function talk(S,id,o){const car=S.car,p=squad(S).find(x=>x.id===id);if(!p||!p.sad)return "";
  const key=o.startsWith("aum")?"aum":o;if(tk(S,p,key))return p.name+" já ouviu essa proposta nesta janela.";mark(S,p,key);
  const c=chance(S,p,o),ok=Math.random()<c;
  if(!ok){p.moral=clamp((p.moral||0)-0.3,-5,5);return {venda:p.name+" não acredita mais em promessa de venda.",aum15:p.name+" achou pouco. O problema não é dinheiro.",aum30:p.name+" recusou o aumento. Ele quer outra coisa.",min:p.name+" não quer promessa de minutos.",papel:p.name+" não se vê nesse papel agora."}[o]}
  return apply(S,p,o)}
 /* efeito de quando ele topa (separado pra outras versões da conversa usarem direto) */
 function apply(S,p,o){const car=S.car;
  if(o==="venda"){p.prV={k:nextKey(S),y:car.year};return clear(S,p,p.name+" topou ficar até a próxima janela. Ele espera proposta e sair. Se a janela fechar e ele continuar aqui, a promessa quebra.")}
  if(o==="aum15"||o==="aum30"){const x=o==="aum15"?0.15:0.30;p.wf=wage(p)*(1+x);p.raiseY=car.year;const c0=p.ct==null?(typeof ctNew==="function"?ctNew(p):1):p.ct;p.ct=Math.min(5,c0+1);return clear(S,p,p.name+" aceitou o aumento, passa a ganhar "+money(wage(p))+" por ano"+(p.ct>c0?", e o contrato ganha mais 1 ano.":". O contrato dele já está no máximo."))}
  if(o==="min"){p.prM={ate:(car.played||0)+4,t:0};return clear(S,p,p.name+" topou. Ele espera ser titular em 3 dos próximos 4 jogos.")}
  if(o==="papel"){const prev=squad(S).filter(q=>q!==p&&q.ldr===car.year);p.ldr=car.year;prev.forEach(q=>{q.moral=clamp((q.moral||0)-0.3,-5,5)});
   return clear(S,p,p.name+" vira uma das referências do elenco e esquece a ideia de sair."+(prev.length?" "+prev[0].name+" não gostou muito de dividir o posto.":""))}
  return ""}
 window.talk200=talk;window.talkApply200=apply;
 /* promessas cobradas */
 const _cr=carRec;carRec=function(S,M){const r=_cr.apply(this,arguments);
  try{const car=S.car;if(car&&!car.ol)squad(S).forEach(p=>{const pm=p.prM;if(!pm)return;if(isTit(S,p))pm.t++;
    if((car.played||0)>=pm.ate){delete p.prM;if(pm.t>=3){p.moral=clamp((p.moral||0)+0.5,-5,5);car.note=(car.note||"")+" "+p.name+" ganhou os minutos prometidos e está feliz."}
     else{p.prB=1;p.moral=clamp((p.moral||0)-1.5,-5,5);car.note=(car.note||"")+" "+p.name+" diz que você não cumpriu a promessa de minutos. "+M198.setSad(S,p,3,"promessa de minutos quebrada")}}})}catch(e){}
  return r};
 const _ct=carTick;carTick=function(S){const car=S.car;const r=_ct.apply(this,arguments);
  try{if(car&&!car.ol){const k=wk(S),last=car.lastWk;car.lastWk=k;
    /* janela prometida terminou com ele aqui */
    if(last&&last!==k)squad(S).forEach(p=>{if(p.prV&&p.prV.k===last){delete p.prV;p.prB=1;p.moral=clamp((p.moral||0)-2,-5,5);car.note=(car.note||"")+" A janela fechou e "+p.name+" continua aqui: ele diz que foi enganado. "+M198.setSad(S,p,3,"promessa de venda quebrada")}});
    /* na janela prometida, aparece proposta por ele */
    if(k)squad(S).forEach(p=>{if(!p.prV||p.prV.k!==k||(car.bids||[]).some(b=>b.id===p.id))return;
     const refC=((car.bh&&car.bh.ref&&car.bh.ref[p.id])||{}).c||[],lb0=Math.random()<0.5?M198.leagueBuyer(S,p,cval(p)*1.1):null,lb=lb0&&!refC.includes(lb0.r.name)?lb0:null,fora=!lb;
     car.bids=(car.bids||[]).concat([{id:p.id,club:fora?forBid(car):lb.r.name,need:lb?lb.w:undefined,price:cval(p)*(0.95+Math.random()*0.3),kind:fora?"fora":"rival",wants:true,wantP:1,why:["você prometeu a venda"],exp:(car.played||0)+4,v0:cval(p),prom:true}]).slice(-5)})}}catch(e){try{logE(e)}catch(x){}}
  return r};
 /* venda cumprida */
 const _ba=bidAns;bidAns=function(S,i,ok){const car=S.car,b=(car&&car.bids||[])[i],p=b&&squad(S).find(q=>q.id===b.id);
  if(p&&b&&!ok&&p.prV&&b.prom){car.bids.splice(i,1);const k=p.prV.k;delete p.prV;p.prB=1;p.moral=clamp((p.moral||0)-2,-5,5);return "Você recusou a proposta que prometeu aceitar. "+p.name+" se sente enganado. "+M198.setSad(S,p,3,"promessa de venda quebrada")}
  const r=_ba.apply(this,arguments);try{if(ok&&p)delete p.prV}catch(e){}return r};

 /* ---------- ficha ---------- */
 function sadH(S,p){const car=S.car;if(!car||car.ol||!squad(S).includes(p))return "";
  if(p.prV&&!p.sad)return `<div class="qsC"><h4>Promessa de venda</h4><p class="small" style="margin:0">Você prometeu vender ${esc(p.name)} na ${p.prV.k.endsWith(":a")?"primeira":"segunda"} janela${p.prV.k.startsWith(String(car.year))?"":" do ano que vem"}. Se ela fechar com ele aqui, a promessa quebra.</p></div>`;
  if(p.prM&&!p.sad)return `<div class="qsC"><h4>Promessa de minutos</h4><p class="small" style="margin:0">Ele espera ser titular em 3 dos próximos 4 jogos (titular em ${p.prM.t} até agora, faltam ${Math.max(0,p.prM.ate-(car.played||0))} jogos).</p></div>`;
  if(!p.sad)return "";const L=SADL[p.sadL||2]||SADL[2],ch=o=>chance(S,p,o),used=o=>tk(S,p,o),tit=isTit(S,p);
  const bt=(o,lb,key)=>used(key||o)?`<button class="chip" disabled>${lb} (já tentou)</button>`:`<button class="chip" data-act="sadT" data-v="${o}" data-id="${p.id}">${lb} · chance ${chTxt(ch(o))}</button>`;
  return `<div class="qsC"><h4>Insatisfeito (${L.t})</h4><p class="small" style="margin:0">${p.sadW?"Motivo: "+esc(p.sadW)+". ":""}Rende ${String(L.pen*100).replace(".",",")}% menos por mais ${pl(p.sadN||0,"jogo","jogos")}. Converse com ele:</p>
   <div class="row">${bt("venda","Prometer a venda na próxima janela")}${bt("aum15","Aumento de 15%","aum")}${bt("aum30","Aumento de 30%","aum")}${tit?"":bt("min","Prometer minutos")}${bt("papel","Dar papel de referência")}</div>
   <p class="small muted" style="margin:6px 0 0">Promessa quebrada pesa mais: ele fica chateado (forte) e para de acreditar em você. Aumento custa ${money(wage(p)*0.15)} a ${money(wage(p)*0.3)} por ano.</p></div>`}
 {const _fh=fichaH;fichaH=function(p){let h=_fh.apply(this,arguments);try{const c=sadH(S,p);if(c){const k=h.indexOf('<div class="kv">');h=k>=0?h.slice(0,k)+c+h.slice(k):h+c}}catch(e){logE(e)}return h}}
 {const _ca=clubAct;clubAct=function(a,v,b){if(!S||!S.car||(a!=="sadT"&&a!=="sadOpen"))return _ca.apply(this,arguments);
  if(a==="sadOpen"){htab="elenco";rsel=+b.dataset.id;render();try{setTimeout(()=>{const e=document.querySelector(".qsC");e&&e.scrollIntoView({block:"center"})},60)}catch(e){}return true}
  fmsg=(window.talk200||talk)(S,+b.dataset.id,v)||"";if(typeof save==="function")save();render();return true}}
 /* na tela do time, o nome do insatisfeito abre a conversa */
 if(typeof timeH==="function"){const _th=timeH;timeH=function(){let h=_th.apply(this,arguments);try{if(!S||!S.car)return h;const q=squad(S).filter(p=>p.sad);
   h=h.replace(/<b>Insatisfeitos:<\/b> ([^<]*)\.<\/div>/,()=>"<b>Insatisfeitos:</b> "+q.map(p=>`<button class="chip" data-act="sadOpen" data-id="${p.id}">${esc(p.name)}: conversar</button>`).join(" ")+"</div>")}catch(e){try{logE(e)}catch(x){}}return h}}
 /* ---------- proposta: diz se ele quer ir e o custo de recusar ---------- */
 const _mh=mercH;mercH=function(){let h=_mh.apply(this,arguments);
  try{if(typeof mk==="undefined"||mk.tab!=="bids"||!S||!S.car)return h;const car=S.car,sq=squad(S);
   h=h.replace(/<div class="card main">([\s\S]*?)data-act="bidOk" data-i="(\d+)"/g,(m,body,i)=>{const b=(car.bids||[])[+i],p=b&&sq.find(x=>x.id===b.id);if(!b||!p)return m;
    const L=b.wants?M198.sadLevel(S,b,p):0,x=SADL[L],why=(b.why||[]).filter(Boolean).slice(0,3).join(", ");
    let t=b.wants?` Ele quer ir${why?" ("+why+")":""}. Se você recusar, fica chateado (${x.t}): rende ${String(x.pen*100).replace(".",",")}% menos por ${x.n} jogos, e dá pra conversar com ele depois.`:` Ele não faz questão de sair${why?" ("+why+")":""}: recusar não muda nada.`;
    if(b.multa)t=" O clube pagou a multa de 10 vezes o valor."+t;if(b.prom)t=" É a venda que você prometeu: recusar quebra a promessa.";
    if(b.exp!=null)t+=" Resposta até "+pl(Math.max(1,b.exp-(car.played||0)),"jogo","jogos")+".";
    if(b.need!=null)t+=" Eles precisam: o titular deles na posição é "+b.need+".";
    body=body.replace(/ Ele quer ir\. Se você recusar, fica insatisfeito e rende 4% menos até o fim do ano\./,"").replace(/(Ele vale [^<]*?por ano\.)/,"$1"+esc(t));
    return '<div class="card main">'+body+'data-act="bidOk" data-i="'+i+'"'})}catch(e){try{logE(e)}catch(x){}}
  return h};
})();
