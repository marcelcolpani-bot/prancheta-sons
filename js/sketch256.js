/* sketch 256 (22/dez, Marcel: "assistir anúncio entra um treino a mais por dia", "os campeões têm que ganhar uns prêmios
   da hora", "consegue abrir uns pacotes novos de jogador?"): como o Seu Clube cresce no online.
   1. Treino do dia: 1 grátis (+3 PT) e mais 1 vendo um anúncio (+3 PT). Fica fora do teto semanal de PT ganhos jogando.
      O teto de força da divisão continua valendo: o anúncio acelera, não passa ninguém do limite.
   2. Pacotes de jogador, só ganhos em campo, nunca vendidos (nem por dinheiro nem por moeda): 3 jogadores à mostra, você
      fica com 1 ou troca tudo por pontos de treino. Pacote Base, Titular e Craque.
   3. Prêmios da semana no ranking por posição, prêmio do mês por faixa, e pacote pro campeão, pro acesso, pras copas e
      pro evento do mês.
   4. Ranking mostra e gasta os pontos de treino do Seu Clube (antes mostrava 0 PT e não deixava treinar).
   5. "Como o time melhora": tudo num lugar só, no Seu Clube.
   Os números moram em M256.CF pra calibrar fácil. */
var M256={};
(function(){
 if(typeof M206==="undefined"||!M206.olGet||typeof V==="undefined"||typeof ptBox!=="function")return;
 const CF={TR:3,MINJ:5,PKMAX:8,
  /* força em relação à média dos titulares, idade, folga de potencial, valor na troca por treino */
  PK:{base:{n:"Pacote Base",d:"3 garotos com muito pra crescer",o:[-6,-2],a:[17,20],p:[8,14],pt:4},
      tit:{n:"Pacote Titular",d:"3 jogadores prontos pra jogar",o:[0,2],a:[21,28],p:[0,3],pt:8},
      cra:{n:"Pacote Craque",d:"3 craques, cada um com uma habilidade especial",o:[4,7],a:[19,25],p:[2,6],pt:14,hab:1}},
  /* semana do ranking: até a posição, moedas, pacote */
  SEM:[[1,150,"cra"],[3,80,"tit"],[8,40,"base"],[99,20,null]]};
 M256.CF=CF;
 const now=()=>typeof olNow==="function"?olNow():Date.now();
 const dayK=t=>new Date(t-3*36e5).toISOString().slice(0,10);
 const isO=X=>{try{return !!(X&&X.car&&X.car.ol)}catch(e){return false}};
 const cap1=s=>s.charAt(0).toUpperCase()+s.slice(1);
 /* roda fn com o Seu Clube carregado em S (no ranking e no Seu Clube o S é outro ou está vazio) */
 function withClub(fn){const g=M206.olGet();if(!g)return null;if(S===g.S)return fn(S);const k=S;S=g.S;try{return fn(S)}finally{S=k}}
 M256.withClub=withClub;
 /* ---------- 1. treino do dia ---------- */
 function trSt(car){const d=dayK(now()),t=car.trd;if(!t||d>t.d)car.trd={d,n:0,a:0};return car.trd}
 function treina(ad){const m=withClub(X=>{const t=trSt(X.car),k=ad?"a":"n";if(t[k]||(ad&&!t.n))return "";t[k]=1;const b=ptBox(X.car);b.n+=CF.TR;save();return "Treino feito: +"+CF.TR+" pontos de treino. Você tem "+b.n+"."})||"";say(m);return m}
 M256.treina=treina;M256.trSt=trSt;
 let MSG="";function say(m){MSG=m||"";if(m&&typeof ljToast==="function")ljToast(m)}
 const prem=()=>{try{return !!ljLoad().prem}catch(e){return false}};
 function trH(car){const t=trSt(car),tx=!t.n?"Grátis, uma vez por dia":!t.a?"Feito hoje. Dá pra fazer mais um":"Os dois treinos de hoje estão feitos. Amanhã tem mais";
  const bt=!t.n?`<button class="chip on" data-act="tr256">Treinar · +${CF.TR} PT</button>`:!t.a?`<button class="chip on" data-act="tr256ad">Mais um treino · +${CF.TR} PT${prem()?" (Premium)":" (anúncio)"}</button>`:`<span class="small muted" style="white-space:nowrap">✓ ${CF.TR*2} PT</span>`;
  return `<div class="tr256"><div><b>Treino do dia</b><small class="muted">${tx}.</small></div>${bt}</div>`}
 /* ---------- 2. pacotes ---------- */
 const packs=car=>(car.pk=Array.isArray(car.pk)?car.pk:[]);
 function give(car,k,why){if(!CF.PK[k])return;const L=packs(car);L.push({id:Date.now().toString(36)+Math.floor(Math.random()*1e6).toString(36),k,why,y:car.year});
  while(L.length>CF.PKMAX){const x=L.shift();ptBox(car).n+=CF.PK[x.k].pt}}
 M256.give=give;
 /* prêmio ganho fora do clube aberto (ranking, evento) espera na fila e entra quando o clube abre */
 function fila(k,why){const x=M206.xLoad();x.pkP=(x.pkP||[]).concat([{k,why}]).slice(-CF.PKMAX);M206.xSave(x)}
 M256.fila=fila;
 function entrega(X){if(!isO(X))return;const x=M206.xLoad();if(!x.pkP||!x.pkP.length)return;x.pkP.forEach(q=>give(X.car,q.k,q.why));x.pkP=[];M206.xSave(x);save()}
 const media=X=>{const L=X.slots.filter(z=>z.p).map(z=>z.p.ovr);return L.length?L.reduce((a,b)=>a+b,0)/L.length:68};
 function abre(X,q){if(q.P)return q.P;const car=X.car,c=CF.PK[q.k],A=Math.round(media(X)),cap=olCap(car)[1],seen=[],used=new Set(squad(X).map(p=>p.name));
  fyS(["ZAG","ZAG","LAT","VOL","MEI","MEI","PON","ATA","ATA","GOL"]).forEach(x=>{if(!seen.includes(x)&&seen.length<3)seen.push(x)});
  q.P=seen.map(ps=>{const lo=A+c.o[0],hi=Math.min(cap,A+c.o[1]);let p=null;
   for(let i=0;i<30;i++){p=carP(car,ps,clamp(R(lo,Math.max(lo,hi)),45,cap),R(c.a[0],c.a[1]),used);if(p.ovr>=lo-1&&p.ovr<=hi+1&&p.ovr<=cap)break}
   p.pot=Math.min(96,p.ovr+R(c.p[0],c.p[1]));p.ct=3;p.log=[[car.year,"chegou no "+c.n]];
   if(c.hab&&!habOf(p).length){const L=HABK.filter(h=>HAB[h].ps.includes(p.pos[0]));if(L.length)p.chx=[pick(L)]}return p});
  save();return q.P}
 M256.abre=abre;
 function fica(id,i){return withClub(X=>{const L=packs(X.car),q=L.find(x=>x.id===id),p=q&&q.P&&q.P[i];if(!p)return "";if(squad(X).length>=SQN)return "Elenco cheio ("+SQN+"). Venda ou dispense alguém e volte: o pacote espera.";
  if(!winTake(X,p))return "Não deu pra encaixar no elenco.";p.pkY=X.car.year;X.car.pk=L.filter(x=>x!==q);save();return p.name+" é do "+X.car.me+"!"})||""}
 function troca(id){return withClub(X=>{const L=packs(X.car),q=L.find(x=>x.id===id);if(!q)return "";const v=CF.PK[q.k].pt;X.car.pk=L.filter(x=>x!==q);ptBox(X.car).n+=v;save();return "Pacote trocado por "+v+" pontos de treino."})||""}
 M256.fica=fica;M256.troca=troca;
 let PKB="home",PKS=null,PKM="";
 function resumo(p){const hb=habOf(p);return `${p.pos.join("/")} · ${p.age} anos${hb.length?" · "+hb.map(k=>HAB[k].n).join(", "):""}`}
 V.pk256=function(){return withClub(X=>{const car=X.car,L=packs(car),q=L[0],top=`<div class="top"><h2>Pacotes</h2><button class="back" data-act="pk256b">Voltar</button></div>${PKM?`<p class="small planst fb">${esc(PKM)}</p>`:""}`;
   if(!q)return top+`<div class="card"><p style="margin:0">Nenhum pacote esperando. Eles vêm do ranking da semana, do título, do acesso, das copas e do evento do mês.</p></div>`;
   const c=CF.PK[q.k];if(!q.P||!q.ab)return top+`<div class="card main pk256 k-${q.k}"><small class="muted">${esc(q.why||"Prêmio")}</small><h3>${c.n}</h3><p class="small">${c.d}. Você vê os três e fica com um.</p><button class="btn" data-act="pk256o" data-v="${q.id}">Abrir</button></div>${L.length>1?`<p class="small muted">Mais ${pl(L.length-1,"pacote","pacotes")} na fila.</p>`:""}`;
   const s=q.P[PKS],full=squad(X).length>=SQN;
   return top+`<div class="card main pk256 k-${q.k}"><small class="muted">${esc(q.why||"Prêmio")}</small><h3>${c.n}: escolha um</h3></div>
   <div class="car plist pk256L">${q.P.map((p,i)=>fig(p,{attr:`data-act="pk256s" data-v="${i}" aria-pressed="${PKS===i}"`})).join("")}</div>
   <div class="card">${s?`<b>${esc(s.name)}, ${s.ovr}</b><p class="small" style="margin:2px 0">${esc(resumo(s))}</p><p class="small muted" style="margin:0 0 8px">${esc(potTxt(car,s)||"")} Salário: ${money(wage(s))} por temporada. Sua média de titulares: ${Math.round(media(X))}. Não pode ser vendido nesta temporada.</p>${full?`<p class="small">Elenco cheio (${SQN}). Venda ou dispense alguém e volte: o pacote espera.</p>`:`<button class="btn" data-act="pk256f" data-v="${q.id}">Ficar com ${esc(s.short||s.name)}</button>`}`:`<p class="small" style="margin:0">Toque num jogador pra ver os detalhes.</p>`}
   <button class="btn alt" data-act="pk256t" data-v="${q.id}" style="margin-top:8px">${PKS==="t"?"Confirmar: trocar":"Não quero nenhum: trocar"} por ${c.pt} pontos de treino</button></div>`})||`<div class="top"><h2>Pacotes</h2><button class="back" data-act="go" data-to="home">Voltar</button></div><div class="card"><p>Funde o Seu Clube no Campeonato online primeiro.</p></div>`};
 function pkH(car){const L=packs(car);if(!L.length)return "";const c=CF.PK[L[0].k];return `<div class="card pkN256 k-${L[0].k}"><div><small class="muted">${esc(L[0].why||"Prêmio")}</small><b>${L.length>1?L.length+" pacotes esperando":c.n+" esperando"}</b></div><button class="chip on" data-act="pk256">Abrir</button></div>`}
 /* quem veio de pacote não vira dinheiro na mesma temporada */
 const preso=(X,id)=>{const p=squad(X).find(q=>q.id===+id);return p&&p.pkY===X.car.year?p:null};
 {const _mb=mkBids;mkBids=function(X){const o=_mb.apply(this,arguments);try{if(isO(X)&&Array.isArray(o))return o.filter(b=>!preso(X,b.id))}catch(e){logE(e)}return o}}
 /* ---------- 3. prêmios: semana, mês, temporada, copas ---------- */
 const semP=pos=>CF.SEM.find(x=>pos<=x[0]);
 /* os bots do ranking jogam como gente: a maioria joga pouco, poucos vão longe */
 rkTabela=function(o,fim){const w=o.wk,el=fim?7:Math.min(7,Math.max(0,(Date.now()-3*36e5-4*864e5)/864e5%7));
  return RKTEC.slice(0,15).map((t,i)=>{const h=hsh(t+"|"+w+"|"+o.f),tot=Math.round(170*Math.pow(((h>>>4)%1000)/1000,1.7));return {n:t,c:RKCLB[h%RKCLB.length],p:Math.round(tot*el/7)}})
   .concat([{n:"Você",c:rkMe(o)&&rkMe(o).o?rkMe(o).o.n:"Seu time",p:o.pts,me:1}]).sort((a,b)=>b.p-a.p||(b.me?1:0)-(a.me?1:0))};
 function fechaSemana(o){const wn=o.wn||0;if(wn<CF.MINJ)return null;const pos=rkTabela(o,1).findIndex(x=>x.me)+1,P=semP(pos),f=RKF[o.f||0],why="Ranking da semana, "+pos+"º na faixa "+f;
  ljAdd(P[1],why);if(P[2])fila(P[2],why);if(pos===1)o.camp=(o.camp||0)+1;return {pos,f,mo:P[1],k:P[2],wk:o.wk}}
 M256.fechaSemana=fechaSemana;
 {const _rc=rkCiclo;rkCiclo=function(o){let P=null;try{if(o.wk!==rkWeek())P=fechaSemana(o)}catch(e){logE(e)}const m=_rc.apply(this,arguments);if(P)o.prz=P;return m}}
 /* fim da temporada e copas do Campeonato online */
 function copas(X){if(!isO(X)||!X.season||!X.season.ko)return;const K=X.season.ko;[["opais","cra","Campeão da Copa do País"],["osup","tit","Campeão da Supercopa"],["otd","tit","Campeão da Taça das Divisões"]].forEach(([k,q,w])=>{if(K[k]&&K[k].won&&!K[k].p256){K[k].p256=1;give(X.car,q,w)}})}
 M256.copas=copas;
 {const _ce=carEnd;carEnd=function(X){try{copas(X)}catch(e){logE(e)}const r=_ce.apply(this,arguments);try{const car=X&&X.car;if(isO(X)&&car.ol.pk256!==car.year){const h=(car.hist||[]).slice(-1)[0];if(h){car.ol.pk256=car.year;
   if(h.pos===1)give(car,"cra","Campeão da "+["1ª","2ª","3ª","4ª"][h.d||0]+" divisão");else if(h.up)give(car,"tit","Acesso, "+h.pos+"º lugar");else if(h.d===0&&h.pos<=3)give(car,"tit",h.pos+"º lugar na 1ª divisão")}}}catch(e){logE(e)}return r}}
 /* ---------- 4 e 5. telas ---------- */
 let PCAR=null;
 {const _pt=ptTeamH;ptTeamH=function(kind){let h=_pt.apply(this,arguments);try{const car=PCAR||(isO(S)?S.car:null);if(car&&(kind==="ol"||kind==="olrk"))h=h.replace('<div class="mkF">',trH(car)+'<div class="mkF">').replace(/Ganha jogando \((\d+) de (\d+) nesta semana\), nunca à venda\./,"Jogando: $1 de $2 PT nesta semana. Treino do dia e pacotes vêm por fora.")}catch(e){logE(e)}return h}}
 function rkPremH(o){const T=rkTabela(o),pos=T.findIndex(x=>x.me)+1,nj=o.wn||0,P=semP(pos),el=(Date.now()-3*36e5-4*864e5)/864e5%7,dd=Math.max(1,Math.ceil(7-el));
  const row=(a,mo,k,on)=>`<li class="${on?"on":""}"><b>${a}</b><span>${k?CF.PK[k].n+" + ":""}${mo} moedas</span></li>`,tx=["1º","2º e 3º","4º a 8º","Do 9º em diante"];
  const me=o.f||0,mes=me>=9?"cra":me>=6?"tit":null;
  return `<div class="card rk256"><div class="row" style="justify-content:space-between;align-items:baseline"><h3 style="margin:0">Prêmios da semana</h3><small class="muted">${dd===1?"fecha hoje à meia-noite":"fecha domingo, em "+dd+" dias"}</small></div>
   <ul>${CF.SEM.map((x,i)=>row(tx[i],x[1],x[2],nj>=CF.MINJ&&x===P)).join("")}</ul>
   <p class="small muted" style="margin:6px 0 0">${nj>=CF.MINJ?"Se fechasse agora, você levaria a linha marcada.":"Jogue pelo menos "+CF.MINJ+" partidas na semana pra ganhar ("+nj+" de "+CF.MINJ+")."} No fim do mês, a sua melhor faixa paga mais: do Ouro III pra cima vem um Pacote Titular, na Elite e na Lenda um Pacote Craque${mes?" (hoje: "+CF.PK[mes].n+")":""}.</p></div>`}
 function fechouH(o){const p=o.prz;if(!p||p.ok)return "";return `<div class="card main fx256"><small class="muted">Semana fechada</small><h3>${p.pos===1?"Campeão da semana!":p.pos+"º lugar na faixa "+esc(p.f)}</h3><p class="small" style="margin:0 0 8px">Você ganhou ${p.k?CF.PK[p.k].n+" e ":""}${p.mo} moedas.</p><button class="chip on" data-act="${p.k?"pk256":"rk256ok"}" data-v="rk">${p.k?"Abrir o pacote":"Entendi"}</button></div>`}
 if(V.rank){const _vr=V.rank;V.rank=function(){let h=_vr.apply(this,arguments);try{withClub(entrega)}catch(e){logE(e)}try{const o=rkLoad();if(!rkMe(o)||rkMe(o).err)return h;
   const cut=M208.cutAt;let i=h.indexOf('<div class="card ptC">');const tr=withClub(X=>{const car=X.car,sq=squad(X);PCAR=car;try{return ptTeamH("olrk",sq.map(p=>({i:p.id,n:p.name,pos:p.pos[0],ovr:p.ovr,hb:habOf(p),fit:fitOf(p),tit:X.slots.some(z=>z.p===p)})),ptBox(car),olCap(car),PTSEL.ol==null?(sq[0]||{}).i:PTSEL.ol,"Vale o teto da sua divisão no Campeonato. Média dos seus titulares: "+Math.round(media(X))+".")+pkH(car)}finally{PCAR=null}});
   if(tr&&i>=0){const h2=cut(h,i);h=h2.slice(0,i)+(MSG?`<p class="small planst fb">${esc(MSG)}</p>`:"")+tr+h2.slice(i)}
   const k=h.indexOf('<div class="card ptC">'),at=k>=0?k:h.indexOf('<div class="card"><h3>Ranking da faixa');if(at>=0)h=h.slice(0,at)+rkPremH(o)+h.slice(at);
   const f=fechouH(o);if(f){const j=h.indexOf('<div class="card');h=h.slice(0,j)+f+h.slice(j)}
   if(o.camp)h=h.replace(/(<div class="card"><h3>)([^<]*)(<\/h3>)(?=[\s\S]{0,400}data-act="rk(?:Go|AI)")/,`$1$2 <small class="sel256">★ ${o.camp}x campeão da semana</small>$3`)}catch(e){logE(e)}return h}}
 const GUIA=()=>[["Treino do dia",`1 grátis (+${CF.TR} PT) e mais 1 com anúncio (+${CF.TR} PT), todo dia.`],["Jogando",`Cada jogo do Campeonato dá 3 PT, mais 2 se vencer. No ranking, 1 PT por jogo valendo ponto, mais 1 na vitória. Até ${PTW} PT por semana.`],["Pontos de treino (PT)",`${PTC.ovr} PT sobem 1 ponto de um jogador, ${PTC.fit} PT melhoram o encaixe no plano, ${PTC.hab} PT ensinam uma habilidade.`],["Pacotes de jogador","Ranking da semana, melhor faixa do mês, título, acesso, copas e evento do mês. Só jogando, nunca à venda."],["Mercado","Compra e venda com os outros técnicos nos dias 1 a 4, 15 a 17 e 28, e os livres que chegam no dia 1."],["Base","Garotos novos na virada da temporada. Quem joga bastante cresce mais rápido."],["Estrutura","Centro de treinamento, base, departamento médico e auxiliar, com o dinheiro do clube."],["Vitrine","Jogador à mostra por moedas, 1 por semana e 3 por temporada, nunca acima da média dos seus titulares + 2."]];
 if(V.seuclube){const _sc=V.seuclube;V.seuclube=function(){let h=_sc.apply(this,arguments);try{withClub(entrega)}catch(e){logE(e)}try{const x=withClub(X=>pkH(X.car)+`<div class="card">${trH(X.car)}</div><details class="card gu256"><summary><b>Como o time melhora</b></summary><ul>${GUIA().map(g=>`<li><b>${g[0]}.</b> ${g[1]}</li>`).join("")}</ul><p class="small muted" style="margin:6px 0 0">Limite pra todos: na sua divisão, o treino leva a média dos titulares até ${olCap(X.car)[0]} e um jogador até ${olCap(X.car)[1]}. Subiu de divisão, o limite sobe.</p></details>`);
   if(x){const k=h.indexOf('<div class="card main scH">'),e=k>=0?h.length-M208.cutAt(h,k).length+k:-1;h=e>0?h.slice(0,e)+x+h.slice(e):h+x}}catch(e){logE(e)}return h}}
 {const _vh=V.hub;V.hub=function(){try{if(isO(S)){entrega(S);copas(S)}}catch(e){logE(e)}let h=_vh.apply(this,arguments);try{if(isO(S)&&htab==="jogo"){const P=pkH(S.car),T=S.car.ol.end?"":`<div class="card">${trH(S.car)}</div>`;const i=h.indexOf('<div class="card m250">');
   if(i>=0)h=h.slice(0,i)+P+T+h.slice(i);else{const k=h.indexOf('<div class="card');h=k>=0?h.slice(0,k)+P+h.slice(k):h+P}}
   if(isO(S))h=h.replace('<p><b>Livres e de fora.</b>',`<p><b>Como o time cresce.</b> Treino do dia (1 grátis e 1 com anúncio), pontos por jogar, pacotes de jogador pra quem vai bem no ranking, no Campeonato e nas copas, mercado, base e estrutura. Pacote nunca é vendido.</p><p><b>Livres e de fora.</b>`)}catch(e){logE(e)}return h}}
 const _ca=clubAct;clubAct=function(a,v,b){const ds=b&&b.dataset?b.dataset:{};
  if(a==="tr256"){treina(false);render();return true}
  if(a==="tr256ad"){const t=withClub(X=>trSt(X.car));if(!t||!t.n||t.a)return true;rwAd("trn",()=>{treina(true)});return true}
  if(a==="pk256"){PKB=scr;PKS=null;PKM="";MSG="";try{const o=rkLoad();if(o.prz&&!o.prz.ok){o.prz.ok=1;rkSave(o)}}catch(e){}go("pk256");return true}
  if(a==="pk256b"){PKM="";go(PKB==="pk256"?"home":PKB);return true}
  if(a==="rk256ok"){const o=rkLoad();if(o.prz)o.prz.ok=1;rkSave(o);render();return true}
  if(a==="pk256o"){PKS=null;PKM="";withClub(X=>{const q=packs(X.car).find(x=>x.id===v);if(q){abre(X,q);q.ab=1;save()}});render();return true}
  if(a==="pk256s"){PKS=+v;render();return true}
  if(a==="pk256f"){if(typeof PKS==="number"){PKM=fica(v,PKS);if(!/^Elenco|^Não/.test(PKM))PKS=null}render();return true}
  if(a==="pk256t"){if(PKS!=="t"){PKS="t";render();return true}PKS=null;PKM=troca(v);render();return true}
  if((a==="ptGo"||a==="ptHab"||a==="ptRs")&&v==="olrk"){const i=+ds.i;PTSEL.ol=i;MSG=withClub(X=>a==="ptRs"?olReset(X,i):olSpend(X,a==="ptHab"?"hab":ds.k,i,a==="ptHab"?ds.hk:null))||"";render();return true}
  if(a==="rkOpen"||a==="o254rk"||a==="rkGo")MSG="";
  try{if(isO(S)&&(a==="mSellOk"||a==="loan"||a==="bidOk")){const id=a==="bidOk"?((S.car.bids||[])[+ds.i]||{}).id:ds.id!=null&&ds.id!==""?ds.id:mk&&mk.sel,p=preso(S,id);if(p){fmsg=p.name+" veio de um pacote: só pode sair na próxima temporada.";render();return true}}}catch(e){logE(e)}
  return _ca.apply(this,arguments)};
 try{if(typeof document!=="undefined"&&document.head&&document.createElement){const s=document.createElement("style");s.textContent=`
 #app .tr256{display:flex;justify-content:space-between;align-items:center;gap:10px}#app .ptC .tr256{margin:0 0 12px;padding:10px 12px;border-radius:12px;background:rgba(46,230,196,.08)}
 #app .tr256>div{min-width:0}#app .tr256 b,#app .tr256 small{display:block}#app .tr256 .chip{flex:none;max-width:56%}
 #app .pkN256{display:flex;justify-content:space-between;align-items:center;gap:10px;border:1px solid rgba(242,193,78,.6)!important;background:linear-gradient(120deg,rgba(242,193,78,.16),rgba(242,193,78,.03))!important}#app .pkN256 b,#app .pkN256 small{display:block}#app .pkN256.k-base{border-color:rgba(159,216,255,.5)!important;background:linear-gradient(120deg,rgba(159,216,255,.14),rgba(159,216,255,.02))!important}#app .pkN256.k-tit{border-color:rgba(46,230,196,.5)!important;background:linear-gradient(120deg,rgba(46,230,196,.14),rgba(46,230,196,.02))!important}
 #app .pk256{text-align:center;padding:22px 16px!important}#app .pk256.k-cra{border:1px solid #F2C14E!important;box-shadow:0 0 34px rgba(242,193,78,.22)}#app .pk256.k-tit{border:1px solid #2EE6C4!important}#app .pk256.k-base{border:1px solid #9FD8FF!important}#app .pk256 h3{font-size:1.5rem;margin:6px 0}
 #app .pk256L>*{animation:pk256 .5s cubic-bezier(.2,1.2,.4,1) both}#app .pk256L>*:nth-child(2){animation-delay:.18s}#app .pk256L>*:nth-child(3){animation-delay:.36s}@keyframes pk256{from{transform:translateY(24px) scale(.86);opacity:0}to{transform:none;opacity:1}}
 #app .rk256 ul{list-style:none;margin:8px 0 0;padding:0}#app .rk256 li{display:flex;justify-content:space-between;gap:10px;padding:7px 10px;border-radius:10px;font-size:.92rem}#app .rk256 li.on{background:rgba(46,230,196,.14);box-shadow:inset 0 0 0 1px rgba(46,230,196,.5)}#app .rk256 li:first-child b{color:#F2C14E}
 #app .sel256{display:inline-block;color:#F2C14E;font-size:.7rem;font-weight:700;text-transform:none;letter-spacing:0;margin-left:6px}#app .fx256{border:1px solid #F2C14E!important}
 #app .gu256 ul{margin:8px 0 0;padding-left:18px}#app .gu256 li{margin:6px 0;font-size:.92rem}
 #app .rkT{counter-reset:r}#app .rkT li{counter-increment:r}#app .rkT li::before{content:counter(r)"º ";opacity:.6;min-width:26px;display:inline-block}
 @media (prefers-reduced-motion:reduce){#app .pk256L>*{animation:none}}`;document.head.appendChild(s)}}catch(e){}
})();
