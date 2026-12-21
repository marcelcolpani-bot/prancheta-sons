/* sketch 244 (21/dez, feedback do Silvio passado pelo Marcel): online mais intuitivo, sem mudar o visual.
   1. Os avisos do online (horário combinado, plano pré-programado, próximo jogo) viviam fixos em cima de TODAS as abas.
      Agora: só no Início, juntos num cartão compacto. Horário já fechado vira uma linha ("19h · trocar"); o plano
      pré-programado vira uma linha ("Plano automático ligado · ver/editar"), aberto só quando a pessoa pede.
      Horário ainda não marcado continua com os botões, porque precisa de ação.
   2. Vitrine de jogadores e Negociar com outro técnico moram no Mercado (embaixo de Contratar / Vender / Propostas).
   3. Pós-compra (online e offline): a janela da negociação vira o lugar de decidir o que fazer com quem chegou:
      "Relacionar no lugar de X", "Escolher no elenco quem sai" (explicado) ou "Continuar no mercado".
      O aviso "Chegou ao elenco" não aparece mais no topo do Mercado (fica no Início e no Time, se a pessoa adiou).
   4. Tutorial curto do online: 4 passos na primeira vez, cada um destacando o que explica. */
(function(){
 if(typeof V==="undefined"||!V.hub)return;
 const OL=()=>{try{return typeof isOL==="function"&&S&&isOL(S)}catch(e){return false}};
 /* corta um <div class="card X"> inteiro (com divs dentro) e devolve [html sem ele, o cartão] */
 function cut(h,mark){const i=h.indexOf(mark);if(i<0)return [h,""];let d=0,j=i;const re=/<\/?div\b[^>]*>/g;re.lastIndex=i;let m;
  while((m=re.exec(h))){if(m[0][1]==="/")d--;else d++;if(d===0){j=m.index+m[0].length;break}}return [h.slice(0,i)+h.slice(j),h.slice(i,j)]}
 const X={hr:false,ord:false};globalThis.OL244X=X; /* estado aberto/fechado das linhas (os testes abrem pra achar os botões) */
 function bar(S){const o=S.car.ol;let out="";try{
  const s=olSch(S),lock=olcTrava(S),opp=esc(olOppTxt(S)),played=(o.log||[]).length>0;
  const nx=o.end?"Temporada encerrada.":`Rodada ${s.r+1}, contra ${opp}`;
  let hr;if(o.end)hr="";else if(!s.ok)hr=`<div class="olBr"><span><b>Horário:</b> marque 2</span><span class="row" style="gap:6px">${s.opts.map(h=>`<button class="chip${s.me.includes(h)?" on":""}" data-act="olHr" data-v="${h}"${lock?" disabled":""}>${hrTx(h)}</button>`).join("")}</span></div>`;
  else hr=`<div class="olBr"><span><b>Jogo ${olWhen(o.next)}</b></span>${lock?"":`<button class="lnk" data-act="ol244" data-v="hr">${X.hr?"fechar":"trocar horário"}</button>`}</div>${X.hr?`<div class="olEx">${olSchH(S)}</div>`:""}`;
  const ord=`<div class="olBr"><span><b>Quando você não está:</b> ${played?"o plano automático joga por você":"plano automático ligado"}</span><button class="lnk" data-act="ol244" data-v="ord">${X.ord?"fechar":"ver / editar"}</button></div>${X.ord?`<div class="olEx"><p class="small" style="margin:0 0 6px">${esc(ordTxt(S.car))}</p><button class="chip" data-act="olOrd">${lock?"Ver plano (travado)":"Editar o plano"}</button></div>`:""}`;
  out=`<div class="card ol244"><p style="margin:0 0 6px"><b>Campeonato online</b> · ${nx}</p>${hr}${ord}`}catch(e){logE(e);return ""}return out}
 const _h=V.hub;V.hub=function(){let h=_h.apply(this,arguments);
  try{
   /* 3. pós-compra dentro da janela da negociação */
   if(typeof NG!=="undefined"&&NG&&NG.stage==="fim"&&NG.ok){
    let card="";[h,card]=cut(h,'<div class="card r217">');
    const go=(card.match(/<button class="btn r217go"[^>]*>[\s\S]*?<\/button>/)||[""])[0];
    const nm=(card.match(/<h3[^>]*>([^<]*)/)||["",""])[1].trim();
    const box=`${go?`<p class="small" style="margin:4px 0 8px">${esc(nm)} ainda não está entre os relacionados pro próximo jogo.</p>${go}`:""}
     <div class="row" style="gap:8px;margin-top:8px"><button class="chip" data-act="r217El" data-id="${NG.id}" style="flex:1">Escolher no elenco quem sai</button><button class="chip" data-act="ngX" style="flex:1">Continuar no mercado</button></div>`;
    h=h.replace('<button class="btn" data-act="ngX">Ver o elenco</button>',box)}
   else if(typeof htab!=="undefined"&&htab==="merc"){h=cut(h,'<div class="card r217">')[0]}
   if(OL()&&S.car&&S.car.ol){
    /* 1. avisos do online: só no Início e compactos */
    let c1="",c2="",c3="";[h,c1]=cut(h,'<div class="card olHr">');[h,c2]=cut(h,'<div class="card olOrd">');[h,c3]=cut(h,'<div class="card olC">');
    if(typeof htab==="undefined"||htab==="jogo"){
     const res=(c3.match(/<p class="small" style="margin:8px 0 0"><b>Desde a última visita:[\s\S]*?<\/p>/)||[""])[0];
     const msg=(c3.match(/<p class="small" style="margin:8px 0 0;font-weight:600">[\s\S]*?<\/p>/)||[""])[0];
     const card=bar(S)+res+msg+`</div>`+tutH(S);
     /* logo depois do cartão do próximo jogo (o primeiro cartão do Início) */
     const k=h.indexOf('<div class="card');if(k>=0){const end=k+cut(h.slice(k),'<div class="card')[1].length;h=h.slice(0,end)+card+h.slice(end)}else h=card+h}
    /* 2. vitrine e negociação entre técnicos no Mercado */
    if(htab==="merc"){const i=h.indexOf('data-act="mTab" data-v="bids"');if(i>=0){const j=h.indexOf("</div>",i);if(j>=0)h=h.slice(0,j+6)+`<div class="grid2" style="margin-top:8px"><button class="chip" data-act="vitOpen">Vitrine de jogadores</button><button class="chip" data-act="olTrade">Negociar com outro técnico</button></div>`+h.slice(j+6)}}
   }
  }catch(e){logE(e)}return h};
 /* 4. tutorial curto do online */
 const TK="elastico-oltut";
 const TUT=[["Seu jogo roda sozinho","No online o jogo acontece no horário combinado com o rival, mesmo com o app fechado. Este cartão mostra quando é o próximo.",".ol244"],
  ["Marque o horário","Toda rodada vocês dois marcam 2 de 3 horários. O que bater vira o horário do jogo. Se você não marcar, vale o do rival.",".ol244 .olBr"],
  ["Deixe o time pronto","Escalação e tática ficam na aba Time. O plano automático decide as trocas e a postura durante o jogo, quando você não está olhando.",'[data-act="htab"][data-v="elenco"]'],
  ["Mercado e seu clube","O mercado é o mesmo pra todos e tem a vitrine. Seu clube cresce com os pontos de treino que você ganha jogando.",'[data-act="htab"][data-v="merc"]']];
 const tStep=()=>{try{return +(localStorage.getItem(TK)||0)}catch(e){return 9}};
 function tutH(S){const k=tStep();if(k>=TUT.length)return "";const t=TUT[k];
  return `<div class="card olTut"><small>Online · ${k+1} de ${TUT.length}</small><h3>${t[0]}</h3><p class="small">${t[1]}</p><div class="row" style="gap:8px"><button class="chip" data-act="olTutN">${k+1<TUT.length?"Próximo":"Entendi"}</button><button class="chip" data-act="olTutX">Pular</button></div></div>`}
 const hl=()=>setTimeout(()=>{try{document.querySelectorAll(".olHl").forEach(e=>e.classList.remove("olHl"));const k=tStep();if(k>=TUT.length||!OL()||htab!=="jogo")return;const el=document.querySelector(TUT[k][2]);if(el)el.classList.add("olHl")}catch(e){}},30);
 const _r=render;render=function(){const r=_r.apply(this,arguments);if(OL())hl();return r};
 const _ca=clubAct;clubAct=function(a,v,b){
  if(a==="ol244"){X[v]=!X[v];render();return true}
  if(a==="olTutN"){try{localStorage.setItem(TK,String(tStep()+1))}catch(e){}render();return true}
  if(a==="olTutX"){try{localStorage.setItem(TK,"9")}catch(e){}render();return true}
  if((a==="r217Go"||a==="r217El"||a==="r217No")&&typeof NG!=="undefined"&&NG&&NG.stage==="fim"){NG=null;if(typeof mk!=="undefined")mk.sel=null}
  return _ca.apply(this,arguments)};
 try{if(typeof document!=="undefined"&&document.head&&document.createElement){const st=document.createElement("style");st.textContent=`
 .ol244 .olBr{display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;padding:8px 0;border-top:1px solid rgba(233,238,243,.08);font-size:.86rem}
 .ol244 .olBr .chip{padding:6px 12px;min-height:0}
 .ol244 .lnk{background:none;border:0;color:#2EE6C4;font-weight:700;font-size:.8rem;padding:4px 0;text-decoration:underline;text-underline-offset:3px}
 .ol244 .olEx{padding:4px 0 8px}.ol244 .olEx .card{margin:0;background:none;border:0;padding:0;box-shadow:none}
 .olTut{border:1px solid rgba(46,230,196,.5)!important;background:linear-gradient(180deg,rgba(46,230,196,.12),rgba(46,230,196,.02))!important}
 .olTut small{font-size:.66rem;letter-spacing:.12em;text-transform:uppercase;color:#2EE6C4;font-weight:700}.olTut h3{margin:4px 0}.olTut p{margin:0 0 8px}
 .olHl{outline:2px solid #2EE6C4;outline-offset:3px;border-radius:12px;animation:olHl 1.3s ease-in-out infinite}
 @keyframes olHl{50%{outline-color:rgba(46,230,196,.25)}}
 `;document.head.appendChild(st)}}catch(e){}
})();
