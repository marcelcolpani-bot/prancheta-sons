/* 342 (30/dez, Silvinho + ok do Marcel): FALTA DIRETA, VOCÊ BATE. Mesma tela e mesmos passos do pênalti: canto, curva e "Chutar" no verde.
   - Só a falta direta a favor (o motor já sorteava); levantamento na área e falta contra seguem sozinhos. Liga e desliga com "Lances no jogo".
   - O desenho é a regra: a linha pontilhada é o caminho da bola. Se ela bate na barreira, a barreira segura.
   - A cobrança usa M.pkC (c.fk) pra herdar pausa, relógio do online e "Deixar no automático" do sketch230.
   Pra calibrar: FK. BASE + MUL x chance do motor; canto longe do goleiro, curva e força no verde sobem; o contrário desce. */
var F342={};
(function(){
 if(typeof M230==="undefined")return;
 const FK=F342.FK={BASE:.05,MUL:1.15,TETO:.42,PISO:.02,TB:.45,B:62,HW:43,PULO:.12,VERDE:1.15,FORA:.7,ERRO:.9};
 const TX=[98,180,262],TY=[61,119],BY=286,WY=214;/* cena 360 x 300: gol de x 48 a 312, bola em BY, barreira em WY */
 const cl=(v,a,b)=>Math.max(a,Math.min(b,v)),CV={"-1":"Curva pra esquerda",0:"Reta","1":"Curva pra direita"};
 const pega=c=>{const a=c.sh.p.a||{},h=typeof habHas==="function"&&habHas(c.sh.p,"fal")?1.1:1;return cl(((a.FIN||60)+(a.PAS||60))/2*h,30,99)};F342.pega=pega;
 /* lugar da falta: a barreira tapa um lado, o goleiro cuida do outro */
 F342.arma=c=>{const l=[-1,0,1][Math.floor(Math.random()*3)],w=l||(Math.random()<.5?-1:1);c.fk={bx:180+l*62,w,gx:180-w*46};const p=t=>pos(c,w<0?0:2,0,t);c.fk.wx=p(FK.TB).x;return c};
 function pos(c,z,e,t){const bx=c.fk.bx,tx=TX[z%3],ty=TY[z<3?0:1];return {x:bx+(tx-bx)*t-e*FK.B*4*t*(1-t),y:BY+(ty-BY)*t-(z<3?26:4)*4*t*(1-t)}}F342.pos=pos;
 /* leitura da cobrança escolhida, igual pra tela e pra conta */
 const le=F342.le=(c,z,e)=>{const x=pos(c,z,e,FK.TB).x,na=Math.abs(x-c.fk.wx)<FK.HW,alto=z<3,far=cl(Math.abs(TX[z%3]-c.fk.gx)/128,0,1);return {na,alto,bate:na&&!alto,far}};
 const larg=F342.larg=(c,z,e)=>cl(5+(pega(c)-60)*.2,5,12)*(z!=null&&z<3?.85:1);
 const chance=F342.chance=(c,z,e,verde)=>{const L=le(c,z,e);if(L.bate)return 0;const b=FK.BASE+FK.MUL*c.xg,q=(.4+.85*L.far+(L.alto?.12:0)+(e?.12*(pega(c)/80):0))*(z%3===1?.8:1)*(.8+.4*cl((pega(c)-45)/54,0,1));return cl(b*q*(verde?FK.VERDE:FK.FORA),FK.PISO,FK.TETO)};
 F342.bate=(c,z,e,v)=>{const L=le(c,z,e),w=larg(c,z,e),d=v-PKC,verde=Math.abs(d)<=w,q=v>PKHI?"forte":v<PKLO?"fraco":verde?"certo":d>0?"forte+":"fraco+",p=chance(c,z,e,verde),R=r=>({res:r,ok:r==="gol",p,q});
  if(q==="forte")return R(Math.random()<FK.ERRO?"fora":"gol");
  if(L.bate||L.na&&Math.random()<(q==="fraco"?.8:q==="fraco+"?.35:FK.PULO))return R("barreira");
  if(q==="fraco")return R(Math.random()<FK.ERRO?"defesa":"gol");
  /* curva sai do controle de quem não sabe bater */
  if(e&&Math.random()<cl((78-pega(c))/130,0,.25))return R("fora");
  return R(Math.random()<p?"gol":q==="forte+"&&L.alto&&Math.random()<.6||z%3!==1&&Math.random()<.25?"fora":"defesa")};
 const dica=(c,z,e)=>{if(z==null)return ["Escolha o canto do gol.",""];const L=le(c,z,e);if(L.bate)return ["Assim bate na barreira. Mude a curva ou mire no alto.","no"];
  const g=L.far>.6?"goleiro longe":L.far>.3?"goleiro no caminho":"em cima do goleiro";return [(L.na?"Passa por cima da barreira":Math.abs(TX[z%3]-c.fk.wx)<90&&e?"Contorna a barreira":"Livre da barreira")+", "+g+".",L.far>.6?"ok":L.far>.3?"mm":"no"]};F342.dica=dica;
 const cam=(c,z,e)=>{if(z==null)return "";const P=[];for(let i=0;i<=16;i++){const q=pos(c,z,e,i/16);P.push((i?"L":"M")+q.x.toFixed(1)+" "+q.y.toFixed(1))}return P.join("")};
 const ZN=["alto à esquerda","alto no meio","alto à direita","baixo à esquerda","baixo no meio","baixo à direita"];
 F342.tela=c=>{const p=c.sh.p,g=c.gk&&c.gk.p&&!c.gk.out?c.gk.p:null,z=c.z,e=c.cv||0,D=dica(c,z,e),w=larg(c,z,e),B=typeof BON!=="undefined"&&BON.fig?BON:null,Z=(c.D&&c.D.slots||[]).filter(s=>s.p&&!s.out&&s.pos!=="GOL");
  const wall=[0,1,2,3].map(i=>{const x=c.fk.wx-31.5+i*21;return `<g transform="translate(${x.toFixed(1)},${WY}) scale(7.4)">${B?B.fig({x:0,y:-1.9},"th",Z[i]&&Z[i].p):`<rect x="-1.2" y="-8" width="2.4" height="8" rx="1" fill="#FF9A8F"/>`}</g>`}).join("");
  return `<div class="tq211 pk230 fk342" id="pkOv"><div class="tqSc"><span>${esc(S.car&&S.car.me?S.car.me:typeof M258!=="undefined"&&M258.meu?M258.meu():"Você")}</span><b>${M.gf} x ${M.ga}</b><span>${esc(M.opp&&M.opp.name||"")}</span></div>
   <div class="tqHd"><span class="tqMin">${c.m}'</span><b class="tqTit">Falta perigosa!</b><span class="tqSub">${esc(p.name)} vai bater · cobrança ${Math.round(pega(c))} · goleiro ${g?esc(g.short||g.name)+" ("+g.a.GOL+")":"improvisado"}</span></div>
   <div class="pk230Box"><div class="fkC"><div class="pkGoal pk230G">${ZN.map((n,i)=>`<button class="pkZ${i===z?" on":""}" data-act="pk230" data-v="${i}" aria-label="${n}" aria-pressed="${i===z}"></button>`).join("")}<span class="pkKeeper" id="pk230K" style="left:${((c.fk.gx-48)/264*100).toFixed(0)}%"></span><i class="pkNet" id="pk230Net"></i><div class="pkFx" id="pk230Fx"></div><div class="tqRes" id="pk230R"></div></div>
    <svg class="fkS" viewBox="0 0 360 300" aria-hidden="true"><path id="fkP" class="${D[1]}" d="${cam(c,z,e)}"/><g id="fkW">${wall}</g><circle id="fkB" cx="${c.fk.bx}" cy="${BY}" r="8"/></svg></div>
    <div class="fkCv" role="group" aria-label="Curva">${[-1,0,1].map(x=>`<button class="chip" data-act="fkC342" data-v="${x}" aria-pressed="${x===e}">${CV[x]}</button>`).join("")}</div>
    <p class="fkD ${D[1]}" id="fkD" aria-live="polite">${D[0]}</p>
    ${M230.medidor(w,z!=null)}</div>
   <button class="tqAuto" data-act="pk230" data-v="auto">Deixar no automático</button></div>`};
 /* mudou canto ou curva: mexe só no que mudou, sem redesenhar a tela */
 F342.muda=c=>{const z=c.z,e=c.cv||0,D=dica(c,z,e),$i=x=>document.getElementById(x),P=$i("fkP"),d=$i("fkD");if(P){P.setAttribute("d",cam(c,z,e));P.setAttribute("class",D[1])}if(d){d.textContent=D[0];d.className="fkD "+D[1]}
  document.querySelectorAll(".fkCv .chip").forEach(b=>b.setAttribute("aria-pressed",String(+b.dataset.v===e)));const G=document.querySelector(".fk342 .pkG"),w=larg(c,z,e);if(G){G.style.left=(PKC-w)+"%";G.style.width=2*w+"%"}};
 const RT={gol:"GOL!",fora:"Pra fora!",defesa:"Defendeu!",barreira:"Na barreira!"};
 F342.anima=(c,z,e,R)=>{const b=document.getElementById("fkB"),W=document.getElementById("fkW"),P=document.getElementById("fkP"),K=document.getElementById("pk230K"),el=document.getElementById("pk230R"),G=document.querySelector(".fk342 .pk230G"),col=z%3,hi=z<3;
  if(P)P.style.opacity=".25";const T=R.res==="barreira"?FK.TB:R.res==="fora"?1.13:1,T0=Date.now(),dur=R.res==="barreira"?330:640;
  if(W)W.classList.add("pula");
  const f=()=>{try{const k=Math.min(1,(Date.now()-T0)/dur),q=pos(c,z,e,(1-Math.pow(1-k,1.7))*T);if(b){b.setAttribute("cx",q.x.toFixed(1));b.setAttribute("cy",(R.res==="fora"&&hi?q.y-34*k*k:q.y).toFixed(1));b.setAttribute("r",(8-3.2*k*T).toFixed(1))}if(k<1)requestAnimationFrame(f);else if(b&&R.res==="defesa")b.style.opacity="0"}catch(x){}};if(typeof requestAnimationFrame==="function")requestAnimationFrame(f);
  if(K&&R.res!=="barreira")setTimeout(()=>{try{const sv=R.res==="defesa",gc=sv?col:col===1?(c.fk.gx<180?0:2):col;if(gc===1){K.classList.add("up");K.style.left="50%";K.style.transform=hi?"translateY(-16%)":"scaleY(.92)"}else{K.classList.add("dv",sv?"hold":"miss",hi?"hi":"lo");const d=gc===0?-1:1,far=sv?0:-d*14;K.style.left=(gc===0?28:72)+far+"%";K.style.transform=gc===0?"scaleX(-1)":""}}catch(x){}},230);
  setTimeout(()=>{try{if(R.ok){const n=document.getElementById("pk230Net");if(n){n.style.left=["17%","50%","83%"][col];n.style.top=hi?"26%":"72%";n.classList.add("on")}if(G)G.classList.add("gol")}if(el){el.textContent=RT[R.res];el.className="tqRes on "+(R.ok?"g pop":"b")}}catch(x){}},dur)};
 F342.log=(c,R,X)=>{const n=c.sh.p.name;if(R.res==="barreira")X.log.unshift({m:c.m,t:"Falta: "+n+" bateu na barreira"})};
 {const _c=clubAct;clubAct=function(a,v,b){if(a==="fkC342"){const c=typeof M!=="undefined"&&M&&M.pkC;if(c&&c.fk&&!c.busy){c.cv=+v;try{F342.muda(c)}catch(e){logE(e)}}return true}return _c.apply(this,arguments)}}
 try{if(typeof document!=="undefined"&&document.head&&document.createElement){const st=document.createElement("style");st.textContent=`
 .fk342{gap:8px}.fk342 .tqTit{font-size:26px}
 .fkC{position:relative;width:100%;aspect-ratio:360/300;border-radius:16px;overflow:hidden;background:linear-gradient(180deg,#0B1210 0 47%,#1f5c37 47%,#123a24)}
 .fk342 .fkC .pkGoal{position:absolute!important;left:13.33%;width:73.34%;top:8%;height:41%;margin:0;box-sizing:border-box;grid-template-rows:repeat(2,1fr)!important}
 .fk342 .fkS{position:absolute;inset:0;width:100%;height:100%;pointer-events:none;background:none!important;z-index:5}
 .fk342 .fkS path#fkP{fill:none;stroke:#E9EEF3;stroke-width:3;stroke-dasharray:7 6;stroke-linecap:round}.fk342 .fkS path#fkP.ok{stroke:#2EE6C4}.fk342 .fkS path#fkP.mm{stroke:#FFC24D}.fk342 .fkS path#fkP.no{stroke:#FF8A7E}
 .fk342 #fkB{fill:#fff;stroke:#0B0E13;stroke-width:1.5}.fk342 #fkW.pula{animation:fkPula .5s ease-out}@keyframes fkPula{0%,100%{transform:none}45%{transform:translateY(-10px)}}
 .fkCv{display:grid;grid-template-columns:repeat(3,1fr);gap:6px;margin:8px 0 0}.fkCv .chip{min-height:44px;margin:0;padding:4px 6px;font-size:13px;line-height:1.15;white-space:normal}
 .fk342 .fkD{margin:8px 0 0;font-size:14px;line-height:1.3;text-align:center;min-height:20px;color:#E9EEF3}.fk342 .fkD.ok{color:#2EE6C4}.fk342 .fkD.mm{color:#FFC24D}.fk342 .fkD.no{color:#FF9A8F}
 @media (prefers-reduced-motion:reduce){.fk342 #fkW.pula{animation:none}}
 `;document.head.appendChild(st)}}catch(e){}
})();
