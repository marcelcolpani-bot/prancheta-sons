/* sketch 207 (16/dez): Lote 6, Loja e monetização.
   Regras de sempre: nada de força comprada no online, nada sorteado à venda, nenhum pop-up de oferta em cima do jogo,
   todo gasto de moeda com 2º toque. Preços em moedas e em reais aqui são PROPOSTA do Gepeto: aguardam o Marcel.
   1. O mesmo problema tem as duas saídas: anúncio (uma vez, como já era) ou moeda (na hora).
      Tratamento intensivo 40 moedas · Churrasco do grupo 15 · Renovação com desconto 30.
   2. Pacotes com nome de problema (só agrupam soluções com desconto, não vendem jogador nem força):
      Kit Médico (3 tratamentos, 100) · Vestiário em paz (3 churrascos, 35) · Kit Renovação (3 descontos, 75).
   3. Pacote Inicial, compra única e barata: 500 moedas + Kit Médico + Vestiário em paz + Início acelerado
      (só na Carreira offline: a próxima carreira começa com Centro de treinamento e Base um nível acima).
   4. Editor de times (R$ 14,90, compra única): libera o Editor de nomes de clubes e craques. No teste fica liberado.
   5. Perfil do jogador visível no mercado, com o que ele quer dizer em campo e no vestiário.
   6. "Clube que cresce na tela": já existe (Complexo do clube, os prédios mudam a cada 3 níveis). Nada novo aqui. */
var M207={};
(function(){
 /* pago só fora do teste: a mesma chave da cobrança (PAY.modo); no link de teste fica liberado */
 const EDIT_PAGO=()=>typeof PAY!=="undefined"&&PAY.modo!=="teste";
 const PR={les:40,mor:15,ren:30};
 const KITS=[{id:"med",n:"Kit Médico",d:"3 tratamentos intensivos: a lesão dura até 3 jogos a menos",k:"les",q:3,p:100},
  {id:"paz",n:"Vestiário em paz",d:"3 churrascos do grupo: moral +1 pro elenco, sem anúncio",k:"mor",q:3,p:35},
  {id:"ren",n:"Kit Renovação",d:"3 renovações com desconto: o empresário aceita 10% a menos, sem anúncio",k:"ren",q:3,p:75}];
 const PINI={mo:500,kits:["med","paz"],brl:"R$ 9,90"};
 const tk=()=>{const L=ljLoad();L.tk=L.tk||{les:0,mor:0,ren:0};return L.tk};
 M207.PR=PR;M207.KITS=KITS;M207.tk=tk;
 /* ---------- 1. pagar com kit ou moeda, com 2º toque ---------- */
 let ARM=null,PAYNOW=false;
 function payTxt(k){const t=tk()[k]||0;return t>0?"usar kit ("+t+")":PR[k]+" moedas"}
 let PAIDBY=null;
 function pay(k){const t=tk();if((t[k]||0)>0){t[k]--;PAIDBY="tk";ljSave();return ""}const L=ljLoad();if(L.mo<PR[k])return "Faltam "+(PR[k]-L.mo)+" moedas.";L.mo-=PR[k];PAIDBY="mo";L.log.unshift([Date.now(),-PR[k],"solução: "+k]);ljSave();return ""}
 function refund(k){if(PAIDBY==="tk"){tk()[k]=(tk()[k]||0)+1}else if(PAIDBY==="mo"){const L=ljLoad();L.mo+=PR[k]}ljSave()}
 if(typeof rwAd==="function"){const _rw=rwAd;rwAd=function(k,give){if(PAYNOW){give();return}return _rw.apply(this,arguments)}}
 function armBtn(act,id,k,label){const on=ARM&&ARM.a===act&&String(ARM.id)===String(id);return on?`<button class="chip on solOk" data-act="solOk">Confirmar: ${label} (${payTxt(k)})</button><button class="chip" data-act="solNo">Cancelar</button>`:`<button class="chip" data-act="solArm" data-v="${act}" data-id="${id==null?"":id}">${label}: ${payTxt(k)}</button>`}
 M207.armBtn=armBtn;
 const kOf={lesBuy:"les",bstMor:"mor",renDisc:"ren"};
 if(typeof V!=="undefined"&&V.hub){const _vh=V.hub;V.hub=function(){let h=_vh.apply(this,arguments);try{if(!S||!S.car||S.car.ol)return h;
   /* churrasco e desconto: além do anúncio, a saída em moeda */
   h=h.replace(/(<button class="chip" data-act="bstMor">[^<]*<\/button>)/,(m)=>m+armBtn("bstMor","","mor","Churrasco agora"));
   h=h.replace(/(<button class="chip" data-act="renDisc" data-id="([^"]+)"[^>]*>[^<]*<\/button>)/g,(m,b,id)=>m+armBtn("renDisc",id,"ren","Desconto agora"));
  }catch(e){logE(e)}return h}}
 /* tratamento na ficha do jogador + 5. perfil visível na ficha de quem não é seu (mercado) */
 if(typeof fichaH==="function"){const _fh=fichaH;fichaH=function(p){let h=_fh.apply(this,arguments);try{if(S&&S.car&&!S.car.ol){
   if(!squad(S).includes(p)){const t=perfOf(p),d=PERFD[t]||"";const c=`<p class="small perfM" style="margin:6px 0"><b>Perfil: ${esc(t)}.</b> ${esc(d)}</p>`;const k=h.lastIndexOf("</div>");h=k>=0?h.slice(0,k)+c+h.slice(k):h+c}}}catch(e){logE(e)}return h}}
 const PERFD={"Líder":"Puxa o grupo e segura o vestiário na fase ruim.","Esquentado":"Entra forte e leva mais cartão.","Sensível":"Rende menos sob pressão e quando é cobrado em público.","Frio":"Não sente jogo grande nem pênalti.","Chinelinho":"Some quando o jogo fica pegado.","Casca grossa":"Aguenta jogo duro e cobrança.","Vaidoso":"Quer ser titular e holofote; reclama do banco."};
 M207.PERFD=PERFD;
 const _ca=clubAct;clubAct=function(a,v,b){
  if(a==="solArm"){ARM={a:v,id:b&&b.dataset?b.dataset.id:""};render();return true}
  if(a==="solNo"){ARM=null;render();return true}
  if(a==="solOk"&&ARM){const A=ARM;ARM=null;const k=kOf[A.a];const e=pay(k);if(e){fmsg=e;render();return true}
   PAYNOW=true;let ok=false;const snap=JSON.stringify([S&&S.car&&S.car.mon,S&&squad(S).map(p=>[p.unav,p.moral]),S&&S.car&&S.car.ren]);try{const fake={dataset:{id:A.id,v:A.id}};ok=_ca.call(this,A.a,A.id||undefined,fake);if(ok&&JSON.stringify([S&&S.car&&S.car.mon,S&&squad(S).map(p=>[p.unav,p.moral]),S&&S.car&&S.car.ren])===snap)ok=false}finally{PAYNOW=false}
   if(!ok)refund(k);return true}
  if(a==="lesBuy"&&!PAYNOW){/* compra direta sem pagar não existe mais: arma o 2º toque */ARM={a:"lesBuy",id:b&&b.dataset?b.dataset.id:""};render();return true}
  if(a==="kitBuy"){const K=KITS.find(x=>x.id===v);if(!K)return true;if(!(ARM&&ARM.a==="kit"&&ARM.id===v)){ARM={a:"kit",id:v};lj.msg="Toque de novo pra confirmar: "+K.n+" por "+K.p+" moedas.";render();return true}
   ARM=null;const L=ljLoad();if(L.mo<K.p){lj.msg="Faltam "+(K.p-L.mo)+" moedas.";render();return true}L.mo-=K.p;tk()[K.k]=(tk()[K.k]||0)+K.q;L.log.unshift([Date.now(),-K.p,K.n]);ljSave();lj.msg=K.n+" na conta: "+K.q+" usos.";render();return true}
  if(a==="piBuy"){const L=ljLoad();if(L.pini){lj.msg="O Pacote Inicial é uma compra única: já foi.";render();return true}
   if(!(ARM&&ARM.a==="pini")){ARM={a:"pini"};lj.msg="Toque de novo pra confirmar o Pacote Inicial ("+PINI.brl+", teste sem cobrança).";render();return true}
   ARM=null;L.pini=Date.now();L.ia=1;ljAdd(PINI.mo,"Pacote Inicial");PINI.kits.forEach(id=>{const K=KITS.find(x=>x.id===id);tk()[K.k]=(tk()[K.k]||0)+K.q});ljSave();lj.msg="Pacote Inicial: "+PINI.mo+" moedas, Kit Médico, Vestiário em paz e Início acelerado na próxima carreira offline.";render();return true}
  if(a==="edBuy"){const L=ljLoad();if(L.ed){lj.msg="Você já tem o Editor de times.";render();return true}if(!(ARM&&ARM.a==="ed")){ARM={a:"ed"};lj.msg="Toque de novo pra confirmar o Editor de times (R$ 14,90, teste sem cobrança).";render();return true}
   ARM=null;L.ed=Date.now();ljSave();lj.msg="Editor de times liberado.";render();return true}
  return _ca.apply(this,arguments)};
 /* ---------- 3. início acelerado (só offline, só na carreira nova, nunca no desafio) ---------- */
 if(typeof carNew==="function"){const _cn=carNew;carNew=function(){const car=_cn.apply(this,arguments);try{const L=ljLoad();if(L.ia&&!(typeof setup!=="undefined"&&setup.olc)&&!(typeof M205!=="undefined"&&M205.chNew)){const st=stOf(car);st.ct=Math.min(9,(st.ct||1)+1);st.base=Math.min(9,(st.base||1)+1);car.ia=1;L.ia=0;ljSave()}}catch(e){logE(e)}return car}}
 /* ---------- 4. editor de times ---------- */
 if(typeof V!=="undefined"&&V.nomes){const _vn=V.nomes;V.nomes=function(){try{if(EDIT_PAGO()&&!ljLoad().ed)return `<div class="top"><h2>Editor de times</h2><button class="back" data-act="go" data-to="home">Voltar</button></div><div class="card main"><p>Troque o nome de qualquer clube e craque do jogo. Compra única.</p><button class="btn" data-act="edBuy">Liberar por R$ 14,90</button></div>`}catch(e){}return _vn.apply(this,arguments)}}
 /* ---------- vitrine na loja ---------- */
 function solH(){const L=ljLoad(),t=tk();
  return `<div class="card solC"><h3 style="margin:0 0 4px">Soluções pro seu time</h3><p class="small muted" style="margin:0 0 8px">Cada problema tem duas saídas: o anúncio (uma vez) ou a moeda (na hora). Os kits só juntam soluções com desconto. Nada aqui compra jogador ou força. Vale só na Carreira offline, com os mesmos limites do anúncio: tratamento 2 vezes por temporada, churrasco 1 por rodada, desconto 1 por renovação.</p>
   ${KITS.map(K=>`<div class="row" style="justify-content:space-between;align-items:center;gap:8px;margin:6px 0"><div><b>${esc(K.n)}</b><br><small class="muted">${esc(K.d)} · você tem ${t[K.k]||0}</small></div><button class="chip${ARM&&ARM.a==="kit"&&ARM.id===K.id?" on":""}" data-act="kitBuy" data-v="${K.id}">${ARM&&ARM.a==="kit"&&ARM.id===K.id?"Confirmar ":""}${K.p} moedas</button></div>`).join("")}</div>
  ${L.pini?"":`<div class="card piC"><small class="muted">Só uma vez</small><h3 style="margin:2px 0 4px">Pacote Inicial</h3><p class="small" style="margin:0 0 8px">${PINI.mo} moedas, Kit Médico, Vestiário em paz e Início acelerado: a próxima Carreira offline começa com Centro de treinamento e Base um nível acima. Não vale no online.</p><button class="btn" data-act="piBuy">${ARM&&ARM.a==="pini"?"Confirmar ":""}${PINI.brl}</button></div>`}
  <div class="card edC"><div class="row" style="justify-content:space-between;align-items:center;gap:8px"><div><b>Editor de times</b><br><small class="muted">Troque o nome de clubes e craques. Compra única. Os nomes que você escolher ficam só no seu aparelho.</small></div>${L.ed||!EDIT_PAGO()?`<button class="chip" data-act="go" data-to="nomes">Abrir</button>`:`<button class="chip" data-act="edBuy">${ARM&&ARM.a==="ed"?"Confirmar ":""}R$ 14,90</button>`}</div></div>`}
 M207.solH=solH;
 if(typeof V!=="undefined"&&V.loja){const _vl=V.loja;V.loja=function(){let h=_vl.apply(this,arguments);try{const x=solH(),k=h.indexOf('<div class="card');h=k>=0?h.slice(0,k)+x+h.slice(k):h+x}catch(e){logE(e)}return h}}
})();
