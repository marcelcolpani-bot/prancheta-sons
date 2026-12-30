/* 339 (30/dez, Marcel: "a conversa com o jogador está horrível"; Silvinho: "só aparece um, conversa e nada muda, o aviso nunca vai embora").
   Causas achadas: o aviso juntava todo mundo e abria só o primeiro; "Ouvir" aparecia com a chance mais alta e nunca resolvia, só baixava
   um nível (insatisfação média: 26% de resolver na 1ª tentativa); depois da conversa a tela caía no elenco, em modo de troca.
   Agora: uma página só de Conversas (aba Time). A conversa tem três momentos (como você abre, o argumento, o acordo) e não tem sorteio:
   o que decide é ler o jogador, falar a verdade e oferecer o que ele quer. Na dúvida ele faz uma contraproposta. Tudo que você promete
   fica na lista, com quanto falta. Números em CV339.CF. Só na Carreira offline (no online não existe insatisfeito). */
var CV339={};
(function(){
 if(typeof M198==="undefined"||typeof clubAct!=="function"||!window.talkApply200)return;
 const CF=CV339.CF={INI:[0,44,32,20],FECHA:70,CONTRA:50,TREGUA:42,PORTA:18,CD:3,CDX:4};
 const SADL=M198.SADL,ok=()=>typeof S!=="undefined"&&S&&S.car&&!S.car.ol&&S.slots,nome=p=>p.short||p.name,cap1=t=>t.charAt(0).toUpperCase()+t.slice(1);
 const tit=p=>S.slots.some(z=>z.p===p),jogos=p=>(p.gp||0)-(p.gp0||0),n9=()=>S.car.played||0;
 const rank=p=>squad(S).slice().sort((a,b)=>b.ovr-a.ovr).indexOf(p)+1;
 const pos=()=>{try{const T=S.season;return [standing(T).findIndex(r=>r.me)+1,T.tab.length]}catch(e){return [0,16]}};
 const capit=()=>{try{return S.cap!=null?squad(S).find(x=>x.id===S.cap):null}catch(e){return null}};
 const pode=CV339.pode=p=>!p.cvD||p.cvD.y!==S.car.year||n9()>=p.cvD.n;
 const motivo=p=>p.sadW||(p.prB?"promessa quebrada":"contrato");
 function quer(p){const w=motivo(p),pf=pfOf(p);if(/quebrada/.test(w))return /minutos|titular/.test(w)&&!tit(p)?"min":/venda/.test(w)?"sair":"valor";
  if(/joga pouco/.test(w))return tit(p)?"valor":"min";if(/proposta|negócio/.test(w))return pf==="M"?"aum":pf==="L"||pf==="V"?"valor":"sair";return "aum"}
 const QT={min:"jogar mais",aum:"ganhar mais",sair:"mudar de clube",valor:"ser valorizado"};
 const pede=p=>Math.min(30,(pfOf(p)==="M"?20:15)+((p.sadL||2)>=3?5:0)+(p.ovr>=85?5:0));
 const rival=p=>{const z=S.slots.filter(z=>z.p&&z.p!==p&&!z.out&&canPlay(p,z.pos)).sort((a,b)=>a.p.ovr-b.p.ovr)[0];return z?z.p:null};
 /* ---------- falas do jogador ---------- */
 const TOM={"Esquentado":"Vou direto ao ponto, professor.","Frio":"Vou ser breve.","Sensível":"Eu nem queria falar disso, mas está pesando.","Vaidoso":"Com todo respeito, olha o que eu entrego.","Líder":"Vim falar com você antes que vire assunto no vestiário.","Chinelinho":"É rapidinho, professor.","Casca grossa":"Não sou de reclamar, você sabe."};
 function abre(p){const w=motivo(p),q=quer(p),g=jogos(p),n=n9(),c=(w.match(/(?:proposta|negócio desfeito com) d?o ?(.*)$/)||[])[1];let t;
  if(/minutos quebrada|titular quebrada/.test(w))t="Você me prometeu espaço e não cumpriu. Como eu acredito na próxima?";
  else if(/venda quebrada/.test(w))t="Você disse que me deixava sair. A janela fechou e eu continuo aqui.";
  else if(/quebrada/.test(w))t="Você me deu sua palavra e ela não valeu.";
  else if(/joga pouco/.test(w))t=tit(p)?"Agora eu voltei a jogar, mas fiquei muito tempo esquecido no banco.":n>=3?`${g?`Joguei ${g} de ${n} jogos`:`Não joguei nenhum dos ${n} jogos`}. Treino igual a todo mundo e vejo do banco.`:"Treino igual a todo mundo e vejo do banco.";
  else if(/proposta|negócio/.test(w))t=(c?`O ${c} veio atrás de mim`:"Veio clube atrás de mim")+" e você segurou."+(q==="sair"?" Essa chance pode não voltar.":q==="aum"?" Lá eu ganharia bem mais.":" Eu soube pelos outros, não por você.");
  else t="Pedi um reajuste e ouvi não. Tem gente aqui que entrega menos e ganha mais.";
  return TOM[perfOf(p)]+" "+t}
 const REV={min:"No fim é simples: eu quero jogar.",aum:"Quero receber pelo que eu entrego.",sair:"Quero um caminho pra sair, na hora certa.",valor:"Quero saber que eu conto pra você."};
 /* ---------- 1. como você abre ---------- */
 const A1={ouvir:{l:"Senta aí. Me conta o que está pegando.",d:"Escutar antes de responder",v:p=>({"Sensível":16,"Vaidoso":12,"Líder":12,"Frio":6,"Casca grossa":4,"Esquentado":9,"Chinelinho":3})[perfOf(p)]},
  razao:{l:"Você tem motivo pra estar chateado.",d:"Admitir, se for verdade",v:p=>justo(p)?14+(perfOf(p)==="Vaidoso"?4:0):-2},
  cobrar:{l:"Aqui ninguém está acima do time.",d:"Cobrar postura",v:p=>({"Chinelinho":16,"Casca grossa":12,"Frio":1,"Líder":-4,"Esquentado":-10,"Vaidoso":-12,"Sensível":-14})[perfOf(p)]}};
 function justo(p){const w=motivo(p);return /quebrada/.test(w)||(/joga pouco/.test(w)&&n9()>0&&jogos(p)/n9()<.4)||(/proposta/.test(w)&&(p.sadL||2)>=2)||(/contrato|aumento/.test(w)&&rank(p)<=6)}
 const R1={ouvir:["Obrigado por ouvir.","Pelo menos você me escuta.","Tá. Então eu falo."],razao:["Que bom que você reconhece.","É isso. Não estou inventando."],razaoN:["Não precisa me agradar, professor."],cobrarS:["Justo. Falou como tem que falar.","Tá certo. Eu entendo cobrança."],cobrarN:["Não vim aqui pra levar bronca.","Se for assim, a conversa vai ser curta."]};
 /* ---------- 2. argumentos: valem se forem verdade ---------- */
 function args(p){const [q,n]=pos(),pf=pfOf(p),t=perfOf(p),rk=rank(p),L=[],w=motivo(p),rv=tit(p)?null:rival(p),c=capit(),id=typeof idolOf==="function"?idolOf(p):0;const V=(o,d)=>o[pf]!=null?o[pf]:o[t]!=null?o[t]:d;
  if(rv)L.push(rv.ovr>p.ovr?{k:"disp",l:`Hoje o ${nome(rv)} está melhor: ${rv.ovr} contra ${p.ovr}. Ganha dele no treino.`,v:({"Casca grossa":15,"Frio":13,"Líder":11,"Esquentado":4,"Chinelinho":3,"Sensível":-4,"Vaidoso":-9})[t],s:"É justo. Vou brigar por isso.",f:"Doeu ouvir isso."}
    :{k:"disp",l:`Preciso ver mais de você no treino antes de tirar o ${nome(rv)}.`,v:t==="Chinelinho"?9:-9,s:"Tá bom. Vou mostrar.",f:`Eu sou melhor que o ${nome(rv)}, e você sabe.`});
  if(/proposta|negócio/.test(w))L.push(tit(p)?{k:"seg",l:"Eu recusei porque sem você esse time perde força.",v:11,s:"Bom saber que foi por isso."}:{k:"seg",l:"Eu recusei porque sem você esse time perde força.",v:-8,f:"Perde força? Eu nem sou titular."});
  if(q&&q<=Math.ceil(n/3))L.push({k:"tab",l:`Olha a tabela: estamos em ${q}º. Quero você nessa briga.`,v:({A:15,V:10,L:10,E:8,M:1})[pf],s:"Brigar em cima é o que eu quero.",f:"Tabela não paga conta."});
  else L.push({k:"tab",l:"Estamos montando um time pra crescer, e você faz parte.",v:({A:-5,V:3,L:12,E:6,M:-2})[pf],s:"Eu quero ajudar nisso.",f:`Crescer? Estamos em ${q||"último"}º.`});
  L.push(rk<=5?{k:"mel",l:"Você é um dos melhores deste elenco, e eu sei disso.",v:t==="Vaidoso"?17:t==="Sensível"?12:8,s:"É bom ouvir isso de você."}:{k:"mel",l:"Você é peça-chave aqui dentro.",v:t==="Sensível"?2:-6,s:"Obrigado, mas eu queria sentir isso.",f:tit(p)?"Peça-chave? Não é o que eu sinto.":"Peça-chave que vê o jogo do banco?"});
  if(id>=1)L.push({k:"ido",l:"A torcida canta o seu nome. Isso aqui é a sua casa.",v:pf==="L"?16:t==="Vaidoso"?14:7,s:"Isso mexe comigo, não vou negar."});
  if(c&&c!==p){const li=perfOf(c)==="Líder",mo=c.moral||0;L.push({k:"cap",l:`O ${nome(c)} me procurou: o grupo quer você bem.`,v:li&&mo>=0?12:mo<-1?-5:5,s:`Se o ${nome(c)} falou, eu respeito.`,f:`O ${nome(c)} está pior do que eu, professor.`})}
  const h=vHash(p.name+S.car.year+n9());const F=L.filter(x=>x.k==="disp"||x.k==="seg"),O=L.filter(x=>!F.includes(x)).sort((a,b)=>(vHash(a.k+h)-vHash(b.k+h)));return F.slice(0,1).concat(O).slice(0,3)}
 /* ---------- 3. o acordo ---------- */
 function ofertas(p){const q=quer(p),pf=pfOf(p),t=perfOf(p),x=pede(p),w9=wage(p),ja=p.raiseY===S.car.year,qb=p.prB?-14:0,rk=rank(p),L=[];
  if(!tit(p))L.push({k:"min",l:"Você vai ser titular em 3 dos próximos 4 jogos.",d:"Promessa: se não cumprir, piora muito",v:({min:36,valor:14,sair:10,aum:4})[q]+qb});
  if(!ja){L.push({k:"aum",x,l:`Aumento de ${x}%.`,d:`Mais ${money(w9*x/100)} por ano e 1 ano de contrato`,v:q==="aum"?36:pf==="M"?26:9});
   if(q==="aum"||pf==="M"){const m=Math.round(x/2);L.push({k:"aum",x:m,l:`Aumento de ${m}%.`,d:`Mais ${money(w9*m/100)} por ano e 1 ano de contrato`,v:q==="aum"?18:12})}}
  if(q!=="min"||/proposta/.test(motivo(p)))if(window.talkCan202(S,p,"venda")||q==="sair")L.push({k:"venda",l:"Na próxima janela, se vier proposta, você sai.",d:"Promessa: se a janela fechar com ele aqui, piora muito",v:({sair:36,min:16,aum:12,valor:2})[q]+qb});
  if(q!=="aum"&&p.ldr!==S.car.year)L.push({k:"papel",l:"Quero você como uma das referências do grupo.",d:"Quem já é referência pode se incomodar",v:rk<=5||p.age>=27?({valor:32,sair:14,min:10})[q]:-4});
  if(q==="valor"&&window.talkCan202(S,p,"cap"))L.push({k:"cap",l:"A braçadeira de capitão é sua.",d:capit()?`O ${nome(capit())} perde a braçadeira`:"Ele vira o capitão",v:36+(t==="Vaidoso"||t==="Líder"?6:0)});
  L.push({k:"nada",l:"Não prometo nada. Trabalha que o seu momento chega.",d:"Sem custo e sem compromisso",v:({"Casca grossa":16,"Frio":12,"Líder":8})[t]||0});
  return L}
 const ACE={min:"Então me dá a camisa que eu respondo em campo.",aum:"Agora sim. Era isso que eu queria ouvir.",venda:"Combinado. Até lá você tem o meu melhor.",papel:"Pode contar comigo. Vou puxar os mais novos.",cap:"Vou honrar essa braçadeira.",nada:"Justo. Vou trabalhar."};
 function aplica(p,o){if(o.k==="nada"||o.k==="aum"){if(o.k==="aum"){const c0=p.ct==null?1:p.ct;p.wf=wage(p)*(1+o.x/100);p.raiseY=S.car.year;p.ct=Math.min(5,c0+1)}p.sad=false;p.sadL=0;p.sadN=0;p.moral=clamp((p.moral||0)+.5,-5,5);return}p.sad=true;window.talkApply200(S,p,o.k)}
 /* ---------- andamento ---------- */
 let CV=null;CV339.st=()=>CV;
 const ach=id=>squad(S).find(x=>x.id===id);
 function comeca(id){const p=ach(id);if(!p||!p.sad||!pode(p))return false;perfOf(p);
  if(!CV||CV.id!==id||CV.y!==S.car.year+":"+n9())CV={id,y:S.car.year+":"+n9(),st:1,m:clamp(CF.INI[p.sadL||2]+(p.moral||0)*2+(pfOf(p)==="L"?8:pfOf(p)==="M"?-4:0)-(p.prB?10:0),5,60),sabe:pKnown(p),L:[{t:abre(p)}]};return true}
 const um=(L,p)=>L[vHash(p.name+CV.L.length)%L.length];
 function anda(d){const m0=CV.m;CV.m=clamp(CV.m+d,0,100);CV.d=d;return m0}
 function fim(p,r,o,ex){CV.st="fim";CV.r=r;p.pk=1;const L0=p.sadL||2;CV.nm=p.name;
  if(r==="ok"){aplica(p,o);if(ex)extra(p,ex);delete p.cvD;CV.tx=({min:"Prometido: titular em 3 dos próximos 4 jogos.",aum:`Aumento de ${o.x}% já vale.`,venda:"Prometido: sair na próxima janela.",papel:"Agora é uma das referências do grupo.",cap:"É o novo capitão.",nada:"Sem promessa e sem custo."})[o.k]+(ex?" "+ex.r:"")}
  else if(r==="tregua"){p.cvD={y:S.car.year,n:n9()+CF.CD};if(L0<=1){p.sad=false;p.sadL=0;p.sadN=0;CV.tx="Passou. Ele não saiu feliz, mas virou a página."}else{p.sadL=L0-1;p.sadN=Math.min(p.sadN||99,SADL[L0-1].n);CV.tx=`A insatisfação caiu pra ${SADL[L0-1].t}. Dá pra voltar ao assunto em ${CF.CD} jogos.`}}
  else{p.cvD={y:S.car.year,n:n9()+CF.CDX};p.moral=clamp((p.moral||0)-.4,-5,5);p.sadN=(p.sadN||0)+2;if(CV.m<CF.PORTA&&L0<3){p.sadL=L0+1;p.sadN=Math.max(p.sadN,SADL[L0+1].n)}
   CV.tx=(p.sadL>L0?`Piorou: a insatisfação agora é ${SADL[p.sadL].t}.`:"Não adiantou.")+` Ele só volta a conversar daqui a ${CF.CDX} jogos.`;if(CV.cob&&perfOf(p)==="Líder"){squad(S).forEach(q=>{q.moral=clamp((q.moral||0)-.2,-5,5)});CV.tx+=" Ele é líder, e o grupo sentiu."}}
  if(typeof save==="function")save()}
 function extra(p,e){if(e.k==="aum"){p.wf=wage(p)*(1+e.x/100);p.raiseY=S.car.year}else if(e.k==="min"&&!p.prM)p.prM={ate:n9()+4,t:0};else p.moral=clamp((p.moral||0)+.3,-5,5)}
 function contra(p,o){const ja=p.raiseY===S.car.year;if(o.k==="aum"&&o.x<pede(p))return {tr:Object.assign({},o,{x:pede(p)}),l:`Fecho nos ${pede(p)}%.`,s:`Fechado, ${pede(p)}%.`};
  if(o.k!=="aum"&&!ja)return {ex:{k:"aum",x:10,r:"Mais 10% de aumento."},l:"Fecho, se vier com 10% de aumento.",s:`Fechado, mais 10% (${money(wage(p)*.1)} por ano).`};
  if(!tit(p)&&o.k!=="min")return {ex:{k:"min",r:"E titular em 3 dos próximos 4 jogos."},l:"Fecho, se eu for titular em 3 dos próximos 4.",s:"Fechado, você vai jogar."};return null}
 function acao(v){const p=ach(CV&&CV.id);if(!p||CV.st==="fim")return;const eu=t=>CV.L.push({eu:1,t}),el=t=>CV.L.push({t});
  if(CV.st===1){const a=A1[v];if(!a)return;const d=a.v(p);eu(a.l);anda(d);CV.cob=v==="cobrar";CV.q=v==="ouvir"||CV.sabe;el(um(v==="ouvir"?R1.ouvir:v==="razao"?(d>0?R1.razao:R1.razaoN):d>0?R1.cobrarS:R1.cobrarN,p)+(v==="ouvir"?" "+REV[quer(p)]:""));CV.st=2;CV.a=args(p);return}
  if(CV.st===2){const a=CV.a[+v];if(!a)return;eu(a.l);anda(a.v);el(a.v>0?a.s||"Entendi.":a.f||a.s||"Isso não me convence.");CV.st=3;return}
  if(CV.st===3){const o=ofertas(p)[+v];if(!o)return;eu(o.l);anda(o.v);
   if(CV.m>=CF.FECHA){el(ACE[o.k]);fim(p,"ok",o);return}
   const c=CV.m>=CF.CONTRA?contra(p,o):null;if(c){CV.o=o;CV.c=c;el("Está perto. "+c.l);CV.st=4;return}
   if(CV.m>=CF.TREGUA){el("Não era o que eu queria. Mas vou respeitar.");fim(p,"tregua");return}
   el(CV.m<CF.PORTA?"Então não temos mais o que conversar.":"Não me convenceu, professor.");fim(p,"nao");return}
  if(CV.st===4){if(v==="sim"){eu(CV.c.s);el(ACE[(CV.c.tr||CV.o).k]);CV.m=Math.max(CV.m,CF.FECHA);fim(p,"ok",CV.c.tr||CV.o,CV.c.ex)}else{eu("Não consigo ir além disso.");el("Tá. Vou engolir, por enquanto.");fim(p,"tregua")}}}
 CV339.comeca=comeca;CV339.acao=acao;CV339.ofertas=ofertas;CV339.args=args;CV339.A1=A1;CV339.zera=()=>{CV=null};CV339.quer=quer;
 /* ---------- página ---------- */
 const lista=()=>squad(S).filter(p=>p.sad).sort((a,b)=>(b.sadL||0)-(a.sadL||0)||b.ovr-a.ovr),espera=()=>lista().filter(pode);CV339.espera=espera;
 const HM=m=>m>=CF.FECHA?["Topa fechar","ok"]:m>=CF.CONTRA?["Quase lá","ok"]:m>=30?["Ouvindo","mm"]:["Fechado","no"];
 function cabeca(p,b){const L=SADL[p.sadL||2];return `<div class="cvH">${fig(p,{tag:"span",sm:true})}<div><h3>${esc(p.name)}</h3><p class="small">${esc(((typeof E339!=="undefined"&&E339.tipo(p))||{}).n||POSN[p.pos[0]])} · ${p.age||25} anos</p>${b?"":`<p class="small muted">${p.sad?`Insatisfação ${L.t}: rende ${String(L.pen*100).replace(".",",")}% menos`:"Resolvido"}</p>`}</div></div>`}
 function fatos(p){const n=n9();return `<div class="cvF"><span>${n?`Jogou <b>${jogos(p)} de ${n}</b>`:"Temporada começando"}</span><span><b>${rank(p)}º</b> melhor do elenco</span><span>Contrato: <b>${p.ct==null?"a definir":pl(p.ct,"ano","anos")}</b></span><span>${pKnown(p)||CV&&CV.st==="fim"?`<b>${esc(perfOf(p))}</b>, ${PFN[pfOf(p)].toLowerCase()}`:`Jeito dele: <b>a conhecer</b>`}</span></div>`}
 function tela(){const p=ach(CV.id);if(!p){CV=null;return listaH()}const h=HM(CV.m),bt=(v,l,d)=>`<button class="cvB" data-act="cvV" data-v="${v}"><b>${esc(l)}</b>${d?`<small>${esc(d)}</small>`:""}</button>`;let op="";
  if(CV.st===1)op=`<div class="lb">Como você começa?</div>${Object.keys(A1).map(k=>bt(k,A1[k].l,A1[k].d)).join("")}`;
  else if(CV.st===2)op=`<div class="lb">O que você diz pra ele?</div>${CV.a.map((a,i)=>bt(i,a.l)).join("")}`;
  else if(CV.st===3)op=`<div class="lb">O que você oferece?</div>${ofertas(p).map((o,i)=>bt(i,o.l,o.d)).join("")}`;
  else if(CV.st===4)op=`<div class="lb">Ele fez uma contraproposta</div>${bt("sim",CV.c.s)}${bt("nao","Não consigo ir além disso.","Baixa a poeira, mas não resolve")}`;
  else{const nx=espera().filter(q=>q.id!==p.id)[0];op=`<div class="cvR ${CV.r}"><b>${CV.r==="ok"?"Resolvido":CV.r==="tregua"?"Trégua":"Não resolveu"}</b><p>${esc(CV.tx)}</p></div>${nx?`<button class="btn" data-act="cvGo" data-id="${nx.id}">Falar com ${esc(nome(nx))}</button>`:""}<button class="btn alt" data-act="cvL">Voltar pra lista</button>`}
  const curto=CV.st!==1&&CV.st!=="fim",fala=curto||CV.st==="fim"?CV.L.slice(-2):CV.L;
  return `<div class="card cv9">${curto?`<h3>${esc(p.name)}</h3>`:cabeca(p)}${CV.st==="fim"?"":fatos(p)}${CV.q&&CV.st!=="fim"?`<p class="cvQ">Ele quer <b>${QT[quer(p)]}</b></p>`:""}
   ${CV.st==="fim"?"":`<div class="cvM"><div class="cvMt"><span>Humor dele</span><b class="${h[1]}">${h[0]}</b></div><div class="cvMb"><i style="width:${CV.m}%" class="${h[1]}"></i><u style="left:${CF.FECHA}%"></u></div><small>Passou do risco, ele fecha com você.</small></div>`}
   <div class="cvC" aria-live="polite">${fala.map(x=>`<div class="cvF1${x.eu?" eu":""}"><small>${x.eu?"Você":esc(nome(p))}</small>${esc(x.t)}</div>`).join("")}</div>${op}${CV.st!=="fim"?`<button class="chip cvS" data-act="cvL">Sair da conversa</button>`:""}</div>`}
 function listaH(){const A=lista(),E=A.filter(pode),D=A.filter(p=>!pode(p)),sq=squad(S),P=[];sq.forEach(p=>{if(p.prM&&!p.sad)P.push([p,`Titular em ${p.prM.t} de 3 prometidos. ${pl(Math.max(0,p.prM.ate-n9()),"jogo restante","jogos restantes")}.`]);if(p.prV&&!p.sad)P.push([p,`Sair na ${p.prV.k.endsWith(":a")?"primeira":"segunda"} janela${p.prV.k.startsWith(String(S.car.year))?"":" do ano que vem"}.`])});
  const li=(p,t,b)=>`<div class="cvI">${fig(p,{tag:"span",sm:true})}<div><b>${esc(p.name)}</b><p class="small">${t}</p>${b||""}</div></div>`;
  return `<div class="card cv9"><h3>Conversas</h3>${E.length?`<p class="small muted">${E.length===1?"Um jogador quer":E.length+" jogadores querem"} falar com você. Enquanto não resolve, ${E.length===1?"ele rende":"eles rendem"} menos.</p>${E.map(p=>li(p,`Motivo: ${esc(motivo(p))}. Rende ${String(SADL[p.sadL||2].pen*100).replace(".",",")}% menos por mais ${pl(p.sadN||0,"jogo","jogos")}.`,`<button class="btn" data-act="cvGo" data-id="${p.id}">Conversar</button>`)).join("")}`:`<p class="small">Ninguém está esperando pra falar com você. Vestiário em paz.</p>`}</div>
   ${D.length?`<div class="card cv9"><h3>Já conversaram</h3>${D.map(p=>li(p,`Insatisfação ${SADL[p.sadL||2].t}. Volta a conversar em ${pl(Math.max(1,p.cvD.n-n9()),"jogo","jogos")}. Passa sozinha em ${pl(p.sadN||0,"jogo","jogos")}${/joga pouco/.test(p.sadW||"")?", ou antes, se ele for titular em 2 seguidos":""}.`)).join("")}</div>`:""}
   ${P.length?`<div class="card cv9"><h3>O que você prometeu</h3>${P.map(x=>li(x[0],x[1])).join("")}</div>`:""}`}
 CV339.tela=()=>CV?tela():listaH();
 if(V.hub){const _h=V.hub;V.hub=function(){const meu=htab==="conv";if(meu&&!ok())htab="elenco";if(!ok())return _h.apply(this,arguments);if(meu)htab="elenco";let h;try{h=_h.apply(this,arguments)}finally{if(meu)htab="conv"}
  try{if(/class="nvSub"/.test(h)&&(meu||["elenco","time","plnj"].includes(htab))){const n=espera().length;h=h.replace(/(<div class="nvSub" role="tablist">[\s\S]*?)(<\/div>)/,`$1<button role="tab" data-act="cvAba" aria-selected="${meu}">Conversas${n?" ("+n+")":""}</button>$2`);if(meu)h=h.replace(/(<button role="tab" data-act="htab" data-v="elenco" aria-selected=")true/,"$1false")}
   if(meu){const a=h.indexOf('<div class="nvSub"'),z=a>=0?h.indexOf("</div>",a)+6:-1,nav=h.lastIndexOf('<nav class="nvNav"');if(z>5&&nav>z){const dk=h.lastIndexOf('<div class="dock">',nav),e=dk>z?dk:nav;h=h.slice(0,z).replace(/<div class="card r217">[\s\S]*?Agora não<\/button><\/div><\/div>/,"")+CV339.tela()+h.slice(nav)}else h=CV339.tela()+h}}catch(e){logE(e)}return h}}
 const topo=()=>{try{window.scrollTo(0,0)}catch(e){}},desce=()=>{try{setTimeout(()=>{const e=document.querySelector(".cvM")||document.querySelector(".cv9");e&&e.scrollIntoView({block:"start",behavior:"smooth"})},60)}catch(e){}};
 {const _c=clubAct;clubAct=function(a,v,b){if(!ok())return _c.apply(this,arguments);
  if(a==="cvAba"||a==="cvL"){if(a==="cvAba"||(CV&&CV.st==="fim"))CV=null;else CV=null;htab="conv";render();topo();return true}
  if(a==="cvGo"||a==="sadGo"||a==="sadOpen"){const id=+b.dataset.id;CV=null;comeca(id);htab="conv";render();topo();return true}
  if(a==="htab"&&v==="conv"){CV=null;const E=espera();if(E.length===1)comeca(E[0].id);htab="conv";sub=null;swp=null;render();topo();return true}
  if(a==="cvV"){acao(v);render();desce();return true}
  return _c.apply(this,arguments)}}
 /* Início: um aviso só, com todo mundo, que some quando não há mais o que conversar */
 {const _n=nvNeeds;nvNeeds=function(X){let L=_n.apply(this,arguments);try{if(ok()&&X===S){L=L.filter(x=>x.sid==null);const E=espera();if(E.length)L.unshift({t:E.length===1?nome(E[0])+" quer conversar":E.length+" jogadores querem conversar",sub:E.slice(0,3).map(nome).join(", ")+(E.length>3?" e mais "+(E.length-3):"")+". Rendem menos até resolver",v:"conv",tone:"r"})}}catch(e){logE(e)}return L}}
 /* ficha: resumo e um botão, no lugar da lista de chances */
 {const _f=fichaH;fichaH=function(p){let h=_f.apply(this,arguments);try{if(!ok()||!p.sad||!squad(S).includes(p))return h;const L=SADL[p.sadL||2];h=h.replace(/<div class="qsC"><h4>Insatisfeito[\s\S]*?<\/p>\s*<\/div>/,()=>`<div class="qsC"><h4>Insatisfeito (${L.t})</h4><p class="small" style="margin:0">Motivo: ${esc(motivo(p))}. Rende ${String(L.pen*100).replace(".",",")}% menos por mais ${pl(p.sadN||0,"jogo","jogos")}.</p>${pode(p)?`<button class="btn" data-act="cvGo" data-id="${p.id}" style="margin-top:10px">Conversar com ele</button>`:`<p class="small muted" style="margin:6px 0 0">Vocês já conversaram. Ele volta a ouvir em ${pl(Math.max(1,p.cvD.n-n9()),"jogo","jogos")}.</p>`}</div>`)}catch(e){logE(e)}return h}}
 try{if(typeof document!=="undefined"&&document.head&&document.createElement){const st=document.createElement("style");st.textContent=`
 .cv9 h3{margin:0 0 4px}.cv9 p{margin:4px 0}.cvH,.cvI{display:flex;gap:12px;align-items:flex-start}.cvH>:first-child,.cvI>:first-child{flex:none;width:76px}.cvH>div,.cvI>div{flex:1;min-width:0}.cvI{padding:12px 0;border-top:1px solid rgba(255,255,255,.08)}.cvI .btn{margin-top:8px}
 .cvF{display:grid;grid-template-columns:1fr 1fr;gap:6px 12px;margin:12px 0;font-size:.875rem;color:#B4C0CB}.cvF b{color:#E9EEF3}.cvQ{padding:8px 12px;border-radius:10px;background:rgba(46,230,196,.1)}
 .cvM{margin:12px 0;scroll-margin-top:12px}.cvM small{color:#9AA7B4;font-size:.8125rem}.cvMt{display:flex;justify-content:space-between;font-size:.9375rem}.cvMb{position:relative;height:10px;border-radius:6px;background:rgba(255,255,255,.1);margin:6px 0}.cvMb i{display:block;height:100%;border-radius:6px;background:#F2C94C;transition:width .45s cubic-bezier(.2,.9,.3,1)}.cvMb i.ok{background:#2EE6C4}.cvMb i.no{background:#FF8A7A}.cvMb u{position:absolute;top:-4px;bottom:-4px;width:3px;background:#fff;border-radius:2px}
 .cvMt b.ok{color:#2EE6C4}.cvMt b.mm{color:#F2C94C}.cvMt b.no{color:#FF8A7A}.cvC{display:flex;flex-direction:column;gap:8px;margin:14px 0}.cvF1{max-width:86%;padding:10px 14px;border-radius:16px 16px 16px 4px;background:rgba(255,255,255,.07);line-height:1.4;scroll-margin-top:90px}.cvF1 small{display:block;font-size:.8125rem;color:#9AA7B4}.cvF1.eu{align-self:flex-end;border-radius:16px 16px 4px 16px;background:rgba(46,230,196,.16)}
 .cvB{display:block;width:100%;text-align:left;margin:8px 0;padding:12px 14px;min-height:48px;border-radius:14px;border:1.5px solid rgba(255,255,255,.16);background:rgba(255,255,255,.04);color:inherit;font:inherit;line-height:1.35}.cvB b{display:block;font-weight:600}.cvB small{display:block;margin-top:2px;font-size:.875rem;color:#9AA7B4}.cvB:active{border-color:#2EE6C4}
 .cvR{padding:12px 14px;border-radius:14px;border:1.5px solid #F2C94C;margin-bottom:10px}.cvR.ok{border-color:#2EE6C4}.cvR.nao{border-color:#FF8A7A}.cv9 .btn{width:100%;margin-top:8px}.cvS{width:100%;min-height:44px;margin-top:10px}`;document.head.appendChild(st)}}catch(e){}
})();
