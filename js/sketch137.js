/* sketch 137 (08/dez): negociar com o valor que você quiser (Marcel: "eu deveria colocar o valor que eu quiser, e não ter opções fechadas").
   Um controle só, usado na compra (oferta ao clube), no salário do reforço e na venda (pedir mais):
   arrasta ou digita o valor; embaixo, uma leitura ao vivo do outro lado. A leitura nunca diz o número exato
   que eles aceitam: na compra usa a faixa que o olheiro já mostrava; na venda e no salário, só o clima. */
try{if(typeof document!=="undefined"&&document.createElement&&document.head){const st=document.createElement("style");st.textContent=
 ".vp{margin:8px 0 4px;padding:10px 12px;border-radius:12px;background:rgba(255,255,255,.04);border:1px solid rgba(255,255,255,.12)}"+
 ".vpV{display:flex;align-items:baseline;gap:6px;justify-content:center}.vpV span{font-size:.85rem;color:#8E9AA7}"+
 ".vpN{width:7.5em;font:800 1.5rem 'Space Grotesk',sans-serif;text-align:center;background:transparent;border:0;border-bottom:2px dashed rgba(46,230,196,.6);color:inherit;padding:2px 0;-moz-appearance:textfield}"+
 ".vpN::-webkit-outer-spin-button,.vpN::-webkit-inner-spin-button{-webkit-appearance:none;margin:0}"+
 ".vpR{width:100%;margin:10px 0 4px;accent-color:#2EE6C4;height:28px}"+
 ".vpS{display:flex;justify-content:space-between;font-size:.7rem;color:#8E9AA7}"+
 ".vpF{margin:8px 0 8px;font-size:.84rem;line-height:1.35;padding:6px 10px;border-radius:8px;border-left:3px solid #8E9AA7}"+
 ".vpF.g{border-color:#2faa62}.vpF.y{border-color:#2EE6C4}.vpF.r{border-color:#e0573a}.vp .btn{width:100%;margin:0}";document.head.appendChild(st)}}catch(e){}

/* valor mostrado em "mi" (o money() multiplica por MK) */
const vpMi=v=>{const m=v*MK;return (m>=10?m.toFixed(1):m.toFixed(2)).replace(".",",")},vpIn=mi=>mi/MK;
function vpH(o){const st=o.step||Math.max(0.0002,(o.max-o.min)/200),d=o.d||{},dv=o.k==="sell"?(o.val/d.p-1).toFixed(4):o.k==="sal"?(o.val/d.sp).toFixed(4):String(Math.round(o.val*1e6)/1e6),rd0=vpRead(o.k,o.val,d);
  return `<div class="vp" data-vk="${o.k}" data-o='${JSON.stringify(o.d||{}).replace(/'/g,"&#39;")}' data-min="${o.min}" data-max="${o.max}">
   <div class="vpV">${o.pre?`<span>${o.pre}</span>`:""}<input class="vpN" type="text" inputmode="decimal" value="${vpMi(o.val)}" aria-label="Valor em milhões"><span>${o.unit||"mi"}</span></div>
   <input class="vpR" type="range" min="${o.min}" max="${o.max}" step="${st}" value="${o.val}" aria-label="Valor">
   <div class="vpS"><span>${money(o.min)}</span><span>toque no número pra digitar</span><span>${money(o.max)}</span></div>
   <div class="vpF ${rd0[0]}">${esc(rd0[1])}</div>
   <button class="btn" data-act="${o.act}" ${o.attrs||""} data-v="${dv}" ${o.k==="buy"&&o.val>d.cash+1e-9?"disabled":""}>${esc(vpLbl(o.k,o.val,d))}</button></div>`}

/* leitura do outro lado */
function vpRead(k,v,d){
  if(k==="buy"){const tot=v+(d.iv||0);if(v>d.cash+1e-9)return ["r","Você não tem esse dinheiro em caixa."];
    if(tot<d.askF*0.7)return ["r","Abaixo de 70% do pedido: eles se ofendem e você gasta uma chance."];
    if(tot<d.lo)return ["y","Abaixo da faixa que o olheiro acha que eles aceitam. Pode ser recusada."];
    if(tot<=d.hi)return ["g","Dentro da faixa que o olheiro acha que eles aceitam."];
    return ["g","Acima da faixa: devem aceitar, mas você paga mais do que precisava."]}
  if(k==="sell"){const x=v/d.p-1;if(x<0.005)return ["y","É o valor que eles já ofereceram."];
    if(x<=0.12)return ["g","Pedido razoável. Clubes costumam topar um aumento assim."];
    if(x<=0.25)return ["y","Arriscado: é comum voltarem com contraproposta."];
    return ["r","Alto risco: pedindo isso, podem desistir do negócio."+(d.w?" E ele queria ir.":"")]}
  if(k==="sal"){try{const s0=NG.sal;NG.sal=v/d.sp;const c=ngChance(S),pc=Math.round(c.c*100);return [pc>=70?"g":pc>=35?"y":"r","Chance de ele aceitar: "+pc+"% ("+(pc>=70?"alta":pc>=35?"média":"baixa")+")."]}catch(e){return ["y",""]}}
  return ["y",""]}
function vpLbl(k,v,d){if(k==="buy")return "Oferecer "+money(v)+(d.iv?" + a troca":"");if(k==="sell")return "Pedir "+money(v);if(k==="sal")return "Oferecer "+money(v)+" por ano";return money(v)}
function vpSync(box,v,from){const min=+box.dataset.min,max=+box.dataset.max,k=box.dataset.vk;let d={};try{d=JSON.parse(box.dataset.o||"{}")}catch(e){}
  v=Math.max(min,Math.min(max,v));const R=box.querySelector(".vpR"),N=box.querySelector(".vpN"),F=box.querySelector(".vpF"),B=box.querySelector("button[data-act]");
  if(from!=="r")R.value=v;if(from!=="n")N.value=vpMi(v);
  const val=k==="sell"?(v/d.p-1).toFixed(4):k==="sal"?(v/d.sp).toFixed(4):String(Math.round(v*1e6)/1e6);B.dataset.v=val;B.textContent=vpLbl(k,v,d);
  const [c,t]=vpRead(k,v,d);F.className="vpF "+c;F.textContent=t;B.disabled=k==="buy"&&v>d.cash+1e-9;
  if(k==="sal"&&typeof NG!=="undefined"&&NG)NG.sal=v/d.sp}
function vpInit(){try{document.querySelectorAll(".vp").forEach(b=>{if(b.dataset.ok)return;b.dataset.ok=1;vpSync(b,+b.querySelector(".vpR").value)})}catch(e){}}
try{if(typeof document!=="undefined"&&document.addEventListener){
  document.addEventListener("input",e=>{const t=e.target;if(!t||!t.closest)return;const box=t.closest(".vp");if(!box)return;
    if(t.classList.contains("vpR"))vpSync(box,+t.value,"r");else if(t.classList.contains("vpN")){const n=parseFloat(String(t.value).replace(",","."));if(isFinite(n))vpSync(box,vpIn(n),"n")}},true);
  document.addEventListener("change",e=>{const t=e.target;if(t&&t.classList&&t.classList.contains("vpN")){const box=t.closest(".vp");const n=parseFloat(String(t.value).replace(",","."));if(box&&isFinite(n))vpSync(box,vpIn(n))}},true)}}catch(e){}
{const _r=render;render=function(){const r=_r.apply(this,arguments);vpInit();return r}}

/* ---------- compra: oferta ao clube ---------- */
{const _ng=ngH;ngH=function(S){let h=_ng.apply(this,arguments);try{if(!NG||!S||!S.car)return h;const car=S.car;
  if(NG.stage==="clube"){const a=h.indexOf('<div class="ngB">'),b=h.indexOf('<p class="muted small" style="margin:8px 0 0">Caixa:',a);if(a<0||b<0)return h;
    const fac=ngFac(),iv=ngIncV(),lo=ngR1(NG.min*fac*0.92),hi=ngR1(NG.min*fac*1.08),askF=ngR1(NG.ask*fac);
    const min=Math.max(0,ngR1(askF*0.5-iv)),max=Math.max(min+0.01,ngR1(Math.max(askF*1.5-iv,Math.min(car.cash,askF*1.2))));
    const val=Math.min(max,Math.max(min,NG.counter!=null?NG.counter-0:ngR1((lo+hi)/2)-iv));
    h=h.slice(0,a)+vpH({k:"buy",act:"ngC",min,max,val,d:{iv,lo,hi,askF,cash:car.cash},step:Math.max(0.0002,askF/200)})+h.slice(b)}
  if(NG.stage==="jog"){const p=ngP(S);if(!p)return h;const sp=ngSalPed(S,p),a=h.indexOf('<div class="lb" style="margin-top:8px">Salário'),b=h.indexOf('<button class="btn" data-act="ngJ"',a);if(a<0||b<0)return h;
    const e=h.indexOf("</button>",b)+9,mid=h.slice(h.indexOf('<div class="ngOl">',a),b);
    const sal=sp*(NG.sal||1);
    h=h.slice(0,a)+`<div class="lb" style="margin-top:8px">Salário (ele pede ${money(sp)} por ano)</div>`+mid.replace(/Olheiro:<\/b> chance de aceitar \d+% \([^)]*\)\./,"Olheiro:</b>")+vpH({k:"sal",act:"ngJ",min:sp*0.7,max:sp*1.6,val:sal,unit:"mi por ano",d:{sp},step:sp/200})+h.slice(e)}}catch(e){logE(e)}return h}}

/* ---------- venda: pedir mais ---------- */
{const _vh=V.hub;V.hub=function(){let h=_vh.apply(this,arguments);try{if(!S||!S.car||htab!=="merc"||mk.tab!=="bids")return h;/* 21/dez: valor livre também no online */const car=S.car;
  h=h.replace(/<div class="small" style="margin-bottom:6px">Pedir mais( \(última chance\))?:<\/div><div class="row" style="gap:6px">(<button class="chip" data-act="bidAsk"[^>]*>[^<]*<\/button>)+<\/div>/g,(m0,last)=>{const i=+(m0.match(/data-i="(\d+)"/)||[])[1];const b=(car.bids||[])[i];if(!b)return m0;
    return `<div class="small" style="margin-bottom:2px">Pedir mais${last||""}:</div>`+vpH({k:"sell",act:"bidAsk",attrs:`data-i="${i}"`,min:b.price*1.01,max:b.price*1.6,val:b.price*1.1,d:{p:b.price,w:!!b.wants},step:b.price/200})})}catch(e){logE(e)}return h}}
