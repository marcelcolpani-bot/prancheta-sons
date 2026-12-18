/* sketch 201 (Lote 2, mercado e jogadores): aceite de contratação com motivo visível.
   Antes a ficha dizia só "chance de aceitar: média". Agora a chance leva em conta, e mostra:
   - divisão (de onde ele vem e pra onde vai);
   - minutos previstos (seria titular no seu time ou chegaria pro banco);
   - projeto (sua posição na tabela pesa pro ambicioso);
   - clube dele à sua frente na tabela;
   - sua reputação;
   - perfil (mercenário olha salário, leal resiste a sair).
   Quando ele recusa, a mensagem diz o motivo principal. */
(function(){
 if(typeof acceptP!=="function")return;
 function myStarter(S,pos){try{const z=S.slots.filter(z=>z.p&&(z.pos===pos||z.p.pos[0]===pos)).map(z=>z.p.ovr).sort((a,b)=>a-b);return z.length?z[0]:null}catch(e){return null}}
 function myPos(S){try{const st=standing(S.season);return st.findIndex(r=>r.me)+1}catch(e){return 8}}
 function factors(S,src,it){const car=S.car,p=it&&it.p;if(!p||src==="free")return [];const F=[];
  const hd=src==="liga"?car.div:src==="sa"?null:+src;
  if(hd!=null){const dd=car.div-hd;if(dd>=1)F.push([-1,"teria que descer de divisão"]);else if(dd<0)F.push([1,"seria um passo acima na carreira"])}
  if(src==="liga"&&carRank(car.world,car.div,it.club)<(car.rank||8))F.push([-1,"o clube dele é maior que o seu"]);
  const ms=myStarter(S,p.pos[0]);if(ms!=null){if(p.ovr>ms+1)F.push([1,"seria titular no seu time"]);else if(p.ovr<ms-2)F.push([-1,"chegaria pro banco"])}
  const pf=pfOf(p),pos=myPos(S),n=(S.season&&S.season.tab.length)||16;
  if(pf==="A"){if(pos<=Math.ceil(n/4))F.push([1,"quer projeto vencedor, e seu time está em cima"]);else F.push([-1,"quer projeto vencedor"])}
  if(pf==="M")F.push([1,"pensa no salário, e a proposta paga bem"]);if(pf==="L")F.push([-1,"é leal ao clube dele"]);if(pf==="V")F.push([(p.age||30)>=32?-1:0,(p.age||30)>=32?"quer contrato longo, e na idade dele o seu é curto":"quer estabilidade"]);
  if((car.rep||0)>=6)F.push([1,"sua fama de técnico ajuda"]);
  return F}
 window.accFactors201=factors;
 /* alavanca de salário: oferecer 20% a mais sobe a chance (mercenário sente mais, leal quase nada) e pesa na folha */
 const SALB={M:0.18,A:0.08,E:0.1,V:0.1,L:0.03};
 const salOn=id=>{try{return typeof mk!=="undefined"&&mk.sal20===id}catch(e){return false}};
 window.salB201=p=>SALB[pfOf(p)]||0.08;
 const _ap=acceptP;acceptP=function(S,src,it){let c=_ap.apply(this,arguments);if(src==="free"||!it||!it.p)return c;if(salOn(it.p.id))c+=SALB[pfOf(it.p)]||0.08;
  try{const F=factors(S,src,it);F.forEach(([v,t])=>{if(/titular/.test(t))c+=0.1;if(/banco/.test(t))c-=0.12;if(/projeto vencedor, e/.test(t))c+=0.08;else if(/projeto vencedor/.test(t))c-=0.08;if(/paga bem/.test(t))c+=0.06;if(/contrato longo/.test(t))c-=0.06})}catch(e){}
  return clamp(c,0,1)};
 /* recusa com motivo */
 const _cb=carBuy;carBuy=function(S,src,id){let it=null;try{it=mkList(S,src).find(x=>x.p.id===id)}catch(e){}const r=_cb.apply(this,arguments);
  try{if(salOn(id)&&src!=="free"){const p=squad(S).find(x=>x.id===id);if(p){p.wf=wage(p)*1.2;mk.sal20=null;return r+" Com o salário 20% maior, ele ganha "+money(wage(p))+" por ano."}}}catch(e){}
  try{if(it&&/ recusou: /.test(r)){const F=factors(S,src,it).filter(x=>x[0]<0).map(x=>x[1]);const sal=salOn(id)?" Nem o salário 20% maior convenceu.":"";if(F.length&&r.indexOf(F[0])<0)return r.replace(/\.$/,"")+(F.length?" Pesou também: "+F.slice(0,2).join(" e ")+".":"")+sal;if(sal)return r+sal}}catch(e){}
  return r};
 {const _ca=clubAct;clubAct=function(a,v,b){if(a!=="sal20"||!S||!S.car)return _ca.apply(this,arguments);const id=+b.dataset.id;mk.sal20=mk.sal20===id?null:id;render();return true}}
 /* ficha do mercado: o que ele pensa */
 const _mh=mercH;mercH=function(){let h=_mh.apply(this,arguments);
  try{if(typeof mk==="undefined"||mk.tab==="bids"||mk.tab==="sell"||!mk.sel||!S||!S.car)return h;const it=mkList(S,"all").find(x=>x.p.id===mk.sel);if(!it||it.s==="free")return h;
   const F=factors(S,it.s,it);if(!F.length)return h;const t=F.map(([v,x])=>(v>0?"+ ":v<0?"− ":"· ")+x).join("<br>");
   if(it.s==="free")return h;const on=mk.sal20===it.p.id,w=wage(it.p);
   h=h.replace(/(Chance de aceitar: [^.<]*\.)/,`$1</p><p class="muted small" style="margin:4px 0 0"><b>O que ele pesa:</b><br>${t}</p><p class="small" style="margin:6px 0 0"><button class="chip" data-act="sal20" data-id="${it.p.id}" aria-pressed="${on}">${on?"Salário +20% oferecido":"Oferecer salário 20% maior"}</button> <span class="muted">${money(w*0.2)} a mais por ano${pfOf(it.p)==="M"?", e ele pensa muito no salário":pfOf(it.p)==="L"?", mas ele é leal ao clube dele":""}</span>`)}catch(e){try{logE(e)}catch(x){}}
  return h};
})();
