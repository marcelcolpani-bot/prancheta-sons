/* sketch 163 (14/dez): Compartilhar e retrospectiva da temporada (prometidos no plano de lançamento).
   - Fim de ano: cartão "Retrospectiva" com posição, campanha, gols, artilheiro, maior vitória, melhor nota e reputação.
   - Súmula e fim de ano: botão "Compartilhar" gera uma imagem vertical (1080x1920, formato de story) e abre o
     compartilhar do celular; onde não tem, baixa a imagem. */
function retroData(S){const car=S.car,T=S.season;if(!car||!T)return null;const st=standing(T),pos=st.findIndex(r=>r.me)+1,me=st[pos-1]||{};
  const sq=squad(S),art=sq.slice().sort((a,b)=>(b.sg||0)-(a.sg||0))[0],best=sq.filter(p=>p.ss&&p.ss.j>=5).sort((a,b)=>ssMed(b)-ssMed(a))[0];
  let big=null;(T.cal||[]).forEach(e=>{if(!e.my)return;const [gf,ga,op]=e.my;if(gf>ga&&(!big||gf-ga>big.gf-big.ga||(gf-ga===big.gf-big.ga&&gf>big.gf)))big={gf,ga,op}});
  const e=car.end||{},rb=e.repB;
  return {club:car.me,year:car.year,div:((hd=>typeof divNm==="function"?divNm(car.pais,hd):DIVN[hd])((h=>h&&h.y===e.y&&h.d!=null?h.d:car.div)((car.hist||[]).slice(-1)[0])))||"",pos,n:st.length,w:me.w||0,d:me.d||0,l:me.l||0,gf:me.gf||0,ga:me.ga||0,pts:me.pts||0,
    art:art&&(art.sg||0)>0?{n:art.name,g:art.sg}:null,best:best?{n:best.name,m:ssMed(best)}:null,big,rep:rb?rb.d:null,up:!!(e.up||(car.hist||[]).slice(-1)[0]&&(car.hist||[]).slice(-1)[0].up),champ:pos===1}}
function retroH(S){const R=retroData(S);if(!R)return "";const f1=x=>String(Math.round(x*10)/10).replace(".",",");
  return `<div class="card retro"><p class="small muted" style="margin:0">Retrospectiva · ano ${R.year}</p><h3 style="margin:2px 0 10px">${esc(R.club)}</h3>
   <div class="retG"><div><b>${R.pos}º</b><small>na ${esc(R.div)}</small></div><div><b>${R.w}-${R.d}-${R.l}</b><small>V-E-D</small></div><div><b>${R.gf}</b><small>gols feitos</small></div><div><b>${R.pts}</b><small>pontos</small></div></div>
   ${R.art?`<div class="kv small"><span>Artilheiro</span><b>${esc(R.art.n)}, ${R.art.g} gols</b></div>`:""}${R.best?`<div class="kv small"><span>Melhor nota</span><b>${esc(R.best.n)}, ${f1(R.best.m)}</b></div>`:""}${R.big?`<div class="kv small"><span>Maior vitória</span><b>${R.big.gf} x ${R.big.ga} no ${esc(typeof nmShort==="function"?nmShort(R.big.op):R.big.op)}</b></div>`:""}${R.rep!=null?`<div class="kv small"><span>Reputação</span><b>${R.rep>0?"+":""}${f1(R.rep)}</b></div>`:""}
   <button class="btn" data-act="shareRetro" style="margin-top:12px">Compartilhar a temporada</button></div>`}
/* imagem 9:16 */
function shareImg(lines,title,sub,big,name){if(typeof document==="undefined"||!document.createElement)return;const W=1080,H=1920,c=document.createElement("canvas");c.width=W;c.height=H;const x=c.getContext("2d");if(!x)return;
  x.fillStyle="#0B0E13";x.fillRect(0,0,W,H);x.fillStyle="#141B24";x.fillRect(60,260,W-120,H-520);x.strokeStyle="#2C3845";x.lineWidth=4;x.strokeRect(60,260,W-120,H-520);
  x.fillStyle="#2EE6C4";x.fillRect(60,260,W-120,14);
  const ff='"Space Grotesk",system-ui,sans-serif';x.textAlign="center";x.fillStyle="#8E9AA7";x.font="600 44px "+ff;x.fillText(sub,W/2,200);
  x.fillStyle="#E9EEF3";x.font="900 76px "+ff;wrapT(x,title,W/2,400,W-200,86);
  x.fillStyle="#2EE6C4";x.font="900 260px "+ff;x.fillText(big,W/2,780);
  x.textAlign="left";let y=930;lines.forEach(([k,v])=>{x.fillStyle="#8E9AA7";x.font="500 44px "+ff;x.fillText(k,120,y);x.fillStyle="#E9EEF3";x.font="800 52px "+ff;y+=170+60*wrapT(x,v,120,y+64,W-240,60,"left")});
  x.textAlign="center";x.fillStyle="#6F8175";x.font="600 40px "+ff;x.fillText("Elástico FC",W/2,H-120);
  c.toBlob(b=>{if(!b)return;const file=typeof File!=="undefined"?new File([b],name+".png",{type:"image/png"}):null;
    try{if(file&&navigator.canShare&&navigator.canShare({files:[file]})){navigator.share({files:[file],title:title}).catch(()=>{});return}}catch(e){}
    const a=document.createElement("a");a.href=URL.createObjectURL(b);a.download=name+".png";document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},1500)},"image/png")}
function wrapT(x,t,cx,y,maxW,lh,al){const w=String(t).split(" ");let l="",yy=y;w.forEach(p=>{const tt=l?l+" "+p:p;if(x.measureText(tt).width>maxW&&l){x.fillText(l,cx,yy);l=p;yy+=lh}else l=tt});if(l)x.fillText(l,cx,yy);return Math.round((yy-y)/lh)}
function shareRetro(S){const R=retroData(S);if(!R)return;const L=[["Campanha",`${R.w} vitórias, ${R.d} empates, ${R.l} derrotas · ${R.gf} gols`]];if(R.art)L.push(["Artilheiro",`${R.art.n}, ${R.art.g} gols`]);if(R.big)L.push(["Maior vitória",`${R.big.gf} x ${R.big.ga} no ${R.big.op}`]);if(R.best)L.push(["Melhor nota",`${R.best.n}, ${String(Math.round(R.best.m*10)/10).replace(".",",")}`]);
  shareImg(L,R.club,`Temporada · ano ${R.year} · ${R.div}`,`${R.pos}º`,"temporada-ano-"+R.year)}
function shareMatch(){if(!M||!S)return;const me=meuNome(S),gs=(M.goals||[]).filter(g=>g.us).map(g=>`${g.name} ${g.min}'`);const L=[["Contra",M.opp.name]];if(gs.length)L.push(["Gols",gs.join(", ")]);if(M.label)L.push(["Jogo",M.label]);
  shareImg(L,me,M.gf>M.ga?"Vitória":M.gf<M.ga?"Derrota":"Empate",`${M.gf} x ${M.ga}`,"jogo")}
{const _vf=V.cfim;V.cfim=function(){let h=_vf.apply(this,arguments);try{if(S&&S.car&&S.season&&!/class="card retro"/.test(h)){const k=h.indexOf('<div class="card');const c=retroH(S);h=k>=0?h.slice(0,k)+c+h.slice(k):h+c}}catch(e){logE(e)}return h}}
{const _vs=V.sumula;V.sumula=function(){let h=_vs.apply(this,arguments);try{if(M&&M.done&&!/data-act="shareMatch"/.test(h)){const k=h.lastIndexOf('<div class="sec">');const b=`<button class="btn alt" data-act="shareMatch" style="margin-top:10px;width:100%">Compartilhar o resultado</button>`;h=k>=0?h.slice(0,k)+b+h.slice(k):h+b}}catch(e){logE(e)}return h}}
{const _ca=clubAct;clubAct=function(a,v,b){if(a==="shareRetro"){try{shareRetro(S)}catch(e){logE(e)}return true}if(a==="shareMatch"){try{shareMatch()}catch(e){logE(e)}return true}return _ca.apply(this,arguments)}}
try{if(typeof document!=="undefined"&&document.head){const st=document.createElement("style");st.textContent=".retro{border:1px solid #3A5A45!important}.retG{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:6px;margin-bottom:8px}.retG>div{background:var(--card2);border-radius:10px;padding:8px}.retG b{display:block;font-stretch:72%;font-weight:800;font-size:1.3rem}.retG small{color:var(--muted);font-size:.7rem}";document.head.appendChild(st)}}catch(e){}
/* súmula mais curta: resultado primeiro (gols, craque, leitura), depois o vestiário com a lista dos jogadores recolhida */
function v2Sum(root){if(scr!=="sumula"||!root.querySelector||root.dataset.v2s===String(M&&M.min)+stab)return;root.dataset.v2s=String(M&&M.min)+stab;
  const cards=[...root.children].filter(e=>e.matches&&e.matches(".card,details"));const find=re=>cards.find(c=>re.test(((c.querySelector("h3")||{}).textContent||"")));
  const vest=find(/^Vestiário/),gols=find(/^Gols/),craq=find(/^Craque do jogo/),evo=find(/^Evolução/);if(!vest)return;
  const read=cards.find(c=>!c.querySelector("h3")&&/Resultado|chances para/.test(c.textContent));
  [gols,craq,read].filter(Boolean).reverse().forEach(c=>vest.before(c));
  vest.querySelectorAll("p").forEach(p=>{if(/^Dica:/.test(p.textContent.trim())&&p!==vest.querySelector("p strong,p b")?.parentNode)p.classList.add("v2Off")});
  const qh=[...vest.querySelectorAll("h3,h4,b,p")].find(e=>/^Quem jogou$/.test(e.textContent.trim()));
  if(qh&&!vest.querySelector(".v2QJ")){const d=document.createElement("details");d.className="v2QJ";d.innerHTML="<summary>Falar com um jogador só</summary>";qh.before(d);let n=qh.nextElementSibling;d.appendChild(qh);while(n){const nx=n.nextElementSibling;d.appendChild(n);n=nx}}}
{const _r=render;render=function(){const r=_r.apply(this,arguments);try{if(typeof document!=="undefined"&&document.getElementById){const a=document.getElementById("app");if(a&&a.querySelector&&a.children&&scr==="sumula")v2Sum(a)}}catch(e){logE(e)}return r}}
try{if(typeof document!=="undefined"&&document.head){const st=document.createElement("style");st.textContent=".v2QJ{margin-top:10px;border-top:1px solid var(--line);padding-top:8px}.v2QJ summary{min-height:40px;display:flex;align-items:center;font-weight:600;cursor:pointer}";document.head.appendChild(st)}}catch(e){}
