/* sketch 250 (21/dez, Marcel: "o Silvinho não entendeu nada do online"): o online explicado na própria tela,
   e o técnico que some.
   1. Cartão "Seu mês" no Início: dia X de 28, os próximos jogos com dia e hora (liga e copas), mercado aberto ou fechado.
   2. "Como funciona o online": uma folha curta com as regras do jeito que vão ser com o servidor.
   3. Técnico que some: o jogo guarda quando você abriu pela última vez. Voltou depois de dias fora: aviso do que
      aconteceu. Status (ativo, afastado, congelado) no cartão, com o que ele significa na remontagem do dia 28. */
(function(){
 if(typeof OLRG==="undefined"||typeof V==="undefined"||!V.hub)return;
 const H=OLRG.H,DAY=OLRG.DAY,now=()=>typeof olNow==="function"?olNow():Date.now();
 const OL=()=>{try{return typeof isOL==="function"&&S&&isOL(S)}catch(e){return false}};
 const WD=["dom","seg","ter","qua","qui","sex","sáb"];
 const when=t=>{const d=new Date(t-3*H),t0=new Date(now()-3*H),dd=Math.round((Date.UTC(d.getUTCFullYear(),d.getUTCMonth(),d.getUTCDate())-Date.UTC(t0.getUTCFullYear(),t0.getUTCMonth(),t0.getUTCDate()))/DAY);
  const hh=String(d.getUTCHours()).padStart(2,"0")+"h";return (dd===0?"hoje":dd===1?"amanhã":WD[d.getUTCDay()]+" "+d.getUTCDate()+"/"+(d.getUTCMonth()+1))+" "+hh};
 const lbl=e=>e.type==="liga"?"Liga, rodada "+(e.r+1):(KN[e.type]?KN[e.type][0]+", "+KN[e.type][1][e.stage]:e.type)+(e.leg?e.leg===2?" (volta)":" (ida)":"");
 /* próximos jogos SEUS (os de copa em que você não está não aparecem) */
 function nextGames(X,n){const T=X.season,o=X.car.ol,out=[];if(!T||o.end)return out;const me=X.car.me;
  for(let i=T.step;i<T.cal.length&&out.length<n;i++){const e=T.cal[i];if(e.o247){const K=T.ko&&T.ko[e.type];if(!K||!K.alive)continue;if(!(K.br||[]).some(x=>x&&x.n===me))continue}
   const t=typeof OL246!=="undefined"&&OL246.evT?OL246.evT(X,e):null;out.push({e,t})}return out}
 /* técnico que some */
 function seen(X){const o=X.car.ol,t=now();const gap=o.ls?t-o.ls:0;
  if(gap>7*DAY&&!o.lsMsg){const d=Math.floor(gap/DAY),stt=OLRG.status(o.ls,t);
   o.lsMsg=1;try{OL246.note(X,"Você ficou "+d+" dias fora. O plano automático jogou por você"+(stt==="congelado"?". Com mais de 30 dias fora, no servidor o clube fica congelado e volta uma divisão abaixo na remontagem do dia 28.":". Com mais de 7 dias fora, na remontagem do dia 28 o clube conta como bot e vai pra última liga da divisão."))}catch(e){}}
  if(gap<DAY)o.lsMsg=0;if(!o.ls||t-o.ls>6e4){try{typeof OLAPI!=="undefined"&&OLAPI.emit("visto",{clube:X.car.me,status:OLRG.status(o.ls||t,t)})}catch(e){}}o.ls=t}
 const ST={ativo:"Ativo: na remontagem do dia 28 você entra entre os técnicos de verdade, por força.",afastado:"Afastado (mais de 7 dias sem abrir): na remontagem conta como bot.",congelado:"Congelado (mais de 30 dias): o clube sai da tabela e volta uma divisão abaixo."};
 function card(X){const o=X.car.ol,c=OLRG.cycle(now()),w=typeof OL246!=="undefined"?OL246.win():{open:false,txt:""},L=nextGames(X,4);
  const rows=L.map(g=>`<div class="m250r"><span>${esc(lbl(g.e))}</span><b>${g.t?when(g.t):""}</b></div>`).join("")||`<p class="small muted" style="margin:0">Temporada encerrada. A próxima começa no dia 1, com a Supercopa e o mercado aberto.</p>`;
  const bar=Array.from({length:28},(_,i)=>{const d=i+1,cup=OLRG.cupEvents().some(e=>e.day===d),win=OLRG.WINDOWS.some(x=>d>=x[0]&&d<=x[1]);return `<i class="${d<c.day?"p":d===c.day?"t":""}${cup?" c":""}${win?" w":""}" title="dia ${d}"></i>`}).join("");
  return `<div class="card m250"><div class="row" style="justify-content:space-between;align-items:center"><b>Seu mês no online</b><span class="small muted">dia ${c.day} de 28</span></div>
   <div class="m250b">${bar}</div><p class="small muted" style="margin:2px 0 8px">Cada traço é um dia. Verde: janela de mercado. Ponto: dia de copa (copa às 13h, liga no horário combinado).</p>
   ${rows}<p class="small" style="margin:8px 0 0"><b>Mercado:</b> ${esc(w.txt||"")}</p>
   <div class="row" style="justify-content:space-between;gap:8px;margin-top:8px"><span class="small muted">${esc(ST[OLRG.status(o.ls||now(),now())]||"")}</span><button class="chip" data-act="ol250">Como funciona</button></div></div>`}
 const HELP=`<div class="ngW" role="dialog" aria-label="Como funciona o online"><div class="ngBg" data-act="ol250x"></div><div class="card ngC h250">
  <div class="ngT"><b>Como funciona o online</b><button class="chip" data-act="ol250x">Fechar</button></div>
  <p><b>O mês é a temporada.</b> 28 dias, iguais pra todo mundo. Dia 1: pré-temporada e Supercopa. Dias 2 a 27: uma rodada da liga por dia. Dia 28: fechamento, quem sobe, quem cai, e todo mundo fica 1 ano mais velho.</p>
  <p><b>Você não precisa estar online na hora.</b> Deixe o time, a tática e o plano prontos: o jogo acontece no horário (liga às 20h, ou no horário que você combinou; copa às 13h) com o seu time. Quando você abre, vê o que rolou.</p>
  <p><b>Divisões.</b> Todo mundo começa na 4ª. Ligas de 14, sobem 3 e caem 3. No dia 28 as ligas são remontadas juntando técnicos de nível parecido. Quem some vira bot na remontagem; mais de 30 dias fora, o clube congela e volta uma divisão abaixo.</p>
  <p><b>Copas.</b> Copa do País com as 4 divisões (jogo único até os 16 avos, ida e volta das oitavas à semi, final única). Supercopa no dia 1 e Taça das Divisões nos dias 5 e 8. Quem vai longe joga 2 vezes no mesmo dia: rode o elenco.</p>
  <p><b>Mercado só entre técnicos.</b> Abre nos dias 1 a 4, 15 a 17 e 28. Proposta vale 2 dias, quem recebe tem até 12h pra responder, uma contraproposta de cada lado. O valor fica reservado no seu caixa. Limites por janela: 5 contratações, 5 vendas, 2 livres; 2 negócios com o mesmo clube por temporada; quem chegou não sai na mesma janela.</p>
  <p><b>Livres e de fora.</b> 40 jogadores novos todo dia 1, até a força média da 3ª divisão, só pelo salário.</p>
  <p class="small muted">Por enquanto os outros técnicos são bots que seguem exatamente essas regras. Quando o servidor ligar, viram pessoas.</p></div></div>`;
 let open=false;
 const _h=V.hub;V.hub=function(){try{if(OL())seen(S)}catch(e){logE(e)}let h=_h.apply(this,arguments);
  try{if(OL()&&(typeof htab==="undefined"||htab==="jogo")&&!h.includes("m250")){const c=card(S),i=h.indexOf('<div class="card ol244');
    if(i>=0){let d=0,re=/<\/?div\b[^>]*>/g,m,j=-1;re.lastIndex=i;while((m=re.exec(h))){if(m[0][1]==="/")d--;else d++;if(d===0){j=m.index+m[0].length;break}}if(j>0)h=h.slice(0,j)+c+h.slice(j)}
    else{const k=h.indexOf('<div class="card');h=k>=0?h.slice(0,k)+c+h.slice(k):h+c}}
   /* "desde a última visita" com muitos jogos vira um resumo */
   if(OL()){const o=S.car.ol,n=o.vn||0;if(n>5){const L=(o.log||[]).slice(-Math.min(n,30)),w=L.filter(x=>x[4]===1).length,d=L.filter(x=>x[4]===0).length,l=L.filter(x=>x[4]===-1).length;
     const last=L.slice(-3).map(x=>esc(x[0])+" "+x[2]+" x "+x[3]+" "+esc(x[1]||"")).join("; ");
     h=h.replace(/<b>Desde a última visita:<\/b>[\s\S]*?<\/p>/,"<b>Desde a última visita:</b> "+L.length+" jogos, "+w+" vitórias, "+d+" empates e "+l+" derrotas. Os últimos: "+last+". O resto está no Calendário.</p>")}}
   if(OL()&&open)h+=HELP}catch(e){logE(e)}return h};
 const _ca=clubAct;clubAct=function(a,v,b){if(a==="ol250"){open=true;render();return true}if(a==="ol250x"){open=false;render();return true}return _ca.apply(this,arguments)};
 try{if(typeof document!=="undefined"&&document.head&&document.createElement){const s=document.createElement("style");s.textContent=`.m250b{display:grid;grid-template-columns:repeat(28,1fr);gap:2px;margin:8px 0 4px}.m250b i{height:10px;border-radius:2px;background:rgba(255,255,255,.12);position:relative}.m250b i.w{background:rgba(46,230,196,.45)}.m250b i.p{opacity:.35}.m250b i.t{outline:2px solid #fff}.m250b i.c::after{content:"";position:absolute;left:50%;top:-5px;width:4px;height:4px;margin-left:-2px;border-radius:50%;background:#F2C14E}.m250r{display:flex;justify-content:space-between;gap:8px;padding:5px 0;border-top:1px solid rgba(255,255,255,.07);font-size:.92rem}.h250 p{font-size:.92rem;margin:0 0 10px}.h250{max-height:80vh;overflow:auto}`;document.head.appendChild(s)}}catch(e){}
})();
