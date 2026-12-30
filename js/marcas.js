/* 339 (30/dez, Marcel: "8 jogos pra aprender é pouco, tá banal, todos acabam com 3, não vejo em ação nem fazendo diferença").
   - Mais raras: até 2 por jogador (eram 3); aprender leva cerca de uma temporada (eram 8 rodadas) e só pra quem já leva jeito.
   - Em ação: durante o jogo a habilidade aparece de verdade. Quando aparece, o setor dele rende mais naquele momento (CF.B) e o lance
     conta quem fez. Vale igual pros dois times. A ficha soma quantas vezes apareceu no ano e quantas viraram gol.
   - Save antigo: quem já tinha 3 fica com as 2 que mais combinam com ele. O que estava salvo não é apagado. */
var E340={};
(function(){
 if(typeof HAB==="undefined"||typeof habOf!=="function"||typeof stepTick!=="function")return;
 const CF=E340.CF={P:.06,B:.2,JEITO:2};
 const AT={dri:["VEL","FIN"],mar:["MAR"],des:["MAR","FIS"],cab:["AER"],fin1:["FIN"],lon:["FIN"],arr:["VEL"],cru:["PAS"],lan:["PAS"],vis:["PAS"],fol:["FIS"],ref:["GOL"],pes:["PAS"],fal:["PAS","FIN"]};
 const NA={VEL:"velocidade",FIN:"finalização",MAR:"marcação",FIS:"físico",AER:"jogo aéreo",PAS:"passe",GOL:"reflexo"};
 const jeito=(p,k)=>AT[k]?Math.max(...AT[k].map(x=>(p.a||{})[x]||0))-(p.ovr||60):0;
 E340.apto=(p,k)=>!AT[k]||jeito(p,k)>=(k==="ref"||k==="pes"?-4:CF.JEITO);E340.falta=k=>(AT[k]||[]).map(x=>NA[x]).join(" ou ");
 {const _h=habOf;habOf=function(p){const L=_h.apply(this,arguments);if(L.length<=HABMAX)return L;return L.slice().sort((a,b)=>jeito(p,b)-jeito(p,a)).slice(0,HABMAX)}}
 /* k: [setor que puxa, texto do gol, texto da chance ou do corte] */
 const real=()=>typeof S!=="undefined"&&S&&typeof M!=="undefined"&&M&&!M.done;
 const TX={dri:["ATK","passou pelo marcador e abriu a defesa","passou pelo marcador e criou a chance"],arr:["ATK","arrancou e deixou a marcação pra trás","arrancou e levou perigo"],cru:["ATK","achou o cruzamento na medida","cruzou com perigo"],lan:["ATK","fez o lançamento que rasgou a defesa","lançou nas costas da zaga"],
  vis:["MID","enxergou o passe que ninguém viu","achou um passe que abriu o jogo"],fin1:["ATK","não deixou a bola cair","bateu de primeira e assustou"],lon:["ATK","puxou a marcação pra fora da área","arriscou de longe"],cab:["ATK","dominou o alto da área","ganhou pelo alto"],
  mar:["DEF","","colou no atacante e matou a jogada"],des:["DEF","","chegou firme e ficou com a bola"],ref:["GOL","","fez a defesa difícil parecer fácil"]};
 const set=(k,z)=>k==="cab"&&z.pos!=="ATA"&&z.pos!=="PON"?"DEF":TX[k][0],nome=p=>p.short||p.name;
 function sorteia(T){if(!T||!T.slots)return null;const L=[];T.slots.forEach(z=>{if(z.p&&!z.out&&!z.p.hurt)habOf(z.p).forEach(k=>{if(TX[k]&&(k==="ref")===(z.pos==="GOL"))L.push([z,k])})});
  for(const [z,k] of L)if(Math.random()<CF.P)return {id:z.p.id,p:z.p,k,s:set(k,z)};return null}
 {const _m=mult;mult=function(T,s){let v=_m.apply(this,arguments);try{if(real()&&M.hv){const h=T===S?M.hv.u:T===M.opp?M.hv.t:null;if(h&&(h.s==="GOL"?s.pos==="GOL":s.pos!=="GOL"&&SECTOR[s.pos]===h.s))v*=1+CF.B*(h.s==="GOL"?.6:1)}}catch(e){}return v}}
 {const _st=stepTick;stepTick=function(X,Mx){let q=null;try{if(real()&&X===S&&Mx===M&&!S.tut2){q={gf:M.gf,ga:M.ga,u:M.stats.shU,t:M.stats.shT};M.hv={u:sorteia(S),t:sorteia(M.opp)}}}catch(e){M.hv=null}
  let r;try{r=_st.apply(this,arguments)}finally{const h=q&&M?M.hv:null;if(M)M.hv=null;try{if(h){conta(h.u,true,M.gf>q.gf,M.stats.shU>q.u,M.ga>q.ga,M.stats.shT>q.t);conta(h.t,false,M.ga>q.ga,M.stats.shT>q.t,M.gf>q.gf,M.stats.shU>q.u)}}catch(e){try{logE(e)}catch(x){}}}
  return r}}
 function conta(h,eu,gol,chute,golDeles,chuteDeles){if(!h)return;const df=h.s==="DEF"||h.s==="GOL",t=TX[h.k];let g=false,tx="";
  if(df){if(golDeles||(h.s==="GOL"&&!chuteDeles)||(h.k!=="ref"&&chuteDeles))return;tx=t[2]}else if(gol){g=true;tx=t[1]}else if(chute)tx=t[2];else return;
  if(h.k==="cab"&&df)tx="ganhou no alto e afastou o perigo";
  M.hu=M.hu||[];M.hu.push({id:h.id,n:nome(h.p),k:h.k,g,eu});
  const i=g?M.log.findIndex(l=>/^g/.test(l.c||"")):-1,l={m:i>=0?M.log[i].m:M.min,c:eu?"good":"opp",t:HAB[h.k].n+": "+nome(h.p)+(eu?"":" ("+M.opp.name+")")+" "+tx};if(i>=0)M.log.splice(i+1,0,l);else M.log.unshift(l);
  if(eu&&S.car){const p=h.p;p.hg=p.hg||{};const x=p.hg[h.k]=p.hg[h.k]||[0,0];x[0]++;if(g)x[1]++}}
 {const _c=carSeason;carSeason=function(X){const r=_c.apply(this,arguments);try{squad(X).forEach(p=>{delete p.hg})}catch(e){}return r}}
 E340.resumo=function(){const L=(M&&M.hu||[]).filter(x=>x.eu);if(!L.length)return "";const m={};L.forEach(x=>{const k=x.n+"|"+x.k;m[k]=m[k]||{n:x.n,k:x.k,q:0,g:0};m[k].q++;if(x.g)m[k].g++});
  return `<div class="card hbR"><h3>Habilidades que apareceram</h3>${Object.values(m).sort((a,b)=>b.g-a.g||b.q-a.q).slice(0,5).map(x=>`<p><b>${esc(x.n)}</b> · ${esc(HAB[x.k].n)}: ${pl(x.q,"vez","vezes")}${x.g?", "+pl(x.g,"gol saiu daí","gols saíram daí"):""}</p>`).join("")}</div>`};
 if(V.sumula){const _s=V.sumula;V.sumula=function(){let h=_s.apply(this,arguments);try{const c=E340.resumo();if(c){const i=h.lastIndexOf('<div class="dock">');h=i>=0?h.slice(0,i)+c+h.slice(i):h+c}}catch(e){logE(e)}return h}}
 {const _f=fichaH;fichaH=function(p){let h=_f.apply(this,arguments);try{const g=p&&p.hg,L=g?Object.keys(g).filter(k=>habOf(p).includes(k)):[];if(L.length){const c=`<div class="small hbA"><b>Em campo neste ano:</b> ${L.map(k=>HAB[k].n+" apareceu "+pl(g[k][0],"vez","vezes")+(g[k][1]?" e deu em "+pl(g[k][1],"gol","gols"):"")).join(". ")}.</div>`;h=h.replace(/(<div class="kv"><b>Encaixe no seu plano:)/,()=>c+'<div class="kv"><b>Encaixe no seu plano:')}
  if(p&&p.chx&&p.chx.length>HABMAX)h=h.replace(/(<div class="kv"><b>Encaixe no seu plano:)/,(m)=>`<div class="small muted" style="margin:-2px 0 6px">Agora são no máximo ${HABMAX} por jogador: ficaram as que mais combinam com ele.</div>`+m)}catch(e){logE(e)}return h}}
 try{if(typeof document!=="undefined"&&document.head&&document.createElement){const st=document.createElement("style");st.textContent=".hbR p{margin:6px 0}.hbA{margin:0 0 8px;color:#2EE6C4}";document.head.appendChild(st)}}catch(e){}
})();
