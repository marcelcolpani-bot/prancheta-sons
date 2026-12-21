/* sketch 254 (21/dez, revisão geral): telas do Campeonato online e dos outros modos online, tudo dizendo a mesma coisa.
   Campeonato: cartão do próximo jogo (com a sala ao vivo), calendário com copas e resultados, dia do mês no topo,
   rodada na aba Liga, fim de temporada do online (sem gala nem reputação), regras certas.
   Seu Clube em todo lugar: ranking e liga de amigos jogam com ele; o duelo pode usar ele. */
(function(){
 if(typeof M253==="undefined"||!M253.st||typeof V==="undefined")return;
 const H=36e5,DAY=864e5,now=()=>typeof olNow==="function"?olNow():Date.now();
 const OL=()=>{try{return typeof isOL==="function"&&S&&isOL(S)}catch(e){return false}};
 const cutBox=(h,mark)=>{const i=h.indexOf(mark);if(i<0)return [h,"",-1];let d=0;const re=/<\/?div\b[^>]*>/g;re.lastIndex=i;let m;while((m=re.exec(h))){if(m[0][1]==="/")d--;else d++;if(d===0){const j=m.index+m[0].length;return [h.slice(0,i)+h.slice(j),h.slice(i,j),i]}}return [h,"",-1]};
 const WD=["dom","seg","ter","qua","qui","sex","sáb"];
 const dt=t=>{const d=new Date(t-3*H);return WD[d.getUTCDay()]+" "+d.getUTCDate()+"/"+(d.getUTCMonth()+1)},hh=t=>{const d=new Date(t-3*H);return d.getUTCHours()+"h"+(d.getUTCMinutes()?String(d.getUTCMinutes()).padStart(2,"0"):"")};
 const dayN=t=>Math.floor((t-3*H)/DAY),when=t=>{const k=dayN(t)-dayN(now());return (k<=0?"hoje":k===1?"amanhã":dt(t))+" às "+hh(t)};
 const leg=e=>e.leg?e.leg===2?" (volta)":" (ida)":"";
 const evN=e=>e.type==="liga"?"Rodada "+(e.r+1):KN[e.type][0]+", "+KN[e.type][1][e.stage]+leg(e);
 const oppN=(X,e)=>{try{return evTeam(X,X.season,e).name}catch(x){return ""}};
 /* ---------- cartão do próximo jogo ---------- */
 function card(X,old){const o=X.car.ol,x=M253.st(X),OX=globalThis.OL244X||{};if(!x)return "";
  const s=olSch(X),lock=olcTrava(X),liga=x.ev.type==="liga",out=[];
  const t=`<small class="o254k">${liga?"Campeonato online":"Copa · Campeonato online"}</small><h3 class="o254h">${esc(evN(x.ev))}${liga?"":""} <span>contra ${esc(oppN(X,x.ev))}</span></h3>`;
  if(x.live)out.push(`<p class="o254L"><b>É agora.</b> Você tem <b data-ol253="left">${M253.mins(x.left)}</b> pra entrar e jogar ao vivo. Se não entrar, o plano automático joga por você.</p>`);
  else out.push(`<p class="small" style="margin:0 0 6px"><b>${when(x.t).replace(/^./,c=>c.toUpperCase())}</b>, em <b data-ol253="to">${M253.cd(x.to)}</b>. Na hora você entra e joga ao vivo; se não der, o plano automático joga por você.</p>`);
  if(!s.ok&&!(x.live&&liga))out.push(`<div class="olBr"><span><b>Horário:</b> ${liga?"marque 2":"da rodada "+(s.r+1)+", marque 2"}</span><span class="row" style="gap:6px">${s.opts.map(h=>`<button class="chip${s.me.includes(h)?" on":""}" data-act="olHr" data-v="${h}"${lock?" disabled":""}>${hrTx(h)}</button>`).join("")}</span></div>`);
  else if(s.ok&&lock&&liga)out.push(`<div class="olBr"><span><b>Jogo às ${hrTx(s.fx)}</b>, escalação travada</span></div>`);
  else if(s.ok&&!lock&&!x.live)out.push(`<div class="olBr"><span><b>Jogo da rodada ${s.r+1} às ${hrTx(s.fx)}</b></span><button class="lnk" data-act="ol244" data-v="hr">${OX.hr?"fechar":"trocar horário"}</button></div>${OX.hr?`<div class="olEx">${olSchH(X)}</div>`:""}`);
  const tired=X.slots.filter(z=>z.p&&z.pos!=="GOL"&&(z.p.sta==null?100:z.p.sta)<70).length;
  if(tired)out.push(`<div class="olBr"><span><b>Cansaço:</b> ${pl(tired,"titular","titulares")} com menos de 70% de fôlego${o.curto?" (só "+o.curto+"h entre um jogo e o outro)":""}</span><button class="lnk" data-act="htab" data-v="elenco">rodar o time</button></div>`);
  out.push(`<div class="olBr"><span><b>Quando você não está:</b> o plano automático joga</span><button class="lnk" data-act="ol244" data-v="ord">${OX.ord?"fechar":"ver / editar"}</button></div>${OX.ord?`<div class="olEx"><p class="small" style="margin:0 0 6px">${esc(ordTxt(X.car))}</p><button class="chip" data-act="olOrd">${lock?"Ver plano (travado)":"Editar o plano"}</button></div>`:""}`);
  if(!x.live&&x.to>20*6e4)out.push(`<div class="olBr"><span><b>Enquanto espera:</b> jogue o ranking com o seu clube</span><button class="lnk" data-act="o254rk">ir pro ranking</button></div>`);
  if(o.entrou&&!(o.log||[]).length){const n=o.entrou;out.push(`<p class="small o254n"><b>Você chegou no dia ${n.d} do mês.</b> O campeonato já estava na rodada ${n.r}: seu clube entra em ${n.pos}º, com a campanha do clube que estava na vaga. ${n.left>1?"Faltam "+n.left+" rodadas":"Falta 1 rodada"} e na 4ª divisão ninguém cai: use pra conhecer o time. A temporada inteira, com as copas, começa no dia 1.</p>`)}
  if(o.vivoN){if(o.vivoS==null)o.vivoS=X.season.step;if(o.vivoS===X.season.step)out.push(`<p class="small o254n">${esc(o.vivoN)}</p>`);else{delete o.vivoN;delete o.vivoS}}
  const res=(old.match(/<p class="small" style="margin:8px 0 0"><b>Desde a última visita:[\s\S]*?<\/p>/)||[""])[0],msg=(old.match(/<p class="small" style="margin:8px 0 0;font-weight:600">[\s\S]*?<\/p>/)||[""])[0];
  return `<div class="card ol244 o254${x.live?" on":""}">${t}${out.join("")}${res}${msg}</div>`}
 /* ---------- calendário ---------- */
 function cal(X){const T=X.season,o=X.car.ol,me=X.car.me,rows=[];
  T.cal.forEach((e,i)=>{const past=i<T.step,nx=i===T.step;if(e.o247&&!e.my){if(past)return;const K=T.ko&&T.ko[e.type];if(!K||!K.alive||K.done||!(K.br||[]).some(z=>z&&z.n===me))return}
   let op="",cf=null,rs="",rc="";if(e.my){op=e.my[2];const [g,a,,pn]=e.my;rs=g+" x "+a+(pn?" (pên.)":"");rc=g>a||pn>0?"v":g<a||pn<0?"d":""}
   else if(e.type==="liga"){try{op=T.tab[eventOpp(T,e)].name}catch(x){}}else if(nx)op=oppN(X,e);
   if(e.type==="liga"||e.leg||(CUPMODE[e.type]||[])[e.stage]==="low")try{cf=isHome(X,e)}catch(x){}
   const t=OL246.evT(X,e);rows.push([i,`<div class="sjL${nx?" nx":""}"><span><b>${e.type==="liga"?"R"+(e.r+1):"COPA"}</b><small>${dt(t).split(" ")[1]} ${e.my&&e.antes?"":hh(t)}</small></span><span>${op?esc(nmShort(op)):'<span class="muted">adversário a definir</span>'}${cf!=null?` <span class="cf${cf?" c":""}">${cf?"CASA":"FORA"}</span>`:""}${e.type==="liga"?(e.antes?"<small>antes de você chegar</small>":""):`<small>${esc(KN[e.type][0]+", "+KN[e.type][1][e.stage]+leg(e))}</small>`}</span><span class="rs ${rc}">${rs||(nx?"próximo":"")}</span></div>`])});
  const k=rows.findIndex(r=>r[0]>=T.step),a=Math.max(0,(k<0?rows.length:k)-3),near=rows.slice(a,a+9);
  return `<div class="card olCal"><h3 style="margin:0 0 6px">Seus jogos</h3><p class="small muted" style="margin:0 0 6px">Liga no horário combinado (20h se ninguém marcar) e copa às 13h. Os horários das próximas rodadas fecham quando chega a vez delas.</p>${near.map(r=>r[1]).join("")}${rows.length>near.length?`<details style="margin-top:6px"><summary class="small">Ver o mês inteiro (${rows.length} jogos)</summary>${rows.map(r=>r[1]).join("")}</details>`:""}</div>`}
 /* ---------- fim da temporada ---------- */
 function fim(X){const o=X.car.ol,e=X.car.end||{},c=OL246.cy(now()),novo=c.n>(o.cn==null?c.n:o.cn);
  const pos=e.pos,pz=o.pz===X.car.year;
  return `<div class="card o254f"><small class="o254k">Fechamento do mês · dia ${c.day} de 28</small><h3 class="o254h">${e.up?"Subiu de divisão":e.down?"Caiu de divisão":"Fica na "+(["1ª","2ª","3ª","4ª"][e.nd]||"")+" divisão"} <span>${pos?pos+"º lugar":""}</span></h3>
   <p class="small" style="margin:0">${novo?"<b>A temporada nova já começou.</b> Entre agora: o que já passou o plano automático jogou com o time que você deixou.":c.day>=28?"<b>Amanhã é dia 1:</b> temporada nova, com Supercopa e mercado aberto. Hoje a janela de fechamento está aberta. Entre pra escolher os garotos da base e o patrocínio.":"<b>A temporada nova começa no dia 1.</b> Pode entrar agora pra escolher os garotos da base e o patrocínio e deixar tudo pronto."}</p></div>`}
 /* ---------- textos ---------- */
 const REGRAS="A temporada é o mês do online: 28 dias, iguais pra todo mundo. Liga de 14 clubes, 26 rodadas, uma por dia no horário combinado (20h se ninguém marcar). Na hora do jogo a sala fica aberta 30 minutos: entrou, joga ao vivo; não entrou, o plano automático joga. Os 3 primeiros sobem e os 3 últimos caem (a 4ª divisão não cai). Copas às 13h: Copa do País com as 4 divisões, Supercopa no dia 1 e Taça das Divisões nos dias 5 e 8. Quem joga 2 vezes no mesmo dia recupera menos fôlego. Mercado nos dias 1 a 4, 15 a 17 e 28, inclusive pra jogador livre. Contrato que acaba: o jogador pede aumento pra renovar ou sai de graça. O elenco cresce com os pontos de treino ganhos jogando, nunca à venda, com teto por divisão. O clube é seu: não tem presidente nem demissão. O mesmo clube joga o ranking e a liga de amigos.";
 const _h=V.hub;V.hub=function(){let h=_h.apply(this,arguments);
  try{if(S&&S.car&&S.car.me)h=h.replace(/(<h3>Último resultado<\/h3><div class="kv"><b>)Seu time /,"$1"+esc(S.car.me).replace(/\$/g,"$$$$")+" ");
   if(!OL())return h;const X=S,car=X.car,o=car.ol,c=OL246.cy(now()),end=car.phase==="end";
   h=h.replace(/Semana \d+ · [a-zç]{3}, \d+ [a-z]{3}/g,"Dia "+c.day+" de 28");
   let old="";
   /* escolhendo o patrocínio: uma coisa por vez, o cartão do jogo e do mês voltam depois */
   if(!end&&h.includes('data-act="spon"')){["ol244","m250","olTut","olC","olHr","olOrd"].forEach(k=>{[h]=cutBox(h,'<div class="card '+k)});return h}
   if(end){[h]=cutBox(h,'<div class="card ol244');[h]=cutBox(h,'<div class="card m250');[h]=cutBox(h,'<div class="card olTut');[h]=cutBox(h,'<div class="card glC');[h]=cutBox(h,'<div class="card olC');[h]=cutBox(h,'<div class="card olHr');[h]=cutBox(h,'<div class="card olOrd');
    [h]=cutBox(h,'<div class="card repB');h=h.replace(/<div class="kv[^"]*">(?:(?!<\/div>)[\s\S])*?(?:Sua meta|Sua reputação|Meta da diretoria|A diretoria)(?:(?!<\/div>)[\s\S])*<\/div>/g,"").replace(/<div class="kv[^"]*"><span>Reputação<\/span>[\s\S]*?<\/div>/g,"").replace("Fim do ano "+car.year,"Fim da temporada "+car.year)
     .replace(/<div class="kv[^"]*">(?:(?!<\/div>)[\s\S])*?(?:Liga das Seleções|Taça Mundial das Nações|Copa Continental de Seleções|Eliminatórias)(?:(?!<\/div>)[\s\S])*<\/div>/g,"").replace("Ídolos e seleção","Ídolos");
    const k=h.indexOf('<div class="card');h=k>=0?h.slice(0,k)+fim(X)+h.slice(k):fim(X)+h;
    h=h.replace(/(data-act="cStay">)[^<]*/,"$1"+(c.n>(o.cn==null?c.n:o.cn)?"Entrar na temporada nova":"Preparar a temporada nova"));return h}
   if(htab==="jogo"&&!o.end){let i;[h,old,i]=cutBox(h,'<div class="card ol244');const n=card(X,old);if(i>=0)h=h.slice(0,i)+n+h.slice(i)}
   if(htab==="merc")h=h.replace(/<button class="chip" data-act="olTrade">[^<]*<\/button>/,"").replace("Fora da janela só dá para contratar jogador sem clube.","Fora da janela ninguém contrata: use os dias pra observar.");
   if(htab==="car"){h=h.replace(/(<details class="card"><summary>Regras da carreira<\/summary><p class="small" style="margin:8px 0 0">)[\s\S]*?(<\/p>)/,"<details class=\"card\"><summary>Regras do Campeonato online</summary><p class=\"small\" style=\"margin:8px 0 0\">"+REGRAS+"$2").replace("<small>Faixa no Duelo</small>","<small>Faixa no ranking</small>").replace(/(\d+\/10) na série<\/span>/,"· série $1</span>")}
   if(htab==="cal"){let i;[h,,i]=cutBox(h,'<div class="card olCal">');if(i>=0)h=h.slice(0,i)+cal(X)+h.slice(i)}
   if(htab==="tab"&&typeof cpH143==="function"&&X.season.ko){const T=X.season,L=["opais","osup","otd"].filter(k=>T.ko[k]&&T.ko[k].br);if(CP143!=="liga"&&!L.includes(CP143))CP143="liga";
    const chips=`<div class="cpK" role="tablist"><button class="chip" data-act="cpSel" data-v="liga" aria-pressed="${CP143==="liga"}">${esc(DIVN[car.div]||"Liga")}</button>${L.map(k=>`<button class="chip" data-act="cpSel" data-v="${k}" aria-pressed="${CP143===k}">${esc(KN[k][0].replace("Supercopa do País","Supercopa"))}</button>`).join("")}</div>`;
    const a=h.indexOf('<div class="nvSub"'),z=a<0?-1:h.indexOf("</div>",a)+6;
    if(z>0){if(CP143==="liga")h=h.slice(0,z)+chips+h.slice(z);
     else{const k=CP143,K=T.ko[k],dentro=(K.br||[]).concat(...(K.rnd||[]).map(r=>[].concat(...r.p.map(q=>[{n:q[0]},{n:q[1]}])))).some(e=>e&&e.n===car.me),nx=T.cal.slice(T.step).find(e=>e.type===k);
      let b=cpH143(X,k).replace(/Fase de 28/g,"1ª fase").replace(/Fase de 20/g,"2ª fase").replace(/Fase de 32/g,"16 avos");if(!dentro)b=b.replace(/(<p class="small muted" style="margin:0 0 6px">)(?:eliminado|na disputa|fora)/,"$1"+(k==="opais"?"você entra na próxima temporada":"você não está nesta edição"));
      if(nx&&!K.done)b=b.replace(/(<p class="small muted" style="margin:0 0 6px">[\s\S]*?)<\/p>/,"$1 · "+esc(KN[k][1][nx.stage])+leg(nx)+" "+when(OL246.evT(X,nx))+"</p>");
      const d=h.indexOf('<div class="dock',z),nav=h.lastIndexOf('<nav class="nvNav"'),e=d>=0?d:nav>z?nav:h.length;h=h.slice(0,z)+chips+b+h.slice(e)}}}
   if(htab==="tab"&&CP143==="liga"&&typeof rodH139==="function"&&!h.includes('data-act="rdV"')){const r=rodH139(X);if(r){const k=h.search(/<div class="card">\s*<h3[^>]*>Artilharia/i),d=h.indexOf('<div class="dock');h=k>=0?h.slice(0,k)+r+h.slice(k):d>=0?h.slice(0,d)+r+h.slice(d):h+r}}
   /* botão de baixo: na hora do jogo ele abre a sala */
   const x=M253.st(X);
   if(x&&x.live)h=h.replace(/<div class="dock">\s*<button class="btn ghost olNx"[\s\S]*?<\/div>/,`<div class="dock"><button class="btn o254go" data-act="prep">Entrar em campo · <span data-ol253="left">${M253.mins(x.left)}</span></button></div>`);
   else if(x)h=h.replace(/<div class="dock">\s*<button class="btn ghost olNx"[\s\S]*?<\/div>/,`<div class="dock"><button class="btn ghost olNx" data-act="htab" data-v="${htab==="elenco"?"jogo":"elenco"}">${x.ev.type==="liga"?"Jogo":"Copa"} em <span data-ol253="to">${M253.cd(x.to)}</span> · ${htab==="elenco"?"ver o rival":"escalar o time"}</button></div>`);
  }catch(e){logE(e)}return h};
 /* tela inicial: o próximo jogo e a sala aberta */
 {const _oa=olAgenda;olAgenda=function(X){_oa.apply(this,arguments);try{if(!isOL(X))return;const a=lsGet(OLAGK,null),x=M253.st(X);if(!a)return;if(x)a.nm=evN(x.ev)+", contra "+oppN(X,x.ev);a.cn=X.car.ol.cn;lsSet(OLAGK,a)}catch(e){logE(e)}}}
 {const _vh=V.home;V.home=function(){let h=_vh.apply(this,arguments);try{const a=lsGet(OLAGK,null);if(!a||!a.me||h.indexOf('<div class="card olAg">')<0)return h;const n=now(),live=a.next&&n>=a.next&&n<a.next+M253.GR,late=a.next&&n>=a.next+M253.GR;
   const tx=a.end?"Temporada encerrada. Entre pra preparar a próxima.":live?"<b>É agora:</b> "+esc(a.nm||"seu jogo")+". Entre em até "+M253.mins(a.next+M253.GR-n)+" pra jogar ao vivo.":late?"Seu time já jogou. Entre pra ver o resultado.":esc(a.nm||"Próximo jogo")+": "+when(a.next)+".";
   const i=h.indexOf('<div class="card olAg">'),[h2,box]=cutBox(h,'<div class="card olAg">'),b2=box.replace(/<p class="small"[^>]*>[\s\S]*?<\/p>/,`<p class="small" style="margin:4px 0 0">${tx}</p>${live?`<button class="btn" data-act="resumeSave" data-v="ol" style="margin-top:8px">Entrar agora</button>`:""}`);
   return h2.slice(0,i)+b2+h2.slice(i)}catch(e){logE(e)}return h}}
 /* ---------- Seu Clube nos outros modos online ---------- */
 const club=()=>{try{const g=M206.olGet();if(g&&typeof custApply==="function")custApply(g.S.car);return g}catch(e){return null}};
 const cta=(t,p)=>`<div class="card main"><h3>${t}</h3><p class="small" style="margin:0 0 10px">${p}</p><button class="btn" data-act="olcNew">Fundar o Seu Clube</button></div>`;
 {const _vr=V.rank;V.rank=function(){const g=club();let h=_vr.apply(this,arguments);try{
   if(!g&&!rkLoad().me){const i=h.indexOf('<div class="card"><h3>Monte o seu time do ranking</h3>');if(i>=0)h=cutBox(h,'<div class="card"><h3>Monte o seu time do ranking</h3>')[0]+cta("O ranking joga com o Seu Clube","Funde o seu clube uma vez e ele vale em todo o online: Campeonato, ranking e liga de amigos. Aqui você joga quantas partidas quiser, na hora, e sobe de faixa.")}
   const o=rkLoad(),s=o.ser||{n:0,p:0},Q=M206.SER;
   h=h.replace(/<small class="muted" style="display:block">(?:Sobe com|Cai se|O ciclo fecha)[\s\S]*?<\/small><i class="pvB"><i style="width:\d+%"><\/i><\/i>/,`<small class="muted" style="display:block">Série de ${Q.SERN} jogos: ${s.n} de ${Q.SERN}, ${s.p} pontos. Com ${Q.SERUP} ou mais sobe, de ${Q.SERST} a ${Q.SERUP-1} fica${o.f?", menos de "+Q.SERST+" cai":""}.</small><i class="pvB"><i style="width:${Math.min(100,Math.round(s.p/Q.SERUP*100))}%"></i></i>`)
    .replace(/· (\d+) pontos · (\d+)º de (\d+)/,"· $2º de $3 na semana");
  }catch(e){logE(e)}return h}}
 {const _rs=rkStart;rkStart=function(){club();const r=_rs.apply(this,arguments);try{if(M&&M.rk&&S&&S.dlOpp){M.label="Liga de ranking, faixa "+RKF[rkLoad().f||0];M.league=true;/* ranking é pontos corridos: empate vale 1, sem pênaltis */render()}}catch(e){}return r}}
 {const _oa=olAct;olAct=function(a,v,b){
  if(a==="olOpen"){try{const g=club(),D=olLoad();if(g&&!D.club){const C=JSON.parse(JSON.stringify(g.S));D.club=olNewClub(g.S.car.me,teamOf(C,{n:g.S.car.me,src:"ol"}));olSave()}if(g)M206.ligaSync()}catch(e){logE(e)}}
  return _oa.apply(this,arguments)}}
 {const _vl=V.liga;V.liga=function(){const g=club();let h=_vl.apply(this,arguments);try{h=h.replace("<h2>Carreira online</h2>","<h2>Liga de amigos</h2>");
   if(!g&&!olLoad().club){const [h2,b,i]=cutBox(h,'<div class="card main">');if(i>=0)h=h2.slice(0,i)+cta("A liga joga com o Seu Clube","Funde o seu clube uma vez e ele vale em todo o online. Depois crie uma liga só de vocês: 8 clubes, 7 rodadas por temporada, e vaga sem amigo vira bot.")+h2.slice(i)}
   if(g)h=h.replace(/<button class="chip" data-act="olTab" data-v="(mercado|propostas)"[^>]*>[^<]*<\/button>/g,"").replace(/, caixa [^<]*<\/span>/,"</span>").replace(/<div><small>Caixa<\/small><b>[^<]*<\/b><\/div>/,"").replace(/ Vitória paga [^<]*em casa\./," Os jogos daqui não cansam nem machucam ninguém no Campeonato.")}catch(e){logE(e)}return h}}
 {const _vd=V.duel;V.duel=function(){const g=club();let h=_vd.apply(this,arguments);try{
   h=h.replace(/Desafio da semana<\/h3>/,"Rival da semana</h3>");
   if(g){const me=dlMe();h=h.replace('<div class="row" style="margin-top:10px"><button class="btn',`<button class="btn ${me?"alt":""}" data-act="dlClub" style="margin-top:10px">${me&&me.o.src==="ol"?"Atualizar com o Seu Clube de hoje":"Usar o Seu Clube ("+esc(g.S.car.me)+")"}</button><div class="row" style="margin-top:10px"><button class="btn`).replace(/(data-act="dlCar"[^>]*)/,m=>m).replace("Vale o time da Carreira ou um time sorteado na hora.","Vale o Seu Clube online, o time da Carreira ou um time sorteado na hora.")}}catch(e){logE(e)}return h}}
 const _ca=clubAct;clubAct=function(a,v,b){try{
   if(a==="dlClub"){const g=club();if(g){const C=JSON.parse(JSON.stringify(g.S));dlSetMe(teamCode(teamOf(C,{n:g.S.car.me,src:"ol"})),"ol");dl.msg="O Seu Clube está pronto pro duelo, do jeito que está hoje."}render();return true}
   if(a==="o254rk"&&OL()){save();rkq.msg="";rkq.t0=0;go("rank");return true}}catch(e){logE(e)}
  return _ca.apply(this,arguments)};
 if(V.olnew){const _vn=V.olnew;V.olnew=function(){return _vn.apply(this,arguments).replace(/<b>Uma rodada por dia, no horário que você e o rival combinarem\.<\/b>[^<]*/,"<b>Uma partida por dia, com hora marcada.</b> Na hora você entra e joga ao vivo. Não deu? O seu time joga com o plano que você deixou.")}}
 /* começar outro clube: só daqui, com dois toques (o botão "Campeonato online" sempre abre o clube que já existe) */
 let zerar=0;
 if(V.seuclube){const _sc=V.seuclube;V.seuclube=function(){let h=_sc.apply(this,arguments);try{if(M206.olGet())h+=`<div class="card"><p class="small muted" style="margin:0 0 8px">${zerar?"<b>Isso apaga este clube, o elenco e a campanha, sem volta.</b> Toque de novo pra confirmar.":"Quer recomeçar com outro nome, escudo e elenco?"}</p><button class="chip" data-act="o254zer">${zerar?"Apagar e fundar outro clube":"Fundar outro clube do zero"}</button></div>`}catch(e){logE(e)}return h};
  const _cz=clubAct;clubAct=function(a,v,b){if(a==="o254zer"){if(!zerar){zerar=1;render();return true}zerar=0;try{delete mem.ol;delete memI.ol;SAVEIO.del(SKM("ol"));cloudDel("ol");localStorage.removeItem(OLAGK);localStorage.removeItem("elastico-ol-vivo");const D=olLoad();if(D&&D.club&&D.club.sc){D.club=null;D.liga=null;olSave()}}catch(e){logE(e)}S=null;M=null;olNew();return true}
   if(zerar&&a!=="o254zer")zerar=0;return _cz.apply(this,arguments)}}
 /* propostas pelos seus jogadores: só de clube do online (mercado só entre técnicos), nunca de clube de fora */
 function soOnline(X){const car=X.car,W=car.world,ok=new Set(W.flat().map(c=>c.n));(car.bids||[]).forEach(b=>fixB(car,W,ok,b))}
 function fixB(car,W,ok,b){if(!b||(ok.has(b.club)&&b.kind!=="fora"))return b;const up=car.div>0&&Math.random()<0.6,L=W[up?car.div-1:car.div].filter(c=>c.n!==car.me);if(!L.length)return b;b.club=pick(L).n;b.kind=up?"acima":"rival";b.wants=up;return b}
 {const _mb=mkBids;mkBids=function(X){const out=_mb.apply(this,arguments);try{if(isOL(X)){const W=X.car.world,ok=new Set(W.flat().map(c=>c.n));out.forEach(b=>fixB(X.car,W,ok,b))}}catch(e){logE(e)}return out}}
 {const _hf=V.hub;V.hub=function(){try{if(OL()&&S.car.bids&&S.car.bids.some(b=>b&&b.kind==="fora"))soOnline(S)}catch(e){logE(e)}return _hf.apply(this,arguments)}}
 /* ajuda do online e tutorial: agora com o jogo ao vivo */
 {const _hb=V.hub;V.hub=function(){let h=_hb.apply(this,arguments);try{if(OL()){
   h=h.replace(/<p><b>Você não precisa estar online na hora\.<\/b>[\s\S]*?<\/p>/,"<p><b>Jogue ao vivo ou deixe pronto.</b> A liga é às 20h, ou no horário que você combinou, e a copa às 13h. Na hora, a sala fica aberta 30 minutos: entrou, você joga a partida inteira. Não entrou, o plano automático joga com o time que você deixou. Saiu no meio, o plano termina de onde parou.</p>")
    .replace("Quem vai longe joga 2 vezes no mesmo dia: rode o elenco.","Quem vai longe joga 2 vezes no mesmo dia e o time recupera menos fôlego: rode o elenco.")
    .replace("<h3>Seu jogo roda sozinho</h3><p class=\"small\">No online o jogo acontece no horário combinado com o rival, mesmo com o app fechado. Este cartão mostra quando é o próximo.</p>","<h3>Seu jogo tem hora</h3><p class=\"small\">Na hora marcada a sala abre por 30 minutos e você joga ao vivo. Se não der pra entrar, o seu time joga sozinho com o plano que você deixou.</p>")
    .replace("O mercado é o mesmo pra todos e tem a vitrine. Seu clube","O mercado abre nos dias 1 a 4, 15 a 17 e 28, pra todo mundo junto. Seu clube")
    .replace("A tabela do seu campeonato online: 14 clubes, uma rodada por dia no horário combinado. Os primeiros sobem, os últimos caem.","A tabela do seu campeonato, os resultados da rodada, o calendário e as copas do mês. Os 3 primeiros sobem, os 3 últimos caem.")}}catch(e){logE(e)}return h}}
 /* cores do "Seu time" (Copa e Temporada): escudo da casa, igual no pré-jogo, no placar e no Início */
 try{if(typeof ESCX!=="undefined"&&typeof COL!=="undefined"){ESCX["Seu time"]={f:3,sy:"8-1",pt:0};COL["Seu time"]=["#2EE6C4","#14202B"]}}catch(e){}
 try{if(typeof document!=="undefined"&&document.head&&document.createElement){const s=document.createElement("style");s.textContent=`
 .o254k{display:block;font-size:.66rem;letter-spacing:.12em;text-transform:uppercase;color:#2EE6C4;font-weight:700}
 #app .o254h{margin:4px 0 8px}#app .o254h span{display:block;font-size:.95rem;font-weight:500;text-transform:none;letter-spacing:0;opacity:.85}
 .o254L{margin:0 0 8px;padding:10px 12px;border-radius:12px;background:rgba(46,230,196,.14);font-size:.92rem}
 .o254.on{border:1px solid rgba(46,230,196,.7)!important;box-shadow:0 0 24px rgba(46,230,196,.18)}
 .o254n{margin:8px 0 0!important;padding-top:8px;border-top:1px solid rgba(233,238,243,.08)}
 .o254go{animation:o254 1.6s ease-in-out infinite}@keyframes o254{50%{box-shadow:0 0 26px rgba(46,230,196,.6)}}
 #app .ol244 .lnk{white-space:nowrap;flex:none;width:auto!important;margin:0!important;min-height:0}#app .o254 .olBr{flex-wrap:nowrap}#app .o254 .olBr .row{flex-wrap:nowrap}#app .ol244 .olBr>span:first-child{flex:1;min-width:0}
 #app .top{gap:10px}#app .top h2{min-width:0}#app .top .back{flex:none;white-space:nowrap}
 .tiles4>div{min-width:0}.tiles4 b{display:block;overflow:hidden;text-overflow:ellipsis}#app .tiles4.ic>div{padding-left:54px!important;padding-right:6px}#app .tiles4.ic b{font-size:1.08rem;white-space:normal}
 #app>.card+.card,#app>.in241+*,#app>.modes+.card,#app>.card+.modes{margin-top:12px}
 #app .retG b{font-size:1.05rem;white-space:nowrap}
 @media (prefers-reduced-motion:reduce){.o254go{animation:none}}`;document.head.appendChild(s)}}catch(e){}
})();
