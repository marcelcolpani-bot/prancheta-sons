/* sketch 79: loja que vende, Vestiário, Patrocínio da temporada, prévia de cada item, narração do gol e tela inicial nova.
   Arte da Leva 15 entra sozinha quando a folha está em ART15 (js/arte15.js); sem ela, cada item usa o desenho simples. */
const A15=f=>"img/l15/"+f+".webp";
const spr=(f,i,c,r,cls,st)=>`<span class="${cls}" style="background-image:url(${A15(f)});background-size:${c*100}% ${r*100}%;background-position:${artPos(i,c,r)}${st?";"+st:""}"></span>`;
const rarB=it=>{const r=ljRar(it);return `<span class="rarB" style="--rc:${r[1]}">${r[0]}</span>`};
/* imagem de um item; g = tamanho (sm na lista, lg na prévia) */
function itImg(it,g){g=g||"sm";const k=it.k,cl="itI itI-"+g;
  if(it.mk){const m=mkGet();return shirtImg(m.b,m.c,g)}
  if(k==="escf"||k==="escp"||k==="escs")return `<span class="${cl} itPh escPv">${escPv(k==="escf"?it.i:null,k==="escp"?it.i:null,g==="lg"?150:48,k==="escs"?it.id.slice(5):null)}</span>`;
  if(k==="kit"&&it.s&&ART15.has("camisas-"+it.s.toLowerCase()))return spr("camisas-"+it.s.toLowerCase(),it.i,4,3,cl+" itShirt");
  if(k==="esc"&&ART15.has("aneis")&&it.i!=null)return `<span class="${cl} itRing">${escH(myClub()||"",g==="lg"?96:44)}${spr("aneis",it.i,4,4,"ringO")}</span>`;
  if(k==="com"&&ART15.has("festas")&&it.i!=null)return spr("festas",it.i,4,3,cl+" itWide");
  if(k==="mold"&&it.i!=null&&MOLD2[it.i]!=null)return `<span class="${cl} itCard" style="background-image:url(${M2URL});background-size:400% 200%;background-position:${m2Pos(MOLD2[it.i])}"></span>`;
  if(k==="mold"&&ART15.has("molduras")&&it.i!=null)return spr("molduras",it.i,4,3,cl+" itCard");
  if(k==="bola"&&ART15.has("bolas"))return spr("bolas",it.i,4,4,cl+" itRound");
  if(k==="mos"&&ART15.has("mosaicos"))return spr("mosaicos",it.i,4,3,cl+" itWide");
  if((k==="tec"||k==="nar")&&ART15.has("loja-pecas"))return spr("loja-pecas",it.i,4,4,cl);
  if(k==="som")return `<span class="${cl}">${typeof somCapaH==="function"?somCapaH({"som-natal":0,"som-carna":1,"som-eletro":2,"som-orq":3}[it.id]||0):""}</span>`;
  if(k==="bola")return `<span class="${cl} itRound bolaF" style="--b1:${["#FFFFFF","#8A5A2B","#D4AF37","#E8F21D","#2A1B5C","#FF6A2E","#BFE6F5","#111111","#E5484D","#303C4A","#FFFFFF","#5B2A86","#B3202A","#D8DCE0","#2F80ED","#F28C28"][it.i||0]}"></span>`;
  if(k==="mos"||k==="tec"||k==="nar")return `<span class="${cl} itPh">${k==="mos"?icoH(3):k==="nar"?icoH(0):icoH(14)}</span>`;
  return `<span class="${cl} itOld">${swH(it)}</span>`}
const LJD={ace:"Acelera a sua Carreira, sempre com limite por temporada. Nos modos contra outros técnicos (Liga de amigos, Duelo, Desafio diário, ranking e Campeonato online) nada disso vale: lá é só o time.",escs:"Símbolo novo pro meio do escudo do seu clube. Libera em Personalizar o clube, na Carreira, quando você for o dono.",escf:"Forma nova pro escudo do seu clube. Libera em Personalizar o clube, na Carreira, quando você for o dono.",escp:"Desenho novo pro fundo do escudo do seu clube. Libera em Personalizar o clube, na Carreira, quando você for o dono.",kit:"Camisa do seu time no campo e quadro no Vestiário.",esc:"Ornamento em volta do escudo do seu clube em todo lugar: tabela, mercado, duelo e liga de amigos.",
 com:"A festa que a sua torcida faz a cada gol seu: entra na tela na hora do gol.",mold:"Moldura dos cards do seu elenco: no álbum, na escalação e na ficha.",
 bola:"A bola que rola no campinho durante todas as suas partidas.",mos:"O mosaico que a sua torcida levanta antes dos jogos grandes em casa.",
 tec:"A roupa do seu técnico no cartão do técnico e na beira do campo.",nar:"Um narrador grita o gol do seu time. Baixa uns 150 KB quando você compra.",som:"Troca a música do menu, da central e do gol."};
/* prévia de forma/desenho de escudo com as cores do seu clube */
function escPv(f,pt,px,sq){const S2=typeof S!=="undefined"?S:null,car=S2&&S2.car,z=car&&typeof czCur==="function"?czCur(car):{f:1,pt:0,sy:"1-1",c:["#2EE6C4","#181E26"]};
  const q=(sq||z.sy).split("-");return escDraw(f||z.f,pt!=null?pt:z.pt,+q[0],+q[1],z.c[0],z.c[1],px,"big")}
const NOEQ=new Set(["escf","escp","escs"]);
lj.f=lj.f||"todos";
lj.r=lj.r==null?-1:lj.r;
const ljVis=k=>{let L=ljShop(k);if(lj.f==="nao")L=L.filter(x=>!ljOwn(x.id));else if(lj.f==="tenho")L=L.filter(x=>ljOwn(x.id));if(lj.r>=0)L=L.filter(x=>(x.r||0)===lj.r);return L};
function aceH(){const L=ljLoad();return `<div class="aceL">${ACE.map(a=>{const st=aceSt(a.id);return `<div class="aceC"><div><b>${esc(a.n)}</b><small class="muted"> · ${a.m==="carr"?"Carreira":"Liga de amigos"} · 1 por temporada</small></div><p class="small" style="margin:4px 0 8px">${esc(a.d)}</p>${st.ok?`<button class="btn" data-act="aceBuy" data-v="${a.id}" ${L.mo<a.p?"disabled":""}>Usar por ${a.p} moedas</button>`:`<p class="small muted" style="margin:0">${esc(st.why)}</p>`}</div>`}).join("")}</div>`}
/* ---- loja ---- */
lj.tab=LJORD.includes(lj.tab)?lj.tab:"kit";
function preco(it,v){return v?`<s>${it.p}</s> <b>${vtPreco(it)}</b>`:`<b>${it.p}</b>`}
function itTile(it){const L=ljLoad(),own=ljOwn(it.id),on=!NOEQ.has(it.k)&&L.eq[it.k]===it.id,r=ljRar(it);
  return `<button class="itT${on?" on":""}" data-act="ljVer" data-v="${it.id}" style="--rc:${r[1]}">${itImg(it)}<b>${esc(it.n)}</b><small>${on?"Usando":own?"Na coleção":it.ev?"Só em evento":it.pass?"No Passe":it.prem?"Premium":it.p+" moedas"}</small>${rarB(it)}</button>`}
V.loja=function(){const L=ljLoad(),v=vitrine(),P=psSt(),nv=psNivel(),ev=evtCur(),E=evtState(),evIt=ljItem(ev.it);
  return `<div class="top"><h2>Loja</h2><button class="back" data-act="ljBack">Voltar</button></div>
 <div class="card ljTop"><div><small>Suas moedas</small><b class="ljMo">${L.mo}</b></div><button class="btn alt" data-act="ljMoedas">Comprar moedas</button></div>
 ${lj.msg?`<p class="small planst fb">${esc(lj.msg)}</p>`:""}
 ${v?`<div class="card vitr" style="--rc:${ljRar(v)[1]}"><div class="vitrT"><small>Vitrine da semana · ${Math.max(1,7-((new Date(ljDay()+"T12:00:00Z").getUTCDay()+6)%7))} dias</small>${rarB(v)}</div>
  <button class="vitrI" data-act="ljVer" data-v="${v.id}">${itImg(v,"lg")}</button><h3>${esc(v.n)}</h3><p class="small muted" style="margin:-4px 0 8px">${esc(LJK[v.k])}. ${LJD[v.k]||""}</p>
  ${ljOwn(v.id)?`<p class="small"><b>Já é seu.</b></p>`:`<button class="btn" data-act="ljBuyV" data-v="${v.id}" ${L.mo<vtPreco(v)?"disabled":""}>Comprar por ${vtPreco(v)} moedas <s class="muted">${v.p}</s></button>`}</div>`:""}
 <button class="card psC" data-act="psOpen">${ART15.has("passe")?`<span class="psB" style="background-image:url(${A15("passe")})"></span>`:cenaH(10)}<b>Patrocínio da temporada</b><span class="small">Nível ${nv} de ${PSN}${P.prem?" · Premium":""} · ${pl(psFim(),"dia","dias")} pra acabar</span><span class="prog"><i style="width:${(nv/PSN*100).toFixed(1)}%"></i></span></button>
 <div class="card"><h3>Kits com 30% de desconto</h3><div class="kitL">${KITS.map(K=>{const f=kitFalta(K);return `<div class="kitC"><div class="kitI">${K.it.map(id=>itImg(ljItem(id))).join("")}</div><b>${esc(K.n)}</b><small class="muted kitQ">${kitQ(K)}</small>${f.length?`<button class="chip" data-act="ljKit" data-v="${K.id}" ${L.mo<kitPreco(K)?"disabled":""}>${kitPreco(K)} moedas</button>`:`<small class="muted">Completo</small>`}</div>`}).join("")}</div></div>
 <div class="card"><h3>Itens</h3><div class="ljTabs">${LJORD.map(k=>`<button class="chip" data-act="ljTab" data-v="${k}" aria-pressed="${lj.tab===k}">${LJK[k]}</button>`).join("")}</div>
  <p class="small muted" style="margin:8px 0">${LJD[lj.tab]||""}</p>${lj.tab==="som"&&typeof sxCardH==="function"?sxCardH():""}${lj.tab==="ace"?aceH():""}<div class="row ljF"${lj.tab==="ace"?' hidden':""}>${[["todos","Todos"],["nao","Não tenho"],["tenho","Tenho"]].map(([k,t])=>`<button class="chip" data-act="ljFil" data-v="${k}" aria-pressed="${lj.f===k}">${t}</button>`).join("")}<small class="muted">${ljShop(lj.tab).filter(x=>ljOwn(x.id)).length} de ${ljShop(lj.tab).length} na coleção</small></div>
  <div class="row ljF"${lj.tab==="ace"?" hidden":""}>${[[-1,"Toda raridade"],[0,"Comum"],[1,"Rara"],[2,"Épica"],[3,"Lendária"]].filter(([r])=>r<0||ljShop(lj.tab).some(x=>(x.r||0)===r)).map(([r,t])=>`<button class="chip${r>=0?" rarC":""}" data-act="ljRar" data-v="${r}" aria-pressed="${lj.r===r}"${r>=0?` style="--rc:${RAR[r][1]}"`:""}>${t}</button>`).join("")}</div>
  <div class="itG" id="ljGrid"${lj.tab==="ace"?' hidden':""}>${ljVis(lj.tab).map(itTile).join("")||`<p class="small muted">Nada aqui nesse filtro.</p>`}</div>
  ${L.eq[lj.tab]&&!NOEQ.has(lj.tab)?`<button class="chip" data-act="ljOff" data-v="${lj.tab}" style="margin-top:8px">Voltar ao padrão</button>`:""}</div>
 <button class="card vestC" data-act="vestOpen">${ART15.has("vestiario")?`<span class="psB" style="background-image:url(${A15("vestiario")})"></span>`:""}<b>Vestiário</b><span class="small">${(()=>{const a=(L.vest||[]).length,b=LJC.filter(x=>x.k==="kit"&&ljOwn(x.id)).length;return a||b?[a&&pl(a,"camisa lendária","camisas lendárias"),b&&pl(b,"camisa","camisas")].filter(Boolean).join(" e ")+" na parede":"Suas camisas e os títulos que você ganhar ficam pendurados aqui."})()}</span></button>
 <div class="card${L.prem?"":" main"}"><h3>Premium${L.prem?": ativo":""}</h3><ul class="small" style="margin:0 0 10px;padding-left:18px"><li>Sem nenhum anúncio obrigatório.</li><li>Pacote diário em dobro e prêmios de anúncio na hora, sem assistir.</li><li>Trilha Premium do Patrocínio da temporada liberada em toda temporada.</li><li>Moldura e pacote de som exclusivos.</li><li>Compra única: quem pagou nunca perde.</li></ul>
  ${L.prem?`<button class="btn alt" data-act="payUndo">Desligar o Premium (só no teste)</button>`:`<button class="btn" data-act="pay" data-v="prem">Comprar o Premium · ${LJBRL.prem} (teste, sem cobrança)</button>`}</div>
 <div class="card"><h3>Pacote diário grátis</h3>${ljPackOk()?`<p class="small" style="margin:0 0 8px">Moedas ou, às vezes, um item que você ainda não tem. Grátis, todo dia.</p><div class="row"><button class="btn" data-act="ljPack">Abrir o pacote</button>${L.prem?"":`<button class="btn alt" data-act="ljPack2">Abrir em dobro (anúncio)</button>`}</div>`:`<p class="small muted" style="margin:0">Já aberto hoje. Volte amanhã.</p>`}</div>
 <div class="card ljEv"><h3>${esc(ev.n)}</h3><p class="small" style="margin:0 0 6px">${esc(ev.d)}</p><div class="prog"><i style="width:${Math.min(100,E.n/ev.g*100)}%"></i></div>
  <p class="small muted" style="margin:6px 0 0">${E.done?"Completo! Prêmio na sua coleção.":E.n+" de "+ev.g+". Faltam "+pl(evtLeft(),"dia","dias")+"."} Prêmio: <b>${esc(evIt.n)}</b> e ${EVMO} moedas.</p></div>
 <div class="card" id="ljMo"><h3>Moedas</h3><p class="small muted" style="margin:-4px 0 8px">Compra direta, quantidade fixa. Nada sorteado à venda.</p>${LJPK.map((x,i)=>`<button class="pkr" data-act="pay" data-v="mo${x[0]}">${ART15.has("loja-pecas")?spr("loja-pecas",Math.min(3,i),4,4,"pkI"):`<b class="pkn">${x[0]}</b>`}<span class="eln"><b>${x[0]} moedas · pacote ${x[1]}</b><small>${LJBRL[x[0]]||""} no app. Aqui é teste, sem cobrança.</small></span></button>`).join("")}</div>
 <details class="card"><summary><b>Anúncios no teste</b></summary><p class="small" style="margin:8px 0">Obrigatórios: fim de temporada, a cada ${ADEVERY} partidas e ao abrir a janela de transferências. Teto de 1 a cada 7 minutos e ${ADMAX} por sessão, pular depois de ${ADSKIP} s.</p>
  <button class="chip" data-act="adOn" aria-pressed="${L.ads.on}">Anúncios de teste ${L.ads.on?"ligados":"desligados"}</button></details>
 <details class="card"><summary><b>Extrato de moedas</b></summary>${L.log.slice(0,15).map(x=>`<div class="kv small"><span>${esc(x[2])}</span><b>${x[1]>0?"+":""}${x[1]}</b></div>`).join("")||`<p class="small muted">Nada ainda.</p>`}</details>`};
/* ---- prévia de um item ---- */
V.ljVer=function(){const it=ljItem(lj.ver),L=ljLoad();if(!it)return V.loja();const own=ljOwn(it.id),on=L.eq[it.k]===it.id,v=vitrine(),isV=v&&v.id===it.id,best=typeof squad==="function"&&S&&S.slots?squad(S).sort((a,b)=>b.ovr-a.ovr)[0]:null;
  let pv="";if(it.k==="mold"&&best)pv=`<div class="ljPv">${fig(best,{cls:"cz-"+it.id})}</div>`;
  if(it.k==="com")pv=`<button class="btn alt" data-act="ljFesta" data-v="${it.id}">Ver a festa</button>`;
  if(it.k==="nar")pv=`<button class="btn alt" data-act="ljNar" data-v="${it.id}">Ouvir o narrador</button>`;
  if(it.mk&&own)pv=`<button class="btn alt" data-act="mkOpen">Montar a camisa</button>`;
  if(it.mk&&!own)pv=`<p class="small muted">Você escolhe o modelo e as duas cores. Depois de comprar, muda quando quiser, de graça.</p>`;
  if(it.k==="som")pv=`<button class="btn alt" data-act="somOuvir" data-v="${it.id}">Ouvir</button>`;
  const LS=lj.list&&lj.list.includes(it.id)?lj.list:[it.id],ix=LS.indexOf(it.id),car=S&&S.car,dono=car&&typeof isOwner==="function"&&isOwner(car);
  if(NOEQ.has(it.k))pv=own?(dono?`<button class="btn alt" data-act="escUse" data-v="${it.id}">Usar no meu clube agora</button>`:`<p class="small muted">Já é seu. Aparece em Personalizar o clube quando você for dono de um clube na Carreira.</p>`):`<p class="small muted">Prévia com as cores do seu clube.</p>`;
  return `<div class="top"><h2>${esc(LJK[it.k])}</h2><button class="back" data-act="ljBackL">Voltar</button></div>
 ${lj.msg?`<p class="small planst fb">${esc(lj.msg)}</p>`:""}
 ${LS.length>1?`<div class="ljNav"><button class="chip" data-act="ljNav" data-v="-1" aria-label="anterior">‹</button><small class="muted">${ix+1} de ${LS.length} · deslize pro lado</small><button class="chip" data-act="ljNav" data-v="1" aria-label="próximo">›</button></div>`:""}
 <div class="card ljVer" id="ljVerC" style="--rc:${ljRar(it)[1]}"><div class="ljVerI">${itImg(it,"lg")}</div><div class="vitrT"><h2 style="margin:0">${esc(it.n)}</h2>${rarB(it)}</div>
  <p class="small" style="margin:6px 0 10px">${LJD[it.k]||""}</p>${pv}
  <div style="margin-top:10px">${own&&NOEQ.has(it.k)?"":own?`<button class="btn" data-act="ljEq" data-v="${it.id}" ${on?"disabled":""}>${on?"Usando":"Usar"}</button>`:it.pass?`<button class="btn alt" data-act="psOpen">Ver no Patrocínio da temporada</button>`:it.ev?`<p class="small muted">Só sai em evento da semana.</p>`:it.prem?`<button class="btn" data-act="pay" data-v="prem">Vem com o Premium</button>`:`<button class="btn" data-act="${isV?"ljBuyV":"ljBuy"}" data-v="${it.id}" ${L.mo<(isV?vtPreco(it):it.p)?"disabled":""}>Comprar por ${isV?vtPreco(it):it.p} moedas</button>`}</div></div>`};
/* ---- Passe ---- */
function psR(R){if(!R)return "";if(R.mo)return `<span class="psMo">${ART15.has("loja-pecas")?spr("loja-pecas",0,4,4,"pkI sm"):""}+${R.mo}</span>`;const it=ljItem(R.it);return it?itImg(it):""}
V.passe=function(){const P=psSt(),nv=psNivel(),L=ljLoad();
  return `<div class="top"><h2>Patrocínio da temporada</h2><button class="back" data-act="ljBackL">Voltar</button></div>
 ${lj.msg?`<p class="small planst fb">${esc(lj.msg)}</p>`:""}
 <div class="card psTop">${ART15.has("passe")?`<span class="psB big" style="background-image:url(${A15("passe")})"></span>`:cenaH(10)}
  <p style="margin:8px 0 4px"><b>Nível ${nv} de ${PSN}</b> · ${nv>=PSN?"nível máximo":(P.xp%PSXP)+" de "+PSXP+" pro próximo"} · ${pl(psFim(),"dia","dias")} pra acabar</p><div class="prog"><i style="width:${(P.xp%PSXP)/PSXP*100}%"></i></div>
  <p class="small muted" style="margin:8px 0">Toda partida dá 10 pontos, e a vitória mais 10. Vale em qualquer modo: Copa, Temporada, Carreira, duelo, desafio e liga.</p>
  ${P.prem?`<p class="small"><b>Trilha Premium liberada.</b></p>`:`<button class="btn" data-act="pay" data-v="passe">Liberar a trilha Premium · ${LJBRL.passe} (teste, sem cobrança)</button><p class="small muted" style="margin:6px 0 0">Camisas lendárias exclusivas, molduras, bolas e mosaicos. Pega também o que você já alcançou.</p>`}</div>
 <div class="card"><div class="psH"><span></span><b>Grátis</b><b>Premium</b></div>${Array.from({length:PSN},(_,i)=>{const ok=i<nv,gf=P.f.includes(i),gp=P.p.includes(i);
  return `<div class="psL${ok?" ok":""}"><span class="psN">${i+1}</span><div class="psR">${psR(PSFREE[i])}${ok&&!gf?`<button class="chip" data-act="psPega" data-v="f${i}">Pegar</button>`:gf?`<small class="muted">Pego</small>`:""}</div>
  <div class="psR prem">${psR(PSPREM[i])}${ok&&P.prem&&!gp?`<button class="chip" data-act="psPega" data-v="p${i}">Pegar</button>`:gp?`<small class="muted">Pego</small>`:!P.prem?`<small class="muted">Premium</small>`:""}</div></div>`}).join("")}</div>`};
/* ---- Vestiário ---- */
const baseShirt={};
function shirtBase(b,c){const k=b+c.join("");if(baseShirt[k])return baseShirt[k];if(!ART15.has("camisas-base")||typeof document==="undefined"||!document.createElement)return null;
  baseShirt[k]="";const sh=b>=12?"camisas-base2":"camisas-base",bi=b%12;if(b>=12&&!ART15.has(sh)){baseShirt[k]=undefined;return null}const im=new Image();im.onload=()=>{try{const cw=im.width/4,ch=im.height/3,cv=document.createElement("canvas");cv.width=cw;cv.height=ch;const x=cv.getContext("2d");x.drawImage(im,(bi%4)*cw,Math.floor(bi/4)*ch,cw,ch,0,0,cw,ch);
   const d=x.getImageData(0,0,cw,ch),p=d.data,h=s=>[1,3,5].map(i=>parseInt(s.slice(i,i+2),16)),c1=h(c[0]),c2=h(c[1]||c[0]);
   for(let i=0;i<p.length;i+=4){if(!p[i+3])continue;const l=(p[i]+p[i+1]+p[i+2])/765,t=Math.max(0,Math.min(1,(l-.76)/.1)),f=Math.min(1.08,l/(.78+.17*t));for(let j=0;j<3;j++)p[i+j]=Math.min(255,(c2[j]*(1-t)+c1[j]*t)*f)}
   x.putImageData(d,0,0);baseShirt[k]=cv.toDataURL("image/webp",.85);if(scr==="vest"||scr==="monte"||scr==="loja"||scr==="ljVer")render()}catch(e){logE(e)}};im.src=A15(sh);return null}
function shirtImg(b,c,g){const u=shirtBase(b,c);return u?`<span class="itI itI-${g||"sm"} itShirt" style="background-image:url(${u});background-size:100% 100%"></span>`:`<span class="itI itI-${g||"sm"} itOld"><span class="sw mkSw" style="--c1:${c[0]};--c2:${c[1]}"><i>${b+1}</i></span></span>`}
function lendImg(e){const u=shirtBase(e.b,e.c);return u?`<span class="itI itI-sm itShirt" style="background-image:url(${u});background-size:100% 100%"></span>`:`<span class="itI itI-sm itOld"><span class="sw" style="background:linear-gradient(90deg,${e.c[0]} 50%,${e.c[1]} 50%)"></span></span>`}
function quadro(inner,r,plaq){const fr=ART15.has("quadros");return `<div class="qd qd${r}">${fr?spr("quadros",r,4,3,"qdF"):""}<div class="qdI">${inner}</div>${plaq?`<div class="qdP"><span>${plaq}</span></div>`:""}</div>`}
V.vest=function(){const L=ljLoad(),V2=(L.vest||[]).slice().reverse(),K=LJC.filter(x=>x.k==="kit"&&ljOwn(x.id)).sort((a,b)=>(b.r||0)-(a.r||0));
  /* sketch 94: a parede tem 3 luminárias; cada quadro fica embaixo de uma, e as vagas vazias aparecem como molduras apagadas */
  const sl=h=>`<div class="vSl">${h}</div>`,vaga=t=>sl(`<div class="qd qdV"><div class="qdI"><span>${t}</span></div></div>`),fill=(n,t)=>{const r=n%3?3-n%3:(n?0:3);return Array.from({length:r},()=>vaga(t)).join("")};
  /* sketch 95: tocar num quadro abre ele grande (com setas pra passar pros outros) */
  const Z=V2.map(e=>({h:()=>quadro(lendImg(e),3,esc(e.t.replace(/^Campeão (da |do )?/,""))+" · "+e.y),t:e.t+" · "+e.y,s:"Camisa lendária"})).concat(K.map(it=>({h:()=>quadro(itImg(it,"lg"),it.r||0,esc(it.n)),t:it.n,s:"Coleção · "+RAR[it.r||0][0]})));
  const zb=(i,h)=>`<button class="vSl" data-act="vZoom" data-v="${i}" aria-label="Ver grande">${h}</button>`;
  const lend=V2.map((e,i)=>zb(i,quadro(lendImg(e),3,esc(e.t.replace(/^Campeão (da |do )?/,""))+" · "+e.y))).join("")+fill(V2.length,"Título"),
   col=K.map((it,i)=>zb(V2.length+i,quadro(itImg(it),it.r||0,esc(it.n)))).join("")+fill(K.length,"Camisa");
  if(VZ!=null&&!Z[VZ])VZ=null;
  const zoom=VZ==null?"":`<div class="vZ" role="dialog" aria-label="Camisa em destaque"><button class="vZbg" data-act="vZx" aria-label="Fechar"></button>
   <div class="vZc"><div class="vZq">${Z[VZ].h()}</div><p class="vZs">${esc(Z[VZ].s)}</p>
   <div class="vZn">${Z.length>1?`<button class="chip" data-act="vZn" data-v="-1" >Anterior</button>`:""}<span>${VZ+1} de ${Z.length}</span>${Z.length>1?`<button class="chip" data-act="vZn" data-v="1" >Próxima</button>`:""}</div>
   <button class="btn alt" data-act="vZx">Fechar</button></div></div>`;
  return `<div class="top"><h2>Vestiário</h2><button class="back" data-act="ljBackL">Voltar</button></div>
 <p class="small vestX">Camisas que você compra ou ganha ficam penduradas aqui. Ganhe um título e a camisa daquela temporada vira quadro lendário, com placa.</p>
 <div class="vestW"${ART15.has("vestiario")?` style="background-image:url(${A15("vestiario")})"`:""}>
  <h3 class="vestH">Camisas lendárias${V2.length?" · "+V2.length:""}</h3><div class="vestG">${lend}</div>
  <h3 class="vestH">Coleção${K.length?" · "+K.length:""}${K.length>3?" <small>deslize</small>":""}</h3><div class="vestG">${col}</div>
 </div><button class="btn alt" data-act="ljBackL" style="margin-top:12px">Ir pra loja</button>${zoom}`};
let VZ=null;
{const _cz=clubAct;clubAct=function(a,v,b){
  if(a==="vZoom"){VZ=+v;render();return true}
  if(a==="vZx"){VZ=null;render();return true}
  if(a==="vZn"){const n=(ljLoad().vest||[]).length+LJC.filter(x=>x.k==="kit"&&ljOwn(x.id)).length;if(n)VZ=((VZ||0)+(+v)+n)%n;render();return true}
  if(a==="vestOpen"||a==="ljBackL")VZ=null;
  return _cz(a,v,b)}}
if(typeof document!=="undefined"&&document.addEventListener)document.addEventListener("keydown",e=>{if(scr!=="vest"||VZ==null)return;if(e.key==="Escape")clubAct("vZx","",{dataset:{}});if(e.key==="ArrowRight"||e.key==="ArrowLeft")clubAct("vZn",e.key==="ArrowRight"?"1":"-1",{dataset:{}})});
/* sketch 95: o kit diz em texto o que ele troca (antes só as 4 miniaturas, e a bola parecia moldura) */
const KTQN={kit:"camisa",esc:"anel do escudo",com:"festa do gol",mold:"moldura dos cards",bola:"bola"};
function kitQ(K){const L=K.it.map(id=>{const t=ljItem(id);return t?KTQN[t.k]||t.k:""}).filter(Boolean);return "Troca: "+(L.length>1?L.slice(0,-1).join(", ")+" e "+L[L.length-1]:L[0]||"")+"."}
/* ---- arte da Leva 15 nos cards e no escudo: moldura e anel desenhados por cima ---- */
/* sketch 95 (revisão de 25/nov): as 12 molduras atuais têm abertura de 61% a 79% da largura e cobriam atributos, nome e idade.
   Até chegar a Leva 21 (bordas finas, abertura >= 88%), a moldura só aparece na borda: o miolo do card fica sempre livre.
   Quando uma moldura nova estiver no lugar, ponha o índice dela em MOLDOK e ela volta a aparecer inteira. */
const MOLDOK=new Set([]);
/* Leva 21 (25/nov): folha nova img/l21/molduras2.webp, 4x2, células 3:4, abertura de 94% a 95%. Índice antigo da folha l15 -> célula nova. */
const MOLD2={1:0,3:1,4:2,5:3,7:4,10:5,11:6},M2URL="img/l21/molduras2.webp",m2Pos=j=>artPos(j,4,2);
(function(){if(typeof document==="undefined"||!document.createElement||!document.head)return;let c="";
  if(ART15.has("molduras"))LJC.filter(x=>x.k==="mold"&&x.i!=null).forEach(x=>{const j=MOLD2[x.i];if(j!=null){c+=`.fig.cz-${x.id}::after{content:""!important;position:absolute;inset:-4.5% -5.5%;background:url(${M2URL}) ${m2Pos(j)}/400% 200% no-repeat;pointer-events:none;z-index:4}.swM.cz-${x.id}{background:url(${M2URL}) ${m2Pos(j)}/400% 200% no-repeat;box-shadow:none}`;return}c+=`.fig.cz-${x.id}::after{content:""!important;position:absolute;inset:-12px;background:url(${A15("molduras")}) ${artPos(x.i,4,3)}/400% 300% no-repeat;pointer-events:none;z-index:4}${MOLDOK.has(x.i)?"":`.fig.cz-${x.id}::after{-webkit-mask:linear-gradient(#000 0 0),linear-gradient(#000 0 0) center/calc(100% - 24px - 7%) calc(100% - 24px - 6%) no-repeat;-webkit-mask-composite:xor;mask:linear-gradient(#000 0 0) exclude,linear-gradient(#000 0 0) center/calc(100% - 24px - 7%) calc(100% - 24px - 6%) no-repeat}`}.swM.cz-${x.id}{background:url(${A15("molduras")}) ${artPos(x.i,4,3)}/400% 300% no-repeat;box-shadow:none}`});
  if(ART15.has("aneis"))LJC.filter(x=>x.k==="esc"&&x.i!=null).forEach(x=>{c+=`.ezR.ez-${x.id}{margin:calc(var(--ezs,28px)*.27)}.ezR.ez-${x.id}::after{border:0;box-shadow:none;border-radius:0;inset:calc(var(--ezs,28px)*-.27);background:url(${A15("aneis")}) ${artPos(x.i,4,4)}/400% 400% no-repeat}`});
  const st=document.createElement("style");st.textContent=c;document.head.appendChild(st)})();
/* deslizar pro lado na prévia passa pro próximo item */
if(typeof document!=="undefined"&&document.addEventListener){let tx=null,ty=0;
  document.addEventListener("touchstart",e=>{if(scr!=="ljVer"||!e.touches||e.touches.length!==1){tx=null;return}tx=e.touches[0].clientX;ty=e.touches[0].clientY},{passive:true});
  document.addEventListener("touchend",e=>{if(tx==null||scr!=="ljVer")return;const t=e.changedTouches&&e.changedTouches[0];if(!t)return;const dx=t.clientX-tx,dy=t.clientY-ty;tx=null;
    if(Math.abs(dx)>50&&Math.abs(dx)>Math.abs(dy)*1.5)clubAct("ljNav",dx<0?"1":"-1",{dataset:{}})},{passive:true});
  document.addEventListener("keydown",e=>{if(scr==="ljVer"&&(e.key==="ArrowRight"||e.key==="ArrowLeft"))clubAct("ljNav",e.key==="ArrowRight"?"1":"-1",{dataset:{}})})}
/* ---- Monte sua camisa ---- */
const mkS={b:0,c:null,t:0};
V.monte=function(){if(!mkS.c){const m=mkGet();mkS.b=m.b;mkS.c=m.c.slice()}const n=MKN();
  return `<div class="top"><h2>Monte sua camisa</h2><button class="back" data-act="ljBackL">Voltar</button></div>
 <div class="card ljVer" style="--rc:var(--yellow)"><div class="ljVerI">${shirtImg(mkS.b,mkS.c,"lg")}</div>
  <p class="small muted" style="margin:0">Modelo ${mkS.b+1} de ${n}</p></div>
 <div class="card"><h3>Modelo</h3><div class="mkG">${Array.from({length:n},(_,i)=>`<button class="mkM${i===mkS.b?" on":""}" data-act="mkB" data-v="${i}">${shirtImg(i,mkS.c)}</button>`).join("")}</div></div>
 <div class="card"><div class="ljTabs"><button class="chip" data-act="mkT" data-v="0" aria-pressed="${mkS.t===0}">Cor principal</button><button class="chip" data-act="mkT" data-v="1" aria-pressed="${mkS.t===1}">Cor dos detalhes</button></div>
  <div class="mkC">${MKCOR.map(c=>`<button class="mkK${mkS.c[mkS.t]===c?" on":""}" data-act="mkK" data-v="${c}" style="background:${c}" aria-label="cor ${c}"></button>`).join("")}</div></div>
 <button class="btn" data-act="mkOk">Salvar e usar</button>`};
/* ---- narração do gol ---- */
const NARN=6;
if(typeof SOMSZ!=="undefined")Object.assign(SOMSZ,{"nar-radio":143502,"nar-tv":139278,"nar-zoe":140814});
function narPlay(id){if(!sndOn||typeof Audio==="undefined")return;try{const a=new Audio(sndSrc("nar/"+id+"-"+R(0,NARN-1)+".mp3"));a.volume=1;const pr=a.play();if(pr&&pr.catch)pr.catch(()=>{})}catch(e){logE(e)}}
{const _g=sfxGolMus;sfxGolMus=function(e){const r=_g.apply(this,arguments);const n=NARON&&ljEq("nar");if(n&&sxOn(n.id))setTimeout(()=>narPlay(n.id),350);return r}}
/* ---- vitrine de graça: adversário no duelo e na liga mostra camisa e anel ---- */
{const _tc=teamCode;teamCode=function(o){if(o&&!o.cs){const L=ljLoad();o=Object.assign({},o,{cs:{kit:L.eq.kit||"",esc:L.eq.esc||""}})}return _tc(o)}}
const botCs=n=>{let h=0;for(const ch of String(n))h=(h*31+ch.charCodeAt(0))>>>0;const K=LJC.filter(x=>x.k==="kit"&&(x.r||0)>=2),E=LJC.filter(x=>x.k==="esc"&&(x.r||0)>=1);return {kit:K[h%K.length].id,esc:E[(h>>5)%E.length].id}};
function csH(cs){if(!cs)return "";const k=ljItem(cs.kit),e=ljItem(cs.esc);return (k||e)?`<span class="csV">${k?itImg(k):""}<small>${k?"Camisa: "+esc(k.n):""}${k&&e?"<br>":""}${e?"Anel: "+esc(e.n):""}</small></span>`:""}
{const _dt=dlTeamCard;dlTeamCard=function(o,lb){const h=_dt.apply(this,arguments),cs=o.cs||(o.src==="bot"?botCs(o.n):null);return cs?h.replace(/<\/div><\/div>$/,csH(cs)+"</div></div>"):h}}
/* ---- tela inicial: novidade uma vez só; online em cartões de modo ---- */
const NOVV="82",NOVK="prancheta-novo";
function novH(){let s="";try{s=localStorage.getItem(NOVK)||""}catch(e){logE(e)}if(s===NOVV)return "";
  return `<div class="card novo nv1"><b>Novo nesta versão</b><ul class="small" style="margin:6px 0 8px;padding-left:18px"><li>Loja nova com mais de 180 camisas, raridades, vitrine da semana e kits.</li><li>Escudo novo: 32 formas, 16 desenhos de fundo e 80 símbolos novos.</li><li>Monte sua camisa com 24 modelos.</li><li>Na prévia de um item, deslize pro lado pra ver o próximo.</li></ul><button class="chip" data-act="novOk">Entendi</button></div>`}
const modeC=(act,i,t,s)=>`<button class="mode mS" data-act="${act}"><i class="banI" style="background-image:url(${ART.cena});background-position:${artPos(i,4,3)}"></i><b>${t}</b><span>${s}</span></button>`;
onlineH=function(){const d=dlLoad(),T=dlTab(d),w=T.reduce((a,t)=>a+t.w,0),n=T.reduce((a,t)=>a+t.n,0),L=ljLoad(),me=diaOf(ljDay()),nv=psNivel(),OL=typeof olLoad==="function"?olLoad():null;
  return `<h3 class="sec">Online e desafios</h3><div class="modes art">
 ${modeC("dlOpen",8,"Duelo com amigos",n?pl(n,"duelo","duelos")+", "+pl(w,"vitória","vitórias")+".":"Mande o seu time num código e jogue contra o dos amigos.")}
 ${modeC("diaOpen",9,"Desafio diário",me?"Hoje: "+me.gf+" x "+me.ga+". Sequência de "+pl(diaStreak(),"dia","dias")+".":"A mesma partida pra todo mundo hoje.")}
 ${modeC("olOpen",11,"Liga de amigos",OL&&OL.club?"Seu clube: "+esc(OL.club.n)+".":"Clube online com elenco e caixa próprios.")}
 ${modeC("ljOpen",7,"Loja",L.mo+" moedas"+(ljPackOk()?" · pacote do dia esperando":"")+".")}
 ${modeC("psOpen",10,"Patrocínio da temporada","Nível "+nv+" de "+PSN+". "+pl(psFim(),"dia","dias")+" pra acabar.")}
 ${modeC("vestOpen",0,"Vestiário",(L.vest||[]).length?pl(L.vest.length,"camisa lendária","camisas lendárias")+" na parede.":"Ganhe um título e a camisa vira quadro na parede.")}</div>
 <div class="row" style="margin-top:10px"><button class="chip" data-act="nmOpen">Editor de nomes</button>${typeof tutSt==="function"&&(()=>{const t=tutSt();return t.off||Object.keys(t.d).length>=TUT.length})()?`<button class="chip" data-act="tutOn">Ver as dicas do começo de novo</button>`:""}</div>`};
/* ---- cliques ---- */
{const _ca=clubAct;clubAct=function(a,v,b){
  if(a==="ljVer"){const it=ljItem(v);if(scr==="loja"){lj.sy=typeof window!=="undefined"?window.scrollY:0;lj.list=it?ljVis(it.k).map(x=>x.id):[]}else if(!lj.list||!lj.list.includes(v))lj.list=it?ljShop(it.k).map(x=>x.id):[];
    if(scr!=="loja"&&scr!=="ljVer")lj.vb=scr;else if(scr==="loja")lj.vb="";lj.ver=v;lj.msg="";go("ljVer");return true}
  if(a==="ljNav"){const L=lj.list||[],i=L.indexOf(lj.ver);if(L.length>1){lj.ver=L[(i+(+v)+L.length)%L.length];lj.msg="";render()}return true}
  if(a==="ljFil"){lj.f=v;render();return true}
  if(a==="ljRar"){lj.r=+v;render();return true}
  if(a==="aceBuy"){const it=ACE.find(x=>x.id===v);lj.msg=aceBuy(v)||(it?it.n+" usado. ":"")+(v==="ace-obra"?"A próxima melhoria de estrutura sai pela metade.":"O dinheiro já está no caixa.");render();return true}
  if(a==="ljTab"){lj.r=-1}
  if(a==="escUse"){const it=ljItem(v),car=S&&S.car;if(it&&car&&isOwner(car)&&ljOwn(v)){const z=czCur(car),keep=car.cz&&car.cz.nn;if(it.k==="escf")z.f=it.i;else if(it.k==="escs")z.sy=it.id.slice(5);else z.pt=it.i;car.cz={f:z.f,sy:z.sy,pt:z.pt,c:z.c.slice()};if(keep)car.cz.nn=keep;custApply(car);save();lj.msg="Escudo do "+car.me+" atualizado."}render();return true}
  if(a==="czSet"&&b&&b.dataset&&((b.dataset.k==="f"&&+v>8&&!ljOwn("escf-"+v))||(b.dataset.k==="pt"&&+v>3&&!ljOwn("escp-"+v))||(b.dataset.k==="sy"&&+String(v).split("-")[0]>2&&!ljOwn("escs-"+v)))){const id=(b.dataset.k==="f"?"escf-":b.dataset.k==="sy"?"escs-":"escp-")+v;lj.list=ljShop(ljItem(id).k).map(x=>x.id);lj.vb=scr;lj.ver=id;lj.msg="";go("ljVer");return true}
  if(a==="ljBackL"){lj.msg="";const f=lj.from;lj.from="";
    if(scr==="ljVer"&&lj.vb){const bk=lj.vb;lj.vb="";go(bk);return true}
    if(scr==="ljVer"){go("loja");const y=lj.sy||0;if(typeof window!=="undefined")setTimeout(()=>window.scrollTo(0,y),0);return true}
    go(f?f:"loja");return true}
  if(a==="ljBuyV"){lj.msg=ljBuyV(v)||"Comprado: "+ljItem(v).n+". Já está em uso.";render();return true}
  if(a==="ljKit"){const K=KITS.find(x=>x.id===v);lj.msg=ljBuyKit(v)||K.n+" na coleção e em uso.";render();return true}
  if(a==="ljMoedas"){const e=typeof document!=="undefined"&&document.getElementById&&document.getElementById("ljMo");if(e&&e.scrollIntoView)e.scrollIntoView({behavior:"smooth"});return true}
  if(a==="ljFesta"){const it=ljItem(v);if(it){if(it.txt&&typeof comBanner==="function")comBanner(it.txt);if(typeof confete==="function"){const f=ljEq("com"),L=ljLoad(),o=L.eq.com;L.eq.com=v;try{confete(70,it.c)}finally{if(o)L.eq.com=o;else delete L.eq.com}}}return true}
  if(a==="ljNar"){narPlay(v);return true}
  if(a==="psOpen"){lj.msg="";if(scr!=="loja"&&scr!=="ljVer")lj.from=scr;go("passe");return true}
  if(a==="vestOpen"){if(scr!=="loja"&&scr!=="ljVer")lj.from=scr;go("vest");return true}
  if(a==="psPega"){lj.msg=psPega(v[0],+v.slice(1))||"Prêmio na coleção.";render();return true}
  if(a==="mkOpen"){mkS.c=null;go("monte");return true}
  if(a==="mkB"){mkS.b=+v;render();return true}
  if(a==="mkT"){mkS.t=+v;render();return true}
  if(a==="mkK"){mkS.c[mkS.t]=v;render();return true}
  if(a==="mkOk"){if(!ljOwn("k-meu")){lj.msg="Compre a Minha camisa primeiro.";go("loja");return true}mkSet(mkS.b,mkS.c);const L=ljLoad();L.eq.kit="k-meu";ljSave();lj.msg="Sua camisa está em uso.";mkS.c=null;go("loja");return true}
  if(a==="novOk"){try{localStorage.setItem(NOVK,NOVV)}catch(e){logE(e)}render();return true}
  const r=_ca(a,v,b);
  if((a==="ljBuy"||a==="ljEq"||a==="ljBuyV")&&v&&/^nar-/.test(v)){const it=ljEq("nar");if(it&&it.id===v&&!sxOn(v))sxGet(v)}
  if(a==="ljBuy"&&v==="k-meu"&&ljOwn("k-meu")){mkS.c=null;go("monte");return r}
  if(a==="ljBuy"&&scr==="ljVer")go("ljVer");
  return r}}
/* ---- bola do jogo no campinho, mosaico antes do jogo em casa, roupa do técnico ---- */
const BOLAC=["#FFFFFF","#8A5A2B","#D4AF37","#E8F21D","#2A1B5C","#FF6A2E","#BFE6F5","#111111","#E5484D","#303C4A","#FFFFFF","#5B2A86","#B3202A","#D8DCE0","#2F80ED","#F28C28"];
function bolaPost(h){const b=ljEq("bola");if(!b||typeof h!=="string"||h.indexOf('class="ball"')<0)return h;
  const st=ART15.has("bolas")?`background-image:url(${A15("bolas")});background-size:400% 400%;background-position:${artPos(b.i,4,4)};width:14px;height:14px;border:0`:`background:${BOLAC[b.i||0]}`;
  return h.replace(/class="ball"( style="([^"]*)")?/g,(m,a,st0)=>`class="ball bk" style="${(st0||"")};${st}"`)}
function mosH(){const m=ljEq("mos");if(!m)return "";return ART15.has("mosaicos")?`<div class="banr banS mosB"><i class="banI" style="background-image:url(${A15("mosaicos")});background-size:400% 300%;background-position:${artPos(m.i,4,3)}"></i><b>Mosaico da torcida</b><small>${esc(m.n)}</small></div>`:`<p class="small planst">A torcida levanta o mosaico <b>${esc(m.n)}</b>.</p>`}
["ljVer","passe","vest","loja","monte"].forEach(k=>{const f=V[k];V[k]=function(){return artPost(f.apply(this,arguments))}});
Object.keys(V).forEach(k=>{const f=V[k];if(typeof f!=="function")return;V[k]=function(){let h=f.apply(this,arguments);try{h=bolaPost(h);if(k==="pre"&&S&&S.car&&S.season&&isHome(S,seasonEvent(S.season,S))!==false)h=h.replace(/(<div class="card)/,mosH()+"$1")}catch(e){logE(e)}return h}});
if(typeof scr!=="undefined"&&scr==="home")try{render()}catch(e){logE(e)}
/* sketch 84: avisos flutuantes (canto da torcida, festa, aviso da loja) não ficam por cima da próxima tela */
{const _go=go;go=function(to){if(to!==scr&&(scr==="cfim"||scr==="fim")){try{if(typeof cantoBanOff==="function")cantoBanOff();if(typeof document!=="undefined"&&document.querySelectorAll)document.querySelectorAll(".comB,.ljToast,.cantoB").forEach(e=>e.remove())}catch(e){logE(e)}}return _go.apply(this,arguments)}}

/* sketch 85: sorteio no automático, sempre o melhor do pacote (titular primeiro, depois banco) */
function autoPick(){if(scr!=="draft"||!S||!S.offer)return false;let best=null,bs=-1;S.offer.players.forEach(p=>{const d=dests(S,p);if(!d.length)return;const sc=p.ovr+(d[0][0]==="s"?100:0);if(sc>bs){bs=sc;best=[p,d[0]]}});
  if(!best)return false;S.sel=best[0].id;S.spin=false;place(best[1]);return true}
{const _ca2=clubAct;clubAct=function(a,v,b){
  if(a==="autoP"){autoPick();return true}
  if(a==="autoAll"){let g=0;while(scr==="draft"&&g++<60&&autoPick()){}return true}
  return _ca2(a,v,b)}}
