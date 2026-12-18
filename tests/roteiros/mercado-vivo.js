/* Lote 2 (mercado e jogadores): mede o mercado com um técnico que compra em toda janela e recusa toda proposta.
   - quem chegou na janela não recebe proposta (só a da multa de 10x);
   - recusa gera insatisfação proporcional (não sempre o mesmo castigo);
   - rivais compram com dinheiro, na posição mais fraca do time titular. */
const L = require("../lib");
module.exports = Bot => {
  const b = new Bot("mercado-vivo"); b.check("no início");
  b.tap("mode", d => d.v === "carr"); b.tap("cDiv", d => d.v === "1"); b.tap("cClub"); b.tap("cTec"); b.tap("len", d => d.v === "longa");
  b.tap("go", d => d.to === "setup"); b.tap("startDraft");
  if (!L.draft(b)) return b;
  b.ev(`window.__mk={buys:[],bids:0,bidNew:0,multa:0,ref:0,sad:0,sadL:{},msgs:[],rv:0,rvCash:0,rvNeed:0,rvNeedOk:0,rvMsgs:[],talk:0,res:0,opt:{},prom:0,broke:0,tmsg:[]};
  {const wk=S=>{const w=winInfo(S);if(!w.open)return null;const T=S.season,n=T.cal.slice(0,T.step).filter(e=>e.type==='liga').length;return S.car.year+':'+(n<(T.nr>15?10:5)?'a':'b')};
   const _t=carTick;carTick=function(S){const r=_t.apply(this,arguments);if(window.__mk.off)return r;try{const car=S.car,m=window.__mk,k=wk(S);if(!k||car.ol)return r;
     /* compra 1 jogador por janela */
     if(!m.buys.some(x=>x.k===k)&&squad(S).length<SQN){car.cash=Math.max(car.cash||0,0)+cval(squad(S)[0])*3;const L=mkList(S,'liga').filter(x=>x.price<=car.cash).sort((a,b)=>b.p.ovr-a.p.ovr);
       for(const it of L.slice(0,6)){const id=it.p.id,e=carBuy(S,'liga',id);if(squad(S).some(p=>p.id===id)){m.buys.push({k,id});break}}}
     /* recusa toda proposta */
     m.seenB=m.seenB||{};(car.bids||[]).filter(bd=>!bd.prom).forEach(bd=>{const kk=k+'|'+bd.id,kc=kk+'|'+bd.club+'|'+Math.round(bd.price*100);if(!m.seenB[kc]){m.seenB[kc]=1;m.pp=m.pp||{};m.pp[kk]=(m.pp[kk]||0)+1;m.pl=m.pl||{};(m.pl[kk]=m.pl[kk]||[]).push(bd.club+':'+(bd.kind||'')+(bd.multa?'M':'')+(bd.prom?'P':'')+(bd.up?'U':'')+':'+Math.round(bd.price)+':wk='+M198.wkey(S)+':bh='+(car.bh&&car.bh.k));m.pc=m.pc||{};const kcl=kk+'|'+bd.club;m.pc[kcl]=(m.pc[kcl]||0)+1}m.bids++;if(m.buys.some(x=>x.k===k&&x.id===bd.id)){if(bd.multa)m.multa++;else m.bidNew++}});
     while((car.bids||[]).length){const bd=car.bids[0],p=squad(S).find(q=>q.id===bd.id),was=p&&p.sad;const t=bidAns(S,0,false);m.ref++;if(p&&p.sad&&!was){m.sad++;const L=p.sadL||'x';m.sadL[L]=(m.sadL[L]||0)+1;if(m.msgs.length<8)m.msgs.push(t)}}
     /* conversa: tenta as saídas até resolver */
     squad(S).filter(p=>p.sad).forEach(p=>{const ep=(p.sadW||'')+p.sadY+':'+p.sadL;if(p.__ep!==ep){p.__ep=ep;m.talk++}let done=false;const OP=['aum15','aum30','min','papel','venda'].filter(o=>window.talkCan202(S,p,o)).sort((a,b)=>window.talkCh202(S,p,b)-window.talkCh202(S,p,a));for(const o of OP){if(done)break;const t=window.talk200(S,p.id,o);if(!t||/já ouviu/.test(t))continue;
       m.opt[o]=m.opt[o]||[0,0];m.opt[o][0]++;if(!p.sad){m.opt[o][1]++;done=true;if(o==='venda')m.prom++;if(m.tmsg.length<4)m.tmsg.push(t)}}if(done)m.res++});
     squad(S).forEach(p=>{if(p.prB&&!p.__b){p.__b=1;m.broke++}});
   }catch(e){window.__mk.err=String(e)+' '+(e.stack||'').slice(0,300)}return r}}
  {const _rv=rivMov;rivMov=function(S){const n0=(S.car.mnews||[]).length,c0=JSON.stringify(S.car.cb||{});const r=_rv.apply(this,arguments);try{const m=window.__mk,N=(S.car.mnews||[]).slice(0,Math.max(0,(S.car.mnews||[]).length-n0+3));m.rv+=Math.max(0,(S.car.mnews||[]).length-n0);if(JSON.stringify(S.car.cb||{})!==c0)m.rvCash++;(S.car.rvLog||[]).forEach(x=>{});}catch(e){}return r}}`);
  const r0 = b.ev("(CS||S).car.world.map(L=>L.reduce((a,c)=>a+c.r,0)/L.length)");
  let n = 0;
  for (let i = 0; i < 20 && !b.errors.length && b.ev("(CS||S)&&(CS||S).car?(CS||S).car.year:9") <= 2; i++) n += L.play(b, 10, {});
  const m = b.ev("(()=>{const m=window.__mk;const car=(CS||S).car;m.rvLog=(car.rvLog||[]).length;m.rvBad=(car.rvLog||[]).filter(x=>!x.paid).length;m.rvWeak=(car.rvLog||[]).filter(x=>x.weak&&x.gain>=2).length;m.rvOpp=(car.rvLog||[]).filter(x=>x.opp).length;m.rvUp=(car.rvLog||[]).filter(x=>x.up).length;m.resale=(()=>{const L=car.rvLog||[];return L.filter((x,i)=>L.some((y,j)=>j<i&&x.id!=null&&y.id===x.id&&y.y===x.y&&!x.up)).length})();m.news=(car.mnews||[]).slice(0,4);m.wm={};(car.wmLog||[]).forEach(x=>{const k=x.s+'>'+x.b;m.wm[k]=(m.wm[k]||0)+1});m.wmN=(car.wmLog||[]).length;m.young=(car.rvLog||[]).filter(x=>x.young).length;m.perY={};(car.wmLog||[]).forEach(x=>{m.perY[x.y]=(m.perY[x.y]||0)+1});m.wnews=(car.mnews||[]).filter(t=>t.indexOf('No mundo')>=0).slice(0,3);m.r1=car.world.map(L=>L.reduce((a,c)=>a+c.r,0)/L.length);m.club=(car.bibN||[]).filter(t=>/cofre|cortou a folha|subiu garotos|vendeu o craque/.test(t)).length;try{const L=mkList(S,'liga').slice(0,6);m.acc=L.map(it=>window.accFactors201(S,'liga',it).length);m.accEx=window.accFactors201(S,'liga',L[0]).map(x=>x[1]).join('; ')}catch(e){m.accErr=String(e)}return m})()");
  b.note = `${n} partidas; conversas ${m.talk}, resolvidas ${m.res} ${JSON.stringify(m.opt)}, promessas de venda ${m.prom}, quebradas ${m.broke};  compras ${m.buys.length}; propostas ${m.bids} (por recém-chegado ${m.bidNew}, multa ${m.multa}); recusas ${m.ref}, insatisfeitos ${m.sad} ${JSON.stringify(m.sadL)}; rivais: ${m.rvLog} negócios, sem dinheiro ${m.rvBad}, na posição mais fraca ${m.rvWeak}. Ex.: ${m.msgs.slice(0, 3).join(" | ")} || ${m.news.join(" | ")}`;
  if (m.talk >= 5 && m.res / m.talk < 0.5) b.fail("conversa", "só " + Math.round(m.res / m.talk * 100) + "% resolvidos");
  const pb = b.ev("(()=>{window.__mk.off=1;const S0=(CS||S),car=S0.car,p=squad(S0)[3];p.sad=false;p.prB=0;p.prV={k:'teste:z'};car.lastWk='teste:z';let er='';try{carTick(S0)}catch(e){er=String(e)}return {er,k:M198.wkey(S0),last:car.lastWk,ph:car.phase,sad:!!p.sad,L:p.sadL,prB:!!p.prB,prV:!!p.prV}})()");
  const mu = b.ev("(()=>{const S0=(CS||S),car=S0.car;let k=M198.wkey(S0);if(!k)return {skip:1};const top=squad(S0).slice().sort((a,b)=>b.ovr-a.ovr).filter(p=>p.pos[0]!=='GOL')[0];top.arr=k;const mr=Math.random;Math.random=()=>0.01;let L=[];try{L=mkBids(S0)}finally{Math.random=mr}const m=L.find(x=>x.id===top.id);return {has:!!m,multa:!!(m&&m.multa),x:m?Math.round(m.price/cval(top)):0,other:L.filter(x=>x.id===top.id&&!x.multa).length}})()");
  b.note += `; multa forçada ${JSON.stringify(mu)}`;
  if (!mu.skip && (!mu.multa || mu.x !== 10 || mu.other)) b.fail("multa", "proposta de multa 10x não saiu certa: " + JSON.stringify(mu));
  const ra = b.ev("(()=>{const S0=(CS||S),p=squad(S0)[5];M198.setSad(S0,p,2,'teste');p.raiseY=0;p.tw=null;const c0=window.talkCh202(S0,p,'aum15'),ct0=p.ct==null?1:p.ct,w0=wage(p);window.talkApply200(S0,p,'aum15');const ct1=p.ct,ry=p.raiseY===S0.car.year;M198.setSad(S0,p,2,'teste');p.tw=null;const c1=window.talkCh202(S0,p,'aum15');return {c0,c1,ct0,ct1,ry,w:wage(p)/w0}})()");
  b.note += `; aumento ${JSON.stringify(ra)}`;
  if (!ra.ry || ra.ct1 !== Math.min(5, ra.ct0 + 1) || !(ra.c1 <= ra.c0 * 0.31 + 0.05) || ra.w < 1.14) b.fail("aumento", "aumento sem contrato ou sem limite: " + JSON.stringify(ra));
  if (!pb.sad || pb.L !== 3 || !pb.prB) b.fail("promessa", "janela prometida fechou e a promessa não quebrou: " + JSON.stringify(pb));
  if (process.env.SHOW) console.log(m.tmsg.join("\n"));
  const dr = m.r1.map((v, i) => Math.abs(v - r0[i]));
  b.note += `; força média por divisão antes ${r0.map(x => x.toFixed(1)).join("/")} depois ${m.r1.map(x => x.toFixed(1)).join("/")}; notícias de clube entre temporadas ${m.club}; aceite: ${m.accEx}`;
  if (dr.some(x => x > 1.5)) b.fail("entre temporadas", "média da divisão mudou demais");
  if (!m.club) b.fail("entre temporadas", "nenhuma notícia de clube investindo/cortando");
  if (m.accErr || !m.acc || !m.acc.some(x => x > 0)) b.fail("aceite", "sem motivos na ficha do mercado " + (m.accErr || ""));
  const pp = b.ev("(()=>{const m=window.__mk;return {maxP:Math.max(0,...Object.values(m.pp||{})),maxC:Math.max(0,...Object.values(m.pc||{}))}})()");
  b.note += `; propostas por jogador por janela (máx) ${pp.maxP}, mesmo clube pelo mesmo jogador (máx) ${pp.maxC}`;
  if (pp.maxP > 2) b.fail("chuva", pp.maxP + " propostas pelo mesmo jogador numa janela: " + b.ev("JSON.stringify(Object.entries(window.__mk.pl).filter(([k,v])=>v.length>2))"));
  if (pp.maxC > 1) b.fail("chuva", "o mesmo clube voltou pelo mesmo jogador na janela: " + b.ev("JSON.stringify(Object.entries(window.__mk.pl).filter(([k,v])=>new Set(v.map(x=>x.split(':')[0])).size<v.length))"));
  const sl = b.ev("(()=>{const S0=(CS||S);const it=mkList(S0,'liga').find(x=>pfOf(x.p)==='M')||mkList(S0,'liga')[0];if(!it)return {skip:1};const a0=acceptP(S0,'liga',it);mk.sal20=it.p.id;const a1=acceptP(S0,'liga',it);mk.sal20=null;return {a0,a1}})()");
  if (!sl.skip && !(sl.a1 > sl.a0 || sl.a0 >= 1)) b.fail("aceite", "salário +20% não mexe na chance: " + JSON.stringify(sl));
  b.note += `; apostas em garoto ${m.young}; por temporada ${JSON.stringify(m.perY)}; mundo: ${m.wmN} negócios ${JSON.stringify(m.wm)}; ex.: ${(m.wnews || []).join(" | ")}`;
  if (m.wmN < 20) b.fail("mundo", "mercado do mundo parado: " + m.wmN + " negócios");
  if (!m.wm["liga>pais"] && !m.wm["liga>fora"]) b.fail("mundo", "ninguém de fora da sua divisão comprou da sua liga");
  if (!m.wm["pais>liga"] && !m.wm["fora>liga"]) b.fail("mundo", "sua liga não comprou de fora da divisão");
  if (!m.wm["pais>pais"]) b.fail("mundo", "as outras divisões não negociam entre si");
  if (!m.wm["pais>fora"] && !m.wm["liga>fora"]) b.fail("mundo", "ninguém foi vendido pra fora");
  if (m.err) b.fail("erro", m.err);
  if (m.bidNew) b.fail("blindagem", m.bidNew + " propostas por jogador que chegou na janela");
  if (m.sad >= 6 && Object.keys(m.sadL).length < 2) b.fail("insatisfação", "sempre o mesmo castigo: " + JSON.stringify(m.sadL));
  if (!m.rvLog) b.fail("rivais", "nenhum negócio entre rivais registrado");
  if (m.rvBad) b.fail("rivais", m.rvBad + " negócios sem dinheiro");
  const nUp = m.rvLog - (m.rvUp || 0) - (m.young || 0), wp = nUp ? m.rvWeak / nUp : 1;
  b.note += `; posição mais fraca ${Math.round(wp * 100)}%, oportunidade ${m.rvOpp}, divisão de cima levou ${m.rvUp}, revenda na mesma temporada ${m.resale}`;
  if (nUp >= 10 && (wp < 0.65 || wp > 0.97)) b.fail("rivais", Math.round(wp * 100) + "% das compras na posição mais fraca (meta ~80%)");
  if (m.resale) b.fail("rivais", m.resale + " revendas na mesma temporada");
  return b;
};
