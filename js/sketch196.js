/* sketch 196 (Lote 1, mundo vivo, rodada 3 da revisão):
   - artilharia e notas das copas contam a ida;
   - coletiva e imprensa sabem que é ida ou volta: na volta o resultado que vale é o agregado;
     depois da ida não tem cobrança de título nem festa de decisão;
   - rival expulso na ida cumpre suspensão na volta; quem se machucou na ida volta como dúvida (fica no banco);
   - técnico com estilo (ofensivo, equilibrado, retranqueiro, contra-ataque): muda a postura do time dele no seu jogo;
   - reputação do técnico mexe todo ano: campanha acima ou abaixo do esperado, título de copa;
   - pressão maior no Brasil: clube que fica 4+ posições abaixo do tamanho dele acumula pressão mais rápido;
   - ficha do clube (tabela) mostra o técnico, estilo, reputação e de onde veio;
   - mando dos outros jogos coerente na ficha do clube ("próximo jogo em casa/fora");
   - 1ª fase da Copa Nacional: o rival sabe que o empate classifica o visitante. */
(function(){
 const curCar=()=>{try{return typeof S!=="undefined"&&S&&S.car?S.car:null}catch(e){return null}};
 const STY=[["ofensivo","sai pro jogo desde o começo",1],["equilibrado","não se expõe nem se fecha",0],["retranqueiro","se fecha e espera o erro",-1],["contra-ataque","marca atrás e sai rápido",-1]];
 function styOf(t){if(!t)return null;if(t.sty==null){let h=0;for(const ch of t.n)h=(h*31+ch.charCodeAt(0))>>>0;t.sty=h%STY.length}return STY[t.sty]}
 window.coachSty=styOf;

 /* ---------- ida: artilharia e notas da copa ---------- */
 const _sa=seasonApply;seasonApply=function(T,Sx,M){const ev=T&&T.cal&&T.cal[T.step];
  const r=_sa.apply(this,arguments);
  try{const car=Sx&&Sx.car;if(car&&!car.ol&&ev&&ev.leg===1&&M&&typeof cupAdd==="function"){const t=ev.type,res=M.gf>M.ga?0.45:M.gf<M.ga?-0.4:0;
   Sx.slots.map(z=>z.p).concat(Sx.bench).forEach(p=>{if(p&&p.ms&&p.nota!=null)cupAdd(car,t,p,car.me,p.ms.g||0,p.ms.a||0,p.nota)});
   if(M.opp&&M.opp.slots)M.opp.slots.map(z=>z.p).forEach(p=>{if(p)cupAdd(car,t,p,M.opp.name,(p.ms&&p.ms.g)||0,(p.ms&&p.ms.a)||0,p.nota!=null?p.nota:6.3-res)});
   /* quem do rival fica fora da volta */
   let v=null;for(let k=T.step;k<T.cal.length;k++){const e=T.cal[k];if(e.type===ev.type&&e.stage===ev.stage&&e.leg===2){v=e;break}}
   if(v&&M.opp){const out=[];(M.opp.slots||[]).forEach(s=>{const p=s.p;if(!p)return;if(p.ms&&p.ms.r)out.push([p.id,"s"]);else if(p.hurt)out.push([p.id,"l"])});
    v.oOut=out}}}catch(e){try{logE(e)}catch(x){}}
  return r};
 /* volta: aplica suspensões e dúvidas do rival */
 const _ch=carHome;carHome=function(Sx,O,ev){const h=_ch.apply(this,arguments);
  try{if(ev&&ev.leg===2&&ev.oOut&&ev.oOut.length&&O&&O.slots&&O.bench){const L=[];
   ev.oOut.forEach(([id,k])=>{const s=O.slots.find(z=>z.p&&z.p.id===id);if(!s)return;const sec=SECTOR[s.pos];
    let bi=-1,bv=-1;O.bench.forEach((b,i)=>{if(b&&!b.hurt&&SECTOR[b.pos[0]]===sec&&(b.ovr||0)>bv){bv=b.ovr||0;bi=i}});
    if(bi<0&&k==="s")O.bench.forEach((b,i)=>{if(b&&!b.hurt&&b.pos[0]!=="GOL"&&(b.ovr||0)>bv){bv=b.ovr||0;bi=i}});if(bi<0)return;
    const p=s.p;s.p=O.bench[bi];O.bench[bi]=k==="s"?null:p;L.push(p.name+(k==="s"?", expulso na ida, está suspenso.":", machucado na ida, começa no banco."))});
   if(L.length&&typeof M!=="undefined"&&M&&M.opp===O)L.forEach(t=>M.log.push({m:0,c:"opp",t:"Desfalque do "+O.name+": "+t}))}}catch(e){}
  /* estilo do técnico rival */
  try{const car=Sx.car;if(car&&!car.ol&&O&&O.ins&&typeof coachInfo==="function"){const t=coachInfo(car,O.name),st=styOf(t);
   if(st){O.ins.ment=Math.max(-1,Math.min(1,(O.ins.ment||0)+st[2]));O.sty=st[0];
    if(typeof M!=="undefined"&&M&&M.opp===O)M.log.push({m:0,c:"opp",t:"Estilo do técnico deles: "+st[0]+" ("+st[1]+")."})}}}catch(e){}
  /* 1ª fase: empate classifica o visitante. O mandante (menor) precisa vencer */
  try{if(ev&&ev.type==="nac"&&ev.stage===0&&O&&O.ins){const hm=isHome(Sx,ev);if(hm===true){O.ins.ment=-1}else if(hm===false){O.ins.ment=1}}}catch(e){}
  return h};
 /* ordem dos avisos de pré-jogo: o que é da partida (ida/volta) fica em cima */
 const _ch2=carHome;carHome=function(Sx,O,ev){const h=_ch2.apply(this,arguments);
  try{if(typeof M!=="undefined"&&M&&M.opp===O&&M.log&&M.log.length>1){const pre=M.log.filter(x=>x.m===0&&x.c==="opp"),rest=M.log.filter(x=>!(x.m===0&&x.c==="opp"));
   const top=pre.filter(x=>/^(Volta\.|Jogo de ida)/.test(x.t)),oth=pre.filter(x=>!/^(Volta\.|Jogo de ida)/.test(x.t));
   M.log=top.concat(oth).concat(rest)}}catch(e){}return h};

 /* ---------- coletiva e imprensa sabem do agregado ---------- */
 if(typeof cvCtx==="function"){const _cc=cvCtx;cvCtx=function(Sx,M){const c=_cc.apply(this,arguments);
  try{if(M&&M.leg===2&&M.agg&&M.win!=null){c.res=M.win?"w":"l";c.agg=M.agg;c.aggW=M.win}
   if(M&&M.leg===1){c.ida=true;c.big=false}}catch(e){}return c}}
 if(typeof prTopic==="function"){const _pt=prTopic;prTopic=function(Sx,M,pre){const r=_pt.apply(this,arguments);
  try{if(!pre&&M&&M.leg===1&&r&&/^(cob|big_pos_l|big_pos_w)$/.test(r[0]))return null}catch(e){}return r}}

 /* ---------- reputação e pressão ---------- */
 const _ce=carEnd;carEnd=function(Sx){let snap=null;try{const car=Sx.car,T=Sx.season;if(car&&T&&!car.ol&&car.tch){const W=car.world[car.div]||[],rk=W.slice().sort((a,b)=>b.r-a.r).map(c=>c.n);
   snap=standing(T).map((r,i)=>[r.name,i,rk.indexOf(r.name)]);snap.ko=Object.keys(T.ko||{}).map(k=>T.ko[k]&&T.ko[k].champ).filter(Boolean)}}catch(e){}
  const r=_ce.apply(this,arguments);
  try{const car=Sx.car;if(snap&&car.tch){snap.forEach(([n,pos,exp])=>{const rec=car.tch[n],t=rec&&car.tcp[rec.id];if(!t||exp<0)return;t.rep=Math.max(25,Math.min(98,t.rep+Math.max(-3,Math.min(3,Math.round((exp-pos)/2)))))});
   snap.ko.forEach(n=>{const rec=car.tch[n],t=rec&&car.tcp[rec.id];if(t){t.rep=Math.min(98,t.rep+4);(t.cup=t.cup||[]).push(car.year)}})}}catch(e){}
  return r};
 /* ritmo de demissões: a pressão do sketch 129 + série ruim (sketch 195) já dá 8 a 16 trocas por ano numa divisão de 16
    (medido em car.fl pelo roteiro mundo-vivo), perto da Série A (~0,8 por clube). Sem risco extra aqui. */
 /* ---------- ficha do clube ---------- */
 if(typeof nextOf139==="function"){nextOf139=function(T,name){const i=T.tab.findIndex(r=>r.name===name);if(i<0)return null;
  for(let s=T.step;s<T.cal.length;s++){const e=T.cal[s];if(e.type!=="liga")continue;const pr=e.pairs.find(p=>p.includes(i));if(!pr)continue;
   const j=pr[0]===i?pr[1]:pr[0],o=T.tab[j];let home;
   try{if(i===0||j===0){const hm=isHome(S,e);home=i===0?hm===true:hm===false}else{const aH=lgHomeA(T,e,pr[0],pr[1]);home=pr[0]===i?aH:!aH}}catch(x){home=pr[0]===i}
   return {e,o,home}}return null}}
 if(typeof tmCardH==="function"){const _tc=tmCardH;tmCardH=function(Sx,name){let h=_tc.apply(this,arguments);
  try{const car=Sx.car,t=typeof coachInfo==="function"?coachInfo(car,name):null;if(t&&h){const st=styOf(t),prev=t.h.filter(x=>x.c!==name&&x.c!=="(sem clube)").map(x=>x.c),tt=(t.tit||[]).length+(t.cup||[]).length;
   const p=`<p class="small" style="margin:6px 0 0">Técnico: <b>${esc(t.n)}</b>, ${st?st[0]:""} · reputação ${t.rep}${tt?" · "+tt+" título"+(tt>1?"s":""):""}${prev.length?" · passou por "+esc(prev.slice(-2).join(", ")):""}</p>`;
   h=h.replace(/<p class="small muted"[^>]*>Técnico: [^<]*<\/p>/,"");const k=h.lastIndexOf("</div>");h=k>=0?h.slice(0,k)+p+h.slice(k):h+p}}catch(e){}
  return h}}
})();

/* estilo do técnico também pesa nos jogos entre outros clubes: ofensivo abre o jogo (mais gols pros dois lados), retranqueiro fecha */
function coachStyK(row){try{const car=S&&S.car;if(!car||!car.tch||!row||row.me)return 1;const rec=car.tch[row.name],t=rec&&car.tcp[rec.id];if(!t)return 1;
 if(t.sty==null){let h=0;for(const ch of t.n)h=(h*31+ch.charCodeAt(0))>>>0;t.sty=h%4}return [1.06,1,0.94,0.97][t.sty]}catch(e){return 1}}
