/* ol-regras.js (21/dez): as regras do Campeonato online num lugar só, sem tela e sem DOM.
   O mesmo arquivo roda no celular (global OLRG) e no servidor (require("./ol-regras.js")).
   Desenho: claude/elastico-online-desenho-completo-v2.md (v2.2). Quando o servidor ligar, ele usa estas funções
   como fonte da verdade; o celular só mostra. Nada aqui sorteia: quem precisa de acaso passa a função rnd. */
(function(root){
 const DAY=864e5,H=36e5,C0=Date.UTC(2026,10,2),LEN=28,TZ=3; /* ciclo começa em 02/11/2026, horário de Brasília (UTC-3) */
 const R={DAY,H,C0,LEN};
 /* ---------- calendário ---------- */
 R.cycle=t=>{const d=new Date(new Date(t-TZ*H).toISOString().slice(0,10)+"T12:00:00Z").getTime();const n=Math.floor((d-C0)/(LEN*DAY));return {n,day:Math.floor((d-(C0+n*LEN*DAY))/DAY)+1}};
 R.dayAt=(n,day,hour)=>C0+(n*LEN+day-1)*DAY+((hour==null?0:hour)+TZ)*H;
 R.roundDay=k=>k+2;               /* rodada k (0 a 25) no dia k+2 */
 R.LIGA_H=20;R.COPA_H=13;R.SUP_H=20;
 R.LIVE=30*6e4;                    /* sala aberta: até 30 minutos depois da hora dá pra entrar e jogar ao vivo; depois o plano joga */
 R.recover=h=>Math.max(0.3,Math.min(1,h/20)); /* fôlego: quanto da recuperação normal cabe entre um jogo e o outro (20h ou mais = tudo) */
 R.WINDOWS=[[1,4],[15,17],[28,28]];
 R.winOf=t=>{const c=R.cycle(t),i=R.WINDOWS.findIndex(w=>c.day>=w[0]&&c.day<=w[1]);return {open:i>=0,id:i>=0?c.n*10+i:null,day:c.day,n:c.n,idx:i}};
 /* copas do mês: tipo, fase, perna e dia */
 R.CUPS={osup:[[1]],otd:[[5],[8]],opais:[[3],[6],[9],[11,13],[16,18],[20,22],[25]]};
 R.cupEvents=()=>{const L=[];Object.keys(R.CUPS).forEach(tp=>R.CUPS[tp].forEach((ds,st)=>ds.forEach((d,j)=>L.push({type:tp,stage:st,day:d,leg:ds.length>1?j+1:undefined}))));return L.sort((a,b)=>a.day-b.day)};
 R.CUPMODE={opais:["low","low","low","two","two","two","neutral"],osup:["neutral"],otd:["low","low"]};
 /* ---------- negociação ---------- */
 R.NEG={life:48*H,turn:12*H,maxCounter:1,band:[0.5,3],maxBuy:5,maxSell:5,maxPair:2,maxFree:2};
 /* checa uma proposta de compra antes de mandar. ctx: {value, offer, cash, reserved, now, pendingSameBuyer (bool),
    buysInWindow, pairDealsSeason, sameDevice, sameBilling} */
 R.checkOffer=c=>{const w=R.winOf(c.now);if(!w.open)return "A janela está fechada.";
  if(c.offer<c.value*R.NEG.band[0]-1e-9)return "Proposta abaixo de 50% do valor do jogador não é aceita.";
  if(c.offer>c.value*R.NEG.band[1]+1e-9)return "Proposta acima de 300% do valor do jogador não é aceita.";
  if(c.offer>(c.cash-(c.reserved||0))+1e-9)return "Falta dinheiro livre: o valor da proposta fica reservado no caixa até a resposta.";
  if(c.pendingSameBuyer)return "Você já tem uma negociação aberta por esse jogador.";
  if((c.buysInWindow||0)>=R.NEG.maxBuy)return "Limite de "+R.NEG.maxBuy+" contratações nesta janela.";
  if((c.pairDealsSeason||0)>=R.NEG.maxPair)return "Limite de "+R.NEG.maxPair+" negócios com o mesmo clube por temporada.";
  if(c.sameDevice||c.sameBilling)return "Negócio bloqueado: as duas contas estão no mesmo aparelho ou pagamento.";
  return ""};
 R.checkSell=c=>{const w=R.winOf(c.now);if(!w.open)return "A janela está fechada.";
  if(c.boughtWindow!=null&&c.boughtWindow===w.id)return "Jogador contratado nesta janela não pode ser revendido nela.";
  if((c.sellsInWindow||0)>=R.NEG.maxSell)return "Limite de "+R.NEG.maxSell+" vendas nesta janela.";
  if((c.pairDealsSeason||0)>=R.NEG.maxPair)return "Limite de "+R.NEG.maxPair+" negócios com o mesmo clube por temporada.";
  return ""};
 /* estado de uma proposta no tempo: aberta, esperando resposta, vencida */
 R.offerExpired=(o,now)=>now-o.t0>=R.NEG.life||(o.turnEnd!=null&&now>=o.turnEnd);
 /* ---------- atividade do técnico ---------- */
 R.status=(lastSeen,now)=>{const d=(now-lastSeen)/DAY;return d<=7?"ativo":d<=30?"afastado":"congelado"};
 /* ---------- remontagem do dia 28 ----------
    entrada: lista de clubes {id, human (bool), status, level (0 a 3), lg (índice da liga no nível), pos (1 a 14), force (0 a 100), perf (0 a 1)}
    saída: {levels:[[ [ids da liga 1], [liga 2] ... ] x4], moves} já com sobe 3 / cai 3 aplicado.
    Bots (e afastados) completam só a última liga de cada nível. */
 R.score=c=>0.7*(c.force||0)+0.3*100*(c.perf||0);
 R.remount=(clubs,opt)=>{opt=opt||{};const SZ=opt.size||14,UP=opt.up||3,DN=opt.down||3;
  const lv=clubs.map(c=>{let L=c.level;if(c.pos!=null&&c.pos<=UP&&L>0)L--;else if(c.pos!=null&&c.pos>SZ-DN&&L<3)L++;
   if(c.status==="congelado")return null;return Object.assign({},c,{level:L})}).filter(Boolean);
  const out=[[],[],[],[]],moves=[];
  for(let L=0;L<4;L++){const act=lv.filter(c=>c.level===L&&c.human&&c.status!=="afastado").sort((a,b)=>R.score(b)-R.score(a));
   const fill=lv.filter(c=>c.level===L&&(!c.human||c.status==="afastado")).sort((a,b)=>R.score(b)-R.score(a));
   const nL=Math.max(1,Math.ceil(act.length/SZ));for(let i=0;i<nL;i++)out[L].push(act.slice(i*SZ,(i+1)*SZ).map(c=>c.id));
   const last=out[L][nL-1];let f=0;while(last.length<SZ&&f<fill.length)last.push(fill[f++].id);
   while(last.length<SZ)last.push("bot:"+L+":"+last.length);}
  clubs.forEach(c=>{const L=out.findIndex(ls=>ls.some(lg=>lg.includes(c.id)));if(L>=0&&L!==c.level)moves.push({id:c.id,from:c.level,to:L})});
  return {levels:out,moves}};
 /* volta de quem ficou congelado: uma divisão abaixo, na última liga */
 R.returnLevel=lv=>Math.min(3,lv+1);
 /* ---------- copa do país: chave inicial e entradas ---------- */
 R.cupStart=(d4,d3,rnd)=>{const sh=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor((rnd||Math.random)()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
  const a=sh(d4),b=sh(d3),br=[];for(let i=0;i<Math.min(a.length,b.length);i++)br.push(a[i],b[i]);return br};
 /* ---------- livres e banco de fora ---------- */
 R.FREE={perMonth:40,capLevel:2}; /* teto: média da 3ª divisão (nível 2) */
 if(typeof module!=="undefined"&&module.exports)module.exports=R;else root.OLRG=R;
})(typeof globalThis!=="undefined"?globalThis:this);
