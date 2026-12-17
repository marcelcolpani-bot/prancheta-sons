/* sketch 202 (Lote 2, rodada 2 da revisão): um sistema só de insatisfeito, conversa calibrada, textos sem "4% até o fim do ano".
   - "Quer sair por jogar pouco" (sketch 100) vira insatisfação leve ou média com motivo "joga pouco", e usa a mesma conversa.
     Recém-chegado (menos de 6 jogos desde que chegou) nunca entra nessa conta.
     Quem vira titular por 2 jogos seguidos esquece a ideia sozinho.
   - Conversa: no máximo 2 tentativas por janela; cada "não" deixa a insatisfação 2 jogos mais longa.
     "Prometer a venda" só existe se ele queria ir (proposta recusada ou joga pouco). Chances calibradas pra
     ~70% de insatisfeitos resolvidos na conversa.
   - Textos: renovação negada, promessa quebrada (sketch 98) e a ficha não falam mais em "4% até o fim do ano". */
(function(){
 if(typeof M198==="undefined")return;
 const SADL=M198.SADL;
 /* chegada: em que jogo ele chegou (marcado na primeira rodada depois da chegada) */
 const arrG=S=>{try{squad(S).forEach(p=>{if(p.arr&&p.arrG==null)p.arrG=S.car.played||0})}catch(e){}};
 const recent=(S,p)=>M198.blind(S,p)||(p.arrG!=null&&p.arr&&String(p.arr).startsWith(String(S.car.year))&&(S.car.played||0)-p.arrG<6);
 /* "quer sair" vira insatisfação */
 const _cr=carRec;carRec=function(S,M){const car=S&&S.car,y=car&&car.year,before=new Set(car?squad(S).filter(p=>p.qs===y).map(p=>p.id):[]),n0=car?(car.note||""):"";
  arrG(S);const r=_cr.apply(this,arguments);
  try{if(!car||car.ol)return r;squad(S).forEach(p=>{
    if(p.qs===y&&!before.has(p.id)){delete p.qs;delete p.qsP;delete p.qsT;
     car.note=(car.note||"").replace(new RegExp(" "+p.name.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")+" quer sair: jogou \\d+ de \\d+ jogos?\\."),"");
     if(recent(S,p)){p.moral=clamp((p.moral||0)+1,-5,5);car.bids=(car.bids||[]).filter(b=>!(b.id===p.id&&!b.need&&!b.multa&&!b.prom));return}
     if(!p.sad){const pf=pfOf(p),L=pf==="A"||pf==="M"?2:1;car.note=(car.note||"")+" "+p.name+" reclama que joga pouco. "+M198.setSad(S,p,L,"joga pouco")}}
    /* quem vira titular esquece */
    if(p.sad&&p.sadW==="joga pouco"){if(M198.isTit(S,p)){p.jpT=(p.jpT||0)+1;if(p.jpT>=2){p.sad=false;p.sadL=0;p.sadN=0;p.jpT=0;car.note=(car.note||"")+" "+p.name+" voltou a jogar e esqueceu a reclamação."}}else p.jpT=0}});
   car.note=(car.note||"").replace(/ diz que foi enganado e quer sair: rende 4% menos até o fim do ano\./g," diz que foi enganado e quer sair.");
   squad(S).forEach(p=>{if(p.sad&&!p.sadL&&p.prom&&p.prom.b>=6){p.prB=1;M198.setSad(S,p,3,"promessa de titular quebrada")}})}catch(e){try{logE(e)}catch(x){}}
  return r};
 /* conversa: 2 tentativas por janela, venda só se ele queria ir, chances novas */
 if(typeof talk200==="function"||window.talk200){const _tk=window.talk200;
  const winKey=S=>M198.wkey(S)||("f"+S.car.year+":"+((S.car.played||0)>12?1:0));
  const CH={venda:[0,0.78,0.62,0.45],aum15:[0,0.62,0.45,0.26],aum30:[0,0.8,0.62,0.4],min:[0,0.72,0.56,0.36],papel:[0,0.52,0.36,0.22]};
  window.talkCh202=(S,p,o)=>{const L=p.sadL||2,pf=pfOf(p),a=p.age||26,top3=squad(S).slice().sort((x,y)=>y.ovr-x.ovr).slice(0,3).includes(p);let c=(CH[o]||[0,0,0,0])[L];
   if(o.startsWith("aum"))c+=pf==="M"?0.15:pf==="A"?-0.05:0;if(o==="papel")c+=(a>=27?0.12:0)+(top3?0.12:0)+(pf==="V"||pf==="L"?0.1:pf==="M"?-0.15:0);if(p.prB&&o!=="aum15"&&o!=="aum30")c-=0.25;if(o.startsWith("aum")&&p.raiseY===S.car.year)c*=0.3;return clamp(c,0.05,0.9)};
  window.talkCan202=(S,p,o)=>{if(o==="venda")return /proposta|joga pouco|negócio/.test(p.sadW||"");if(o==="min")return !M198.isTit(S,p);return true};
  window.talkLeft202=(S,p)=>{const k=winKey(S);return p.tw&&p.tw.k===k?Math.max(0,2-p.tw.n):2};
  window.talk200=function(S,id,o){const p=squad(S).find(x=>x.id===id);if(!p||!p.sad)return "";
   if(!window.talkCan202(S,p,o))return o==="venda"?p.name+" não pediu pra sair: prometer venda não resolve.":p.name+" já é titular.";
   const k=winKey(S);if(!p.tw||p.tw.k!==k)p.tw={k,n:0};if(p.tw.n>=2)return p.name+" não quer mais conversa agora. Tente na próxima janela.";
   const key=o.startsWith("aum")?"aum":o;p.tk=p.tk||{};if(p.tk[key]===k)return p.name+" já ouviu essa proposta nesta janela.";
   p.tw.n++;p.tk[key]=k;const ok=Math.random()<window.talkCh202(S,p,o);
   if(!ok){p.moral=clamp((p.moral||0)-0.3,-5,5);p.sadN=(p.sadN||0)+2;if(o.startsWith("aum")&&p.raiseY===S.car.year)return p.name+" já ganhou aumento este ano e não quer mais dinheiro: quer outra solução. A chateação dura mais 2 jogos.";return {venda:p.name+" não acredita que você vai vender.",aum15:p.name+" achou pouco. O problema não é dinheiro.",aum30:p.name+" recusou o aumento. Ele quer outra coisa.",min:p.name+" não quer promessa de minutos.",papel:p.name+" não se vê nesse papel agora."}[o]+" A chateação dura mais 2 jogos."}
   return window.talkApply200(S,p,o)}}
 /* ficha: chance nova e tentativas restantes */
 const _fh=fichaH;fichaH=function(p){let h=_fh.apply(this,arguments);try{if(!S||!S.car||!p.sad||!squad(S).includes(p))return h;const left=window.talkLeft202(S,p);
   h=h.replace(/<button class="chip" data-act="sadT" data-v="([a-z0-9]+)" data-id="(\d+)">([^<·]*)· chance [^<]*<\/button>/g,(m,o,id,lb)=>{
    if(!window.talkCan202(S,p,o))return "";if(!left)return `<button class="chip" disabled>${lb}</button>`;const c=window.talkCh202(S,p,o);return `<button class="chip" data-act="sadT" data-v="${o}" data-id="${id}">${lb}· chance ${c>=0.65?"alta":c>=0.4?"média":"baixa"}</button>`});
   h=h.replace(/(Converse com ele:)/,left?"$1 ("+left+(left>1?" tentativas":" tentativa")+" nesta janela)":"Ele não quer mais conversa nesta janela.")}catch(e){try{logE(e)}catch(x){}}return h};
 /* renovação: texto certo */
 if(V&&V.renov){const _rv=V.renov;V.renov=function(){const h=_rv.apply(this,arguments);try{return h.replace(/começa a temporada insatisfeito e rende 4% menos até o fim do ano\./g,"começa a temporada chateado (média): rende 3% menos nos primeiros 10 jogos, e dá pra conversar com ele.")}catch(e){return h}}}
})();
