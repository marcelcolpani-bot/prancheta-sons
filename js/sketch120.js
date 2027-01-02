/* sketch 120: a bíblia do mundo, o sub-17, os investidores e a sede do grupo.
   1. BIB: o passado fixo de cada país (perfis, títulos, gigantes). Toda Carreira nova nasce desse mesmo mundo.
      Nada de nome, cor ou cidade real: os nomes continuam os inventados do jogo, e o clube que lembra um real nunca fica com a cor dele.
   2. Perfil comanda a IA: comprador e emergente compram mais no mercado dos rivais; hegemonia cansa; o perfil puxa a força de volta pro lugar dele.
   3. Sub-17: 12 garotos de 14 a 16 anos, crescendo rodada a rodada conforme a base e o coordenador. No começo do ano você escolhe 3 pra subir.
   4. Investidores: de 1 a 3 compras de clube por ano no mundo, grupos multiclube da IA, dono que vai embora e manchetes.
   5. Sede do grupo: vitrine do seu grupo, jornal do grupo e estrutura do grupo (Escola de Técnicos, Rede de Olheiros, Marketing). */

/* ---------- 1. a bíblia ---------- */
/* [rótulo, perfil, tamanho G/I, ligas, copas, Elite, Mundial, cores proibidas] */
const BIBPF={cmp:"Comprador de estrelas",frm:"Formador rico",pop:"Gigante popular",trd:"Tradicional",emg:"Emergente com dono",opr:"Operário",vit:"Vitrine",cop:"Rei de copa"};
const BIB={
 BR:[["Paulista vencedor, rico e organizado","cmp","G",12,4,3,1,"Alviverde Esmeraldino"],["Popular mais rico do país","pop","G",8,5,4,1,"Rubro-Negro"],["Formador de estrelas do litoral","frm","G",7,1,3,2,"Alvinegro"],["Gigante popular da metrópole","pop","G",7,3,1,2,"Alvinegro"],["Tricampeão do mundo da metrópole","trd","G",6,0,3,3,"Tricolor"],["Tradicional de massa da capital litorânea","trd","G",4,1,1,0,"Alvinegro"],["Copeiro da capital litorânea","cop","G",4,1,1,0,"Tricolor Grená Rubro-Verde"],["Emergente com dono da capital litorânea","emg","G",3,0,1,0,"Alvinegro"],["Celeste do interior forte","cop","G",4,6,2,0,"Celeste Azulão Alviazul Alvianil"],["Alvinegro do interior forte, com dono","emg","G",3,2,1,0,"Alvinegro"],["Gaúcho copeiro","cop","G",2,5,3,1,"Tricolor Celeste Azulão"],["Colorado gaúcho, formador","frm","G",3,1,2,1,"Colorado Alvirrubro"],["Emergente do Nordeste, de grupo multiclube","emg","G",2,0,0,0,"Tricolor Alviazul"]],
 AR:[["Gigante popular, a maior torcida","pop","G",35,4,6,3,"Auriazul"],["Gigante rico da capital","cmp","G",37,3,4,1,"Alvirrubro"],["Rei de Copas","cop","G",18,1,7,2,"Colorado Alvirrubro"],["Formador do sul da capital","frm","G",15,1,2,1,"Celeste Alvianil Grená Azulão"],["Operário do interior","opr","I",8,1,1,0,""]],
 EN:[["Gigante vermelho histórico","pop","G",20,8,6,1,"Colorado Alvirrubro"],["Gigante vermelho de massa","pop","G",20,13,3,2,"Rubro-Negro Colorado Alvirrubro"],["Emergente com dono bilionário","emg","G",10,7,1,1,"Celeste Alvianil"],["Operário vitorioso da capital, com dono rico","cmp","G",6,8,2,1,"Azulão Alviazul"],["Tradicional da capital, formador","frm","G",13,14,0,0,"Alvirrubro Colorado"],["Emergente da capital, sempre entre os seis","opr","G",2,8,0,0,"Alviazul Alvianil"],["Gigante azul tradicional","trd","G",9,5,0,0,"Azulão Alviazul"],["Copeiro do interior","cop","I",0,2,0,0,""],["Operário do norte","opr","I",4,6,0,0,""]],
 ES:[["Comprador de estrelas, maior campeão do continente","cmp","G",34,20,11,8,"Alvinegro Alviverde Alvirrubro Alviazul Alvianil"],["Formador rico, de estilo próprio","frm","G",27,31,6,3,"Grená Azulão"],["Operário raçudo da capital, com dono rico","opr","G",12,10,0,0,"Alvirrubro Colorado"],["Gigante do litoral leste","trd","G",7,8,0,0,"Alvinegro"],["Basco que só usa jogador da região","frm","I",8,23,0,0,"Alvirrubro Rubro-Negro"],["Copeiro do sul, rei da Copa Danúbio","cop","I",1,5,0,0,"Alvirrubro"],["Emergente com dono","emg","I",0,0,0,0,"Auriverde Aurinegro Auriazul"]],
 IT:[["O Recordista, frio e vencedor","trd","G",34,15,3,2,"Alvinegro"],["Gigante do Norte, comprador","cmp","G",19,5,7,4,"Rubro-Negro Colorado"],["Gigante popular do Norte","pop","G",20,9,5,3,"Azulão Alviazul"],["Gigante apaixonado do sul","pop","G",4,6,0,0,"Celeste Azulão"],["Tradicional da capital","trd","I",2,7,0,0,"Celeste Alvianil"],["Rival da capital","trd","I",3,9,0,0,"Grená Colorado"],["Operário formador do norte","frm","I",0,1,0,0,"Azulão"]],
 DE:[["Maior campeão do país","cmp","G",31,20,6,2,"Colorado Alvirrubro Rubro-Negro"],["Gigante popular, formador e vitrine","vit","G",9,5,1,1,"Aurinegro"],["Gigante da indústria, campeão invicto recente","emg","G",2,2,0,0,"Rubro-Negro Colorado"],["Tradicional portuário do norte","trd","I",6,6,1,0,"Alviverde Esmeraldino"],["Emergente com patrocinador gigante","emg","I",0,2,0,0,"Alvirrubro Colorado"],["Tradicional da região mineira","trd","I",7,5,0,0,"Azulão Alviazul"]],
 FR:[["Emergente com dono estatal","emg","G",12,15,1,0,"Azulão"],["Tradicional do sul, o mais apaixonado","pop","G",10,10,1,0,"Celeste Alvianil Alviazul"],["Formador do centro","frm","G",8,5,0,0,"Tricolor Alviazul"],["Tradicional verde do interior","trd","I",10,6,0,0,"Alviverde Esmeraldino"],["Emergente do principado, vitrine","vit","I",8,5,0,0,"Alvirrubro Colorado"],["Operário do norte","opr","I",4,6,0,0,"Colorado Alvirrubro"]],
 PT:[["Gigante da capital","pop","G",38,26,2,0,"Colorado Alvirrubro"],["Gigante do norte, vencedor recente","cmp","G",30,20,2,2,"Azulão Alviazul"],["Formador da capital","frm","G",20,17,0,0,"Alviverde Esmeraldino"],["Operário do Minho","opr","I",1,3,0,0,"Colorado Alvirrubro"]],
 NL:[["Formador de futebol total","frm","G",36,20,4,2,"Alvirrubro"],["Gigante da empresa","cmp","G",25,10,1,0,"Alvirrubro Colorado"],["Gigante do porto","pop","G",16,14,1,1,"Alvirrubro Rubro-Negro"],["Operário do norte, formador","frm","I",2,4,0,0,"Colorado"],["Operário do leste","opr","I",1,3,0,0,"Colorado"]],
 TR:[["Gigante do lado europeu","pop","G",24,19,0,0,"Grená Aurinegro"],["Gigante do lado asiático","cmp","G",19,7,0,0,"Auriazul"],["Gigante alvinegro da metrópole","pop","G",16,11,0,0,"Alvinegro"],["Tradicional do litoral","trd","I",7,9,0,0,"Grená Celeste"]],
 MX:[["Popular da capital, maior campeão","pop","G",16,6,0,0,"Auriazul"],["Gigante de jogadores da casa","frm","G",12,4,0,0,"Alvirrubro Alviazul"],["Gigante azul operário","opr","G",9,4,0,0,"Azulão"],["Universitário da capital","frm","G",7,1,0,0,"Auriazul"],["Emergente do norte, com dono","emg","I",4,2,0,0,""]],
 US:[["Emergente da costa oeste","emg","G",6,2,0,0,""],["Emergente da costa leste","emg","G",4,3,0,0,""],["Operário do meio-oeste","opr","G",3,2,0,0,""],["Vitrine do sul","vit","I",1,1,0,0,""]],
 KS:[["Gigante azul da capital","cmp","G",19,10,0,0,"Azulão Alviazul"],["Gigante amarelo da capital","cmp","G",10,7,0,0,"Auriazul"],["Gigante do litoral","cmp","G",10,9,0,0,"Aurinegro"],["Tradicional verde do litoral","trd","G",3,6,0,0,"Alviverde"]],
 QA:[["Dominante da capital","cmp","G",18,18,0,0,"Alvinegro"],["Emergente militar","emg","G",8,4,0,0,"Colorado"],["Tradicional","trd","I",7,5,0,0,""]],
 MA:[["Gigante vermelho da maior cidade","pop","G",22,9,0,0,"Colorado"],["Gigante verde da maior cidade","pop","G",13,8,0,0,"Alviverde"],["Tradicional da capital militar","trd","I",12,11,0,0,""]]};
const BIBNAT={Brasil:5,Alemanha:4,"Itália":4,Argentina:3,"França":2,Uruguai:2,Inglaterra:1,Espanha:1};
const BIBGAP={BR:0.25,EN:0.4};
function bibCols(c,nao){if(!nao||!c.c||!nao.split(" ").includes(c.c))return;const old=c.c,ok=Object.keys(CCOL).filter(k=>!nao.split(" ").includes(k)&&k!==old);if(!ok.length)return;const nw=pick(ok);
  try{const ow=(typeof NMCOR!=="undefined"&&NMCOR[old])||old,nwW=(typeof NMCOR!=="undefined"&&NMCOR[nw])||nw;if(c.ap){const fem=s=>s.replace(/Negro$/,"Negra").replace(/o$/,"a");c.ap=c.ap.replace(fem(ow),fem(nwW)).replace(ow,nwW)}}catch(e){}c.c=nw}
/* aplica a bíblia na 1ª divisão de um país. novo=true mexe na força e nas cores (Carreira nova); false só marca o perfil (save antigo) */
function bibApply(code,W,novo){const B=BIB[code],kt=CT[code];if(!B||!W||!W[0]||!kt)return;const D=W[0],T=kt.T[0],L=D.slice().sort((a,b)=>b.r-a.r),gap=BIBGAP[code]||0.5;
  let g=0,i=0;B.forEach((b,j)=>{const c=L[j];if(!c)return;c.pf=b[1];c.bib={l:b[0],lig:b[3],cop:b[4],eli:b[5],mun:b[6],t:b[2]};
    if(novo){if(b[2]==="G")c.r=rd(T+4-g++*gap+R(-3,3)/10);else c.r=rd(T+1.5-i++*0.4+R(-2,2)/10);bibCols(c,b[7])}c.br=c.r});
  if(novo){const rest=L.slice(B.length),n=rest.length;rest.forEach((c,k)=>{c.r=rd(T+0.5-(n>1?k*4.5/(n-1):0));c.br=c.r})}}
{const _mw=mkWorld;mkWorld=function(code){const W=_mw.apply(this,arguments);try{bibApply(code||"BR",W,true);W.bib=1}catch(e){logE(e)}return W}}
function bibEnsure(car){if(!car||!car.world)return;car.bibK=car.bibK||{};const me=car.pais||"BR";
  const fix=(k,W)=>{if(car.bibK[k]||!W)return;if(!(W[0]||[]).some(c=>c.pf))bibApply(k,W,false);car.bibK[k]=1};
  fix(me,car.world);Object.keys(car.ext||{}).forEach(k=>fix(k,car.ext[k].w))}
function bibWorlds(car){const me=car.pais||"BR",o=[[me,car.world]];Object.keys(car.ext||{}).forEach(k=>o.push([k,car.ext[k].w]));return o}
function bibClub(car,n){for(const [k,W] of bibWorlds(car))for(let d=0;d<W.length;d++){const c=W[d].find(x=>x.n===n);if(c)return {c,k,d}}return null}

/* ---------- 2. perfil comanda a IA ---------- */
const BIBBUY={cmp:3,emg:3,pop:1.6,cop:1.2,trd:0.8,frm:0.7,opr:0.6,vit:0.5};
const BIBSELL={vit:3,opr:2.2,trd:1.6,frm:1.2,cop:1,pop:0.8,emg:0.6,cmp:0.5};
function bibW(rows,M,car){const w=rows.map(r=>{const x=bibClub(car,r.name);return (x&&M[x.c.pf])||1}),t=w.reduce((a,b)=>a+b,0);let v=Math.random()*t;for(let i=0;i<rows.length;i++){v-=w[i];if(v<=0)return rows[i]}return rows[rows.length-1]}
rivMov=function(S){const car=S.car,T=S.season,rows=T.tab.slice(1).filter(r=>r.team&&r.team.roster);if(rows.length<3)return;
  const n=R(MVN[0],MVN[1]),news=[];
  for(let k=0;k<n;k++){const buy=bibW(rows,BIBBUY,car),sl=rows.filter(r=>r!==buy),sell=bibW(sl,BIBSELL,car),rb=buy.team.roster,rs=sell.team.roster;
    const pool=rs.slots.concat(rs.bench).filter(p=>p&&p.pos[0]!=="GOL");if(!pool.length)continue;const p=pick(pool),pos=p.pos[0];
    const mine=rb.slots.concat(rb.bench).filter(x=>x&&x.pos[0]===pos).sort((a,b)=>a.ovr-b.ovr)[0];if(!mine||mine.ovr>=p.ovr+1)continue;
    const swap=(R,a,b)=>{let i=R.slots.indexOf(a);if(i>=0)R.slots[i]=b;else{i=R.bench.indexOf(a);if(i>=0)R.bench[i]=b}};
    swap(rs,p,mine);swap(rb,mine,p);delete p.bidUp;delete mine.bidUp;
    news.push(p.name+" ("+p.ovr+") saiu do "+sell.name+" para o "+buy.name+(mine.ovr>=p.ovr-4?", numa troca por "+mine.name:", que mandou "+mine.name+" de volta")+".")}
  if(news.length){car.mnews=news.map(t=>"Rodada "+(car.mvR||1)+": "+t).concat(car.mnews||[]).slice(0,MVKEEP)}};

/* ---------- 4. investidores ---------- */
const BIBINV=["Grupo Aurora Capital","Fundo Atlântico Sports","Horizonte Football Group","Meridiano Holdings","Estrela do Golfo Investimentos","Pináculo Partners","Grupo Sete Mares","Vértice Esportes","Fundo Boreal","Coroa do Deserto Group","Grupo Pradaria","Delta Sul Capital"];
function bibNews(car,t){car.bibN=[t].concat(car.bibN||[]).slice(0,12);car.bibNew=(car.bibNew||0)+1}
function bibMine(car){const s=new Set([car.me]);try{(car.grp&&car.grp.clubs||[]).forEach(G=>s.add(G.n))}catch(e){}return s}
function bibYear(S,C){const car=S.car;if(!car||car.bibY===car.year)return;car.bibY=car.year;bibEnsure(car);const mine=bibMine(car);car.bibInv=car.bibInv||{};
  /* eras com prazo: quem ganha a liga seguido cansa; o perfil puxa a força de volta pro lugar dele */
  bibWorlds(car).forEach(([k,W])=>{const ch=C&&C.liga&&C.liga[k]&&C.liga[k][0];(W[0]||[]).forEach(c=>{if(mine.has(c.n))return;
    c.bst=c.n===ch?(c.bst||0)+1:0;if(c.bst>=3&&Math.random()<0.6)c.r=rd(c.r-R(3,8)/10);
    if(c.br!=null){const tg=c.br+(c.dono&&c.pf==="emg"?1:0);c.r=rd(c.r+(tg-c.r)*0.2)}})});
  /* dono que vai embora */
  Object.keys(car.bibInv).forEach(gn=>{const G=car.bibInv[gn];G.cl=(G.cl||[]).filter(n=>{const x=bibClub(car,n);if(!x)return false;if(Math.random()<0.07){x.c.dono=null;x.c.pf="trd";x.c.r=rd(x.c.r-R(15,35)/10);if(x.c.br!=null)x.c.br=rd(x.c.br-2);bibNews(car,"Dono deixa o "+x.c.n+" e o elenco começa a ser desmontado. O "+gn+" vendeu a parte dele.");return false}return true});if(!G.cl.length)delete car.bibInv[gn]});
  /* compras: de 1 a 3 por ano no mundo */
  const n=R(1,3),cand=[];bibWorlds(car).forEach(([k,W])=>W.slice(0,2).forEach((D,d)=>D.forEach(c=>{if(!mine.has(c.n)&&!c.dono&&c.pf!=="cmp")cand.push({c,k,d})})));
  for(let i=0;i<n&&cand.length;i++){const j=R(0,cand.length-1),x=cand.splice(j,1)[0],c=x.c,gs=Object.keys(car.bibInv),gn=gs.length&&Math.random()<0.45?pick(gs):pick(BIBINV.filter(g=>!car.bibInv[g]).concat(BIBINV)).toString();
    car.bibInv[gn]=car.bibInv[gn]||{cl:[],y:car.year};car.bibInv[gn].cl.push(c.n);c.dono=gn;c.pf="emg";const up=R(15,35)/10;c.r=rd(c.r+up);c.br=rd((c.br!=null?c.br:c.r-up)+up);
    const kt=CT[x.k];bibNews(car,(car.bibInv[gn].cl.length>1?"O "+gn+" amplia o grupo: agora tem "+car.bibInv[gn].cl.length+" clubes. O mais novo é o ":"O "+gn+" compra o ")+c.n+(kt?" ("+kt.n+(x.d?", "+divNm(x.k,x.d):"")+")":"")+". Dinheiro novo pra próxima janela.")}
  /* manchetes de família: dois campeões do mesmo grupo */
  try{const el=Object.values(C.el||{}).filter(Boolean),fam={};el.concat(C.mund?[C.mund]:[]).forEach(nm=>{const x=bibClub(car,nm),g=mine.has(nm)?"seu grupo":x&&x.c.dono;if(g){fam[g]=fam[g]||new Set();fam[g].add(nm)}});
    Object.keys(fam).forEach(g=>{if(fam[g].size>=2)bibNews(car,(g==="seu grupo"?"Seu grupo":"O "+g)+" domina o mundo: "+[...fam[g]].join(" e ")+" levantaram as taças continentais. O Mundial pode virar clássico de família.")})}catch(e){}}
{const _cy=champYear;champYear=function(S){const C=_cy.apply(this,arguments);try{bibYear(S,C)}catch(e){logE(e)}return C}}

/* ---------- sala da história do mundo ---------- */
function bibCount(car,f){const o={};Object.values(car.champs||{}).forEach(C=>f(C).forEach(n=>{if(n)o[n]=(o[n]||0)+1}));return o}
function bibHistH(S){const car=S.car;bibEnsure(car);const N=CMPN(),W=bibWorlds(car);
  const rank=(cls,key,f)=>{const add=bibCount(car,f),m={};cls.forEach(c=>{const v=(c.bib&&c.bib[key]||0)+(add[c.n]||0);if(v)m[c.n]=v});Object.keys(add).forEach(n=>{if(!m[n])m[n]=add[n]});return Object.entries(m).sort((a,b)=>b[1]-a[1]).slice(0,6)};
  const row=(L)=>L.map(([n,v],i)=>`<div class="bibR${n===car.me?" me":""}"><b>${i+1}</b><span>${esc(n)}</span><i>${v}</i></div>`).join("");
  const cont=co=>{const cls=W.filter(([k])=>coOf(k)===co).flatMap(([,X])=>X[0]);let sa=[];if(co==="SA")try{sa=getSA(car).flatMap(k=>k.clubs)}catch(e){}return rank(cls.concat(sa),"eli",C=>[C.el&&C.el[co]])};
  const natAdd=bibCount(car,C=>[C.nat&&C.nat.c]),nat=Object.entries(Object.assign({},BIBNAT)).map(([n,v])=>[n,v+(natAdd[n]||0)]);Object.keys(natAdd).forEach(n=>{if(!BIBNAT[n])nat.push([n,natAdd[n]])});nat.sort((a,b)=>b[1]-a[1]);
  const ctry=W.map(([k,X])=>{const kt=CT[k];if(!kt)return "";const L=rank(X[0],"lig",C=>[C.liga&&C.liga[k]&&C.liga[k][0]]);if(!L.length)return "";
    const pf=X[0].filter(c=>c.bib&&c.bib.t==="G").length;return `<details class="card fold"><summary><b>${esc(kt.n)}</b><span class="muted small">${pf} gigantes · maior campeão: ${esc(L[0][0])}</span></summary>${row(L)}</details>`}).join("");
  const mw=rank(W.flatMap(([,X])=>X[0]),"mun",C=>[C.mund]);
  return `<div class="card bibH"><small>História do mundo</small><h3>Os maiores de todos os tempos</h3><p class="small muted" style="margin:0 0 8px">O passado é o mesmo em toda Carreira. Daqui pra frente, quem escreve é você.</p>
   <div class="bibG"><div><div class="chT">${esc(N.el.EU)}</div>${row(cont("EU"))}</div><div><div class="chT">${esc(N.el.SA)}</div>${row(cont("SA"))}</div><div><div class="chT">Mundial de Clubes</div>${row(mw)}</div><div><div class="chT">Copa do Mundo</div>${row(nat.slice(0,6))}</div></div></div>${ctry}`}
{const _cs=champScrH;champScrH=function(S){let h=_cs.apply(this,arguments);try{h=bibHistH(S)+h}catch(e){logE(e)}return h}}

/* ---------- 3. sub-17 ---------- */
const S17N=12,S17UP=3;
function s17Lv(car){let lb=1,co=1,ol=1;try{const st=stOf(car);lb=st.base||1;ol=st.olh||st.olheiro||1}catch(e){}try{co=stf17(car,"base").lv||1}catch(e){}const g=car.grp&&car.grp.est||{};return {lb,co,ol,rede:g.olh||0}}
/* 356: garoto de 16 não é titular de campeão. Até os 17 o nível tem um limite por idade (a base melhor sobe o limite); o teto dele é que fica alto. O resto ele ganha jogando */
const S17LIM=(car,a)=>({14:68,15:73,16:78,17:82}[clamp(a||15,14,17)]+.3*(s17Lv(car).lb-1));
function s17Kid(car,age){const v=s17Lv(car),c=carClub(car),x=bibClub(car,car.me),frm=x&&x.c.pf==="frm"?2:0,r=(c&&c.r||70)+(typeof CARB!=="undefined"?CARB:0);
  const ps=pick(["GOL","ZAG","ZAG","LAT","LAT","VOL","MEI","MEI","PON","PON","ATA","ATA"]);age=age||R(14,15);const al=rd(r-R(16,22)+0.6*(v.lb-1)+0.3*(v.ol-1)),p=carP(car,ps,Math.min(al,rd(S17LIM(car,age)-R(0,5))),age);
  p.pot=clamp(al+R(10,24)+rd(0.5*(v.lb-1)+0.6*v.rede)+frm,p.ovr+4,v.lb>=11?99:97);if(p.pot>=94&&Math.random()<.5)p.pot=R(88,93);p.s17=1;p.g17=0;p.log=[[car.year,"chegou ao sub-17"]];return p}
function s17Of(car){if(!car||car.ol)return null;if(!car.s17||car.s17.club!==car.me){car.s17={club:car.me,y:car.year,kids:[]};for(let i=0;i<S17N;i++)car.s17.kids.push(s17Kid(car,R(14,16)))}return car.s17}
function s17Bump(p,d){const ks=p.pos[0]==="GOL"?["GOL"]:Object.keys(W[p.pos[0]]);ks.forEach(k=>{p.a[k]=clamp(p.a[k]+d,20,99)});p.ovr=rd(ovrAt(p,p.pos[0]))}
function s17Grow(car){const s=s17Of(car);if(!s)return;const v=s17Lv(car),yr=4+0.35*(v.lb-1)+0.4*(v.co-1)+0.4*v.rede;s.kids.forEach(p=>{if(p.ovr>=p.pot)return;const lim=S17LIM(car,p.age),fr=clamp((lim-p.ovr)/7,0,1);p.g17=(p.g17||0)+fr*yr/30*(0.7+Math.random()*0.6);while(p.g17>=1&&p.ovr<p.pot){p.g17-=1;s17Bump(p,1)}})}
function s17Year(car){const s=s17Of(car);if(!s||s.y===car.year)return [];const out=[];s.y=car.year;s.kids.forEach(p=>{p.age=(p.age||15)+1});
  s.kids=s.kids.filter(p=>{if(p.age>=18){out.push(p.name);return false}return true});while(s.kids.length<S17N)s.kids.push(s17Kid(car,R(14,15)));s.out=out;return out}
{const _cr=carRound;carRound=function(S,T,M,ev){const r=_cr.apply(this,arguments);try{if(ev&&ev.type==="liga")s17Grow(S.car)}catch(e){logE(e)}return r}}
{const _mw=mkWindow;mkWindow=function(S){const w=_mw.apply(this,arguments);try{const car=S.car;if(car.ol||!w||!w.packs.some(p=>p.k==="base"))return w;s17Year(car);const s=s17Of(car),kids=s.kids.slice().sort((a,b)=>b.pot-a.pot);
    const k=Math.min(S17UP,kids.length),rest=w.packs.filter(p=>p.k!=="base"),packs=[];for(let i=0;i<k;i++)packs.push({k:"base",s17:1,pl:kids.slice()});w.packs=packs.concat(rest);
    if(s.out&&s.out.length)w.log.push("Fizeram 18 sem subir e deixaram o sub-17: "+s.out.join(", ")+".")}catch(e){logE(e)}return w}}
{const _wt=winTake;winTake=function(S,pin,outId){const ok=_wt.apply(this,arguments);try{if(ok&&pin&&pin.s17){const car=S.car,s=car.s17;delete pin.s17;delete pin.g17;pin.log=(pin.log||[]).concat([[car.year,"subiu do sub-17"]]);
    if(s)s.kids=s.kids.filter(p=>p!==pin);const w=car.win;if(w)w.packs.forEach(pk=>{if(pk.s17)pk.pl=pk.pl.filter(p=>p!==pin)})}}catch(e){logE(e)}return ok}}
function s17H(car){const s=s17Of(car);if(!s)return "";const v=s17Lv(car),err=Math.max(1,6-Math.floor((v.lb+v.ol)/4));
  return `<details class="card fold s17C"><summary><b>Sub-17</b><span class="muted small">${s.kids.length} garotos · base nível ${v.lb} · coordenador nível ${v.co}</span></summary>
   <p class="small muted" style="margin:6px 0 8px">Eles crescem a cada rodada. No começo do ano você escolhe ${S17UP} pra subir; quem faz 18 sem subir deixa o clube. Quanto melhor a base e o olheiro, melhores os que chegam e mais rápido eles crescem.</p>
   ${s.kids.slice().sort((a,b)=>b.pot-a.pot).map(p=>{const lo=Math.max(p.ovr,p.pot-err),hi=Math.min(99,p.pot+err),pc=Math.round(100*Math.min(1,(p.ovr-40)/Math.max(1,p.pot-40)));
     return `<div class="s17R"><span><b>${esc(p.short||p.name)}</b><small>${esc(p.pos[0])} · ${p.age} anos</small></span><i>${p.ovr}</i><span class="s17P"><small>pode chegar a ${lo}${hi>lo?" a "+hi:""}</small><em><u style="width:${pc}%"></u></em></span></div>`}).join("")}</details>`}

/* ---------- 5. sede do grupo ---------- */
const GEST={tec:["Escola de Técnicos","Técnicos melhores pra contratar nos clubes do grupo."],olh:["Rede Global de Olheiros","Garotos melhores no sub-17 de todos os clubes."],mkt:["Marketing do Grupo","Cada clube do grupo recebe uma cota extra por ano."]},GESTMX=5;
function gEstCost(car,k){const lv=(car.grp&&car.grp.est&&car.grp.est[k])||0;let sal=0.05;try{sal=Math.max(0.03,salOf(car))}catch(e){}return sal*[2,4,8,15,25][lv]||0}
{const _mo=mgrOpts;mgrOpts=function(car,c){const L=_mo.apply(this,arguments);try{const lv=(car.grp&&car.grp.est&&car.grp.est.tec)||0;if(lv)L.forEach(o=>{const n=Math.min(5,o.lv+(lv>=4?2:lv>=2?1:Math.random()<0.5?1:0));if(n>o.lv){const GS=[0,.012,.02,.035,.06,.1];o.sal*=GS[n]/GS[o.lv];o.lv=n}})}catch(e){}return L}}
function grpPaper(car){const g=car.grp||{};g.news=g.news||[];return g.news}
function grpSedeH(){const car=S.car,g=grpOf(car),est=g.est||{},all=[car.me].concat(g.clubs.map(G=>G.n));let tr=0;Object.values(car.champs||{}).forEach(C=>{[].concat(...Object.values(C.liga||{})).concat(Object.values(C.el||{}),Object.values(C.pr||{}),Object.values(C.nac||{}),[C.mund,C.smund]).forEach(n=>{if(n&&all.includes(n))tr++})});
  const fr=all.map(n=>{const x=bibClub(car,n),kt=x&&CT[x.k];return `<div class="sdF"><div class="sdE">${typeof escH==="function"?escH(n,38):`<b>${esc((n||"?").slice(0,1))}</b>`}</div><b>${esc(n)}</b><small>${kt?esc(kt.n):""}${x&&x.d!=null?" · "+esc(divNm(x.k,x.d)):""}</small></div>`}).join("");
  const nw=(car.bibN||[]).concat(grpPaper(car)).slice(0,5);
  return `<div class="card sdC"><small>Sede do grupo</small><h2>${esc(g.nm||"Seu grupo")}</h2><div class="sdT"><div><small>Clubes</small><b>${all.length}</b></div><div><small>Troféus do grupo</small><b>${tr}</b></div><div><small>Seu bolso</small><b>${money(car.wal||0)}</b></div></div>
   <div class="sdFs">${fr}</div>
   <div class="lb" style="margin-top:12px">Estrutura do grupo</div>${Object.keys(GEST).map(k=>{const lv=est[k]||0,c=gEstCost(car,k);return `<div class="vidaR"><span><b>${GEST[k][0]} <i class="pill">nível ${lv}</i></b><small>${GEST[k][1]}</small></span>${lv>=GESTMX?`<i class="pill">Máximo</i>`:`<button class="chip" data-act="gEst" data-v="${k}" ${(car.wal||0)<c?"disabled":""}>${money(c)}</button>`}</div>`}).join("")}
   ${nw.length?`<div class="jrn"><div class="jrnT">Jornal do Mundo</div>${nw.map((t,i)=>`<p class="${i?"":"jrnH"}">${esc(t)}</p>`).join("")}</div>`:""}</div>`}
{const _gt=grpTabH;grpTabH=function(){let h=_gt.apply(this,arguments);try{h=grpSedeH()+h}catch(e){logE(e)}return h}}
/* marketing do grupo: cota extra por ano em cada clube do grupo */
{const _cy=champYear;champYear=function(S){const C=_cy.apply(this,arguments);try{const car=S.car,g=car.grp,lv=g&&g.est&&g.est.mkt||0;if(lv&&g.clubs)g.clubs.forEach(G=>{const x=bibClub(car,G.n);if(!x)return;const v=0.04*lv*cotaC(x.c);G.cash=(G.cash||0)+v;G.fin=G.fin||{i:0,o:0};G.fin.i=(G.fin.i||0)+v})}catch(e){logE(e)}return C}}

/* ---------- telas e ações ---------- */
{const _c=clubAct;clubAct=function(a,v,b){const car=S&&S.car;
  if(a==="gEst"&&car&&car.grp&&GEST[v]){const g=car.grp;g.est=g.est||{};const lv=g.est[v]||0,c=gEstCost(car,v);if(lv>=GESTMX)return true;if((car.wal||0)<c){fmsg="Falta dinheiro no bolso.";render();return true}
    car.wal-=c;g.est[v]=lv+1;fmsg=GEST[v][0]+" subiu para o nível "+(lv+1)+".";save();render();return true}
  if(a==="bibOk"&&car){car.bibNew=0;save();render();return true}
  return _c.apply(this,arguments)}}
{const _vh=V.hub;V.hub=function(){let h=_vh.apply(this,arguments);try{if(!S||!S.car||S.mode!=="carr"||S.car.ol)return h;const car=S.car;bibEnsure(car);
  if(htab==="car"){const i=h.indexOf('<div class="card"><h3>Seu bolso</h3>');const card=s17H(car);if(card){if(i>=0)h=h.slice(0,i)+card+h.slice(i);else{const j=h.lastIndexOf('<div class="dock">');h=j>0?h.slice(0,j)+card+h.slice(j):h+card}}}
  if(htab==="jogo"&&car.bibNew&&(car.bibN||[]).length){const n=Math.min(car.bibNew,3),card=`<div class="card jrn"><div class="jrnT">Jornal do Mundo</div>${car.bibN.slice(0,n).map((t,i)=>`<p class="${i?"":"jrnH"}">${esc(t)}</p>`).join("")}<button class="chip" data-act="bibOk">Lido</button></div>`;
    const k=h.indexOf('<div class="card');h=k>=0?h.slice(0,k)+card+h.slice(k):h+card}}catch(e){logE(e)}return h}}
if(typeof document!=="undefined"&&document.head){const st=document.createElement("style");st.textContent=`
.bibG{display:grid;grid-template-columns:minmax(0,1fr);gap:12px}@media(min-width:560px){.bibG{grid-template-columns:minmax(0,1fr) minmax(0,1fr)}}.bibR{display:flex;gap:8px;align-items:center;padding:3px 0;font-size:13px}.bibR b{width:16px;opacity:.6}.bibR span{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.bibR i{font-style:normal;font-weight:800;color:var(--gold,#2EE6C4)}.bibR.me span{color:var(--gold,#2EE6C4);font-weight:700}
.s17R{display:grid;grid-template-columns:1fr 34px 1.1fr;gap:8px;align-items:center;padding:6px 0;border-top:1px solid rgba(255,255,255,.06)}.s17R span{display:flex;flex-direction:column;min-width:0}.s17R small{opacity:.7;font-size:12px}.s17R i{font-style:normal;font-weight:800;text-align:center}.s17P em{display:block;height:5px;border-radius:3px;background:rgba(255,255,255,.1);margin-top:4px;overflow:hidden}.s17P u{display:block;height:100%;background:var(--gold,#2EE6C4)}
.sdC{background:linear-gradient(160deg,rgba(46,230,196,.14),rgba(255,255,255,.02));border:1px solid rgba(46,230,196,.35)}.sdC h2{margin:2px 0 10px}.sdT{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}.sdT div{background:rgba(0,0,0,.25);border-radius:10px;padding:8px}.sdT small{display:block;opacity:.7;font-size:11px}.sdT b{font-size:18px}
.sdFs{display:flex;gap:10px;overflow-x:auto;padding:12px 2px 4px}.sdF{flex:0 0 112px;text-align:center;background:#f3ead6;color:#1b1b1b;border:5px solid #8a6a2e;border-radius:6px;padding:8px 6px;box-shadow:0 4px 12px rgba(0,0,0,.4)}.sdF b{display:block;font-size:12px;line-height:1.2;margin-top:6px}.sdF small{font-size:10px;opacity:.75}.sdE{height:44px;display:flex;align-items:center;justify-content:center}.sdE>b{font-size:28px}
.jrn{background:#efe7d4;color:#1d1a14;border-radius:6px;padding:12px 14px;margin-top:12px;font-family:Georgia,serif}.jrnT{font-weight:900;letter-spacing:.06em;text-transform:uppercase;border-bottom:2px solid #1d1a14;padding-bottom:4px;margin-bottom:8px;font-size:13px}.jrn p{margin:6px 0;font-size:13px}.jrn p.jrnH{font-size:17px;font-weight:800;line-height:1.25}.jrn .chip{color:#1d1a14;border-color:#1d1a14}`;document.head.appendChild(st)}
