/* 339 (30/dez, Marcel: "meu time não pode jogar bem em todas as situações", "treino sempre no 4-4-2 e do nada mudo pra 3-5-2",
   "tá mecânico, é só seguir o auxiliar"). Medido antes: a média de encaixe ia de 63 a 76 em QUALQUER plano e mexia menos de 1% no time;
   trocar de plano ou de formação no meio do jogo não custava nada.
   1. TIPO: cada jogador tem um jeito de jogar tirado dos atributos dele (pivô, ataca o espaço, volante que sai jogando...).
   2. O PLANO PEDE: cada plano pede três coisas do elenco. Tem, o time rende mais; não tem, rende menos. Equilibrado não pede nada.
   3. TREINO: plano e formação precisam ser treinados. Mudou pro que o time não conhece, rende menos na hora.
   4. O auxiliar diz o que vê e não entrega mais o botão pronto.
   Vale na Carreira offline, no Campeonato online (dos dois lados, desde a 339b), na Copa e na Temporada (nestas duas só o que o
   elenco tem, com força menor). Números em E339.CF. */
var E339={};
(function(){
 if(typeof mult!=="function"||typeof fitOf!=="function"||typeof PLANS==="undefined")return;
 const CF=E339.CF={FIT:.05,FITW:22,RAP:.6,KP:.045,KF:.045,MIN:40,BASE:55,OUT:65,UP:9,TR:7,DN:1.5,MF:12};
 const on=E339.on=()=>{try{return !!(S&&S.slots&&!S.tut2&&(S.car||S.mode==="copa"||S.mode==="temp"))}catch(e){return false}};
 const nome=p=>esc(p.short||p.name),nm=k=>PLANS[k][0].toLowerCase();
 /* ---------- 1. tipo do jogador ---------- */
 const TP={GOL:[["pes",["PAS"],"Goleiro que joga com os pés"]],
  ZAG:[["xer",["AER","FIS"],"Xerife"],["sai",["PAS"],"Zagueiro que sai jogando"],["rap",["VEL"],"Zagueiro rápido"]],
  LAT:[["apo",["VEL","PAS"],"Lateral que apoia"],["mar",["MAR","FIS"],"Lateral marcador"]],
  VOL:[["cao",["MAR","FIS"],"Cão de guarda"],["sai",["PAS"],"Volante que sai jogando"],["cor",["VEL","FIS"],"Volante de área a área"]],
  MEI:[["arm",["PAS"],"Armador"],["che",["FIN"],"Meia que chega na área"],["ope",["FIS","VEL"],"Meia operário"]],
  PON:[["vel",["VEL"],"Ponta velocista"],["fin",["FIN"],"Ponta que finaliza"],["cri",["PAS"],"Ponta que cria"]],
  ATA:[["piv",["AER","FIS"],"Pivô"],["esp",["VEL"],"Atacante que busca o espaço"],["mat",["FIN"],"Matador"]]};
 const TD={pes:"começa a jogada desde trás",xer:"ganha no alto e no corpo",sai:"acerta o primeiro passe",rap:"cobre as costas da linha",apo:"sobe e chega pra cruzar",mar:"fecha o lado e sobe pouco",cao:"rouba bola, mas não arma",cor:"cobre muito campo",
  arm:"dita o ritmo e dá o último passe",che:"aparece pra finalizar",ope:"corre e fecha espaço",vel:"decide na corrida",fin:"corta pra dentro e bate",cri:"serve quem está na área",piv:"segura a bola e briga no alto",esp:"sai da área e corre nas costas da zaga",mat:"precisa de pouca bola pra marcar"};
 const at=(p,L)=>L.reduce((a,k)=>a+((p.a||{})[k]||40),0)/L.length;
 function tipo(p,pos){pos=pos||(p.pos||[])[0];const L=TP[pos];if(!L||!p.a)return null;const o=pos==="GOL"?66:(p.ovr||60);let b=null;L.forEach(([k,A,n])=>{const v=at(p,A)-o;if(!b||v>b.v)b={k,n,v,d:TD[k]}});return b&&b.v>=2.5?b:{k:"com",n:pos==="GOL"?"Goleiro de linha do gol":"Completo",v:0,d:pos==="GOL"?"fica debaixo das traves":"faz um pouco de tudo, sem um forte claro"}}
 E339.tipo=tipo;
 /* ---------- 2. o que cada plano pede ---------- */
 /* [nome, posições (a primeira lista que existir no time), atributos, peso, falta] */
 const RQ={retranca:[["Velocidade na frente",[["ATA","PON"],["MEI"]],["VEL"],.45,"o contra-ataque não chega"],["Zaga forte no alto",[["ZAG"]],["AER"],.3,"a bola na área incomoda"],["Volante que marca",[["VOL"],["MEI"]],["MAR"],.25,"o meio não segura"]],
  posse:[["Saída de bola limpa",[["ZAG","VOL"]],["PAS"],.4,"a bola volta pra eles"],["Meio que cria",[["MEI"],["PON","VOL"]],["PAS"],.35,"o time roda e não chega"],["Laterais que apoiam",[["LAT"],["PON"]],["VEL","PAS"],.25,"falta opção aberta"]],
  pressao:[["Fôlego do meio pra frente",[["VOL","MEI","PON","ATA"]],["FIS"],.45,"o time não aguenta o ritmo"],["Zaga rápida",[["ZAG"]],["VEL"],.3,"sobra espaço nas costas"],["Quem rouba a bola",[["VOL","LAT"]],["MAR"],.25,"a pressão não vira roubada"]],
  area:[["Pivô na área",[["ATA"]],["AER","FIS"],.45,"o cruzamento não tem dono"],["Quem cruza bem",[["LAT","PON"]],["PAS"],.35,"a bola não chega boa"],["Alguém chegando de trás",[["MEI"],["PON","VOL"]],["FIN"],.2,"falta gente na segunda bola"]]};
 E339.RQ=RQ;
 const vivos=sl=>(sl||S.slots).filter(z=>z.p&&!z.out&&!z.hole);
 const nota=r=>clamp(50+6*r,5,95);
 function ref(L){const q=L.filter(z=>z.pos!=="GOL");return q.length?q.reduce((a,z)=>a+(z.p.ovr||60),0)/q.length:60}
 /* time inteiro num plano: F de 5 a 95 (50 é neutro) e as três exigências, uma por uma */
 function time(k,sl,fm){const L=vivos(sl),form=fm||S&&S.form;if(!RQ[k])return {F:50,rq:[]};const rf=ref(L);let F=0;
  const rq=RQ[k].map(([n,G,A,w,f])=>{let ps=[];for(const g of G){ps=L.filter(z=>g.includes(z.pos));if(ps.length)break}
   const v=ps.length?ps.reduce((a,z)=>a+at(z.p,A)*(canPlay(z.p,z.pos)?1:.92),0)/ps.length:rf-5,s=nota(v-rf);F+=w*s;return {n,A,s,f,ps:ps.map(z=>({p:z.p,v:Math.round(at(z.p,A))}))}});
  if(form&&!planFits(k,form))F-=CF.MF;/* online: ponto de treino em encaixe continua valendo */const fb=L.reduce((a,z)=>a+(z.p.fitB||0),0)/(L.length||1);if(fb)F+=fb*.8;return {F:clamp(F,5,95),rq,form:!form||planFits(k,form)}}
 E339.time=time;
 const plano=E339.plano=()=>{try{const q=planNear(S.ins,S,true);return q.k||q.near||(q.brk&&q.brk.k)||"equil"}catch(e){return "equil"}};
 /* melhor troca do banco pro plano (sem perder mais de 6 de nível) */
 function troca(k){if(!RQ[k])return null;const F0=time(k).F,bk=(S.bench||[]).concat(M&&!M.done?[]:S.res||[]);let b=null;
  S.slots.forEach((z,i)=>{if(!z.p||z.out||z.pos==="GOL")return;bk.forEach(p=>{if(!p||p.left||p.hurt||p.unav>0||p.pos[0]==="GOL"||!canPlay(p,z.pos)||ovrAt(p,z.pos)<ovrAt(z.p,z.pos)-6)return;
   const sl=S.slots.map((y,j)=>j===i?Object.assign({},y,{p}):y),F=time(k,sl).F;if(F>=F0+7&&(!b||F>b.F))b={F,F0,in:p,out:z.p,pos:z.pos}})});return b}
 E339.troca=troca;
 /* ---------- 3. treino de plano e formação ---------- */
 function sabe(car){if(!car)return null;if(!car.id9){const p={},f={},k=(()=>{try{return plano()}catch(e){return "equil"}})();Object.keys(RQ).forEach(x=>{p[x]=CF.BASE});Object.keys(FORMS).forEach(x=>{f[x]=CF.BASE});p[k]=95;f[S.form]=95;car.id9={p,f,tp:null,tf:null}}return car.id9}
 E339.sabe=sabe;
 const kp=k=>k==="equil"?100:S.car?(sabe(S.car).p[k]==null?CF.MIN:sabe(S.car).p[k]):100;
 const kf=f=>S.car?(sabe(S.car).f[f]==null?CF.MIN:sabe(S.car).f[f]):100;
 E339.kp=kp;E339.kf=kf;
 /* efeito no rendimento: junta o que o elenco tem com o que o time treinou */
 const efE=k=>clamp((time(k).F-50)/CF.FITW,-1,1)*CF.FIT*(k==="equil"?0:1)*(S.car?1:CF.RAP);
 const efT=(k,f)=>S.car?-(100-kp(k))/100*CF.KP-(100-kf(f))/100*CF.KF:0;

 E339.val=k=>efE(k)+efT(k,S.form);E339.melhor=()=>Object.keys(PLANS).sort((a,b)=>E339.val(b)-E339.val(a))[0];
 /* conta uma vez por cálculo do time (prof) e por tela; refazer a cada jogador pesava no celular */
 let C=null;const suja=()=>{C=null};
 function fator(){if(C&&C.x===S)return C.v;const k=plano();C={x:S,v:efE(k)+efT(k,S.form)};return C.v}
 E339.suja=suja;
 /* 339b: no Campeonato online a mesma conta vale pro outro técnico: o elenco dele também tem cara, e o plano com que ele entra é o treinado */
 let D=null;
 function fatorO(O){if(D&&D.o===O&&D.k===O.plan&&D.t===M.tick&&D.f===O.form)return D.v;if(!M.k0)M.k0={p:O.plan,f:O.form};const k=O.plan,F=time(k,O.slots,O.form).F,kp0=k==="equil"?100:k===M.k0.p?95:CF.OUT,kf0=O.form===M.k0.f?95:CF.OUT;
  D={o:O,k,t:M.tick,f:O.form,v:(k==="equil"?0:clamp((F-50)/CF.FITW,-1,1)*CF.FIT)-(100-kp0)/100*CF.KP-(100-kf0)/100*CF.KF};return D.v}
 E339.fatorO=fatorO;
 {const _p=prof;prof=function(T){if(T===S)C=null;return _p.apply(this,arguments)}}
 {const _r=render;render=function(){C=null;return _r.apply(this,arguments)}}
 E339.fator=fator;
 {const _m=mult;mult=function(T,s){const v=_m.apply(this,arguments);try{if(typeof S!=="undefined"&&S&&s.pos!=="GOL"&&on()){if(T===S)return v*(1+fator());if(S.car&&S.car.ol&&typeof M!=="undefined"&&M&&!M.done&&T===M.opp)return v*(1+fatorO(T))}}catch(e){}return v}}
 /* 339b: o que conta como treino é o que o time usou na maior parte do jogo, não o que estava no apito final */
 const usado=(m,c)=>{const u=m&&m.u9&&m.u9[c];return u?Object.keys(u).sort((x,y)=>u[y]-u[x])[0]:null};E339.usado=usado;
 {const _s=stepTick;stepTick=function(X,m){try{if(X&&X===S&&X.car&&m&&!m.done&&!m.paused&&on()){const u=m.u9||(m.u9={p:{},f:{}}),k=plano(),t=m.tick;if(m.u9t!==t){m.u9t=t;u.p[k]=(u.p[k]||0)+1;u.f[X.form]=(u.f[X.form]||0)+1}}}catch(e){}return _s.apply(this,arguments)}}
 {const _am=afterMatch;afterMatch=function(X){const ok=on()&&X===S&&X.car,k=ok?usado(M,"p")||plano():null,f=ok?usado(M,"f")||X.form:null;if(ok)sabe(X.car);const r=_am.apply(this,arguments);
  try{if(ok&&X.car){const q=sabe(X.car);const anda=(o,usa,tr)=>{Object.keys(o).concat(usa,tr||[]).filter((x,i,a)=>x&&a.indexOf(x)===i).forEach(x=>{const v=o[x]==null?CF.MIN:o[x];o[x]=clamp(v+(x===usa?CF.UP:0)+(x===tr?CF.TR:0)-(x!==usa&&x!==tr?CF.DN:0),CF.MIN,100)})};anda(q.p,k,q.tp);anda(q.f,f,q.tf)}}catch(e){logE(e)}return r}}
 /* ---------- encaixe de um jogador no plano atual (ficha, mercado, campinho) ---------- */
 {const _f=fitOf;fitOf=function(p,pos,i){if(!on())return _f.apply(this,arguments);try{pos=pos||p.pos[0];const k=i&&i!==S.ins?(planNear(i,null,true).k||"equil"):plano();if(!RQ[k])return 72;const rf=ref(vivos());let s=0,w=0;RQ[k].forEach(([n,G,A,pw])=>{if(G[0].includes(pos)){s+=pw*(at(p,A)-rf);w+=pw}});
   if(!w)return 72;return clamp(Math.round(66+2.4*s/w)-(canPlay(p,pos)?0:15),20,99)}catch(e){return 72}}}
 /* ---------- telas ---------- */
 const pal=F=>F>=66?["tem de sobra","ok"]:F>=54?["tem","ok"]:F>=44?["mais ou menos","mm"]:F>=32?["falta","no"]:["falta muito","no"];
 const plF=F=>F>=66?["Perfeito","ok"]:F>=54?["Bom","ok"]:F>=44?["Razoável","mm"]:F>=32?["Fraco","no"]:["Péssimo","no"];
 const trT=v=>v>=90?["treinado","ok"]:v>=70?["pegando","mm"]:["cru","no"];
 const FRM={PAS:"passe",VEL:"velocidade",AER:"jogo aéreo",FIS:"físico",MAR:"marcação",FIN:"finalização"};
 function contra(k){try{if(!M||!M.opp||M.done)return null;if(scr==="pre"){const q=D338.prepAntes(),x=q&&q.op.find(o=>o[0]===k);return x?[x[1]+"%",x[1]>=60?"ok":x[1]>=35?"mm":"no"]:null}
   if(scr==="match"){const o=M.opp.plan;if(COUNTER[o]&&COUNTER[o].includes(k))return ["ganha","ok"];if(COUNTER[k]&&COUNTER[k].includes(o))return ["perde","no"];return ["igual","mm"]}}catch(e){}return null}
 function tabela(){const at0=plano(),cx=Object.keys(PLANS).map(k=>[k,contra(k)]),tem=cx.some(x=>x[1]);
  const cel=(x,t)=>`<span class="i9c ${x[1]}"><b>${x[0]}</b><small>${t}</small></span>`;
  return `<div class="i9T">${cx.map(([k,c])=>{const F=time(k).F;return `<button class="i9L${k===at0?" on":""}" data-act="plan" data-v="${k}" aria-pressed="${k===at0}"><span class="i9N">${esc(PLANS[k][0])}${k===at0?"<em>em uso</em>":""}</span><span class="i9R">${tem?cel(c||["?","mm"],"contra eles"):""}${k==="equil"?cel(["Neutro","mm"],"seu elenco"):cel(plF(F),"seu elenco")}${S.car?cel([Math.round(kp(k))+"%",trT(kp(k))[1]],"treino"):""}</span></button>`}).join("")}</div>`}
 function detalhe(k){if(!RQ[k])return `<p class="small muted">Equilibrado não pede nada especial do elenco: não ajuda nem atrapalha, e o time já sabe de cor.</p>`;const t=time(k),x=troca(k);
  return `<h4>O que ${esc(nm(k))} pede</h4>${t.rq.map(r=>{const w=pal(r.s);return `<div class="i9Q"><span class="i9D ${w[1]}"></span><div><b>${r.n}: ${w[0]}</b><small>${r.ps.length?r.ps.sort((a,b)=>b.v-a.v).slice(0,5).map(q=>nome(q.p)+" "+q.v).join(", ")+" em "+r.A.map(a=>FRM[a]).join(" e "):"ninguém nessa função na formação atual"}${w[1]==="no"?". Sem isso, "+r.f:""}</small></div></div>`}).join("")}
   ${t.form?"":`<p class="small i9W">O ${esc(S.form)} não ajuda esse plano.</p>`}
   ${x?`<p class="small i9X"><b>Peça que muda isso:</b> ${nome(x.in)} (${esc((tipo(x.in,x.pos)||{}).n||"")}, ${Math.round(ovrAt(x.in,x.pos))}) no lugar de ${nome(x.out)} (${esc((tipo(x.out,x.pos)||{}).n||"")}, ${Math.round(ovrAt(x.out,x.pos))}).</p>`:""}`}
 function formas(){if(!S.car)return "";const f=S.form,v=kf(f);return `<p class="small"><b>${esc(f)}:</b> ${v>=90?"o time joga de olho fechado.":v>=70?"o time está pegando as posições.":"o time quase não treinou assim. Vai se perder até pegar o jeito."} (${Math.round(v)}%)</p>`}
 function cartao(){const jogo=typeof scr!=="undefined"&&scr==="match";return `<div class="i9 famC"><h3>A cara do seu time</h3><p class="small muted">${jogo?"Mudar agora vale na hora, pro bem e pro mal.":"Nenhum elenco serve pra tudo. Toque num plano pra usar."}</p>${tabela()}${detalhe(plano())}${formas()}</div>`}
 E339.cartao=cartao;
 {const _t=tactic;tactic=function(){let h=_t.apply(this,arguments);try{if(!on()||scr==="setup")return h;
   if(/<div class="famC small">/.test(h))h=h.replace(/<div class="famC small">[\s\S]*?<\/div>/,()=>cartao());else h+=cartao();
   h=h.replace(/<div class="grid2">(?:<button class="chip" data-act="plan"[^>]*>[^<]*<\/button>)+/,'<div class="grid2">').replace(/<div class="lb">Planos prontos<\/div><p class="muted small"[^>]*>[^<]*<\/p>/,"");
   if(S.car)h=h.replace(/(data-act="reform" data-v="([^"]+)" aria-pressed="[^"]+">)([^<]+)<\/button>/g,(m,a,f,t)=>`${a}${t}<small class="i9F ${trT(kf(f))[1]}">${Math.round(kf(f))}%</small></button>`);
   /* a tabela vem logo depois da formação */
   const i=h.indexOf('<div class="i9 famC">'),j=h.indexOf('<div class="grid2">');if(i>0&&j>=0&&j<i){const e=h.lastIndexOf("</div>")+6,c=cartao();h=h.replace(c,"");const jj=h.indexOf('<div class="grid2">');h=h.slice(0,jj)+c+h.slice(jj)}}catch(e){logE(e)}return h}}
 /* treino da semana: um plano e uma formação de reserva */
 {const _h=trainH;trainH=function(){let h=_h.apply(this,arguments);try{if(!on()||!S.car)return h;const q=sabe(S.car),b=(k,v,t,on,n)=>`<button class="chip" data-act="i9tr" data-k="${k}" data-v="${v}" aria-pressed="${on}">${esc(t)} <small>${Math.round(n)}%</small></button>`;
   const c=`<div class="i9 i9Tr"><h3>Treino tático</h3><p class="small muted">O que você usa no jogo o time já treina. Aqui você prepara uma segunda opção: sobe ${CF.TR} por jogo. O que fica parado vai sendo esquecido.</p><div class="lb">Segundo plano</div><div class="row">${Object.keys(RQ).map(k=>b("tp",k,PLANS[k][0],q.tp===k,kp(k))).join("")}</div><div class="lb" style="margin-top:10px">Segunda formação</div><div class="row">${Object.keys(FORMS).map(f=>b("tf",f,f,q.tf===f,kf(f))).join("")}</div></div>`;
   const i=h.indexOf('<div class="habTC">');return i>=0?h.slice(0,i)+c+h.slice(i):h+c}catch(e){logE(e)}return h}}
 {const _c=clubAct;clubAct=function(a,v,b){if(a==="i9tr"&&S&&S.car){const q=sabe(S.car),k=b.dataset.k;q[k]=q[k]===v?null:v;if(typeof save==="function")save();render();return true}return _c.apply(this,arguments)}}
 /* pré-jogo: a mesma tabela no lugar do botão que entregava a resposta */
 if(V.pre){const _p=V.pre;V.pre=function(){let h=_p.apply(this,arguments);try{if(on()&&M&&M.opp&&ptab==="adv"){h=h.replace(/(<div class="card d3C"><h3>Preparação<\/h3>[\s\S]*?)<button class="btn alt" data-act="plan"[^>]*>[^<]*<\/button>(<\/div>)/,"$1$2");
   const i=h.indexOf('<div class="card d3C"><h3>Preparação</h3>');if(i>=0){const e=h.indexOf("</div>",i)+6;h=h.slice(0,e)+`<div class="card">${cartao()}</div>`+h.slice(e)}}}catch(e){logE(e)}return h}}
 /* parada técnica: o auxiliar conta o que vê; a decisão é na Tática */
 function leitura(){const o=M.opp.plan,k=plano(),L=(COUNTER[o]||[]).map(x=>[x,time(x).F,kp(x)]),nT=x=>x[0]==="equil"||(x[1]>=44&&x[2]>=70);
  if(COUNTER[o]&&COUNTER[o].includes(k))return "Nosso jeito está incomodando eles. O que falta agora é perna e capricho.";
  const s=L.map(x=>`${nm(x[0])} (${x[0]==="equil"?"o time sabe":"elenco "+plF(x[1])[0].toLowerCase()+", treino "+Math.round(x[2])+"%"})`).join(" ou ");
  return `Eles ${WHYP[o]}. Contra isso: ${s}. ${L.some(nT)?"Dá pra tentar.":"Não é a nossa: mudar pode custar mais do que ajuda."}`}
 E339.leitura=leitura;
 if(V.match){const _v=V.match;V.match=function(){let h=_v.apply(this,arguments);try{if(on()&&M&&!M.done&&M.opp&&["p1","ht","p2","red"].includes(M.paused))
   h=h.replace(/(<p class="v2DecT">)Eles jogam com [^<]*(<\/p><div class="v2DecB">)<button class="btn" data-act="plan"[^>]*>[^<]*<\/button>/,(m,a,b)=>a+esc(leitura())+b+'<button class="btn" data-act="tab" data-v="tat">Ver a tática</button>').replace(/ recomenda<\/p>/," diz</p>")}catch(e){logE(e)}return h}}
 /* ficha: o tipo logo no alto, e pra que plano ele serve */
 {const _f=fichaH;fichaH=function(p){let h=_f.apply(this,arguments);try{if(!p||!p.a||!S)return h;const t=tipo(p);if(!t)return h;const rf=on()?ref(vivos()):p.ovr,sv=Object.keys(RQ).map(k=>{let s=0,w=0;RQ[k].forEach(([n,G,A,pw])=>{if(G[0].includes(p.pos[0])){s+=pw*(at(p,A)-rf);w+=pw}});return [k,w?s/w:-99]}).filter(x=>x[1]>=3).sort((a,b)=>b[1]-a[1]).map(x=>nm(x[0]));
   const c=`<div class="kv i9K"><b>${esc(t.n)}</b><br><span class="small">${cap9(t.d)}.${sv.length?" Bom pra "+sv.slice(0,2).join(" e ")+".":" Não é peça-chave de nenhum plano."}</span></div>`,i=h.indexOf('<div class="habTop">'),k=i>=0?i:h.indexOf('<div class="kv">');h=k>=0?h.slice(0,k)+c+h.slice(k):h+c;h=h.replace(/(<p class="small" style="margin:6px 0 0">)(Joga de )/,(m,a,b)=>`${a}<b class="i9J">${esc(t.n)}</b><br>${b}`)}catch(e){logE(e)}return h}}
 if(typeof rosterH==="function"){const _r=rosterH;rosterH=function(){let h=_r.apply(this,arguments);try{const q=new Map(squad(S).map(p=>[String(p.id),p]));h=h.replace(/(data-act="rSel" data-id="(\d+)">[\s\S]*?<small>)/g,(m,a,id)=>{const t=q.has(id)&&tipo(q.get(id));return t?a+esc(t.n)+", ":m})}catch(e){logE(e)}return h}}
 const cap9=t=>t.charAt(0).toUpperCase()+t.slice(1);
 /* mercado: o tipo aparece na lista */
 if(V.hub){const _h=V.hub;V.hub=function(){let h=_h.apply(this,arguments);try{if(S&&S.car&&htab==="merc"&&mk.tab==="buy"){let L=null;h=h.replace(/(<button class="pkr[^"]*" data-act="mSel" data-id="(\d+)">[\s\S]*?<span class="eln"><b>[^<]*<\/b><small>)/g,(m,a,id)=>{L=L||mkList(S,mk.src);const x=L.find(q=>q.p.id===+id),t=x&&tipo(x.p);return t?a+esc(t.n)+" · ":m})}}catch(e){logE(e)}return h}}
 try{if(typeof document!=="undefined"&&document.head&&document.createElement){const st=document.createElement("style");st.textContent=`
 html body #app .famC.i9{background:none;border:0;padding:0;box-shadow:none}.grid5:has(.i9F){display:grid!important;grid-template-columns:repeat(3,1fr)!important;overflow:visible!important}.grid5:has(.i9F) .chip{flex-direction:column;min-width:0;width:100%;line-height:1.2}.i9{margin:12px 0}.i9 h3{margin:0 0 4px}.i9 h4{margin:14px 0 6px;font-size:1rem}.i9 p{margin:6px 0}.card>.i9{margin:0}
 .i9T{display:flex;flex-direction:column;gap:8px;margin-top:8px}.i9L{display:block;width:100%;text-align:left;padding:10px 12px;border-radius:14px;border:1.5px solid rgba(255,255,255,.12);background:rgba(255,255,255,.03);color:inherit;font:inherit;min-height:44px}
 .i9L.on{border-color:#2EE6C4;background:rgba(46,230,196,.08)}.i9N{display:flex;justify-content:space-between;align-items:center;font-weight:700;font-size:1rem}.i9N em{font-style:normal;font-size:.8125rem;color:#2EE6C4}
 .i9R{display:flex;gap:10px;margin-top:6px}.i9c{flex:1;min-width:0;display:flex;flex-direction:column}.i9c b{font-size:.9375rem;line-height:1.2}.i9c small{font-size:.8125rem;color:#9AA7B4}
 .i9c.ok b{color:#2EE6C4}.i9c.mm b{color:#F2C94C}.i9c.no b{color:#FF8A7A}
 .i9Q{display:flex;gap:10px;margin:8px 0}.i9Q small{display:block;font-size:.875rem;color:#B4C0CB;line-height:1.35}.i9D{flex:none;width:12px;height:12px;margin-top:5px;border-radius:50%;background:#F2C94C}.i9D.ok{background:#2EE6C4}.i9D.no{background:transparent;border:3px solid #FF8A7A;border-radius:3px}
 .i9X{padding:10px 12px;border-radius:12px;background:rgba(46,230,196,.09)}.i9W{color:#FF8A7A}.i9F{display:block;font-size:.75rem;font-weight:600}.i9F.ok{color:#2EE6C4}.i9F.mm{color:#F2C94C}.i9F.no{color:#FF8A7A}[aria-pressed=true]>.i9F{color:inherit}
 .i9Tr .row{gap:8px;flex-wrap:wrap}.i9J{color:#2EE6C4}.i9K{border-left:3px solid #2EE6C4;padding-left:10px}`;document.head.appendChild(st)}}catch(e){}
})();
