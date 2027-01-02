/* 359: por que o jogador fica chateado (além de banco, dinheiro e proposta), e o que acontece com o que você prometeu.
   Cada motivo nasce de algo que está acontecendo no save, aparece um de cada vez e tem solução própria na conversa. Carreira offline. */
var MT359={};
(function(){
 if(typeof CV339==="undefined"||!CV339.abre||typeof M198==="undefined"||typeof R359==="undefined"||!R359.on)return;
 const on=R359.on,CF=MT359.CF={ANO:5,JUNTOS:3},tit=(X,p)=>M198.isTit(X,p),EU=["EN","ES","IT","DE","FR","PT","NL","TR"];
 const hz=(a,b)=>(vHash(a+"|"+b)%1000)/1000;
 function acha(X){const car=X.car,n=car.played||0,y=car.year,kt=ctOf(car),T0=kt.T[0],sq=squad(X),c=[];
  sq.forEach(p=>{if(p.sad||p.ex||p.mtY===y||p.prV||p.prM||p.prD||p.unav>0||M198.blind(X,p))return;const a=p.age||26,g=(p.gp||0)-(p.gp0||0),t=tit(X,p),pf=pfOf(p),fora=(p.nat||kt.n)!==kt.n,nota=typeof ssMed==="function"?ssMed(p):null,add=(w,s,L)=>c.push({p,w,s,L:L||1});
   if(t&&(p.sq||0)>=7&&typeof LES356!=="undefined"&&LES356.risco(p,X).n===2)add("cansaço",5+(p.sq||0)/4,a>=30?2:1);
   const ch=p.arr&&String(p.arr).startsWith(String(y))&&p.arrG!=null?n-p.arrG:null;
   if(ch!=null&&ch>=6&&ch<=22&&fora&&(nota!=null&&nota<6.4||g/Math.max(1,ch)<.4)&&hz(p.id,"ad")<.6)add("adaptação",4);
   if(fora&&ch==null&&(p.yrs||0)>=1&&a>=24&&pf!=="L"&&hz(p.id+":"+y,"sd")<.1)add("saudade de casa",3);
   if(!EU.includes(car.pais||"BR")&&t&&a>=19&&a<=26&&p.ovr>=T0+2&&pf!=="L"&&hz(p.id+":"+y,"eu")<(pf==="A"?.4:.18))add("quer jogar na Europa",3.5,pf==="A"?2:1);
   if(y%2===0&&n>=12&&!t&&a>=23&&a<=31&&p.ovr>=T0+1&&g/n<.5&&hz(p.id+":"+y,"sl")<.35)add("vaga na seleção",3)});
  return c.sort((a,b)=>b.s-a.s)[0]}
 MT359.acha=acha;
 const FR={"cansaço":p=>p.name+" jogou "+(p.sq||0)+" seguidas e pede uma folga.","adaptação":p=>p.name+" ainda não se adaptou ao clube.","saudade de casa":p=>p.name+" anda com saudade de casa.","quer jogar na Europa":p=>p.name+" sonha com a Europa e quer falar com você.","vaga na seleção":p=>p.name+" quer jogar mais pra brigar por vaga na seleção."};
 {const _c=carRec;carRec=function(X){const pm=[];try{if(on(X))squad(X).forEach(p=>{if(p.prM)pm.push([p,p.prB||0])})}catch(e){}const r=_c.apply(this,arguments);try{if(!on(X)||!X.season)return r;const car=X.car,y=car.year,n=car.played||0,sq=squad(X);
   /* promessas: o que você cumpriu, ele lembra */
   pm.forEach(([p,b])=>{if(!p.prM&&!p.sad&&(p.prB||0)===b){p.cvP={k:"min",ok:1,y};delete p.prB}});
   sq.forEach(p=>{const d=p.prD;if(!d)return;if(d.y!==y){delete p.prD;return}if(tit(X,p)&&!(X.sent||[]).includes(p)){delete p.prD;p.prB=1;p.moral=clamp((p.moral||0)-1,-5,5);car.note=(car.note||"")+" "+p.name+" esperava a folga que você prometeu. "+M198.setSad(X,p,2,"promessa de folga quebrada")}
    else{delete p.prD;p.cvP={k:"folga",ok:1,y};p.dg=(p.dg||0)*.5;p.sq=0;p.moral=clamp((p.moral||0)+.5,-5,5);car.note=(car.note||"")+" "+p.name+" teve a folga prometida e volta mais leve."}});
   /* cansaço passa quando ele descansa */
   sq.forEach(p=>{if(p.sad&&p.sadW==="cansaço"&&!tit(X,p)&&LES356.risco(p,X).n===0){p.sad=false;p.sadL=0;p.sadN=0;car.note=(car.note||"")+" "+p.name+" descansou e esqueceu a reclamação."}});
   if(n<5||n%3!==1)return r;if(!car.mt||car.mt.y!==y)car.mt={y,n:0};if(car.mt.n>=CF.ANO||sq.filter(p=>p.sad).length>=CF.JUNTOS)return r;
   const x=acha(X);if(x&&Math.random()<.7){x.p.mtY=y;car.mt.n++;M198.setSad(X,x.p,x.L,x.w);car.note=(car.note||"")+" "+FR[x.w](x.p)+" Dá pra conversar com ele em Time, Conversas."}}catch(e){logE(e)}return r}}
 /* prometeu o país dele ou a Europa: a proposta vem de lá */
 {const _t=carTick;carTick=function(X){const r=_t.apply(this,arguments);try{if(on(X)&&X.car.bids)X.car.bids.forEach(b=>{if(!b.prom||b.pr9)return;const p=squad(X).find(q=>q.id===b.id),pr=p&&p.prV&&p.prV.pr;if(!pr)return;const car=X.car,ex=getExt(car);let ks=Object.keys(ex);ks=pr==="casa"?ks.filter(k=>CT[k].n===p.nat):ks.filter(k=>EU.includes(k));b.pr9=1;
   if(pr==="casa"&&!ks.length){const sa=saList(car).find(k=>k.pais===p.nat);if(sa){b.club=pick(sa.clubs).n;b.kind="fora"}b.why=["voltaria pra casa"];return}if(!ks.length)return;
   const W=R359.pesos(car,p,car.pais||"BR").filter(w=>ks.includes(w[0])),k=(W.sort((a,c)=>c[1]*Math.random()-a[1]*Math.random())[0]||[ks[0]])[0],L=ex[k].w[0].slice().sort((a,c)=>Math.abs(a.r-p.ovr)-Math.abs(c.r-p.ovr)).slice(0,6);b.club=pick(L).n;b.pais=k;b.kind="fora";delete b.need;b.why=[pr==="casa"?"voltaria pra casa":"realizaria o sonho de jogar na Europa"]})}catch(e){logE(e)}return r}}
})();
