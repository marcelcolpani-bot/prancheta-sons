let spinT=null;
function spin(){
  const el=document.getElementById("rolT"),ls=document.querySelector(".plist");if(!el)return;
  if(window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches){S.spin=false;return}
  let n=0;ls.style.opacity=.15;
  spinT=setInterval(()=>{n++;if(n>9){clearInterval(spinT);el.textContent=el.dataset.real;ls.style.opacity=1;S.spin=false;return}const t=pick(S.pool);el.textContent=t[0]+" "+t[1]},65);
}
/* sketch 65: re-desenhar a mesma tela mantém as seções abertas e a rolagem (bug do Silvio: "fecha e sobe") */
function dKey(d){const s=d.querySelector("summary");return (s?s.textContent:"").replace(/[\d.,]+/g,"#").replace(/\s+/g," ").trim().slice(0,60)}
function dSnap(){const m={},n={};$.querySelectorAll("details").forEach(d=>{const k=dKey(d);n[k]=(n[k]||0)+1;m[k+"@"+n[k]]=d.open});return m}
function dRest(m){const n={};$.querySelectorAll("details").forEach(d=>{const k=dKey(d);n[k]=(n[k]||0)+1;const v=m[k+"@"+n[k]];if(v===true&&!d.open)d.open=true})}
let RSK="";
function render(){clearInterval(spinT);const sk=[scr,typeof htab!=="undefined"?htab:"",typeof ptab!=="undefined"?ptab:"",typeof tab!=="undefined"?tab:"",typeof stab!=="undefined"?stab:""].join("|"),same=sk===RSK&&$.firstChild,dm=same?dSnap():null,y=window.scrollY||0;RSK=sk;$.innerHTML=V[scr]();if(same){dRest(dm);if(y&&Math.abs((window.scrollY||0)-y)>2)window.scrollTo(0,y)}sndSync();if(scr==="draft"&&S.spin)spin();if(scr==="match")movePitch();fxAfter();if(scr==="cfim"&&S.car&&S.car.end){const e=S.car.end,k="cf"+e.y;if(!CNT[k]&&!e.fired&&(e.pos===1||e.cup||e.up||e.kc||e.km)){CNT[k]=1;setTimeout(()=>confete(e.pos===1||e.kc?150:90),350)}}}
/* sketch 67: ficha aberta (id selF) vem pra vista; sem âncora, mantém a rolagem em vez de jogar pro topo */
function toSel(){const el=document.getElementById("selF");if(!el||!el.getBoundingClientRect)return;const y=el.getBoundingClientRect().top+(window.scrollY||0)-12;window.scrollTo(0,Math.max(0,y))}
function go(s){apm="";if(s==="home")CS=null;scr=s;fine=false;sub=null;swp=null;fx=null;hold=0;fmsg="";if(s==="hub")htab="jogo";if(s==="pre")ptab="adv";render();window.scrollTo(0,0)}
function endSave(){if(S.mode!=="copa")return;if(M.league){if(!M.applied){grpApply(S,M);M.applied=true}if(S.grp.out)clearSave()}else if(!(M.win&&S.stage<3))clearSave()}
function playFx(q,done){
  if(!q.length){fx=null;hold=0;M.sgf=M.gf;M.sga=M.ga;done();return}
  const e=q.shift();fx={ev:e,ph:"pre"};render();
  timer=setTimeout(()=>{if(!fx)return;fx.ph="res";if(e.goal){sfxGoal(e.us,e);if(e.us)M.sgf++;else M.sga++;if(e.g)e.g.hid=false}else if(typeof sfxUuuh==="function")sfxUuuh(e.us);render();if(e.goal&&!fast){fxShake(e.us);if(e.us)confete(70)}
    timer=setTimeout(()=>playFx(q,done),fast?350:(e.goal?(rmOn()?1800:3200):(!e.us?1500:900)))},fast?220:850);
}
function pkStart(){pk={P:pensInit(S,M),phase:"pick",cur:null};go("pens")}
/* sketch 65: medidor de força dos pênaltis (vai e volta em PKPER ms); o valor sai do relógio, não do desenho */
let PKAUTO=false;const PKPER=1100;/* 345: igual ao pênalti do jogo (PER, sketch230) */
const pkVal=()=>{const t=((Date.now()-(pk.t0||0))%(2*PKPER))/PKPER;return (t<1?t:2-t)*100};
function pkTick(){if(!pk||pk.phase!=="aim")return;const n=document.getElementById("pkNeedle");if(n)n.style.left=pkVal().toFixed(1)+"%";if(typeof requestAnimationFrame==="function")requestAnimationFrame(pkTick)}
function pkRun(){clearTimeout(timer);const P=pk.P;if(P.done){pk.phase="done";pk.cur=null;render();return}
  const nx=pensNext(S,P);if(!nx.us&&!PKAUTO){pk.phase="gk";pk.cur={us:false,name:nx.p.name,ph:"gk"};render();return}
  if(nx.us&&!PKAUTO){pk.phase="aim";pk.cur={us:true,name:nx.p.name,ph:"aim"};pk.t0=Date.now()-Math.random()*PKPER;render();pkTick();return}
  pk.phase="run";pk.cur={us:nx.us,name:nx.p.name,ph:"pre"};render();
  timer=setTimeout(()=>{const r=pensKick(S,P);pk.cur=Object.assign({ph:"res"},r);render();timer=setTimeout(pkRun,fast?500:1300)},fast?350:1100)}
function loop(){clearTimeout(timer);if(M.done){if(M.pensPending){pkStart();return}endSave();stab="res";go("sumula");return}if(M.paused){tab=M.alert?"time":"aux";render();window.scrollTo(0,0);return}
  timer=setTimeout(()=>{const lg=M.log.length,gn=M.goals.length;M.sgf=M.gf;M.sga=M.ga;stepTick(S,M);if(typeof refWh==="function"&&!fast)refWh(lg);
    {const c=M.cur;M.ball=[clamp(50+((c.us.ATK/c.th.DEF)-(c.th.ATK/c.us.DEF))*70+(Math.random()*26-13),12,88),15+Math.random()*70]}
    hold=M.log.length-lg;const ng=M.goals.slice(gn);ng.forEach(g=>{g.hid=true});let gi=0;const q=M.ev.map(e=>Object.assign({},e,{g:e.goal?ng[gi++]:null}));
    const after=()=>{if(M.done&&M.pensPending){render();timer=setTimeout(pkStart,900);return}if(M.done){endSave();render();timer=setTimeout(()=>{stab="res";go("sumula")},900);return}if(M.paused){loop();return}render();loop()};
    if(q.length)playFx(q,after);else{hold=0;after()}
  },fast?150:520)}
function place(code){const p=S.offer.players.find(x=>x.id===S.sel);if(!p||!dests(S,p).includes(code))return;
  const i=+code.slice(1);if(code[0]==="s")S.slots[i].p=p;else S.bench[i]=p;if(p.leg)S.taken.push(p.name);S.sel=null;S.round++;S.spin=true;
  if(S.round>NPICK){if(S.mode==="carr"){carSeason(S);save();go("hub")}else if(S.mode==="temp"){S.season=mkSeason(S,setup.len);save();go("hub")}else{S.grp=mkGroup(S);save();M=startMatch(S,S.grp.teams[0]);M.league=true;M.label="Grupo, jogo 1";go("pre")}}else{S.offer=mkOffer(S);if(S.mode==="carr")save();render()}}
$.addEventListener("click",e=>{const b=e.target.closest("[data-act]");if(!b||b.disabled)return;const a=b.dataset.act,v=b.dataset.v,i=+b.dataset.i;if(sndOn)ac();
  if(typeof clubAct==="function"&&clubAct(a,v,b))return;
  if(a==="exitSave"){clearTimeout(timer);save();go("home");return}
  if(a==="go"){clearTimeout(timer);go(b.dataset.to)}
  else if(a==="form"){setup.form=v;render()}
  else if(a==="tab"){tab=v;sub=null;swp=null;render()}
  else if(a==="ptab"){ptab=v;sub=null;swp=null;fine=false;render()}
  else if(a==="stab"){stab=v;render()}
  else if(a==="htab"){htab=v;sub=null;swp=null;render()}
  else if(a==="rmT"){RMU=!RMU;try{localStorage.setItem("prancheta-rm",RMU?"1":"0")}catch(e){logE(e)}rmApply();render()}
  else if(a==="apRoll"){apm=apRoll(S,+b.dataset.id)||"Apelido trocado.";save();render()}
  else if(a==="apSet"){const el=document.getElementById("apIn"+b.dataset.id),t=v!=null?v:(el?el.value:"");apm=apSet(S,+b.dataset.id,t)||"Apelido salvo.";save();render()}
  else if(a==="plan"){Object.assign(curIns(),planIns(v));if(scr!=="setup")setRoles(S);if(M)M.cur=null;render()}
  else if(a==="ins"){curIns()[b.dataset.k]=+v;if(M)M.cur=null;render()}
  else if(a==="role"){S.slots[i].role=+v;syncRoles(S);if(M)M.cur=null;render()}
  else if(a==="reform"){if(v===S.form)return;syncRoles(S);reform(S,v);S.auto={};sub=null;swp=null;M.cur=null;if(scr==="match")M.log.unshift({m:M.min,t:"Mudança de formação: "+v});
    const im=S.slots.filter(z=>z.p&&!z.out&&!canPlay(z.p,z.pos));fmsg="Formação mudou para o "+v+". "+(im.length?pl(im.length,"jogador ficou","jogadores ficaram")+" fora de posição: "+im.map(z=>z.p.short+" de "+POSN[z.pos].toLowerCase()).join(", ")+". Veja na aba do time e troque quem precisar.":"Todo mundo ficou numa posição de origem.");render()}
  else if(a==="fine"){fine=!fine;render()}
  else if(a==="mode"){setup.mode=v;setup.ins=Z();if(v==="carr"){setup.cpais="BR";setup.cworld=mkWorld("BR");carCols({world:setup.cworld});setup.cdiv=null;setup.cclub=null;setup.copts=[];go("cnew")}else go("setup")}
  else if(a==="cPais"){setup.cpais=CT[v]?v:"BR";setup.cworld=mkWorld(setup.cpais);carCols({world:setup.cworld,pais:setup.cpais});setup.cdiv=null;setup.cclub=null;setup.copts=[];render()}
  else if(a==="cDiv"){const d=+v,L=setup.cworld[d].slice().sort((x,y)=>y.r-x.r);setup.cdiv=d;setup.cclub=null;setup.copts=[pick(L.slice(1,4)),pick(L.slice(6,10)),pick(L.slice(11,15))].map(c=>{const rank=L.indexOf(c)+1;return {n:c.n,rank,goal:goalOf(rank)}});render()}
  else if(a==="cClub"){setup.cclub=v;render()}
  else if(a==="rSel"){fmsg="";apm="";const id=+b.dataset.id,res=S.res||[],inR=x=>res.some(p=>p.id===x);
    if(rsel===null||rsel===id||inR(rsel)===inR(id)){rsel=rsel===id?null:id;render();if(rsel)toSel();return}
    const ok=inR(rsel)?carSwap(S,rsel,id):carSwap(S,id,rsel);rsel=null;if(ok)save();render()}
  else if(a==="rUp"){if(carUp(S,rsel)){rsel=null;save()}render()}
  else if(a==="pt"){M.pt=v;render()}
  else if(a==="spon"){const o=sponOffers(S.car)[i];if(!o)return;S.car.spon=o;save();go("hub")}
  else if(a==="stUp"){const er=stUp(S,v);fmsg=er||STN[v]+" subiu para o nível "+stOf(S.car)[v]+".";if(!er)save();render()}
  else if(a==="cDif"){setup.cdif=+v;render()}
  else if(a==="snd"){sndOn=!sndOn;try{localStorage.setItem("prancheta-som",sndOn?"1":"0")}catch(e){logE(e)}if(sndOn)ac();render()}
  else if(a==="bidOk"||a==="bidNo"){fmsg=bidAns(S,i,a==="bidOk");save();render();window.scrollTo(0,0)}
  else if(a==="mTab"){mk.tab=v;mk.sel=null;fmsg="";render()}
  else if(a==="mPos"){mk.pos=v;mk.sel=null;render()}
  else if(a==="mSort"){mk.sort=v;render()}
  else if(a==="mAge"){mk.age=mk.age===v?"":v;mk.sel=null;render()}
  else if(a==="mAff"){mk.aff=!mk.aff;mk.sel=null;render()}
  else if(a==="mClr"){Object.assign(mk,{club:"",pos:"",q:"",nat:"",age:"",ovr:"",aff:false,sel:null});render()}
  else if(a==="mSel"){mk.sel=mk.sel===+b.dataset.id?null:+b.dataset.id;fmsg="";render();if(mk.sel)toSel()}
  else if(a==="mBuy"||a==="mSellOk"){const buy=a==="mBuy",it=buy?mkList(S,mk.src).find(x=>x.p.id===mk.sel):null,p=buy?it&&it.p:squad(S).find(x=>x.id===mk.sel);if(!p)return;
    const val=buy?it.price:cval(p)*0.7,err=buy?carBuy(S,it.s||mk.src,p.id):carSell(S,p.id);
    if(err&&buy&&/recusou|também quer/.test(err))save();fmsg=err||(buy?p.name+" chegou por "+money(val)+". Veja em Time, Elenco, se ele ficou entre os relacionados.":p.name+" foi vendido por "+money(val)+"."+(S.car.note||""));S.car.note="";if(!err){mk.sel=null;save()}render();window.scrollTo(0,0)}
  else if(a==="wSel"){wsel=wsel===+b.dataset.id?null:+b.dataset.id;fmsg="";render()}
  else if(a==="wOut"||a==="wFree"||a==="wSkip"){const w=S.car.win,pk=w.packs[w.i];
    if(a!=="wSkip"){const p=pk.pl.find(x=>x.id===wsel);if(!p)return;const out=a==="wOut"?squad(S).find(x=>x.id===+b.dataset.id):null;
      if(a==="wOut"&&!out)return;
      if(out&&out.pos[0]==="GOL"&&p.pos[0]!=="GOL"&&squad(S).filter(x=>x.pos[0]==="GOL").length<2){fmsg=out.name+" é o único goleiro do elenco. Ele só sai se entrar outro goleiro.";render();return}
      if(!winTake(S,p,out?out.id:null))return;w.log.push(p.name+" chegou"+(out?" no lugar de "+out.name:""))}
    wsel=null;fmsg="";w.i++;if(w.i>=w.packs.length){carStart(S);save();go("hub")}else{save();render();window.scrollTo(0,0)}}
  else if(a.slice(0,3)==="grp"){grpClick(a,v,i)}
  else if(a==="ownBuy"){const N=ownBuy(S,i);if(!N)return;if(N!==S){S=N;M=null;save();go("draft")}else{save();render();window.scrollTo(0,0)}}
  else if(a==="ownSell"){if(ownSell(S)){save();render();window.scrollTo(0,0)}}
  else if(a==="ownDraw"){ownDraw(S);save();render()}
  else if(a==="ownPut"){const x=ownPut(S,v);fmsg=x?money(x)+" saíram do seu bolso e entraram no caixa do clube.":"";save();render()}
  else if(a==="cStay"){carStay(S);wsel=null;save();go(S.car.phase==="renov"?"renov":"janela")}
  else if(a==="renOk"||a==="renNo"){fmsg=renAns(S,+b.dataset.id,a==="renOk");save();render()}
  else if(a==="renAll"){const L=renList(S);L.forEach(y=>renAns(S,y.p.id,true));fmsg=L.length+" contratos renovados.";save();render()}
  else if(a==="renY"){const x=(S.car.ren||[]).find(r=>r.id===+b.dataset.id);if(x){x.yrs=+v;save();render()}}
  else if(a==="renGo"){if(renList(S).length)return;carWin(S);wsel=null;save();go("janela")}
  else if(a==="train"){S.car.train=v;save();render()}
  else if(a==="loan"){const p=squad(S).find(x=>x.id===+b.dataset.id);if(!p)return;const er=carLoan(S,p.id);fmsg=er||p.name+" foi emprestado ao "+S.car.lastLoan+" até o fim do ano. O clube de lá paga o salário.";if(!er){rsel=null;mk.sel=null;save()}render();window.scrollTo(0,0)}
  else if(a==="natYes"){carFix(S);S.car.nat.on=true;S.car.nat.since=S.car.year;S.car.nat.bad=0;save();render()}
  else if(a==="natPlay"){natGo()}
  else if(a==="bkOut"){bkOut(v)}
  else if(a==="bkIn"){const t=$.querySelector('[data-bk="txt"]');bkIn(t?t.value:"")}
  else if(a==="bkFile"){bkPick()}
  else if(a==="cJoin"){const o=S.car.end.offers[i];if(!o)return;S=carJoin(S,o);M=null;save();go("draft")}
  else if(a==="len"){setup.len=v;render()}
  else if(a==="startDraft"){M=null;if(setup.mode==="carr"){const car=carNew(setup.cworld,setup.cdiv,setup.cclub,setup.len,setup.cdif||0,setup.cpais||"BR");if(setup.ctec)car.tec=setup.ctec;S=newRun(setup.form,setup.ins,"carr",car.pool);S.car=car;save()}else S=newRun(setup.form,setup.ins,setup.mode);go("draft")}
  else if(a==="prep"){prepJogo();go("pre")}
  else if(a==="cont"){if(S.mode==="nat"){natCont();return}if(S.car){devRun();carRec(S,M);carMoral(S,M)}afterMatch(S);
    if(S.mode!=="copa"){seasonApply(S.season,S,M);const more=seasonEvent(S.season,S);if(S.car&&more)carTick(S);
      if(S.mode==="carr"){if(!more&&natDue(S)){natStart();return}if(!more)carEnd(S);save();go(more?(grpAsk(S)?"grupo":"hub"):"cfim")}else{if(more)save();else clearSave();go(more?"hub":"fim")}}
    else if(!S.grp.done){save();M=startMatch(S,S.grp.teams[S.grp.round]);M.league=true;M.label="Grupo, jogo "+(S.grp.round+1);go("pre")}
    else{if(!M.league){S.used=(S.used||[]).concat(M.opp.key);S.stage++}save();M=startMatch(S,mkOpp(S.stage,S.used));M.label=STAGES[S.stage];go("pre")}}
  else if(a==="speed"){fast=v==="1";render()}
  else if(a==="resumeSave"){const d=loadSave(v);if(!d)return;CS=null;S=d.S;UID=Math.max(UID,d.uid||99999);S.rules=RULES[S.mode];S.pool=S.mode==="carr"?S.car.pool:S.mode==="temp"?CLUBS:TEAMS;S.sel=null;sub=null;swp=null;wsel=null;M=null;
    if(S.mode==="carr"){carCols(S.car);if(typeof nmFix==="function")nmFix(S);if(S.car.cash==null)S.car.cash=startCash(S.car);mk.sel=null;carFix(S);const ph=S.car.phase;if(ph==="nat"&&S.car.natRun){CS=S;S=CS.car.natRun;S.rules=RULES.nat;S.pool=TEAMS;S.sel=null;go("nat")}else{if(ph==="nat")S.car.phase="season";go(ph==="draft"?"draft":ph==="end"?"cfim":ph==="renov"?"renov":ph==="win"?"janela":"hub")}}
    else if(S.mode==="temp")go("hub");else if(S.grp&&!S.grp.done){M=startMatch(S,S.grp.teams[S.grp.round]);M.league=true;M.label="Grupo, jogo "+(S.grp.round+1);go("pre")}
    else{M=startMatch(S,mkOpp(S.stage,S.used||[]));M.label=STAGES[S.stage];go("pre")}}
  else if(a==="selP"){S.spin=false;S.sel=S.sel===+b.dataset.id?null:+b.dataset.id;render()}
  else if(a==="slot"&&scr==="draft")place("s"+i)
  else if(a==="bench"&&scr==="draft")place("b"+i)
  else if(a==="reroll"){if(!S.coins)return;S.coins--;S.sel=null;const t=S.offer.team;let nt;
    if(b.dataset.k==="year"){nt=pick(S.pool.filter(x=>x[0]===t[0]&&x[1]!==t[1]))}else{do{nt=pickTeam(S.pool)}while(nt[0]===t[0])}
    S.offer=mkOffer(S,nt);S.spin=true;render()}
  else if(a==="pkPick"){const P=pk.P,id=+b.dataset.id,k=P.order.indexOf(id);if(k>=0)P.order.splice(k,1);else if(P.order.length<5)P.order.push(id);render()}
  else if(a==="pkGo"){if(pk.P.order.length<5)return;pk.phase="run";window.scrollTo(0,0);pkRun()}
  else if(a==="pkGk"){if(pk.phase!=="gk")return;const r=pensKick(S,pk.P,{gc:+v});pk.phase="run";pk.cur=Object.assign({ph:"res"},r);render();timer=setTimeout(pkRun,fast?600:1500)}
  else if(a==="pkMode"){PKAUTO=v==="1";render()}
  else if(a==="pkZone"){if(pk.phase!=="aim")return;const r=pensKick(S,pk.P,{z:+v,v:pkVal()});pk.phase="run";pk.cur=Object.assign({ph:"res"},r);render();timer=setTimeout(pkRun,fast?600:1500)}
  else if(a==="pkEnd"){pensEnd(S,M,pk.P);endSave();stab="res";go("sumula")}
  else if(a==="kick"){if(typeof LES356!=="undefined"&&LES356.segura())return;sfxWhistle(1);M.manualPens=true;saveBase(S);S.ent=entros(S);S.form0=S.form;M.p0=prof(S);M.o0=prof(M.opp);M.cur=null;go("match");loop()}
  else if(a==="subIn"){if(!S.bench[i])return;swp=null;sub=sub===i?null:i;render()}
  else if(a==="subOut"){const s=S.slots[i];
    if(!s.p){if(s.abs||swp===null||!S.slots[swp].p)return;const o=S.slots[swp];s.p=o.p;o.p=null;s.hole=false;o.hole=true;
      if(scr==="match")M.log.unshift({m:M.min,t:s.p.short+" foi deslocado para a vaga de "+POSN[s.pos].toLowerCase()});swp=null;M.cur=null;M.sim=null;render();return}
    if(s.out)return;
    if(sub!==null){const inn=S.bench[sub],out=s.p;
      const ue=scr==="match"&&M.und?M.und.find(e=>e.tick===M.tick&&e.out===inn.id):null;
      if(ue){if(ue.inn===out.id){s.p=inn;S.bench[sub]=out;inn.left=false;out.nota=ue.n0;out.ms=ue.m0;M.subs=Math.max(0,M.subs-1);
          const li=M.log.findIndex(l=>l.t===ue.lt);if(li>=0)M.log.splice(li,1);M.und.splice(M.und.indexOf(ue),1);
          fmsg="Troca desfeita: "+inn.name+" volta ao jogo e a substituição não foi gasta."}
        else{/* mudou de ideia na mesma parada: quem saiu volta no lugar de outro; conta uma troca só (quem entrou antes fica, sai o novo escolhido) */
          s.p=inn;S.bench[sub]=out;inn.left=false;out.left=true;
          const li=M.log.findIndex(l=>l.t===ue.lt);if(li>=0)M.log.splice(li,1);
          const wx=S.slots.find(z=>z.p&&z.p.id===ue.inn),lt="Troca: entra "+(wx?wx.p.name:"reserva")+", sai "+out.name;M.log.unshift({m:M.min,t:lt});
          ue.out=out.id;ue.lt=lt;fmsg="Mudou de ideia: "+inn.name+" volta ao jogo e sai "+out.name+". Continua contando uma substituição só."}
        sub=null;M.cur=null;render();return}
      if(inn.left||inn.unav>0||(scr==="match"&&M.subs>=MAXSUB)){fmsg=inn.unav>0?inn.name+" não pode jogar ("+inn.why+").":inn.left?inn.name+" já saiu neste jogo e não pode voltar.":"Você já fez as "+MAXSUB+" substituições.";sub=null;render();return}
      const n0=inn.nota,m0=inn.ms;inn.nota=6;inn.ms=MS();s.p=inn;S.bench[sub]=out;
      if(scr==="match"){out.left=true;M.subs++;const lt="Troca: entra "+inn.name+", sai "+out.name+(canPlay(inn,s.pos)?"":" (improvisado)");M.log.unshift({m:M.min,t:lt});(M.und=M.und||[]).push({tick:M.tick,inn:inn.id,out:out.id,n0,m0,lt})}else{out.nota=null}
      sub=null}
    else if(swp===null){swp=i;fmsg="";render();return}
    else{if(swp!==i){const o=S.slots[swp],tp=o.p;o.p=s.p;s.p=tp;if(scr==="match")M.log.unshift({m:M.min,t:"Troca de posição: "+s.p.short+" e "+o.p.short})}swp=null}
    fmsg="";M.cur=null;render()}
  else if(a==="talk"){talk(S,M,v);M.cur=null;render()}
  else if(/^v[pi][pi]?$/.test(a)){vClick(a,v);render()}
  else if(a==="fato"){fnGo(S);save();render()}
  else if(a==="resume"){vIntApply(S,M);M.paused=null;M.alert=null;sub=null;swp=null;fine=false;render();window.scrollTo(0,0);loop()}
});
$.addEventListener("input",e=>{const m=e.target.closest("[data-mkq]");if(!m)return;clearTimeout(MKQT);MKQT=setTimeout(()=>{mk.q=m.value;mk.sel=null;render();const n=document.querySelector("[data-mkq]");if(n){n.focus();const L=n.value.length;try{n.setSelectionRange(L,L)}catch(x){}}},350)});let MKQT=null;
$.addEventListener("change",e=>{if(e.target.closest("[data-bk]"))return;const m=e.target.closest("[data-mk]");if(m){mk[m.dataset.mk]=m.value;if(m.dataset.mk==="src"){mk.club="";mk.pais=""}mk.sel=null;render();return}const t=e.target.closest("[data-sel]");if(!t)return;S.takers[t.dataset.sel]=t.value?+t.value:null;if(M)M.cur=null;render()});
render();cloudInit();
/* 343: monta a próxima partida (usado por "Preparar o jogo" e por "Simular", js/jeito.js) */
function prepJogo(){const T=S.season,ev=seasonEvent(T,S),O=evTeam(S,T,ev);oppReset(O);M=startMatch(S,O);M.league=ev.type==="liga"||ev.phase==="g"||isGrp(T,ev);M.label=evLabel(ev);if(S.car){const h=carHome(S,O,ev);M.home=h;if(h!=null)M.label+=h?", em casa":", fora";vKick(S,M)}}
