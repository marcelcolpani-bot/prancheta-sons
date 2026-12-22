/* sketch 256 (22/dez, Marcel: "assistir anúncio entra um treino a mais por dia", "os campeões têm que ganhar uns prêmios
   da hora", "consegue abrir uns pacotes novos de jogador?"): como o Seu Clube cresce no online.
   1. Treino do dia: em grupo (1 ponto pra cada) e individual (2 pra um), cada um com 1 grátis e 1 com anúncio.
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
 const CF={PKMAX:12,
  /* força em relação à média dos titulares, idade, folga de potencial, valor na troca por treino */
  PK:{base:{n:"Pacote Base",d:"3 garotos com muito pra crescer",o:[-6,-2],a:[17,20],p:[8,14],pt:5},
      tit:{n:"Pacote Titular",d:"3 jogadores prontos pra jogar",o:[0,2],a:[21,28],p:[0,3],pt:12},
      cra:{n:"Pacote Craque",d:"3 craques, cada um com uma habilidade especial",o:[4,7],a:[19,25],p:[2,6],pt:20,hab:1}}};
 M256.CF=CF;
 const now=()=>typeof olNow==="function"?olNow():Date.now();
 const dayK=t=>new Date(t-3*36e5).toISOString().slice(0,10);
 const isO=X=>{try{return !!(X&&X.car&&X.car.ol)}catch(e){return false}};
 const cap1=s=>s.charAt(0).toUpperCase()+s.slice(1);
 /* roda fn com o Seu Clube carregado em S (no ranking e no Seu Clube o S é outro ou está vazio) */
 function withClub(fn){const g=M206.olGet();if(!g)return null;if(S===g.S)return fn(S);const k=S;S=g.S;try{return fn(S)}finally{S=k}}
 M256.withClub=withClub;
 /* ---------- 1. treino do dia (22/dez, modelo do Marcel): em grupo dá 1 ponto pra cada jogador, o individual dá 2 pra um.
    Cada um tem 1 grátis e 1 com anúncio por dia, e o individual não repete o jogador: no máximo 4 pontos por dia em um jogador.
    10 pontos = +1; cada +1 na mesma temporada custa 4 a mais. O ponto rende conforme idade, potencial, CT e jogos.
    Jogar enche a mesma barra (p.dx, em décimos). Teto da temporada por jogador: até 6 pra quem tem muito potencial. ---------- */
 const TP={G:1,I:2,C:10,S:6,JOGO:10};M256.TP=TP;
 const roomOf=p=>Math.max(0,(p.pot||p.ovr)-p.ovr+(p.dvs||0));/* folga no começo da temporada */
 const maxT=p=>{const a=p.age||26;return a<=25?clamp(roomOf(p),2,6):a<=29?3:a<=32?2:1};
 const custo=p=>TP.C+TP.S*(p.dvs||0),barra=p=>Math.min(custo(p),(p.dx||0)*10);
 const tit=(X,p)=>X.slots.some(z=>z.p===p);
 function rende(X,p){const a=p.age||26,g=(p.gp||0)-(p.gp0||0),n=((X.season&&X.season.r)||0);
  return (a<=21?1.15:a<=25?1:a<=29?.7:a<=32?.4:.2)*(a<=25&&roomOf(p)>=6?1.1:a<=25&&!roomOf(p)?.6:1)*(1+.06*((stOf(X.car).ct||1)-1))*(tit(X,p)||(n>3&&g>=n/2)?1:.8)}
 M256.maxT=maxT;M256.custo=custo;M256.barra=barra;M256.rende=rende;
 function sobe(X,p,nw,foco){const o=p.ovr;if(!up1(p))return false;p.dvs=(p.dvs||0)+(p.ovr-o);const fx=foco&&DEVF[X.car.train];if(fx&&p.pos[0]!=="GOL"&&p.a[fx]<99){p.a[fx]++;if(rd(ovrAt(p,p.pos[0]))>p.ovr)p.a[fx]--}nw.push([p,o]);return true}
 /* devolve por que não treinou ("" = treinou). jogo=true: evolução natural, só respeita o teto do jogador */
 function addTp(X,p,v,nw,jogo){const cap=olCap(X.car);if((p.dvs||0)>=maxT(p)){p.dx=0;return "temp"}
  if(p.ovr>=cap[1]){p.dx=Math.min(p.dx||0,custo(p)/10);return "div"}
  if(!jogo&&tit(X,p)&&media(X)>=cap[0])return "media";
  p.dx=(p.dx||0)+v/10;let g=0;while(g++<6&&(p.dvs||0)<maxT(p)&&p.ovr<cap[1]&&p.dx*10>=custo(p)-1e-6){const c=custo(p)/10;if(!sobe(X,p,nw,jogo))break;p.dx=Math.max(0,p.dx-c)}
  if((p.dvs||0)>=maxT(p))p.dx=0;return ""}
 M256.addTp=addTp;
 const PQ={temp:"já cresceu tudo o que podia nesta temporada",div:"está no limite da divisão",media:"não treina agora: a média dos titulares chegou no limite da divisão. Suba de divisão pra liberar"};
 const subiu=nw=>nw.length?" Subiu: "+nw.map(([p,o])=>(p.short||p.name)+" ("+o+" para "+p.ovr+")").join(", ")+".":"";
 const n1=v=>(Math.round(v*10)/10).toString().replace(".",",");
 function trSt(car){const d=dayK(now()),t=car.trd;if(!t||d>t.d)car.trd={d,g:0,i:[]};else if(t.g==null){t.g=(t.n||0)+(t.a||0);t.i=[]}return car.trd}
 const pode=(t,k,ad)=>k==="g"?t.g===(ad?1:0):t.i.length===(ad?1:0);
 function treina(k,ad,id){const m=withClub(X=>{const t=trSt(X.car);if(!pode(t,k,ad))return "";const nw=[];
   if(k==="g"){let n=0;const L=squad(X),foi=L.map(p=>addTp(X,p,TP.G*rende(X,p),nw));foi.forEach(q=>{if(!q)n++});if(!n)return "Ninguém pode treinar agora: "+PQ[foi.includes("media")?"media":"temp"]+".";t.g++;save();return "Treino em grupo feito: "+(n===L.length?"todo o elenco ganhou":n+" de "+L.length+" jogadores ganharam")+" pontos."+subiu(nw)}
   const p=squad(X).find(q=>q.id===+id);if(!p)return "";if(t.i.includes(p.id))return p.name+" já fez o individual hoje. Escolha outro.";const v=TP.I*rende(X,p),q=addTp(X,p,v,nw);if(q)return p.name+" "+PQ[q]+".";t.i.push(p.id);save();return "Individual feito: "+p.name+" ganhou "+n1(v)+" pontos."+subiu(nw)})||"";say(m);return m}
 M256.treina=treina;M256.trSt=trSt;
 let MSG="",TRP=null;function say(m){MSG=m||"";if(m&&typeof ljToast==="function")ljToast(m)}
 const prem=()=>{try{return !!ljLoad().prem}catch(e){return false}};
 /* sugestão: o titular (ou promessa) em que o ponto mais rende e que ainda pode crescer */
 function ordem(X,t){return squad(X).filter(p=>!t.i.includes(p.id)&&(p.dvs||0)<maxT(p)).sort((a,b)=>rende(X,b)*(maxT(b)-(b.dvs||0))-rende(X,a)*(maxT(a)-(a.dvs||0))||b.ovr-a.ovr)}
 /* cartão curto (Início, Time, Seu Clube e ranking): o que falta treinar hoje e a porta da tela de treino */
 const ctN=car=>stOf(car).ct||1,ctI=car=>`img/cpx/ct-${Math.min(5,Math.max(1,Math.ceil(ctN(car)/3)))}.webp`;
 const pips=(n,t)=>`<span class="pp256" aria-hidden="true">${Array.from({length:t},(_,i)=>`<i class="${i<n?"on":""}"></i>`).join("")}</span>`;
 function trH(car){return withClub(X=>{const t=trSt(X.car),b=ptBox(X.car).n,gr=t.g===0||t.i.length===0,ex=t.g<2||t.i.length<2;
  const tx=t.g===0&&!t.i.length?"Grupo e individual esperando":t.g===0?"Falta o treino em grupo":!t.i.length?"Falta o individual":ex?"Grátis feitos. Ainda dá pra fazer o extra":"Tudo feito hoje. Amanhã tem mais";
  return `<div class="tc256"><img src="${ctI(X.car)}" alt=""><div><b>Treino do dia</b><small class="muted">${tx}.${b?` Você tem ${b} PT.`:""}</small>${pips(t.g+t.i.length,4)}</div><button class="chip${gr?" on":""}" data-act="tr259">${gr?"Treinar":"Abrir"}</button></div>`})||""}
 /* ---------- a tela de treino ---------- */
 let TRB="home",UP=null;
 const ver=()=>{try{const e=document.getElementById("cr256"),o=e&&e.querySelector(".on256");if(o)e.scrollLeft=o.offsetLeft-e.clientWidth/2+o.clientWidth/2}catch(x){}};
 function quad(k,n,sub,ic,t,feito,ok){const ad=prem()?"Premium":"anúncio";
  const b=feito>=2?`<span class="ok256">Feito hoje</span>`:ok===false?`<button class="btn alt" data-act="tr259n">Escolher outro</button>`:feito===1?`<button class="btn alt" data-act="tr256ad" data-v="${k}">Mais um (${ad})</button>`:`<button class="btn" data-act="tr256" data-v="${k}">Treinar</button>`;
  return `<div class="qd256${feito>=2?" fim":""}"><div class="qh256"><img src="img/i12/${ic}.webp" alt="">${pips(feito,2)}</div><b>${n}</b><small>${sub}</small>${b}</div>`}
 V.tr259=function(){if(typeof document!=="undefined"&&document.querySelector&&typeof requestAnimationFrame==="function")requestAnimationFrame(ver);return withClub(X=>{const car=X.car,t=trSt(car),b=ptBox(car),cap=olCap(car),all=squad(X).slice().sort((a,c)=>(tit(X,c)-tit(X,a))||c.ovr-a.ovr);
   if(!all.some(p=>p.id===TRP)){const o=ordem(X,t)[0];TRP=(o||all[0]).id}const p=all.find(q=>q.id===TRP),mx=maxT(p),cheio=(p.dvs||0)>=mx,ja=t.i.includes(p.id),r=rende(X,p),L=habOf(p),hk=HABK.filter(k=>HAB[k].ps.includes(p.pos[0])&&!L.includes(k)),fit=Math.round(fitOf(p)),pode=k=>b.n>=PTC[k];
   const why=[(p.age||26)+" anos",roomOf(p)>=6&&p.age<=25?"muito potencial":p.age<=25&&roomOf(p)>0?"pode crescer":p.age<=29?"no auge":"veterano",tit(X,p)?"titular":"reserva"].join(" · ");
   const lin=(n,d,c,at,off)=>`<div class="ln256"><div><b>${n}</b><small>${d}</small></div>${off?`<span class="ok256">${off}</span>`:`<button class="chip${pode(c)?" on":""}" ${at} ${pode(c)?"":"disabled"}>${PTC[c]} PT</button>`}</div>`;
   return `<div class="top"><h2>Treino</h2><button class="back" data-act="tr259b">Voltar</button></div>
   <div class="card hr256"><img src="${ctI(car)}" alt=""><div><small>Centro de treinamento</small><b>Nível ${ctN(car)}</b><small>${ctN(car)>1?"Cada ponto rende "+Math.round(6*(ctN(car)-1))+"% a mais.":"Melhore em Clube, Estrutura: cada nível rende 6% a mais."}</small></div></div>
   <div class="g2256">${quad("g","Em grupo","1 ponto pra cada jogador","treino-df",t,t.g)}${quad("i","Individual",ja&&t.i.length<2?esc(p.short||p.name)+" já treinou":"2 pontos pro "+esc(p.short||p.name),"treino-of",t,t.i.length,ja?false:true)}</div>
   <div class="card sl256"><div class="sf256">${fig(p,{tag:"span"})}</div><div class="si256"><h3>${esc(p.short||p.name)}</h3><small class="muted">${why}</small>
     <div class="nv256"><b>${p.ovr}</b><i class="${UP===p.id?"up":""}"><i style="width:${cheio?100:Math.round(100*barra(p)/custo(p))}%"></i></i><b class="${cheio?"off":""}">${cheio?"máx.":p.ovr+1}</b></div>
     <small>${cheio?"Já cresceu tudo o que podia nesta temporada.":`${n1(barra(p))} de ${custo(p)} pontos. Cada ponto rende ${n1(r)}.`}</small>
     <div class="tp256"><small>Na temporada</small>${pips(p.dvs||0,mx)}<small>+${p.dvs||0} de +${mx}</small></div></div></div>
   <div class="cr256" id="cr256">${all.map(q=>fig(q,{sm:true,sub:`+${q.dvs||0} de +${maxT(q)}`,cls:q.id===p.id?"on256":"",attr:`data-act="tr259s" data-v="${q.id}" aria-pressed="${q.id===p.id}"`})).join("")}</div>
   <div class="card"><div class="pt256"><h3>Pontos de treino</h3><b>${b.n} PT</b></div><p class="small muted" style="margin:2px 0 6px">Ganha jogando: ${b.w} de ${PTW} nesta semana.</p>
     ${lin("Treino extra","+"+n1(TP.C*r)+" pontos na barra do "+esc(p.short||p.name),"ovr",`data-act="ptGo" data-k="ovr" data-v="olrk" data-i="${p.id}"`,cheio?"No máximo":"")}
     ${lin("Encaixe no plano",`De ${fit} pra ${Math.min(99,fit+PTFIT)}: rende mais na sua tática`,"fit",`data-act="ptGo" data-k="fit" data-v="olrk" data-i="${p.id}"`,(p.fitB||0)>=20?"No máximo":"")}
     ${L.length?`<div class="hb256"><small class="muted">Habilidades dele</small>${L.map(k=>`<span>${esc(HAB[k].n)}</span>`).join("")}</div>`:""}
     ${L.length<HABMAX&&hk.length?`<details class="fold"><summary><b>Ensinar habilidade</b> <span class="muted small">${hk.length} combinam com a posição</span></summary>${hk.map(k=>lin(esc(HAB[k].n),cap1(HAB[k].d),"hab",`data-act="ptHab" data-v="olrk" data-i="${p.id}" data-hk="${k}"`)).join("")}</details>`:""}
     ${(p.chx||[]).length||p.fitB?`<button class="lk256" data-act="ptRs" data-v="olrk" data-i="${p.id}">Desfazer habilidades e encaixe dele (1 por semana, volta metade)</button>`:""}</div>
   <p class="small muted" style="margin:0 4px 20px">Limite da sua divisão: média dos titulares ${cap[0]}, jogador ${cap[1]}. Hoje a sua média é ${Math.round(media(X))}.</p>`})||`<div class="top"><h2>Treino</h2><button class="back" data-act="go" data-to="home">Voltar</button></div><div class="card"><p>Funde o Seu Clube no Campeonato online primeiro.</p></div>`};
 /* jogar também enche a barra (as mesmas contas da carreira: idade, nota, moral, CT, diretor e resultado) */
 {const _cd=carDev;carDev=function(X,M){if(!isO(X))return _cd.apply(this,arguments);const car=X.car,T=X.season,k=30/((T&&T.nr)||30),ct=stOf(car).ct||1,mgk=mgrOf(car).k,res=M.gf>M.ga?1:M.gf<M.ga?-1:0,on=new Set(X.slots.filter(z=>z.p&&!z.abs).map(z=>z.p.id)),nw=[];
   squad(X).forEach(p=>{const a=p.age||26,played=on.has(p.id)||p.left,n=p.nota;let r=(a<=21?.06:a<=25?.04:a<=29?.015:.005)*k*(played?1:.35);if(played)r*=n>=7.5?1.6:n>=6.5?1.2:n&&n<5.5?.6:1;
    r*=(p.moral>=1?1.2:p.moral<=-1?.75:1)*(p.sad?.7:1)*(1+.05*(ct-1))*mgk*(res>0?1.1:res<0?.95:1)*(a<=25&&!roomOf(p)?.4:1);addTp(X,p,r*TP.JOGO,nw,true)});
   car.devN=nw.map(([p,o])=>p.name+" ("+(p.age||26)+" anos) evoluiu: "+o+" para "+(o+1)+".");return car.devN}}
 /* virada do ano: o que sobrou na barra continua lá */
 {const _cg=carGrow;carGrow=function(X){const keep=isO(X)?squad(X).map(p=>[p,Math.min(.9,p.dx||0)]):null;const r=_cg.apply(this,arguments);if(keep)keep.forEach(([p,v])=>{if(!p.gone)p.dx=v});return r}}
 /* pontos de treino (PT) ganhos jogando viram treino extra na mesma barra */
 {const _os=olSpend;olSpend=function(X,k,id){if(k!=="ovr"||!isO(X))return _os.apply(this,arguments);const b=ptBox(X.car),p=squad(X).find(x=>x.id===id),c=PTC.ovr;if(!p)return "";if(b.n<c)return "Faltam pontos de treino: precisa de "+c+".";const nw=[],q=addTp(X,p,TP.C*rende(X,p),nw);if(q)return p.name+" "+PQ[q]+".";b.n-=c;save();return "Treino extra feito: "+p.name+" ganhou "+n1(TP.C*rende(X,p))+" pontos."+subiu(nw)}}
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
 /* fim da temporada e copas do Campeonato online */
 function copas(X){if(!isO(X)||!X.season||!X.season.ko)return;const K=X.season.ko;[["opais","cra","Campeão da Copa do País"],["osup","tit","Campeão da Supercopa"],["otd","tit","Campeão da Taça das Divisões"]].forEach(([k,q,w])=>{if(K[k]&&K[k].won&&!K[k].p256){K[k].p256=1;give(X.car,q,w)}})}
 M256.copas=copas;
 {const _ce=carEnd;carEnd=function(X){try{copas(X)}catch(e){logE(e)}const r=_ce.apply(this,arguments);try{const car=X&&X.car;if(isO(X)&&car.ol.pk256!==car.year){const h=(car.hist||[]).slice(-1)[0];if(h){car.ol.pk256=car.year;
   if(h.pos===1)give(car,"cra","Campeão da "+["1ª","2ª","3ª","4ª"][h.d||0]+" divisão");else if(h.up)give(car,"tit","Acesso, "+h.pos+"º lugar");else if(h.d===0&&h.pos<=3)give(car,"tit",h.pos+"º lugar na 1ª divisão")}}}catch(e){logE(e)}return r}}
 /* ---------- 4 e 5. telas ---------- */
 let PCAR=null;
 /* no Time e no ranking, o cartão antigo (seletor e bolinhas) sai: entra o curto, que abre a tela de treino */
 {const _pt=ptTeamH;ptTeamH=function(kind){try{const car=PCAR||(isO(S)?S.car:null);if(car&&(kind==="ol"||kind==="olrk"))return `<div class="card">${trH(car)}</div>`}catch(e){logE(e)}return _pt.apply(this,arguments)}}
 if(V.rank){const _vr=V.rank;V.rank=function(){let h=_vr.apply(this,arguments);try{withClub(entrega)}catch(e){logE(e)}try{const o=rkLoad();if(!rkMe(o)||rkMe(o).err)return h;
   const cut=M208.cutAt;let i=h.indexOf('<div class="card ptC">');const tr=withClub(X=>{const car=X.car,sq=squad(X);PCAR=car;try{return ptTeamH("olrk",sq.map(p=>({i:p.id,n:p.name,pos:p.pos[0],ovr:p.ovr,hb:habOf(p),fit:fitOf(p),tit:X.slots.some(z=>z.p===p)})),ptBox(car),olCap(car),PTSEL.ol==null?(sq[0]||{}).i:PTSEL.ol,"Vale o teto da sua divisão no Campeonato. Média dos seus titulares: "+Math.round(media(X))+".")+pkH(car)}finally{PCAR=null}});
   if(tr&&i>=0){const h2=cut(h,i);h=h2.slice(0,i)+tr+h2.slice(i)}
}catch(e){logE(e)}return h}}
 const GUIA=()=>[["Treino em grupo",`1 ponto pra cada jogador. 1 grátis e mais 1 com anúncio por dia.`],["Treino individual",`2 pontos pra um jogador. 1 grátis e mais 1 com anúncio, em outro jogador.`],["Quanto cresce",`${TP.C} pontos valem +1, e cada +1 na mesma temporada custa ${TP.S} a mais. Potencial, idade, centro de treinamento e jogos mudam o rendimento. Numa temporada, um jogador cresce no máximo de 1 a 6, conforme a idade e o potencial.`],["Jogando",`Cada jogo enche a barra de quem jogou, mais com nota boa. O Campeonato dá também 3 PT, mais 2 se vencer. No ranking, 1 PT por jogo valendo ponto, mais 1 na vitória. Até ${PTW} PT por semana.`],["Pontos de treino (PT)",`${PTC.ovr} PT viram um treino extra de ${TP.C} pontos pra um jogador, ${PTC.fit} PT melhoram o encaixe no plano, ${PTC.hab} PT ensinam uma habilidade.`],["Pacotes de jogador","Ranking da semana, melhor faixa do mês, título, acesso, copas e evento do mês. Só jogando, nunca à venda."],["Mercado","Compra e venda com os outros técnicos nos dias 1 a 4, 15 a 17 e 28, e os livres que chegam no dia 1."],["Base","Garotos novos na virada da temporada. Quem joga bastante cresce mais rápido."],["Estrutura","Centro de treinamento, base, departamento médico e auxiliar, com o dinheiro do clube."],["Vitrine","Jogador à mostra por moedas, 1 por semana e 3 por temporada, nunca acima da média dos seus titulares + 2."]];
 if(V.seuclube){const _sc=V.seuclube;V.seuclube=function(){let h=_sc.apply(this,arguments);try{withClub(entrega)}catch(e){logE(e)}try{const x=withClub(X=>pkH(X.car)+`<div class="card">${trH(X.car)}</div><details class="card gu256"><summary><b>Como o time melhora</b></summary><ul>${GUIA().map(g=>`<li><b>${g[0]}.</b> ${g[1]}</li>`).join("")}</ul><p class="small muted" style="margin:6px 0 0">Limite pra todos: na sua divisão, o treino leva a média dos titulares até ${olCap(X.car)[0]} e um jogador até ${olCap(X.car)[1]}. Subiu de divisão, o limite sobe.</p></details>`);
   if(x){const k=h.indexOf('<div class="card main scH">'),e=k>=0?h.length-M208.cutAt(h,k).length+k:-1;h=e>0?h.slice(0,e)+x+h.slice(e):h+x}}catch(e){logE(e)}return h}}
 {const _vh=V.hub;V.hub=function(){try{if(isO(S)){entrega(S);copas(S)}}catch(e){logE(e)}let h=_vh.apply(this,arguments);try{if(isO(S)&&htab==="jogo"){const P=pkH(S.car),T=S.car.ol.end?"":`<div class="card">${trH(S.car)}</div>`;const i=h.indexOf('<div class="card m250">');
   if(i>=0)h=h.slice(0,i)+P+T+h.slice(i);else{const k=h.indexOf('<div class="card');h=k>=0?h.slice(0,k)+P+h.slice(k):h+P}}
   if(isO(S))h=h.replace('<p><b>Livres e de fora.</b>',`<p><b>Como o time cresce.</b> Jogos, treino em grupo e individual todo dia (1 grátis e 1 com anúncio de cada), pontos de treino, pacotes de jogador pra quem vai bem no ranking, no Campeonato e nas copas, mercado, base e estrutura. Pacote nunca é vendido.</p><p><b>Livres e de fora.</b>`)}catch(e){logE(e)}return h}}
 const _ca=clubAct;clubAct=function(a,v,b){const ds=b&&b.dataset?b.dataset:{};
  if(a==="tr259"){TRB=scr;MSG="";go("tr259");ver();return true}
  if(a==="tr259b"){UP=null;go(TRB==="tr259"?"home":TRB);return true}
  if(a==="tr259n"){withClub(X=>{const o=ordem(X,trSt(X.car))[0];if(o)TRP=o.id});UP=null;render();ver();return true}
  if(a==="tr259s"){TRP=+v;UP=null;const e=typeof document!=="undefined"&&document.getElementById&&document.getElementById("cr256"),x=e?e.scrollLeft:0;render();const f=e&&document.getElementById("cr256");if(f)f.scrollLeft=x;return true}
  if(a==="tr256"){UP=TRP;treina(v||"g",false,TRP);render();return true}
  if(a==="tr256ad"){const t=withClub(X=>trSt(X.car)),k=v||"g",id=TRP;if(!t||!pode(t,k,true))return true;rwAd("trn",()=>{treina(k,true,id)});return true}
  if(a==="pk256"){PKB=scr;PKS=null;PKM="";MSG="";go("pk256");return true}
  if(a==="pk256b"){PKM="";go(PKB==="pk256"?"home":PKB);return true}
  if(a==="pk256o"){PKS=null;PKM="";withClub(X=>{const q=packs(X.car).find(x=>x.id===v);if(q){abre(X,q);q.ab=1;save()}});render();return true}
  if(a==="pk256s"){PKS=+v;render();return true}
  if(a==="pk256f"){if(typeof PKS==="number"){PKM=fica(v,PKS);if(!/^Elenco|^Não/.test(PKM))PKS=null}render();return true}
  if(a==="pk256t"){if(PKS!=="t"){PKS="t";render();return true}PKS=null;PKM=troca(v);render();return true}
  if((a==="ptGo"||a==="ptHab"||a==="ptRs")&&v==="olrk"){const i=+ds.i;PTSEL.ol=i;UP=i;MSG=withClub(X=>a==="ptRs"?olReset(X,i):olSpend(X,a==="ptHab"?"hab":ds.k,i,a==="ptHab"?ds.hk:null))||"";if(MSG&&typeof ljToast==="function")ljToast(MSG);render();return true}
  if(a==="rkOpen"||a==="o254rk"||a==="rkGo")MSG="";
  try{if(isO(S)&&(a==="mSellOk"||a==="loan"||a==="bidOk")){const id=a==="bidOk"?((S.car.bids||[])[+ds.i]||{}).id:ds.id!=null&&ds.id!==""?ds.id:mk&&mk.sel,p=preso(S,id);if(p){fmsg=p.name+" veio de um pacote: só pode sair na próxima temporada.";render();return true}}}catch(e){logE(e)}
  return _ca.apply(this,arguments)};
 try{if(typeof document!=="undefined"&&document.head&&document.createElement){const s=document.createElement("style");s.textContent=`
 #app .tr256{display:flex;justify-content:space-between;align-items:center;gap:10px}#app .ptC .tr256{margin:0}
 #app .tc256{display:flex;align-items:center;gap:12px}#app .tc256 img{flex:none;width:64px;height:52px;object-fit:contain}#app .tc256>div{flex:1;min-width:0}#app .tc256 b,#app .tc256 small{display:block}#app .tc256 .chip{flex:none}#app .tc256 .pp256{margin-top:6px}
 #app .pp256{display:inline-flex;gap:4px;align-items:center}#app .pp256 i{width:16px;height:5px;border-radius:3px;background:rgba(255,255,255,.16)}#app .pp256 i.on{background:#2EE6C4}
 #app .hr256{margin-bottom:12px!important;display:flex;align-items:center;gap:14px;padding-top:10px!important;padding-bottom:10px!important}#app .hr256 img{width:96px;height:76px;object-fit:contain;flex:none}#app .hr256 b{display:block;font-size:1.25rem}#app .hr256 small{display:block;color:#C3CCD5;font-size:.82rem;line-height:1.35}
 #app .g2256{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-bottom:12px}#app .qd256{display:flex;flex-direction:column;gap:4px;padding:14px;border-radius:18px;background:linear-gradient(160deg,#1C3B3A,#141B24 70%);border:1px solid rgba(46,230,196,.28)}#app .qd256.fim{background:#141B24;border-color:rgba(255,255,255,.08)}#app .qh256{display:flex;justify-content:space-between;align-items:center;height:40px}#app .qh256 img{width:46px;height:40px;object-fit:contain}#app .qd256 b{font-size:1.08rem}#app .qd256 small{font-size:.8rem;color:#C3CCD5;line-height:1.3;min-height:2.6em}#app .qd256 .btn{margin:6px 0 0;padding:11px 6px;font-size:.9rem;min-height:0;width:100%}#app .ok256{font-size:.84rem;color:#9AA7B3;padding:11px 0;white-space:nowrap}#app .qd256 .ok256{margin-top:6px;text-align:center}
 #app .sl256{display:flex;gap:14px;align-items:center}#app .sf256{flex:none;width:122px}#app .sf256 .fig{width:122px!important;max-width:none;margin:0}#app .si256{flex:1;min-width:0}#app .si256 h3{margin:0;font-size:1.3rem}#app .si256>small{display:block;line-height:1.35}
 #app .nv256{display:flex;align-items:center;gap:8px;margin:10px 0 6px}#app .nv256 b{font-size:1.5rem}#app .nv256 b+i+b{color:#2EE6C4}#app .nv256 b.off{font-size:.85rem;color:#9AA7B3!important}#app .nv256>i{flex:1;height:10px;border-radius:6px;background:rgba(255,255,255,.12);overflow:hidden}#app .nv256>i>i{display:block;height:100%;border-radius:6px;background:linear-gradient(90deg,#1FB8A0,#2EE6C4)}#app .nv256>i.up>i{animation:up256 .9s ease-out}@keyframes up256{0%{filter:brightness(2.2)}100%{filter:none}}
 #app .tp256{display:flex;align-items:center;gap:7px;flex-wrap:wrap;margin-top:10px}#app .tp256 small{font-size:.78rem;color:#C3CCD5}#app .tp256 .pp256 i{width:10px;height:10px;border-radius:50%}
 #app .cr256{display:flex;gap:8px;overflow-x:auto;padding:14px 6px 16px;margin:0 0 2px;scrollbar-width:none}#app .cr256::-webkit-scrollbar{display:none}#app .cr256 .fig.sm{flex:0 0 92px;width:92px}#app .cr256 .on256{transform:none!important;outline:3px solid #2EE6C4;outline-offset:1px}
 #app .pt256{display:flex;justify-content:space-between;align-items:baseline}#app .pt256 h3{margin:0}#app .pt256 b{font-size:1.2rem;color:#2EE6C4}
 #app .ln256{display:flex;justify-content:space-between;align-items:center;gap:12px;padding:12px 0;border-top:1px solid rgba(255,255,255,.07)}#app .ln256 b,#app .ln256 small{display:block}#app .ln256 small{font-size:.82rem;color:#A9B4BF;line-height:1.3}#app .ln256 .chip{flex:none;align-self:center;height:auto;min-height:40px;max-height:44px;padding:0 14px;min-width:74px;justify-content:center;text-align:center}#app .ln256 .chip:disabled{opacity:.45}#app .fold .ln256 .chip.on{background:transparent!important;border:1.5px solid #2EE6C4!important;color:#2EE6C4!important;box-shadow:none!important}
 #app .hb256{display:flex;flex-wrap:wrap;gap:6px;align-items:center;padding:12px 0;border-top:1px solid rgba(255,255,255,.07)}#app .hb256 span{padding:5px 10px;border-radius:8px;background:rgba(46,230,196,.12);color:#9CF3E2;font-size:.8rem}#app .lk256{font:inherit;font-size:.82rem;color:#9AA7B3;background:none;border:0;text-decoration:underline;padding:12px 0 0;text-align:left}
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
