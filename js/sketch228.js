/* sketch 228 (18/dez): Playbook FC · rostos novos (3D sóbrio, por região de aparência).
   - Cada jogador ganha uma pessoa da região dele (p.fz; p.fc é do rosto antigo), fixa pra sempre; a fase (jovem, auge, veterano) segue a idade.
   - Camisa branca do rosto recebe a cor do clube por máscara (img/pf/m), sem pintar pele nem fundo.
   - Enquanto a região não tem rostos, usa a região mais próxima; se nada, cai no rosto antigo. */
const PFREG={Brasil:"BR",Argentina:"RP",Uruguai:"RP",Chile:"RP",
  "Colômbia":"AN",Peru:"AN",Equador:"AN","Bolívia":"AN",Paraguai:"AN",Venezuela:"AN",
  "México":"MX","Costa Rica":"MX",Honduras:"MX","Panamá":"MX",Jamaica:"AF",
  "Estados Unidos":"US","Canadá":"US","Austrália":"NE",
  Espanha:"IB",Portugal:"IB","Itália":"IT","França":"FR","Bélgica":"FR","Suíça":"FR",
  Inglaterra:"NE",Holanda:"NE",Alemanha:"NE",Dinamarca:"NE","Suécia":"NE",Noruega:"NE","Escócia":"NE",Irlanda:"NE","País de Gales":"NE","Áustria":"NE",
  "Croácia":"EE","Sérvia":"EE","Polônia":"EE","Ucrânia":"EE","Rússia":"EE","República Tcheca":"EE","Romênia":"EE","Hungria":"EE",
  Turquia:"TR","Arábia Saudita":"TR",Catar:"TR","Irã":"TR",Iraque:"TR",Kuwait:"TR","Emirados Árabes":"TR","Índia":"TR",
  Marrocos:"NA","Argélia":"NA","Tunísia":"NA",Egito:"NA",
  "Nigéria":"AF","Camarões":"AF",Gana:"AF",Senegal:"AF","Costa do Marfim":"AF",Togo:"AF",Angola:"AF","África do Sul":"AF",Zaire:"AF","Mali":"AF",
  "Japão":"AS","Coreia do Sul":"AS","Coreia do Norte":"AS",China:"AS"};
const PFNEAR={RP:["AN","IB","BR"],AN:["RP","MX","BR"],MX:["AN","US","BR"],US:["NE","AF","BR"],IB:["IT","RP","FR"],IT:["IB","FR","RP"],FR:["NE","AF","IB"],NE:["FR","EE","US"],EE:["NE","IT","TR"],TR:["NA","EE","IT"],NA:["TR","FR","IB"],AF:["FR","BR","US"],AS:["US","BR"],BR:["RP","AF"]};
/* mistura: a maioria do país tem a cara da região, mas sempre sobra espaço pra diáspora e imigração
   (França com muitos descendentes de africanos e magrebinos, Inglaterra/Alemanha/Holanda variadas, nissei no Brasil etc.).
   Sorteio fixo por jogador (hash do id); região sem rosto pronto não entra na roleta. */
const PFMIX={BR:{BR:84,AF:6,IB:3,IT:3,AS:2,NE:2},RP:{RP:80,IT:8,IB:8,AN:4},AN:{AN:84,RP:5,AF:6,IB:5},MX:{MX:85,US:5,AN:5,IB:5},
 US:{US:70,AF:10,MX:10,NE:5,AS:5},IB:{IB:80,AF:6,RP:5,BR:5,NA:4},IT:{IT:84,AF:6,RP:4,BR:3,EE:3},FR:{FR:58,AF:22,NA:15,IB:5},
 NE:{NE:70,AF:12,NA:5,EE:5,TR:5,AS:3},EE:{EE:88,NE:5,AF:3,TR:4},TR:{TR:85,NA:5,EE:5,NE:5},NA:{NA:85,FR:5,AF:10},AF:{AF:92,NA:4,FR:4},AS:{AS:92,US:4,BR:4}};
function pfRegOf(p){const base=PFREG[pNat(p)]||"BR",M=PFMIX[base];if(!M||typeof PFIDX==="undefined")return base;
  const ok=Object.keys(M).filter(r=>PFIDX[r]&&PFIDX[r].length);if(!ok.includes(base))return base;
  const tot=ok.reduce((a,r)=>a+M[r],0),roll=((((p.id||0)+13)*2246822519)>>>0)%1000/1000*tot;let acc=0;
  for(const r of ok){acc+=M[r];if(roll<acc)return r}return base}
function pfPool(reg){if(typeof PFIDX==="undefined")return null;const tryR=[reg,...(PFNEAR[reg]||[]),"BR"];let out=[];for(const r of tryR){if(PFIDX[r]&&PFIDX[r].length)out=out.concat(PFIDX[r].filter(x=>!out.includes(x)));if(out.length>=40)break}return out.length?out:null}
function faceIdOf(p){const reg=pfRegOf(p),pool=pfPool(reg);if(!pool)return null;
  if(typeof p.pf==='string'&&/^[A-Z]{2}\d{2}$/.test(p.pf)){if(!p.fz)p.fz=p.pf;delete p.pf}if(typeof p.fc==='string'&&/^[A-Z]{2}\d{2}$/.test(p.fc)){if(!p.fz)p.fz=p.fc;delete p.fc}
  if(p.fz&&p.fz.slice(0,2)===reg&&pool.includes(p.fz))return p.fz;
  if(p.fz&&pool.includes(p.fz)&&(!PFIDX[reg]||!PFIDX[reg].length))return p.fz;
  const h=(((p.id||0)+7)*2654435761)>>>0;let id=pool[h%pool.length];
  try{const S2=typeof S!=="undefined"?S:null;if(S2&&S2.slots){const grp=[...S2.slots.map(z=>z.p),...(S2.bench||[]),...(S2.res||[]),...((S2.offer&&S2.offer.players)||[])].filter(Boolean);
    if(grp.includes(p)){const used=new Set(grp.filter(q=>q!==p&&q.fz).map(q=>q.fz));for(let k=1;k<=pool.length&&used.has(id);k++)id=pool[(h+k)%pool.length];p.fz=id}}}catch(e){}
  return id}
function pfKit(p){try{if(S&&S.car&&typeof squad==="function"&&squad(S).includes(p))return kitOf(S.car)[0];if(p.kit)return p.kit;if(p.team&&typeof teamCol==="function"){const c=teamCol(p.team,null);if(c)return c[0]}}catch(e){}return "#3A4654"}
{const _fo=faceOf;faceOf=function(p){try{const id=faceIdOf(p);if(id){const a=p.age||27,ph=a<=22?"j":a<=30?"a":"v",n=id+"-"+ph;
  return `<span class="face pf" style="background-image:url(img/pf/${n}.webp);--kit:${pfKit(p)};--m:url(img/pf/m/${n}.png)"><i aria-hidden="true"></i></span>`}}catch(e){logE&&logE(e)}return _fo.apply(this,arguments)}}
try{if(typeof document!=="undefined"&&document.head&&document.createElement){const st=document.createElement("style");st.textContent=
 '.face.pf{display:block;position:relative;height:100%;aspect-ratio:1/1;margin:0 auto;background-size:cover;background-position:50% 30%;border-radius:12px;overflow:hidden;background-color:#0B0E13}'+
 '.face.pf i{position:absolute;inset:0;background:var(--kit);-webkit-mask:var(--m) center/cover no-repeat;mask:var(--m) center/cover no-repeat;mix-blend-mode:multiply;opacity:.92}'+
 '.fA .face.pf,.fig.img .cFace .face.pf,.tcC .face.pf{aspect-ratio:1/1;background-size:cover}'+
 '.tcC .face.pf{height:40px}';
 document.head.appendChild(st)}}catch(e){}
/* cor de pele das cenas de gol vem do rosto novo (PFSKIN), não mais do rosto antigo */
if(typeof skinOf==="function"&&typeof PFSKIN!=="undefined"){const _sk=skinOf;skinOf=function(p){try{const id=p&&faceIdOf(p);if(id&&PFSKIN[id]!=null)return PFSKIN[id]}catch(e){}return _sk(p)}}

/* correção 18/dez: o campo p.pf e a função pfOf já eram do perfil do jogador (economia.js). O rosto agora mora em p.fc;
   saves que ficaram com o id do rosto em p.pf são limpos aqui e o perfil volta a ser calculado normalmente. */
if(typeof pfOf==="function"){const _po=pfOf;pfOf=function(p){if(p&&typeof p.pf==="string"&&/^[A-Z]{2}\d{2}$/.test(p.pf)){if(!p.fz)p.fz=p.pf;delete p.pf}return _po.apply(this,arguments)}}
