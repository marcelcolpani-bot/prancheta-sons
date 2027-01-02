/* sketch 122: Explorar, na aba Copas.
   Qualquer liga do mundo: tabela, artilheiros, garçons e melhores notas. Toque num clube e veja o elenco e o sub-17.
   A sua liga usa os números reais dos jogos. As outras ligas, que o jogo resume, ganham uma tabela e números
   montados da força dos clubes, sempre os mesmos no mesmo ponto da temporada, e o líder do fim bate com o campeão do ano. */
let EX={k:null,d:null,t:"tab",club:null,ct:"el",pid:null};
function exRng(s){let h=2166136261;for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619)}return ()=>{h+=0x6D2B79F5;let t=h;t=Math.imul(t^t>>>15,t|1);t^=t+Math.imul(t^t>>>7,t|61);return ((t^t>>>14)>>>0)/4294967296}}
function exW(car,k){const me=car.pais||"BR";return k===me?car.world:((getExt(car)[k]||{}).w||[])}
function exReal(car,k,d){return k===(car.pais||"BR")&&d===car.div&&S.season&&S.season.tab}
function exFrac(){try{const T=S.season,me=T.tab.find(r=>r.me)||T.tab[0],j=me.w+me.d+me.l;return {j,f:Math.min(1,j/Math.max(1,T.nr||30))}}catch(e){return {j:0,f:0}}}
/* tabela: a real na sua liga, montada nas outras */
function exTable(car,k,d){if(exReal(car,k,d))return standing(S.season).map(r=>({n:r.me?car.me:r.name,pts:r.pts,w:r.w,d:r.d,l:r.l,gf:r.gf,ga:r.ga,me:!!r.me}));
  const D=exW(car,k)[d]||[],N=D.length,nr=(N-1)*2,{f}=exFrac(),j=Math.round(nr*f),y=car.year,avg=D.reduce((a,c)=>a+c.r,0)/Math.max(1,N);
  const rows=D.map(c=>{const rn=exRng(k+d+c.n+y),q=(c.r-avg)/6;let w=0,dd=0,l=0,gf=0,ga=0;for(let i=0;i<j;i++){const x=rn()+q*0.22,a=rn(),b=rn();if(x>0.62){w++;gf+=1+Math.floor(a*3);ga+=Math.floor(b*2)}else if(x>0.36){dd++;const g=Math.floor(a*3);gf+=g;ga+=g}else{l++;ga+=1+Math.floor(b*3);gf+=Math.floor(a*2)}}
    return {n:c.n,pts:3*w+dd,w,d:dd,l,gf,ga,me:c.n===car.me}});
  rows.sort((a,b)=>b.pts-a.pts||(b.gf-b.ga)-(a.gf-a.ga)||b.gf-a.gf);
  try{const C=car.champs&&car.champs[y],ch=C&&C.liga&&C.liga[k]&&C.liga[k][d];if(ch&&f>=1){const i=rows.findIndex(r=>r.n===ch);if(i>0){const r=rows.splice(i,1)[0];r.pts=rows[0].pts+R(1,4);rows.unshift(r)}}}catch(e){}
  return rows}
function exSq(car,k,d,c){if(c.n===car.me)return squad(S);const T=S.season;if(exReal(car,k,d)){const r=T.tab.find(x=>x.name===c.n);if(r&&r.team&&r.team.roster)return r.team.roster.slots.concat(r.team.roster.bench).filter(Boolean)}
  if(!sqOk(c.sq))try{c.sq=genSq(car,c)}catch(e){return []}return c.sq.slots.concat(c.sq.bench||[]).filter(Boolean)}
/* jogadores da liga com gols, assistências e nota */
const EXGW={ATA:6,PON:3,MEI:1.8,VOL:.6,LAT:.35,ZAG:.3,GOL:0},EXAW={MEI:4,PON:4,ATA:2,LAT:2,VOL:1.5,ZAG:.4,GOL:.1};
function exPlayers(car,k,d){const D=exW(car,k)[d]||[],y=car.year,out=[];
  if(exReal(car,k,d)){D.forEach(c=>exSq(car,k,d,c).forEach(p=>{const s=p.ss&&p.ss.y===y?p.ss:null;out.push({p,c:c.n,j:s?s.j:0,g:p.sg||0,a:s?s.a:0,nt:s&&s.j?s.n/s.j:null,me:c.n===car.me})}));return out}
  const tb=exTable(car,k,d);D.forEach(c=>{const row=tb.find(r=>r.n===c.n);if(!row)return;const ps=exSq(car,k,d,c),jj=row.w+row.d+row.l;if(!ps.length)return;
    const rn=exRng("p"+k+c.n+y),st=new Set(ps.slice(0,11));const ws=ps.map(p=>Math.pow((EXGW[p.pos[0]]||1)*Math.pow(p.ovr/80,3)*(st.has(p)?1:0.3),1.35)),as=ps.map(p=>(EXAW[p.pos[0]]||1)*Math.pow(p.ovr/80,3)*(st.has(p)?1:0.3)),sw=ws.reduce((a,b)=>a+b,0)||1,sa=as.reduce((a,b)=>a+b,0)||1;
    const avg=ps.slice(0,11).reduce((a,p)=>a+p.ovr,0)/Math.min(11,ps.length),ppg=jj?row.pts/jj:1.4;
    ps.forEach((p,i)=>{const r1=rn(),r2=rn(),r3=rn(),j=Math.round(jj*(st.has(p)?0.75+0.25*r3:0.15+0.35*r3));
      out.push({p,c:c.n,j,g:Math.round(row.gf*0.88*ws[i]/sw*(0.45+1.1*r1)*(r2>0.85?1.35:1)),a:Math.round(row.gf*0.62*as[i]/sa*(0.55+0.9*r2)),nt:null,me:false})});out.forEach(x=>{if(x.c===c.n&&x.j&&x.nt==null){const rn2=exRng("n"+x.p.id+y);x.nt=clamp(6.2+(x.p.ovr-avg)/14+(ppg-1.4)*0.5+1.1*x.g/x.j+0.6*x.a/x.j+(rn2()-0.5)*0.5,5,9.4)}})});
  return out}
/* sub-17 de qualquer clube: o seu é o de verdade; o dos outros nasce do nível do clube */
function exS17(car,c){if(c.n===car.me){const s=s17Of(car);return s?s.kids:[]}car.s17x=car.s17x||{};const key=c.n+"|"+car.year;
  if(!car.s17x[key]){const ks=Object.keys(car.s17x);if(ks.length>=10)delete car.s17x[ks[0]];const frm=c.pf==="frm"?3:c.pf==="vit"?2:0,L=[];
    for(let i=0;i<12;i++){const ps=pick(["GOL","ZAG","ZAG","LAT","LAT","VOL","MEI","MEI","PON","PON","ATA","ATA"]);const p=mkRep(c.n,ps,rd((c.r||70)-R(17,23)+frm/2),R(14,16),c.pl||"CR");
      p.pot=clamp(p.ovr+R(10,22)+frm,p.ovr+4,96);if(p.pot>=94&&Math.random()<0.6)p.pot=R(88,93);L.push({name:p.name,short:p.short,pos:p.pos,age:p.age,ovr:p.ovr,pot:p.pot})}
    car.s17x[key]=L.sort((a,b)=>b.pot-a.pot)}return car.s17x[key]}
/* ---------- tela ---------- */
const nf=v=>v==null?"-":v.toFixed(1).replace(".",",");
function exHead(car){const me=car.pais||"BR",ks=[me].concat(Object.keys(CT).filter(x=>x!==me)),k=EX.k||me,W=exW(car,k),d=EX.d!=null?EX.d:(k===me?car.div:0);
  return `<div class="exK">${ks.map(x=>`<button class="chip" data-act="exK" data-v="${x}" aria-pressed="${x===k}">${esc(CT[x].n)}</button>`).join("")}</div>
   <div class="exK">${W.map((D,i)=>`<button class="chip" data-act="exD" data-v="${i}" aria-pressed="${i===d}">${esc(divNm(k,i))}${k===me&&i===car.div?" ★":""}</button>`).join("")}</div>`}
function exLigaH(car){const me=car.pais||"BR",k=EX.k||me,d=EX.d!=null?EX.d:(k===me?car.div:0),real=exReal(car,k,d),{j}=exFrac();
  const tabs=`<div class="tabs sm">${[["tab","Tabela"],["art","Artilheiros"],["ass","Assistências"],["nota","Notas"]].map(([x,t])=>`<button data-act="exT" data-v="${x}" aria-selected="${EX.t===x}">${t}</button>`).join("")}</div>`;
  let b="";
  if(EX.t==="tab"){const tb=exTable(car,k,d);b=`<table class="tab big exTb"><tr><th></th><th>Time</th><th>P</th><th>J</th><th>V</th><th>SG</th></tr>${tb.map((r,i)=>`<tr class="${r.me?"me":""}" data-act="exC" data-v="${esc(r.n)}"><td><span class="pos">${i+1}</span></td><td><span class="tn">${escH(r.n,22)}<span>${esc(nmShort(r.n))}</span></span></td><td><b>${r.pts}</b></td><td>${r.w+r.d+r.l}</td><td>${r.w}</td><td>${r.gf-r.ga>0?"+":""}${r.gf-r.ga}</td></tr>`).join("")}</table><p class="small muted" style="margin:6px 0 0">Toque num clube pra ver o elenco e o sub-17.</p>`}
  else{const P=exPlayers(car,k,d),key=EX.t==="art"?(x=>x.g*100+x.a):EX.t==="ass"?(x=>x.a*100+x.g):(x=>x.j>=Math.max(2,j*0.4)?x.nt:-1),L=P.filter(x=>key(x)>0).sort((a,b)=>key(b)-key(a)).slice(0,20);
    const v=x=>EX.t==="art"?x.g:EX.t==="ass"?x.a:nf(x.nt),lb=EX.t==="art"?"gols":EX.t==="ass"?"assist.":"nota";
    b=L.length?L.map((x,i)=>`<div class="exP${x.me?" me":""}" data-act="exPl" data-v="${x.p.id}"><b>${i+1}</b><span><b>${esc(x.p.short||x.p.name)}</b><small>${esc(x.p.pos[0])} · ${x.p.age||"?"} anos · ${esc(x.c)}</small></span><span class="exN">${x.j} j · ${x.g} g · ${x.a} a</span><i>${v(x)}<small>${lb}</small></i></div>${EX.pid===x.p.id?exPlH(x):""}`).join(""):`<p class="small muted">Os números aparecem depois das primeiras rodadas.</p>`}
  return `<div class="card exC"><h3>${esc(divNm(k,d))} <small class="muted">${esc(CT[k].n)}</small></h3>${real?"":`<p class="small muted" style="margin:-4px 0 8px">Liga resumida pelo jogo, no mesmo ponto da sua temporada (${j} rodadas).</p>`}${tabs}${b}</div>`}
function exPlH(x){const p=x.p;return `<div class="exPd"><div class="row" style="gap:12px;flex-wrap:wrap"><span>Overall <b>${p.ovr}</b></span>${p.pot&&p.pot>p.ovr?`<span>Potencial <b>~${p.pot}</b></span>`:""}<span>Jogos <b>${x.j}</b></span><span>Gols <b>${x.g}</b></span><span>Assist. <b>${x.a}</b></span><span>Nota <b>${nf(x.nt)}</b></span></div>${x.me?"":`<button class="chip" data-act="futGo" data-v="${esc(p.name)}" style="margin-top:8px">Ver no mercado</button>`}</div>`}
function exClubH(car){const x=bibClub(car,EX.club);if(!x)return "";const c=x.c,P=exPlayers(car,x.k,x.d).filter(y=>y.c===c.n),kt=CT[x.k];
  const tit=c.bib?(typeof BR360!=="undefined"&&BR360.linha?BR360.linha(car,c):[["Ligas",c.bib.lig],["Copas",c.bib.cop],["Continental",c.bib.eli],["Mundial",c.bib.mun]].filter(t=>t[1])):[];
  const tabs=`<div class="tabs sm">${[["el","Elenco"],["s17","Sub-17"]].map(([y,t])=>`<button data-act="exCT" data-v="${y}" aria-selected="${EX.ct===y}">${t}</button>`).join("")}</div>`;
  const ord=["GOL","LAT","ZAG","VOL","MEI","PON","ATA"];
  const el=P.slice().sort((a,b)=>ord.indexOf(a.p.pos[0])-ord.indexOf(b.p.pos[0])||b.p.ovr-a.p.ovr).map(y=>`<div class="exP${y.me?" me":""}" data-act="exPl" data-v="${y.p.id}"><b class="exPos">${esc(y.p.pos[0])}</b><span><b>${esc(y.p.short||y.p.name)}</b><small>${y.p.age||"?"} anos · ${y.j} j · ${y.g} g · ${y.a} a · nota ${nf(y.nt)}</small></span><i>${y.p.ovr}</i></div>${EX.pid===y.p.id?exPlH(y):""}`).join("");
  const s17=exS17(car,c).map(p=>`<div class="exP"><b class="exPos">${esc(p.pos[0])}</b><span><b>${esc(p.short||p.name)}</b><small>${p.age} anos · pode chegar a ~${p.pot}</small></span><i>${p.ovr}</i></div>`).join("");
  return `<div class="card exC"><button class="chip" data-act="exBack">Voltar pra liga</button><div class="exCH">${escH(c.n,56,"big")}<div><h3 style="margin:0">${esc(c.n)}</h3><small class="muted">${esc(kt?kt.n:"")} · ${esc(divNm(x.k,x.d))}${c.bib&&c.bib.l?" · "+esc(c.bib.l):""}${c.dono?" · dono: "+esc(c.dono):""}</small></div></div>
   ${tit.length?`<div class="sdT exTit">${tit.map(t=>`<div><small>${t[0]}</small><b>${t[1]}</b></div>`).join("")}</div>`:""}${tabs}${EX.ct==="s17"?s17:el}</div>`}
function exScrH(S){const car=S.car;bibEnsure(car);return exHead(car)+(EX.club?exClubH(car):exLigaH(car))}
{const _vh=V.hub;V.hub=function(){const ex=htab==="exp";if(ex)htab="tab";let h;try{h=_vh.apply(this,arguments)}finally{if(ex)htab="exp"}try{if(S&&S.car&&S.season&&!S.car.ol){
  if(/class="nvSub"/.test(h)&&(htab==="tab"||htab==="copa"||htab==="cal"||htab==="champ"||ex)){h=h.replace(/(<div class="nvSub" role="tablist">[\s\S]*?)(<\/div>)/,`$1<button role="tab" data-act="htab" data-v="exp" aria-selected="${ex}">Explorar</button>$2`);
    if(ex)h=h.replace(/(<button role="tab" data-act="htab" data-v="tab" aria-selected=")true/,"$1false")}
  if(ex){const a=h.indexOf('<div class="nvSub"'),z=a>=0?h.indexOf("</div>",a)+6:-1,nav=h.lastIndexOf('<nav class="nvNav"');
    if(z>0&&nav>z){const dock=h.lastIndexOf('<div class="dock">',nav);const end=dock>z?dock:nav;h=h.slice(0,z)+exScrH(S)+h.slice(end)}else h+=exScrH(S)}}}catch(e){logE(e)}return h}}
{const _c=clubAct;clubAct=function(a,v,b){const car=S&&S.car;
  if(a==="exK"){EX.k=v;EX.d=null;EX.club=null;EX.pid=null;render();return true}
  if(a==="exD"){EX.d=+v;EX.club=null;EX.pid=null;render();return true}
  if(a==="exT"){EX.t=v;EX.pid=null;render();return true}
  if(a==="exC"){EX.club=v;EX.ct="el";EX.pid=null;render();try{window.scrollTo(0,0)}catch(e){}return true}
  if(a==="exCT"){EX.ct=v;render();return true}
  if(a==="exBack"){EX.club=null;EX.pid=null;render();return true}
  if(a==="exPl"){const id=+v;EX.pid=EX.pid===id?null:id;render();return true}
  return _c.apply(this,arguments)}}
try{if(typeof document!=="undefined"&&document.head){const st=document.createElement("style");st.textContent=`
.exK{display:flex;gap:6px;overflow-x:auto;padding:2px 0 8px}.exK .chip{flex:0 0 auto}
.exTb tr[data-act]{cursor:pointer}
.exP{display:grid;grid-template-columns:28px minmax(0,1fr) auto 46px;gap:8px;align-items:center;padding:7px 0;border-top:1px solid rgba(255,255,255,.06);cursor:pointer}.exP>b{opacity:.6;font-size:12px}.exP span{display:flex;flex-direction:column;min-width:0}.exP span b{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.exP small{opacity:.7;font-size:12px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.exP i{font-style:normal;font-weight:800;text-align:right;color:var(--gold,#2EE6C4);display:flex;flex-direction:column;line-height:1.1}.exP i small{font-weight:400;font-size:10px;color:inherit;opacity:.7}.exP.me span b{color:var(--gold,#2EE6C4)}
.exN{font-size:11px;opacity:.65;white-space:nowrap}.exPos{font-size:11px!important;opacity:.85!important}
.exC .exP:has(.exPos){grid-template-columns:34px minmax(0,1fr) 40px}
.exPd{background:rgba(0,0,0,.25);border-radius:10px;padding:10px 12px;margin:2px 0 6px;font-size:13px}
.exCH{display:flex;gap:12px;align-items:center;margin:10px 0}.exTit{grid-template-columns:repeat(4,1fr);margin-bottom:10px}`;document.head.appendChild(st)}}catch(e){}
