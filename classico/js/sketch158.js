/* sketch 158 (14/dez): bugs dos testes do Instinct e do Muse, mais o que mudou com a herança do elenco.
   1. Prêmios da liga no fim do ano diziam a divisão nova (acesso: "Série A" pros prêmios da B).
   2. Escalação automática botava zagueiro na ponta: agora preenche primeiro as vagas com quem é da posição.
   3. O auxiliar chamava de "machucado" quem estava suspenso.
   4. Convites diziam "entre os 16" mesmo na Série A de 20, e ainda falavam em montar elenco "por sorteio" (agora herda).
   5. Convite de fora: deixa de ser sorteio às cegas. Com reputação pra isso, a chance sobe a cada ano bom sem convite
      e o 3º ano bom seguido garante; reputação alta traz liga forte (Inglaterra, Espanha, Itália, Alemanha).
      Quando não vem, o fim do ano diz o que falta.
   6. Base: o texto dizia "jovens de 17 a 19 anos" e a janela oferecia garotos do sub-17.
   7. Negociação: o valor de mercado e a pedida aparecem separados, com a fatia dos direitos. */
{const _pr=premios;premios=function(S){const P=_pr.apply(this,arguments);try{if(P)P.div=S.car.div}catch(e){}return P}}
{const _vf=V.cfim;V.cfim=function(){let h=_vf.apply(this,arguments);try{const car=S&&S.car,e=car&&car.end;if(!e)return h;
  if(e.prem&&e.prem.div!=null)h=h.replace(/<h3>Prêmios da [^<]*<\/h3>/,`<h3>Prêmios da ${esc(DIVN[e.prem.div]||"liga")}</h3>`);
  h=h.replace(/(\d+)ª força entre os 16/g,(m,r,off)=>{const pre=h.slice(Math.max(0,off-80),off);const d=DIVN.findIndex(n=>pre.lastIndexOf(n+",")>=0);const n=d>=0&&car.world[d]?car.world[d].length:16;return `${r}ª força entre os ${n}`});
  h=h.replace(/ No clube novo você monta o elenco por sorteio\./g," No clube novo você assume o elenco de lá.").replace("Se aceitar, você deixa o elenco atual e monta um novo por sorteio no clube novo.","Se aceitar, você assume o elenco do clube novo.");
  const fl=car.foLast;if(fl&&fl.y===car.year&&!fl.got&&(car.rep||0)>=REPFOR[0]){h+=`<div class="card"><h3>Convites de fora</h3><p class="small" style="margin:0">Nenhum clube de fora ligou este ano. Sua reputação: <b>${String(Math.round((car.rep||0)*10)/10).replace(".",",")}</b>. ${(car.rep||0)<REPFOR[1]?`Com ${REPFOR[1]} chegam convites da 1ª divisão.`:(car.rep||0)<REPFOR[2]?`Com ${REPFOR[2]} chegam os clubes grandes.`:""} ${(car.foMiss||0)>=1?"Mais um ano bom e o convite vem.":"A cada ano bom sem convite, a chance aumenta."}</p></div>`}
  }catch(er){logE(er)}return h}}
/* convite de fora com chance crescente e garantia */
{const _fo=forOffer;forOffer=function(car){if((car.rep||0)<REPFOR[0]){car.foLast={y:car.year,got:false};return null}
  const miss=car.foMiss||0,ch=miss>=2?1:0.6+0.2*miss;let o=null;
  if(Math.random()<ch){try{const X=getExt(car),ks=Object.keys(X);const big=["EN","ES","IT","DE"].filter(k=>ks.includes(k));const k=(car.rep>=REPFOR[2]&&big.length)?pick(big):(car.rep>=REPFOR[1]&&big.length&&Math.random()<0.5)?pick(big):pick(ks);
    const W=X[k].w,d=car.rep>=REPFOR[1]?0:Math.min(1,W.length-1),L=W[d].slice().sort((a,b)=>b.r-a.r),pool=car.rep>=REPFOR[2]?L.slice(0,8):car.rep>=REPFOR[1]?L.slice(4,14):L.slice(6),c=pick(pool.length?pool:L),rank=L.indexOf(c)+1;
    o={n:c.n,d,rank,goal:goalOf(rank),x:k}}catch(e){o=_fo.apply(this,arguments)}}
  car.foMiss=o?0:miss+1;car.foLast={y:car.year,got:!!o};return o}}
/* escalação automática: primeiro quem é da posição */
bestXI=function(S){const sta=p=>(0.72+0.28*(p.sta==null?100:p.sta)/100),sc=(p,pos)=>(p.unav>0?-999:0)+ovrAt(p,pos)*sta(p)+(canPlay(p,pos)?8:0);
  const pool=S.slots.map(z=>z.p).concat(S.bench).filter(Boolean),before=S.slots.map(z=>z.p&&z.p.id).join();S.slots.forEach(z=>{z.p=null});
  const ok=p=>!(p.unav>0);
  /* 1ª passada: só quem joga na posição, das vagas mais difíceis de preencher pras mais fáceis */
  const idx=S.slots.map((z,i)=>i).sort((a,b)=>pool.filter(p=>ok(p)&&canPlay(p,S.slots[a].pos)).length-pool.filter(p=>ok(p)&&canPlay(p,S.slots[b].pos)).length);
  idx.forEach(i=>{const pos=S.slots[i].pos;let bi=-1,bs=-1e9;pool.forEach((p,k)=>{if(!ok(p)||!canPlay(p,pos))return;const v=ovrAt(p,pos)*sta(p);if(v>bs){bs=v;bi=k}});if(bi>=0)S.slots[i].p=pool.splice(bi,1)[0]});
  /* 2ª passada: o que sobrou, pelo melhor encaixe (goleiro só no gol) */
  S.slots.forEach(z=>{if(z.p)return;let bi=-1,bs=-1e9;pool.forEach((p,k)=>{if((z.pos==="GOL")!==(p.pos[0]==="GOL")&&pool.some(q=>(z.pos==="GOL")===(q.pos[0]==="GOL")&&ok(q)))return;const v=sc(p,z.pos);if(v>bs){bs=v;bi=k}});z.p=bi>=0?pool.splice(bi,1)[0]:null});
  pool.sort((a,b)=>(a.unav>0)-(b.unav>0)||b.ovr-a.ovr);S.bench=pool.concat(Array(Math.max(0,S.bench.length-pool.length)).fill(null)).slice(0,Math.max(S.bench.length,pool.length));
  S.slots.forEach(z=>{z.out=false;z.abs=false});return S.slots.map(z=>z.p&&z.p.id).join()!==before};
/* auxiliar: suspenso não é machucado */
{const _ax=ax17;ax17=function(S){const F=_ax.apply(this,arguments);try{(F||[]).forEach(f=>{const m=/^(.+?) está machucado e está na escalação\./.exec(f.txt||"");if(!m)return;const p=S.slots.map(z=>z.p).find(p=>p&&(p.short||p.name)===m[1]);if(p&&/susp/i.test(p.why||""))f.txt=`${m[1]} está suspenso e está na escalação.`})}catch(e){}return F}}
/* textos */
{const _r=render;render=function(){const r=_r.apply(this,arguments);try{if(typeof document!=="undefined"){const a=document.getElementById("app");if(a&&a.querySelectorAll&&/17 a 19 anos/.test(a.innerHTML))a.querySelectorAll("p").forEach(p=>{if(/Jovens de 17 a 19 anos/.test(p.textContent))p.innerHTML=p.innerHTML.replace(/Jovens de 17 a 19 anos\./,"Garotos do seu sub-17, de 14 a 17 anos.")})}}catch(e){}return r}}
{const _ng=ngH;ngH=function(S){let h=_ng.apply(this,arguments);try{if(!NG||NG.stage!=="clube"||!S||!S.car)return h;const it=mkList(S,NG.src).find(x=>x.p.id===NG.id);if(!it)return h;
  const line=`<p class="small muted ngVal">Valor de mercado: <b>${money(it.price)}</b> · pedida do ${esc(NG.club)}: <b>${money(NG.ask)}</b> por 100% dos direitos</p>`;
  h=h.replace(/(<div class="ngSt">[\s\S]*?<\/div>)/,"$1"+line)}catch(e){logE(e)}return h}}
/* ídolos: quanto falta pro próximo degrau (o Muse parou a 27 pontos de virar lenda sem saber) */
{const _vh=V.hub;V.hub=function(){let h=_vh.apply(this,arguments);try{if(!S||!S.car||!/pontos de história\./.test(h))return h;
  h=h.replace(/(\d+) pontos de história\./g,(m,n)=>{n=+n;const nx=n<IDT[0]?[IDT[0],"querido da torcida",""]:n<IDT[1]?[IDT[1],"ídolo"," e 3 anos de clube"]:n<IDT[2]?[IDT[2],"lenda"," e 6 anos de clube"]:null;
    return nx?`${n} pontos de história. <b class="idNx">Faltam ${nx[0]-n} pra virar ${nx[1]}${nx[2]}.</b>`:m})}catch(e){logE(e)}return h}}
