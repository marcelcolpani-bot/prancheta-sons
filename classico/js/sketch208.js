/* sketch 208 (17/dez): online limpo. Online e offline são jogos diferentes: no Campeonato online você é dono do
   clube que fundou, não tem presidente, demissão, convite, seleção, copa nem mundo lá fora pra disputar.
   Sai do online (só da tela; nada muda na Carreira offline):
   - Você, na beira do campo (rosto que envelhece com a reputação), Você, técnico (reputação, seleção, ídolo), Seu bolso.
   - Reputação do técnico no topo do Clube: no lugar entra a sua faixa no Duelo.
   - Card do presidente: vira "Meta da temporada", sem presidente. Quem paga o bônus da meta é o patrocinador.
   - Textos de diretoria, Copa Nacional, Continental, Mundial, seleção, convite e "se você trocar de time".
   - Na Tabela: "Outros países". Em Copas: a história do mundo vira a história do seu clube no online.
   - Calendário: mostra o dia de verdade de cada rodada (uma por dia), não a data do mundo offline.
   - Prêmios diários: fica um só, o Prêmio do dia que já existia (caixa, 7 dias). O Patrocinador do dia e o
     Presente do dia do Seu Clube saem: o patrocínio do contrato já paga toda rodada, ou seja, todo dia. */
var M208={};
(function(){
 const isOl=()=>typeof S!=="undefined"&&S&&S.car&&S.car.ol;
 /* tira o elemento (div/details/p/section) que começa em i, com as tags equilibradas */
 function cutAt(h,i){if(i<0)return h;const m=/^<(div|details|p|section)\b/.exec(h.slice(i));if(!m)return h;const tag=m[1],re=new RegExp("<(/?)"+tag+"\\b[^>]*>","g");re.lastIndex=i;let d=0,x;
  while((x=re.exec(h))){d+=x[1]?-1:1;if(d===0)return h.slice(0,i)+h.slice(re.lastIndex)}return h}
 /* tira o menor elemento que contém o texto, começando pela tag aberta mais próxima antes dele que bate o prefixo */
 function cutBy(h,marker,openPrefix){const k=h.indexOf(marker);if(k<0)return h;const i=h.lastIndexOf(openPrefix,k);return i<0?h:cutAt(h,i)}
 M208.cutAt=cutAt;M208.cutBy=cutBy;
 function faixa(){try{const o=rkLoad();const s=o.ser||{n:0,p:0};return {f:RKF[o.f||0],s}}catch(e){return null}}
 function calOl(S2){try{const T=S2.season,o=S2.car.ol;let t=o.next||olSlot(olNow());const cur=T.cal.filter((e,i)=>i<T.step).length;const L=[];
   const ds=["dom","seg","ter","qua","qui","sex","sáb"];
   T.cal.forEach((e,i)=>{if(e.type!=="liga")return;const r=i+1,played=i<T.step;let txt;
    if(played){const g=(o.log||[]).find(x=>new RegExp("\\b"+r+"\\b").test(String(x[0])));txt=g?(g[4]>0?"vitória ":g[4]<0?"derrota ":"empate ")+g[2]+" x "+g[3]+" contra "+g[1]:"jogada"}
    else{const d=new Date(t+(i-T.step)*864e5-3*36e5);txt=ds[d.getUTCDay()]+", "+String(d.getUTCDate()).padStart(2,"0")+"/"+String(d.getUTCMonth()+1).padStart(2,"0")}
    L.push(`<div class="kv${i===T.step?" planst":""}"><b>Rodada ${r}</b> · ${esc(txt)}${i===T.step?" · próxima":""}</div>`)});
   return `<div class="card olCal"><h3>Calendário do Campeonato online</h3><p class="small muted" style="margin:0 0 8px">Uma rodada por dia, no horário combinado com o rival. O time joga sozinho com o plano pré-programado.</p>${L.join("")}</div>`}catch(e){logE(e);return ""}}
 function histOl(car){const H=(car.hist||[]);return `<div class="card olHist"><h3>História do ${esc(car.me)}</h3>${H.length?H.map(h=>`<div class="kv">Temporada ${h.y}: ${DIVN[h.d]||""}, ${h.pos}º lugar${h.up?", subiu":h.down?", caiu":""}.</div>`).join(""):`<p class="small muted" style="margin:0">Primeira temporada do clube. Cada temporada fechada aparece aqui.</p>`}</div>`}
 function clean(h){const car=S.car;
  /* Clube */
  if(htab==="car"){
   h=cutBy(h,"Você, na beira do campo","<details");
   h=cutBy(h,"<summary><b>Você, técnico</b>","<details");
   h=cutBy(h,"<h3>Seu bolso</h3>","<div class=\"card");
   const fx=faixa();
   h=h.replace(/<small>Reputação do técnico<\/small><b>[\s\S]*?<\/b>/,`<small>Faixa no Duelo</small><b>${fx?esc(fx.f):"—"}${fx?` <span style="font-weight:400;opacity:.7">${fx.s.n}/10 na série</span>`:""}</b>`);
   h=h.replace(/<div class="boss"><img src="img\/clube\/presidente\.webp" alt=""><div><small>[^<]*<\/small>/,`<div class="boss olMeta"><img src="img/i10/icones-clube-4.webp" alt=""><div><small>Meta da temporada</small>`);
   h=h.replace(/(<div class="boss olMeta">[\s\S]*?<span class="muted small">)([^<]*)/,(m,a,b)=>a+b+" Ninguém te demite: a meta é a do patrocinador, que paga o bônus se você cumprir.");
   h=h.replace(" A estrutura é do clube: se você trocar de time, ela fica.","");
   h=h.replace("Cumprir a sua meta de dono rende um nível grátis por ano.","Cumprir a meta da temporada rende um nível grátis por ano.");
   h=h.replace(/(<details class="card"><summary>Regras da carreira<\/summary><p class="small" style="margin:8px 0 0">)[\s\S]*?(<\/p>)/,(m,a,b)=>a+`Liga de 14 clubes: 26 rodadas, uma por dia no horário combinado com o rival, e 2 dias de fechamento. A temporada cabe no ciclo de 28 dias do online. Os 3 primeiros sobem e os 3 últimos caem (a 4ª divisão não cai). Todo mundo começa igual, na 4ª, com o clube que fundou: você é o dono, então não tem presidente nem demissão. Sem copas no Campeonato online. O mercado abre nas rodadas 1 a 5 e 15 a 18; fora da janela, só jogador sem clube. Contrato: quando acaba, o jogador pede aumento pra renovar ou sai de graça. O elenco cresce com os pontos de treino ganhos jogando, nunca à venda, com teto por divisão. O mesmo clube joga a Liga de ranking, a liga com amigos, a Copa do Elenco e os amistosos.`+b);
   h=h.replace(/Prêmio da diretoria:<\/b> você cumpriu a meta/,"Prêmio da meta:</b> você cumpriu a meta");
  }
  /* Tabela */
  if(htab==="tab"){h=cutBy(h,"<summary>Outros países da América do Sul</summary>","<details");h=cutBy(h,"<summary>Outros países</summary>","<details");h=h.replace("Conta liga e copa.","Conta a liga.")}
  /* Jogo: adversário sem copa */
  if(htab==="jogo"){h=h.replace(/<div class="kv">Copa Nacional: [^<]*<\/div>/g,"")}
  /* Calendário e história */
  if(htab==="cal"||htab==="champ"){
   if(h.indexOf("Nas semanas de seleção")>=0){const k=h.indexOf("Calendário 2");const i=k>=0?h.lastIndexOf('<div class="card',k):-1;if(i>=0){const h2=cutAt(h,i);h=h2.slice(0,i)+calOl(S)+h2.slice(i)}}

  }
  /* menu de baixo: no online não tem copa, a aba é da liga */
  h=h.replace(/(<nav class="nvNav"[\s\S]*?)Copas(<)/,"$1Liga$2");
  return h}
 M208.clean=clean;
 /* Copas > Campeões no online: a história é a do seu clube, não a do mundo offline */
 if(typeof champScrH==="function"){const _ch=champScrH;champScrH=function(S2){try{if(S2&&S2.car&&S2.car.ol)return histOl(S2.car)}catch(e){logE(e)}return _ch.apply(this,arguments)}}
 if(typeof V!=="undefined"&&V.hub){const _vh=V.hub;V.hub=function(){let h=_vh.apply(this,arguments);try{if(isOl())h=clean(h)}catch(e){logE(e)}return h}}
 /* contrato de patrocínio no online: a meta é da temporada, não da diretoria */
 if(typeof V!=="undefined"&&V.hub){const _vh2=V.hub;V.hub=function(){let h=_vh2.apply(this,arguments);try{if(isOl())h=h.replace(/cumprir a meta da diretoria/g,"cumprir a meta da temporada")}catch(e){}return h}}
 /* Seu Clube: um prêmio diário só (o Prêmio do dia do Início); o patrocínio do contrato já paga todo dia */
 if(typeof V!=="undefined"&&V.seuclube){const _sc=V.seuclube;V.seuclube=function(){let h=_sc.apply(this,arguments);try{
   const k=h.indexOf("<b>Patrocinador do dia</b>");if(k>=0){const i=h.lastIndexOf('<div class="card"',k);if(i>=0){const h2=cutAt(h,i);h=h2.slice(0,i)+`<div class="card"><p class="small" style="margin:0"><b>Todo dia:</b> o patrocinador do contrato paga a cada rodada (uma por dia), e o Prêmio do dia fica no Início do Campeonato online.</p></div>`+h2.slice(i)}}}catch(e){logE(e)}return h}}
 const _ca=clubAct;clubAct=function(a,v,b){if((a==="scSpon"||a==="scGift"))return true;return _ca.apply(this,arguments)};
})();
