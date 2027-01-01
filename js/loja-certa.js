/* 23/dez (pedido do Marcel: loja, Premium, Patrocínio e moedas 100% certos). Tudo que se compra tem que fazer o que diz.
   1. Camisa da loja aparece em campo na Carreira (antes o sketch121 trocava as cores por cima).
   2. Roupa do técnico passa a existir: Clube > Você e Vestiário no intervalo.
   3. Patrocínio da temporada: itens diferentes a cada temporada (a partir da 3ª, 28/dez), item repetido vira moeda,
      e prêmio alcançado que ficou sem pegar entra sozinho quando a temporada vira.
   4. Compra avulsa entra no extrato.
   5. Cobrança de verdade: fora do modo teste nada é entregue sem confirmação da loja do celular (PAY.cobra). */
var LJOK={};
(function(){
 if(typeof ljLoad!=="function"||typeof PSPREM==="undefined")return;
 /* ---------- 1. camisa na Carreira ---------- */
 const kitLj=car=>{const k=ljEq("kit");return car&&!car.ol&&k&&k.c?k:null};
 {const _pk=pitchKits;pitchKits=function(){const r=_pk.apply(this,arguments);try{if(!S||!S.car||S.car.ol||S.mode==="nat"||typeof M==="undefined"||!M||!M.opp||M.done)return r;const it=kitLj(S.car);if(!it)return r;
   const K=kitsOf(S.car),opp=teamCol(M.opp.key||M.opp.name,["#E9EEF3","#181E26"]);let home=true;try{home=isHome(S,seasonEvent(S.season,S))}catch(e){}
   const mine=(home?[0,1,2]:[1,0,2]).map(j=>j?K[j]:it.c.slice()).find(k=>colDist(k[0],opp[0])>=90);return mine?[mine,opp]:r}catch(e){logE(e)}return r}}
 if(typeof kitHeroH==="function"){const _kh=kitHeroH;kitHeroH=function(car){let h=_kh.apply(this,arguments);try{const it=kitLj(car);if(it&&!(typeof KSLOT!=="undefined"&&KSLOT>0))
   h=h.replace(/<div class="kitHw">[\s\S]*?<\/svg>/,`<div class="kitHw kh258">${itImg(it,"lg")}`).replace(/(<b>[^<]*<\/b><span class="muted small">)[^<]*/,"$1"+esc(it.n)+" · da loja")+`<div class="row lkK"><span class="small muted">Você está usando uma camisa da loja.</span><button class="chip" data-act="lkOff">Voltar pra camisa do clube</button></div>`}catch(e){logE(e)}return h}}
 /* ---------- 2. roupa do técnico ---------- */
 LJOK.tec=car=>{const it=ljEq("tec");if(!it||!car||!car.tec)return "";return `<span class="lkT" role="img" aria-label="Seu técnico, ${esc(it.n)}">${itImg(it,"lg")}${tecSp(car.tec,typeof tecF==="function"?tecF(car):1,"lkF")}</span>`};
 try{LJD.tec="A roupa do seu técnico em Clube > Você e no Vestiário, no intervalo dos jogos.";LJD.mos="O mosaico que a sua torcida levanta antes dos jogos em casa da Carreira."}catch(e){}
 {const _r=render;render=function(){const r=_r.apply(this,arguments);try{if(!S||!S.car||!document.querySelector)return r;const f=LJOK.tec(S.car);if(!f)return r;
   if(scr==="hub"){const x=document.querySelector(".tecX .tecXH");if(x&&!x.querySelector(".lkT")){const o=x.querySelector(".tsp,img");if(o)o.remove();x.insertAdjacentHTML("afterbegin",f)}}
   else if(scr==="match"&&typeof tab!=="undefined"&&tab==="vest"){const t=document.querySelector('.tabs,[role="tablist"]'),c=t&&t.nextElementSibling;if(c&&!document.querySelector(".lkV"))c.insertAdjacentHTML("beforebegin",`<div class="card lkV">${f}<div><b>Você, no vestiário</b><span class="muted small">Intervalo: o grupo está esperando a sua palavra.</span></div></div>`)}}catch(e){logE(e)}return r}}
 /* ---------- 3. Patrocínio da temporada ---------- */
 const F0=PSFREE.map(x=>Object.assign({},x)),P0=PSPREM.map(x=>Object.assign({},x)),NFIX=2;/* temporadas 0 e 1 ficam como nasceram */
 const mist=(L,sd)=>{const a=L.slice();let s=sd;for(let i=a.length-1;i>0;i--){s=(s*48271)%2147483647;const j=s%(i+1);[a[i],a[j]]=[a[j],a[i]]}return a};
 const base=LJC.filter(x=>x.p&&!x.old&&!x.mk),EXC=LJC.filter(x=>x.pass&&["kit","esc","mold","bola","mos","com"].includes(x.k)).map(x=>x.id);
 const pool=(k,f,sd)=>mist(base.filter(x=>x.k===k&&f(x)).map(x=>x.id).sort(),sd);
 const par=id=>{let h=0;for(const c of id)h=(h*31+c.charCodeAt(0))>>>0;return h%4};
 const PAGA=[["kit",8,pool("kit",x=>par(x.id)>0,77)],["esc",2,pool("esc",()=>1,31)],["com",2,pool("com",()=>1,53)],["mold",2,pool("mold",()=>1,19)],["bola",2,pool("bola",x=>(x.r||0)>0,91)],["mos",2,pool("mos",x=>(x.r||0)>0,23)]],
  GRA=pool("kit",x=>par(x.id)===0&&(x.r||0)<=1,41);
 const SONS=["som-samba","som-decisao","som-baile","som-verao","som-forro"];/* um pacote de som exclusivo por temporada */
 const fatia=(L,q,n)=>Array.from({length:Math.min(q,L.length)},(_,i)=>L[(n*q+i)%L.length]);
 LJOK.trilha=n=>{if(n<NFIX)return {f:F0,p:P0};const t=n-NFIX,rar=id=>(ljItem(id).r||0);
  const it=PAGA.flatMap(([,q,L])=>fatia(L,q,t)).sort((a,b)=>rar(a)-rar(b)||(a<b?-1:1)),ex=[EXC[(2*t)%EXC.length],EXC[(2*t+1)%EXC.length]],g=fatia(GRA,6,t),som=SONS[t];if(som)it.splice(it.findIndex(x=>ljItem(x).k==="kit"),1);let j=0;
  return {p:Array.from({length:PSN},(_,i)=>i%3===1?{mo:40}:i===14?{it:ex[0]}:i===20&&som?{it:som}:i===29?{it:ex[1]}:{it:it[j++]}),f:Array.from({length:PSN},(_,i)=>i%5===4?{it:g[(i/5|0)%6]}:{mo:PSFMO})}};
 let ATU=null;const nId=id=>{const m=/^P(\d+)$/.exec(id||"");return m?+m[1]:null};
 /* 354: a regra nova vale já na temporada P2. r = pontos já convertidos pra régua nova */
 const xpDe=(n,P)=>n>2||n===2&&(!P||P.r)?220:60;
 const monta=n=>{if(ATU===n)return;ATU=n;PSXP=xpDe(n);const T=LJOK.trilha(n);PSFREE.splice(0,PSFREE.length,...T.f);PSPREM.splice(0,PSPREM.length,...T.p)};
 LJOK.troca=id=>Math.round(RARP[(ljItem(id)||{}).r||0]/2);
 /* entrega um prêmio; item que a pessoa já tem vira moeda */
 const entrega=(R,why)=>{const L=ljLoad();if(R.mo){ljAdd(R.mo,why);return {mo:R.mo}}if(R.it){if(ljOwn(R.it)){const v=LJOK.troca(R.it);ljAdd(v,why+", item repetido");return {mo:v,rep:R.it}}L.own.push(R.it);ljSave();return {it:R.it}}return {}};
 let ULT=null;
 psPega=function(tr,i){const P=psSt(),R=(tr==="p"?PSPREM:PSFREE)[i];ULT=null;if(!R||i>=psNivel())return "Nível ainda não alcançado.";if(tr==="p"&&!P.prem)return "Esse é da trilha paga do Patrocínio.";if(P[tr].includes(i))return "Já pegou.";
  P[tr].push(i);ULT=entrega(R,"patrocínio nível "+(i+1));ljSave();return ""};
 /* virou a temporada: o que foi alcançado e não foi pego entra sozinho */
 LJOK.acerta=P=>{const n=nId(P&&P.id);if(n==null)return null;const T=LJOK.trilha(n),nv=Math.min(PSN,Math.floor((P.xp||0)/xpDe(n,P)));let mo=0,it=0;
  for(let i=0;i<nv;i++)[["f",T.f],["p",T.p]].forEach(([tr,A])=>{if(tr==="p"&&!P.prem)return;P[tr]=P[tr]||[];if(P[tr].includes(i))return;P[tr].push(i);const e=entrega(A[i],"patrocínio anterior, nível "+(i+1));if(e.mo)mo+=e.mo;if(e.it)it++});return mo||it?{mo,it}:null};
 psSt=function(){const L=ljLoad(),id=psId();if(!L.ps||L.ps.id!==id){const V0=L.ps;L.ps={id,xp:0,prem:false,f:[],p:[]};if(V0&&nId(V0.id)!=null&&nId(V0.id)<nId(id)){const r=LJOK.acerta(V0);if(r)L.psAv=`A temporada do Patrocínio virou. O que você alcançou e não pegou já é seu: ${[r.it?pl(r.it,"item","itens"):"",r.mo?r.mo+" moedas":""].filter(Boolean).join(" e ")}.`}ljSave()}if(!L.ps.r){if(nId(id)===2&&L.ps.xp>0)L.ps.xp=Math.round(Math.min(L.ps.xp,PSN*60)*220/60);L.ps.r=1;ljSave()}monta(nId(id));return L.ps};
 psSt();
 LJOK.agora=()=>{const nv=psNivel(),P=psSt();let it=0,mo=0;for(let i=0;i<nv;i++){const R=PSPREM[i];if(P.p.includes(i))continue;if(R.mo)mo+=R.mo;else if(ljOwn(R.it))mo+=LJOK.troca(R.it);else it++}return {nv,it,mo}};
 const agoraH=()=>{const a=LJOK.agora();return a.it||a.mo?`<li><b>Comprando agora</b> você já pega ${[a.it?pl(a.it,"item","itens"):"",a.mo?a.mo+" moedas":""].filter(Boolean).join(" e ")}, pelo nível ${a.nv}.</li>`:`<li><b>Comprando agora</b> você ainda não pega nada: está no nível ${a.nv}. Os prêmios saem conforme você joga.</li>`};
 {const _p=V.passe;V.passe=function(){const L=ljLoad();psSt();let h=_p.apply(this,arguments);try{
   const so=PSPREM.map(R=>R.it&&ljItem(R.it)).find(x=>x&&x.k==="som");h=h.replace('<ul class="lj332">','<ul class="lj332">'+(so?`<li><b>Som exclusivo da temporada:</b> ${esc(so.n)}, com música do menu, da central e do gol. <button class="chip" data-act="somOuvir" data-v="${so.id}">Ouvir</button></li>`:"")+agoraH()).replace("O que você pegar fica pra sempre.","O que você alcançar é seu pra sempre, mesmo se esquecer de pegar. Item repetido vira moeda.");
   if(L.psAv){h=h.replace('<div class="ps4Hero">',`<p class="small planst fb">${esc(L.psAv)}</p><div class="ps4Hero">`)}}catch(e){logE(e)}return h}}
 /* ---------- 4 e 5. extrato e cobrança ---------- */
 {const _b=ljBuy;ljBuy=function(id){const L=ljLoad(),m0=L.mo,er=_b.apply(this,arguments);if(!er&&L.mo<m0){const it=ljItem(id);L.log.unshift([Date.now(),L.mo-m0,"compra: "+(it?it.n:"item")]);L.log=L.log.slice(0,30);ljSave()}return er}}
/* verba de emergência (60 moedas, decisão do Marcel 23/dez): dinheiro do clube e 4 jogos de prazo. Não mexe na moral. */
 const VERBA=60;let VB="";
 LJOK.verba=car=>Math.round(Math.max(car.cota||0,(car.cash0||car.cash||0)*0.12)*100)/100;
 LJOK.verbaH=car=>{let jan="";try{jan=winInfo(S).open?" A janela está aberta: dá pra contratar já.":" A janela está fechada: o dinheiro fica no caixa até ela abrir."}catch(e){}
  return `<button class="btn alt" data-act="rescBuy">${VB==="ok"?"Confirmar: gastar "+VERBA+" moedas":"Verba de emergência: "+VERBA+" moedas"}</button><p class="small muted" style="margin:2px 0 6px">${VB&&VB!=="ok"?"<b>"+esc(VB)+"</b> ":""}${money(LJOK.verba(car))} no caixa do clube e mais ${HOLDR+1} jogos no cargo.${jan}</p>`};
 LJOK.livre=()=>typeof PAY!=="undefined"&&PAY.modo==="teste";
 const NAO="As compras ainda não estão abertas. Nada foi cobrado.";
 {const _pb=payBuy;payBuy=function(w,ok){if(!LJOK.livre()&&ok!==PAY.selo)return NAO;if(!LJOK.livre()&&!PAY.selo)return NAO;return _pb.apply(this,arguments)}}
 const _ca=clubAct;clubAct=function(a,v,b){
  if(a==="lkOff"){ljEquip(null,"kit");if(typeof sfxOk==="function")sfxOk();render();return true}
  if((a==="kitPick"||a==="kitSave")&&S&&S.car&&!S.car.ol&&!(typeof KSLOT!=="undefined"&&KSLOT>0))try{ljEquip(null,"kit")}catch(e){}
  if(!LJOK.livre()&&(a==="piBuy"||a==="edBuy"||a==="payUndo")){if(typeof lj!=="undefined")lj.msg=NAO;if(typeof fmsg!=="undefined")fmsg=NAO;render();return true}
  if(a==="rescBuy"){const car=S&&S.car,L=ljLoad();if(!car||!car.fire||rescUsed(car).buy)return true;if(L.mo<VERBA){VB="Faltam "+(VERBA-L.mo)+" moedas. Você tem "+L.mo+".";render();return true}if(VB!=="ok"){VB="ok";render();return true}
   VB="";L.mo-=VERBA;L.log.unshift([Date.now(),-VERBA,"verba de emergência"]);ljSave()}
  else if(VB){VB=""}
  const r=_ca.apply(this,arguments);
  if(a==="psPega"&&ULT&&ULT.rep){lj.msg=`Você já tinha ${ljItem(ULT.rep).n}: virou ${ULT.mo} moedas.`;lj.ps168=null;render()}
  if(a==="ljBackL"&&ljLoad().psAv){ljLoad().psAv="";ljSave()}
  return r};
 if(document.head&&document.createElement){const s=document.createElement("style");s.textContent=`html body #app .heroArt .heroT:has(h1.lgE){top:0!important;bottom:0!important;display:flex;flex-direction:column;justify-content:space-between}
html body #app .heroT h1.lgE{margin:max(26px,env(safe-area-inset-top)) auto 0!important;line-height:0;font-size:0;text-align:center;text-shadow:none}
html body #app .heroArt h1.lgE img{position:static!important;width:min(350px,90vw);height:auto;object-fit:contain;filter:drop-shadow(0 8px 18px rgba(0,0,0,.45));-webkit-mask-image:none;mask-image:none}
.itI-lg .swCapa{width:220px!important;height:220px!important;border-radius:18px}.lj332 .chip{margin:6px 0 0;display:block}
.lkT{position:relative;display:inline-block;width:92px;height:118px;flex:none;border-radius:14px;overflow:hidden;background:radial-gradient(80% 60% at 50% 30%,#22303A,#10161C)}
.lkT .itI{position:absolute!important;left:50%;bottom:-8px;width:96px!important;height:96px!important;transform:translateX(-50%);margin:0!important}
.lkT .lkF{position:absolute!important;left:50%;top:4px;width:46px!important;height:46px!important;transform:translateX(-50%);border:0!important;background-color:transparent!important;-webkit-mask-image:radial-gradient(48% 56% at 50% 44%,#000 78%,transparent 100%);mask-image:radial-gradient(48% 56% at 50% 44%,#000 78%,transparent 100%)}
.lkV{display:flex;gap:12px;align-items:center}.lkV b{display:block}.lkK{justify-content:space-between;align-items:center;gap:8px;margin:8px 0 0}`;document.head.appendChild(s)}
})();
