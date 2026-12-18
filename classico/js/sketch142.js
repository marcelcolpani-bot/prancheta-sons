/* sketch 142 (08/dez): "quer sair" com lógica e com solução (Marcel: "ele é titular sempre e diz jogando pouco; fica sem ação").
   1) Titular não entra mais como "jogando pouco": a conta antiga olhava só os jogos do ano (quem chegou no meio, ou ficou suspenso, caía nela).
   2) Quem está marcado e vira titular esquece a ideia depois de 2 jogos como titular.
   3) Conversa na ficha e no aviso "Precisa de você": prometer espaço (vale 3 jogos: se ele for titular, fica feliz; se não, piora),
      deixar ele negociar (vai pra lista de venda) ou segurar (contrato é contrato, moral cai um pouco). */
try{if(typeof document!=="undefined"&&document.createElement&&document.head){const st=document.createElement("style");st.textContent=
 ".qsC{margin-top:10px;padding:10px 12px;border-radius:12px;border:1.5px solid #E2786B;background:rgba(226,120,107,.08)}.qsC h4{margin:0 0 4px}.qsC .row{gap:6px;margin-top:8px;flex-wrap:wrap}";document.head.appendChild(st)}}catch(e){}
const isTit142=(S,p)=>S.slots.some(z=>z.p===p);
{const _cr=carRec;carRec=function(S,M){const car=S&&S.car,y=car&&car.year,sq=car?squad(S):[],before=new Set(sq.filter(p=>p.qs===y).map(p=>p.id)),n0=car?(car.note||""):"",b0=car?(car.bids||[]).length:0;
  const r=_cr.apply(this,arguments);
  try{if(!car)return r;
    sq.forEach(p=>{if(p.qs===y&&!before.has(p.id)&&isTit142(S,p)){delete p.qs;p.moral=clamp((p.moral||0)+1,-5,5);car.note=(car.note||"").replace(new RegExp(" "+p.name.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")+" quer sair: jogou \\d+ de \\d+ jogos?\\."),"");
      car.bids=(car.bids||[]).filter((b,i)=>!(i>=b0&&b.id===p.id&&b.wants))}});
    sq.forEach(p=>{if(p.qs!==y)return;if(isTit142(S,p)){p.qsT=(p.qsT||0)+1;if(p.qsT>=2){delete p.qs;p.qsT=0;p.moral=clamp((p.moral||0)+0.5,-5,5);car.note=(car.note||"")+" "+p.name+" voltou a jogar e esqueceu a ideia de sair."}}else p.qsT=0;
      if(p.qsP&&car.played>=p.qsP.ate){const ok=p.qsP.tit>=2;delete p.qsP;if(ok){delete p.qs;p.moral=clamp((p.moral||0)+1,-5,5);car.note=(car.note||"")+" "+p.name+" ganhou espaço, como você prometeu. Ficou feliz."}else{p.moral=clamp((p.moral||0)-1.5,-5,5);p.sad=true;car.note=(car.note||"")+" "+p.name+" não ganhou o espaço prometido e ficou mais insatisfeito."}}
      else if(p.qsP&&isTit142(S,p))p.qsP.tit++})}catch(e){logE(e)}return r}}
function qsH(S,p){const car=S.car;if(!car||p.qs!==car.year||!squad(S).includes(p))return "";
  if(p.qsP)return `<div class="qsC"><h4>Quer sair</h4><p class="small" style="margin:0">Você prometeu espaço. Ele espera ser titular em pelo menos 2 dos próximos 3 jogos (faltam ${Math.max(0,p.qsP.ate-(car.played||0))}).</p></div>`;
  const t=isTit142(S,p);
  return `<div class="qsC"><h4>Quer sair</h4><p class="small" style="margin:0">${t?"Ele está no time titular agora. Se continuar jogando, esquece a ideia em 2 jogos.":"Está jogando pouco e quer ir embora. Se chegar proposta, ele vai querer aceitar."} Converse com ele:</p>
   <div class="row"><button class="chip" data-act="qsProm" data-id="${p.id}">Prometer espaço</button><button class="chip" data-act="qsLib" data-id="${p.id}">Deixar ele negociar</button><button class="chip" data-act="qsSeg" data-id="${p.id}">Segurar: contrato é contrato</button></div>
   <p class="small muted" style="margin:6px 0 0">Prometer: se ele for titular em 2 dos próximos 3 jogos, fica feliz; se não, fica pior. Segurar: ele fica, mas a moral cai.</p></div>`}
{const _fh=fichaH;fichaH=function(p){let h=_fh.apply(this,arguments);try{const c=qsH(S,p);if(c){const k=h.indexOf('<div class="kv">');h=k>=0?h.slice(0,k)+c+h.slice(k):h+c}}catch(e){logE(e)}return h}}
{const _ca=clubAct;clubAct=function(a,v,b){const car=S&&S.car;if(!car||!["qsProm","qsLib","qsSeg","qsOpen"].includes(a))return _ca.apply(this,arguments);
  const id=+b.dataset.id,p=squad(S).find(x=>x.id===id);if(!p){render();return true}
  if(a==="qsProm"){p.qsP={ate:(car.played||0)+3,tit:0};p.moral=clamp((p.moral||0)+0.5,-5,5);fmsg="Você prometeu espaço pro "+p.name+". Ele espera jogar nos próximos jogos."}
  if(a==="qsLib"){delete p.qs;fmsg=lstSet(S,id,"venda")||(p.name+" foi anunciado à venda. Ele agradeceu a sinceridade.");p.moral=clamp((p.moral||0)+0.5,-5,5)}
  if(a==="qsSeg"){delete p.qs;p.moral=clamp((p.moral||0)-1,-5,5);fmsg=p.name+" fica. Não gostou, mas entendeu: a moral dele caiu."}
  if(typeof save==="function")save();render();return true}}
/* aviso do Início abre a ficha dele, na conversa */
{const _vh=V.hub;V.hub=function(){let h=_vh.apply(this,arguments);try{if(!S||!S.car||htab!=="jogo")return h;const y=S.car.year,q=squad(S).filter(p=>p.qs===y);if(!q.length)return h;
  h=h.replace(/<button class="nvNd ([^"]*)" data-act="htab" data-v="elenco"><span><b>([^<]*(quer|querem) sair)<\/b><small>Jogando pouco<\/small>/,(m,c,t)=>`<button class="nvNd ${c}" data-act="qsOpen" data-id="${q[0].id}"><span><b>${t}</b><small>${q.some(p=>!p.qsP)?"Toque pra conversar com ele":"Você prometeu espaço"}</small>`)}catch(e){logE(e)}return h}}
{const _ca=clubAct;clubAct=function(a,v,b){if(a==="qsOpen"&&S&&S.car){htab="elenco";rsel=+b.dataset.id;render();try{setTimeout(()=>{const e=document.querySelector(".qsC");e&&e.scrollIntoView({block:"center"})},60)}catch(e){}return true}return _ca.apply(this,arguments)}}
