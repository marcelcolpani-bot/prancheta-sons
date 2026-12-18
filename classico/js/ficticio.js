/* sketch 73: Copa e Temporada históricas 100% fictícias, mais o editor de nomes.
   Carregado depois do js/nomes.js (usa as listas grandes de nomes por país). Não apaga nada de lá: troca na memória, ao abrir o jogo,
   o nome dos clubes da Temporada (CLUBREN), o nome de todo jogador dos elencos (ROST) e as lendas (LEG) por inventados,
   e mexe um pouco na nota, na altura e na idade pra ninguém ficar igual ao jogador real.
   É sempre o mesmo resultado (sorte com semente pelo nome do elenco): o mesmo "Brasil 1970" tem sempre os mesmos inventados,
   e por isso o editor de nomes consegue guardar trocas e exportar uma lista.
   Regra: o jogo nunca vem com nome real. O que o jogador escrever no editor fica só no aparelho dele. */
const CLUBREN={}; /* sketch 84: os nomes inventados já vêm gravados no dados.js; nenhum nome original fica no jogo */
/* apelidos de craque inventados, por posição, mais um complemento; nada que lembre apelido de jogador real (o APBAN da Carreira confere de novo) */
const FICNK={GOL:["Paredão","Mãos de Seda","Muralha","Polvo","Gato","Coruja","Cadeado","Asa"],ZAG:["Xerife","Torre","Zagueirão","Rochedo","Trator","Cão de Guarda","Muro","Leão"],
 LAT:["Motorzinho","Flecha","Corredor","Pistão","Vento","Raposa","Fôlego","Trem"],VOL:["Carrapato","Pulmão","Formiga","Cão Bravo","Ferrolho","Guardião","Escudo","Coração"],
 MEI:["Maestro","Batuta","Professor","Régua","Bússola","Relojoeiro","Arquiteto","Poeta"],PON:["Foguete","Ligeirinho","Bailarino","Faísca","Drible","Coelho","Cometa","Ventania"],
 ATA:["Matador","Artilheiro","Tanque","Martelo","Faro de Gol","Centroavante","Aríete","Rojão"]};
const FICTL=["do Meio","de Aço","de Prata","do Morro","do Vale","da Serra","do Porto","da Praça","do Leste","do Sul","de Ferro","da Rua","do Cais","de Bronze","das Dunas","da Baixada"];
/* trava de nome real: nome completo famoso ou sobrenome que entrega o jogador. Vale pra todo nome sorteado do jogo (embrulho do mkName) */
const REALSN=new Set("arantes nazário nazario izecson messi mbappé mbappe maradona zidane cruyff beckenbauer platini baggio maldini totti pirlo buffon ibrahimović ibrahimovic lewandowski haaland neymar kaká kaka ronaldinho rivaldo romário romario casemiro paquetá paqueta militão militao richarlison firmino garrincha falcão falcao tostão tostao rivellino jairzinho sócrates socrates zico cafu dunga taffarel bebeto careca valdívia valdivia ceni marcos modrić modric kroos benzema griezmann neuer müller muller xavi iniesta puyol casillas ramos piqué pique henry drogba eto'o etoo salah kane rooney gerrard lampard beckham shearer cantona eusébio eusebio figo deco pepe batistuta riquelme tevez agüero aguero dimaría simeone verón veron zanetti crespo higuaín higuain suárez suarez forlán forlan cavani valderrama higuita chilavert ancelotti guardiola mourinho klopp tite zagallo telê tele scolari luxemburgo".split(" "));
const REALFN=new Set(["edson arantes","ronaldo nazário","ricardo izecson","thiago silva","gabriel jesus","lucas moura","roberto carlos","gilberto silva","diego costa","diego souza","carlos alberto","paulo roberto","mauro silva","marcelo vieira","lucas paquetá","gabriel barbosa","daniel alves","dani alves","vinícius júnior","philippe coutinho","gabriel martinelli","lucas lima","felipe melo","renato augusto","fernando prass","rogério ceni","zé roberto","juninho pernambucano","luís fabiano","adriano leite","leonardo araújo","jorge mendes","cristiano ronaldo","lionel messi","kylian mbappé","harry kane","luka modrić","toni kroos","manuel neuer","thomas müller","sergio ramos","andrés iniesta","fernando torres","david villa","mohamed salah","sadio mané","bruno fernandes","joão félix","rúben dias","bernardo silva","diogo jota","rafael leão","paulo dybala","lautaro martínez","ángel di maría","enzo fernández","julián álvarez","emiliano martínez","rodrigo de paul","alexis mac allister","gonzalo higuaín","sergio agüero","carlos tevez","juan román riquelme","gabriel batistuta","hernán crespo","javier zanetti","diego simeone","david silva","jordi alba","gerard piqué","carles puyol","iker casillas","pedri gonzález","lamine yamal","jude bellingham","bukayo saka","phil foden","declan rice","marcus rashford","raheem sterling","jack grealish","wayne rooney","steven gerrard","frank lampard","david beckham","alan shearer","gary lineker","bobby charlton","kevin de bruyne","eden hazard","romelu lukaku","virgil van dijk","frenkie de jong","memphis depay","arjen robben","robin van persie","wesley sneijder","johan cruyff","marco van basten","ruud gullit","frank rijkaard","dennis bergkamp","zinedine zidane","thierry henry","michel platini","antoine griezmann","karim benzema","olivier giroud","n'golo kanté","paul pogba","hugo lloris","franck ribéry","robert lewandowski","erling haaland","luis suárez","edinson cavani","diego forlán","alexis sánchez","arturo vidal","james rodríguez","radamel falcao","carlos valderrama"]);
const nmReal=n=>{const w=String(n||"").toLowerCase().split(" ");return REALFN.has(w.join(" "))||REALFN.has(w[0]+" "+w[w.length-1])||w.slice(1).some(x=>REALSN.has(x))||REALSN.has(w[0])&&w.length===1};
{const _mn=mkName;mkName=function(pool,used){let n=_mn(pool,used),g=0;while(nmReal(n)&&g++<30)n=_mn(pool,used);return n}}
/* sorte com semente própria (o rede.js ainda não carregou) */
function ficRng(s){let h=1779033703^s.length;for(let i=0;i<s.length;i++){h=Math.imul(h^s.charCodeAt(i),3432918353);h=h<<13|h>>>19}let a=h>>>0;
  return ()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return ((t^t>>>14)>>>0)/4294967296}}
const ficPk=(r,L)=>L[Math.floor(r()*L.length)];
const ficPool=k=>{const t=TEAMS.find(x=>x[0]+" "+x[1]===k)||CLUBS.find(x=>x[0]+" "+x[1]===k);return t&&POOLS[t[3]]?t[3]:"BR"};
const FICORIG={rost:{},leg:{}}; // nome inventado de cada jogador antes do editor (pra poder desfazer)
function ficName(r,pool,used){const P=POOLS[pool==="BR"?"CR":pool]||POOLS.CR||POOLS.BR;let n="",g=0;do{n=ficPk(r,P[0])+" "+ficPk(r,P[1]);g++}while((used.has(n)||nmReal(n))&&g<60);if(used.has(n))n+=" "+(g%9+2);used.add(n);return n}
function ficNick(r,pos,used){const L=FICNK[pos]||FICNK.MEI;let n="",g=0;do{n=ficPk(r,L)+" "+ficPk(r,FICTL);g++}while(used.has(n)&&g<40);used.add(n);return n}
(function ficApply(){
  /* clubes da Temporada */
  const rn=n=>CLUBREN[n]||n;
  CLUBS.forEach(t=>{t[0]=rn(t[0])});for(let i=0;i<CLUBV.length;i++){const m=CLUBV[i].match(/^(.*) (\d{4})$/);if(m)CLUBV[i]=rn(m[1])+" "+m[2]}
  for(const o in CLUBREN){if(COL[o]&&!COL[CLUBREN[o]])COL[CLUBREN[o]]=COL[o]}
  const rekey=(O,f)=>{for(const k of Object.keys(O)){const m=k.match(/^(.*) (\d{4})$/);if(!m||!CLUBREN[m[1]])continue;const nk=CLUBREN[m[1]]+" "+m[2];O[nk]=O[k];delete O[k]}};
  rekey(ROST);rekey(LEG);
  /* elencos: nome inventado e números mexidos de leve (nota ±2, altura ±4 cm, idade ±2) */
  for(const k in ROST){const r=ficRng("rost:"+k),pool=ficPool(k),used=new Set(),nk=new Set();FICORIG.rost[k]=[];
    ROST[k].forEach(x=>{x[0]=x[6]?ficNick(r,x[1][0],nk):ficName(r,pool,used);if(x[2])x[2]=Math.max(55,Math.min(99,x[2]+Math.floor(r()*5)-2));if(x[3])x[3]+=Math.floor(r()*9)-4;if(x[4])x[4]=Math.max(17,x[4]+Math.floor(r()*5)-2);FICORIG.rost[k].push(x[0])})}
  /* lendas: viram craques inventados, com apelido próprio, mesma posição e nível parecido */
  for(const k in LEG){const r=ficRng("leg:"+k),nk=new Set(),used=new Set((ROST[k]||[]).map(x=>x[0]));FICORIG.leg[k]=[];
    LEG[k].forEach(l=>{let n=ficNick(r,l[1].split("/")[0],nk);while(used.has(n))n=ficNick(r,l[1].split("/")[0],nk);l[0]=n;l[2]=Math.max(80,Math.min(99,l[2]+Math.floor(r()*5)-2));FICORIG.leg[k].push(n)})}
})();
/* ---- editor de nomes: trocas guardadas no aparelho (prancheta-nomes); exporta e importa em código PRN- ----
   Jogador: chave = elenco inventado + nome inventado. Clube da Temporada: chave = nome inventado do clube. */
const NMK="prancheta-nomes",ROSTF={},LEGF={};for(const k in ROST)ROSTF[k]=ROST[k];for(const k in LEG)LEGF[k]=LEG[k];
const FICCL=[...new Set(CLUBS.map(t=>t[0]))];let NMCLUB={};
function nmLoad(){try{const d=JSON.parse(localStorage.getItem(NMK)||"null");if(d&&d.v===1)return d}catch(e){logE(e)}return {v:1,p:{},c:{}}}
function nmSave(d){try{localStorage.setItem(NMK,JSON.stringify(d))}catch(e){logE(e)}}
const nmClean=s=>String(s||"").replace(/[<>"&{}\\|]/g,"").replace(/\s+/g," ").trim().slice(0,28);
const clubCur=f=>NMCLUB[f]||f;
/* troca o nome de um clube da Temporada em todos os dados (elencos, lendas, cores, lista de temporadas) */
function nmClubMove(from,to){if(!to||from===to)return;CLUBS.forEach(t=>{if(t[0]===from)t[0]=to});for(let i=0;i<CLUBV.length;i++)if(CLUBV[i].startsWith(from+" "))CLUBV[i]=to+CLUBV[i].slice(from.length);
  [ROST,LEG].forEach(O=>{for(const k of Object.keys(O))if(k.startsWith(from+" ")&&/^\d{4}$/.test(k.slice(from.length+1))){O[to+k.slice(from.length)]=O[k];delete O[k]}});if(COL[from])COL[to]=COL[from]}
function nmApply(){const d=nmLoad();
  for(const k in ROSTF)ROSTF[k].forEach((x,i)=>{const o=FICORIG.rost[k][i];x[0]=d.p[k+"|"+o]||o});
  for(const k in LEGF)LEGF[k].forEach((l,i)=>{const o=FICORIG.leg[k][i];l[0]=d.p[k+"|"+o]||o});
  FICCL.forEach(f=>{const want=d.c[f]||f,cur=clubCur(f);if(want!==cur){nmClubMove(cur,want)}if(want===f)delete NMCLUB[f];else NMCLUB[f]=want})}
function nmSetP(fk,orig,name){const d=nmLoad(),k=fk+"|"+orig,n=nmClean(name);if(!n||n===orig)delete d.p[k];else d.p[k]=n;nmSave(d);nmApply()}
function nmSetC(fic,name){const d=nmLoad(),n=nmClean(name);if(!n||n===fic)delete d.c[fic];else{if(FICCL.some(f=>f!==fic&&clubCur(f)===n))return "Já existe um clube com esse nome.";d.c[fic]=n}nmSave(d);nmApply();return ""}
function nmReset(){nmSave({v:1,p:{},c:{}});nmApply()}
const nmCount=()=>{const d=nmLoad();return Object.keys(d.p).length+Object.keys(d.c).length};
/* exporta só as trocas (não os elencos): código PRN- */
function nmExport(){const d=nmLoad();return cdEnc("PRN-",{v:1,k:"n",p:d.p,c:d.c})}
function nmImport(t){const x=cdDec(t,"PRN-");if(x.err)return {err:x.err};const o=x.o;if(!o||o.k!=="n")return {err:"Esse código não é uma lista de nomes."};const d=nmLoad();let n=0;
  for(const k in o.p||{}){const [fk,orig]=k.split("|");if(ROSTF[fk]||LEGF[fk]){d.p[k]=nmClean(o.p[k]);n++}}for(const f in o.c||{}){if(FICCL.includes(f)){d.c[f]=nmClean(o.c[f]);n++}}nmSave(d);nmApply();return {n}}
nmApply();
