/* 359: histórias que duram várias semanas, tiradas de padrões que se repetem no futebol de verdade (nenhum caso, nome ou fala real).
   1. PERSEGUIDO PELA TORCIDA: nota baixa > vaia > você decide (defender, poupar ou deixar ele resolver) > ele vira o jogo ou pede pra sair.
   2. FORÇAR A SAÍDA: você segura uma proposta boa e o jogador falta ao treino > multar, conversar ou pôr à venda.
   3. DESPEDIDA DE ÍDOLO: vendeu um ídolo > homenagem ou saída sem festa. A torcida lembra.
   4. APRESENTAÇÃO: quem volta pra casa conta por quê.
   Uma história nova por vez. Tudo aparece em Time, Conversas, e no Jornal. Só na Carreira offline. */
var HS359={};
(function(){
 if(typeof R359==="undefined"||!R359.on||typeof CV339==="undefined"||typeof M198==="undefined")return;
 const on=R359.on,CF=HS359.CF={BOA:6.9,RUIM:5.9,VIRA:2,PRAZO:7,FORCA:.45,HOM:.25},ach=(X,id)=>squad(X).find(p=>p.id===id),tit=(X,p)=>M198.isTit(X,p),nome=p=>p.short||p.name;
 const n9=X=>X.car.played||0,fans=(X,v,t)=>{const c=X.car;c.fan=clamp(fanG(c)+v*100,0,100);if(t&&typeof fanLog==="function")fanLog(c,t,v*100)},news=(X,t)=>bibNews(X.car,t),nota=(X,t)=>{X.car.note=(X.car.note||"")+" "+t};
 const H=X=>X.car.hs9=X.car.hs9&&X.car.hs9.y===X.car.year?X.car.hs9:{y:X.car.year,L:[],n:0};HS359.H=H;
 const abre=(X,o)=>{H(X).L.push(o);H(X).n++};
 /* ---------- andamento depois de cada jogo ---------- */
 {const _c=carRec;carRec=function(X,Mx){const r=_c.apply(this,arguments);try{if(!on(X)||!X.season)return r;const y=X.car.year,h=H(X),n=n9(X);
   h.L=h.L.filter(o=>o.k==="adeus"?n-o.n<3:ach(X,o.id));
   /* nasce a perseguição: a vaia do jogo vira história */
   if(!h.L.some(o=>o.k==="vaia")&&h.n<4){const p=squad(X).find(p=>p.vaia===y&&p.vh9!==y&&!p.sad&&tit(X,p));if(p){p.vh9=y;abre(X,{k:"vaia",id:p.id,n,b:0,e:""});news(X,"Vaias pra "+p.name+": a torcida do "+X.car.me+" perdeu a paciência")}}
   h.L.filter(o=>o.k==="vaia").forEach(o=>{const p=ach(X,o.id),jg=(p.ms&&tit(X,p))||p.left,nt=p.nota;if(!o.e&&p.dfd&&p.dfd.y===y)o.e="defende";if(!jg||nt==null||o.ult===n)return;o.ult=n;
     if(nt>=CF.BOA){o.b++;if(o.b>=CF.VIRA){o.fim=1;p.moral=clamp((p.moral||0)+2,-5,5);if(p.sad&&p.sadW==="perseguido pela torcida"){p.sad=false;p.sadL=0;p.sadN=0}fans(X,.02,p.name+" calou as vaias");news(X,"Das vaias aos aplausos: "+p.name+" deu a volta por cima no "+X.car.me);nota(X,p.name+" calou as vaias: a torcida aplaudiu de pé.")}}
     else if(nt<=CF.RUIM&&o.e==="defende"&&!o.c){o.c=1;fans(X,-.02,"Defendeu "+p.name+" e ele seguiu mal");nota(X,"A torcida vaiou "+p.name+" de novo e cobrou você, que tinha defendido ele.")}
     if(!o.fim&&n-o.n>=CF.PRAZO&&!o.p){o.p=1;if(!p.sad){M198.setSad(X,p,2,"perseguido pela torcida");news(X,p.name+" sente o peso das vaias, e a família pede que ele mude de clube");nota(X,p.name+" não aguenta mais as vaias e quer falar com você.")}}
     if(n-o.n>=CF.PRAZO+10)o.fim=1});
   h.L.filter(o=>o.k==="forca").forEach(o=>{const p=ach(X,o.id);if(!p.sad||n-o.n>=8)o.fim=1;else if(!o.e&&n-o.n>=2&&!o.c){o.c=1;squad(X).forEach(q=>{if(q!==p)q.moral=clamp((q.moral||0)-.3,-5,5)});nota(X,"O grupo não entende por que "+p.name+" falta ao treino e nada acontece.")}});
   h.L=h.L.filter(o=>!o.fim)}catch(e){logE(e)}return r}}
 /* ---------- segurou a proposta: ele pode tentar forçar ---------- */
 {const _b=bidAns;bidAns=function(X,i,ok){const b=on(X)&&(X.car.bids||[])[i],p=b&&ach(X,b.id),id=p&&typeof idolOf==="function"?idolOf(p):0,v=b?b.price:0;const r=_b.apply(this,arguments);try{if(!p)return r;const h=H(X);
   if(!ok&&b.wants&&!b.prom&&(b.kind==="fora"||b.kind==="acima")&&p.sad&&["A","M"].includes(pfOf(p))&&id<2&&!h.L.some(o=>o.k==="forca")&&p.fc9!==X.car.year&&v>=cval(p)*1.2&&Math.random()<CF.FORCA){p.fc9=X.car.year;M198.setSad(X,p,3,"quer forçar a saída");delete p.cvD;abre(X,{k:"forca",id:p.id,n:n9(X),cl:b.club});news(X,p.name+" não aparece no treino do "+X.car.me+" depois de ver a proposta do "+b.club+" recusada");return r+" No dia seguinte ele não apareceu no treino."}
   if(ok&&!squad(X).includes(p)&&id>=1){abre(X,{k:"adeus",nm:p.name,t:id,j:p.gp||0,g:(p.cg||0)+(p.sg||0),n:n9(X),cl:b.club});news(X,(id>=3?"Fim de uma era: ":"Adeus: ")+p.name+" deixa o "+X.car.me+" depois de "+pl(p.gp||0,"jogo","jogos"))}}catch(e){logE(e)}return r}}
 /* ---------- quem chega conta por quê ---------- */
 {const _b=carBuy;carBuy=function(X,src,id){let v=null,p=null;try{if(on(X)&&src==="sa"){v=R359.volta(X.car,id);const x=mkList(X,"sa").find(z=>z.p.id===id);p=x&&x.p}}catch(e){}const r=_b.apply(this,arguments);try{if(!r&&p&&squad(X).includes(p)){const w=v&&v.w;if(w){news(X,p.name+" é apresentado no "+X.car.me+(/família/.test(w)?" e diz que a família pesou na volta":/seleção/.test(w)?" e diz que voltou pensando na seleção":/carreira/.test(w)?" e diz que queria fechar a carreira em casa":" e diz que só quer voltar a jogar"));fans(X,.01,"Chegada de "+p.name);p.moral=clamp((p.moral||0)+1,-5,5)}}}catch(e){logE(e)}return r}}
 /* ---------- cartões de decisão ---------- */
 const bt=(a,id,l,d,dis)=>`<button class="chip" data-act="h9" data-v="${a}" data-id="${id}"${dis?" disabled":""}><b>${l}</b><small>${d}</small></button>`;
 function carta(X,o){if(o.k==="adeus"){if(o.e)return "";const c=homV(X,o);return `<div class="card cv9 h9"><small class="h9S">Despedida</small><h3>${esc(o.nm)}</h3><p class="small">${pl(o.j,"jogo","jogos")} e ${pl(o.g,"gol","gols")} pelo clube. Ele foi pro ${esc(o.cl)}, e a torcida quer se despedir.</p><div class="t8B">${bt("hom",0,"Fazer uma homenagem",`Custa ${money(c)}. Recupera metade da torcida perdida e anima o grupo.`,X.car.cash<c)}${bt("sem",0,"Deixar sair sem festa","Sem custo. Parte da torcida vai reclamar do clube.")}</div></div>`}
  const p=ach(X,o.id);if(!p)return "";const top=(t,x)=>`<div class="cvH">${fig(p,{tag:"span",sm:true})}<div><small class="h9S">${t}</small><h3>${esc(p.name)}</h3><p class="small">${x}</p></div></div>`;
  if(o.k==="vaia"){const m=typeof ssMed==="function"?ssMed(p):null,s=`A torcida pega no pé dele${m!=null?`: nota média ${m.toFixed(1).replace(".",",")} no ano`:""}.`;
   if(o.e)return `<div class="card cv9 h9">${top("Perseguido pela torcida",s)}<p class="small muted">${o.e==="defende"?"Você defendeu ele em público.":o.e==="poupa"?"Você combinou de poupar ele por um jogo.":"Você deixou ele resolver em campo."} ${o.b?`Já fez ${pl(o.b,"jogo bom","jogos bons")}. Falta ${CF.VIRA-o.b} pra virar o jogo.`:`Com ${CF.VIRA} jogos bons, a torcida volta pro lado dele.`}</p></div>`;
   return `<div class="card cv9 h9">${top("Perseguido pela torcida",s+" O que você faz?")}<div class="t8B">${bt("defende",p.id,"Defender ele em público","Moral dele sobe. Se ele jogar mal de novo, a torcida cobra você.")}${bt("poupa",p.id,"Poupar no próximo jogo","Ele respira e volta com a cabeça melhor. Precisa ficar fora dos titulares.")}${bt("campo",p.id,"Deixar ele resolver em campo","Nada muda agora. Quem tem personalidade forte cresce com isso.")}</div></div>`}
  if(o.e)return "";return `<div class="card cv9 h9">${top("Faltou ao treino",`Ele quer ir pro ${esc(o.cl)} e a sua recusa não foi aceita. O que você faz?`)}<div class="t8B">${bt("multa",p.id,"Multar e afastar por 2 jogos","O grupo respeita. Ele fica fora 2 jogos e a moral dele cai.")}${bt("fala",p.id,"Chamar pra conversar","Abre a conversa agora. Ele está muito irritado.")}${bt("vende",p.id,"Colocar à venda","Ele volta a treinar. Os clubes sabem que você precisa vender.")}</div></div>`}
 const homV=(X,o)=>payroll(X)*.01*(o.t||1);
 const pend=X=>on(X)?H(X).L.filter(o=>!o.e):[];HS359.pend=pend;
 {const _t=CV339.tela;CV339.tela=function(){const h=_t.apply(this,arguments);try{if(!on(S)||CV339.st())return h;return H(S).L.map(o=>carta(S,o)).join("")+h}catch(e){logE(e)}return h}}
 {const _n=nvNeeds;nvNeeds=function(X){const L=_n.apply(this,arguments);try{if(X===S&&on(X)){const P=pend(X);if(P.length){const o=P[0],p=o.id&&ach(X,o.id);L.unshift({t:o.k==="vaia"?nome(p)+" virou alvo da torcida":o.k==="forca"?nome(p)+" faltou ao treino":"Despedida de "+o.nm,sub:"Você precisa decidir"+(P.length>1?". E mais "+(P.length-1):""),v:"conv",tone:"r"})}}}catch(e){logE(e)}return L}}
 {const _c=clubAct;clubAct=function(a,v,b){if(a!=="h9"||!S||!S.car)return _c.apply(this,arguments);const id=+b.dataset.id,h=H(S),o=h.L.find(x=>v==="hom"||v==="sem"?x.k==="adeus"&&!x.e:x.id===id&&!x.e),p=id&&ach(S,id);if(!o){render();return true}
  if(v==="hom"){const c=homV(S,o);if(S.car.cash>=c){S.car.cash-=c;o.e=1;fans(S,.015*Math.max(1,o.t),"Homenagem a "+o.nm);squad(S).forEach(q=>{q.moral=clamp((q.moral||0)+.4,-5,5)});news(S,"Mosaico, choro e aplauso: a torcida do "+S.car.me+" se despede de "+o.nm);fmsg=o.nm+" se despediu no gramado, com a arquibancada cantando o nome dele."}}
  else if(v==="sem"){o.e=1;fans(S,-.01,o.nm+" saiu sem homenagem");news(S,o.nm+" sai do "+S.car.me+" sem homenagem, e a torcida cobra a diretoria");fmsg="Ele saiu sem festa. Parte da torcida não gostou."}
  else if(p&&v==="defende"){o.e=v;p.dfd={y:S.car.year,n:n9(S)};p.moral=clamp((p.moral||0)+1.5,-5,5);news(S,"Técnico banca "+p.name+" e pede que a torcida jogue junto");fmsg="Você bancou "+nome(p)+" na coletiva. Ele agradeceu."}
  else if(p&&v==="poupa"){o.e=v;p.prD={n:n9(S)+1,y:S.car.year};p.moral=clamp((p.moral||0)+.5,-5,5);fmsg="Combinado: "+nome(p)+" fica fora do próximo jogo."}
  else if(p&&v==="campo"){o.e=v;const f=["Casca grossa","Líder","Vaidoso"].includes(perfOf(p));p.moral=clamp((p.moral||0)+(f?1:-.5),-5,5);fmsg=f?nome(p)+" gostou do desafio. Ele quer responder em campo.":nome(p)+" ficou quieto. Esperava mais apoio."}
  else if(p&&v==="multa"){o.e=v;p.unav=Math.max(p.unav||0,2);p.why="suspenso pelo clube";p.moral=clamp((p.moral||0)-1.5,-5,5);squad(S).forEach(q=>{if(q!==p)q.moral=clamp((q.moral||0)+.3,-5,5)});news(S,S.car.me+" multa e afasta "+p.name+" por faltar ao treino");fmsg=nome(p)+" foi multado e fica fora 2 jogos. O grupo aprovou."}
  else if(p&&v==="fala"){o.e=v;delete p.cvD;CV339.zera();CV339.comeca(p.id);htab="conv"}
  else if(p&&v==="vende"){o.e=v;p.sadL=Math.min(p.sadL||2,1);p.sadN=Math.min(p.sadN||5,5);fmsg=(typeof lstSet==="function"?lstSet(S,p.id,"venda"):"")||nome(p)+" foi colocado à venda e voltou a treinar."}
  save();render();try{window.scrollTo(0,0)}catch(e){}return true}}
 try{const s=document.createElement("style");s.textContent=".h9{border-left:4px solid #FF8A7A!important}.h9S{display:block;color:#FF8A7A;font-weight:700;font-size:.8125rem}";document.head.appendChild(s)}catch(e){}
})();
