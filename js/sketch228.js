/* sketch 228 (18/dez): Playbook FC · rostos novos (3D sóbrio, por região de aparência).
   - Cada jogador ganha uma pessoa da região dele (p.pf), fixa pra sempre; a fase (jovem, auge, veterano) segue a idade.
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
function pfPool(reg){if(typeof PFIDX==="undefined")return null;const tryR=[reg,...(PFNEAR[reg]||[]),"BR"];for(const r of tryR)if(PFIDX[r]&&PFIDX[r].length)return PFIDX[r];return null}
function pfOf(p){const reg=PFREG[pNat(p)]||"BR",pool=pfPool(reg);if(!pool)return null;
  if(p.pf&&p.pf.slice(0,2)===reg&&pool.includes(p.pf))return p.pf;
  if(p.pf&&pool.includes(p.pf))return p.pf;
  const h=(((p.id||0)+7)*2654435761)>>>0;let id=pool[h%pool.length];
  try{const S2=typeof S!=="undefined"?S:null;if(S2&&S2.slots){const grp=[...S2.slots.map(z=>z.p),...(S2.bench||[]),...(S2.res||[]),...((S2.offer&&S2.offer.players)||[])].filter(Boolean);
    if(grp.includes(p)){const used=new Set(grp.filter(q=>q!==p&&q.pf).map(q=>q.pf));for(let k=1;k<=pool.length&&used.has(id);k++)id=pool[(h+k)%pool.length];p.pf=id}}}catch(e){}
  return id}
function pfKit(p){try{if(S&&S.car&&typeof squad==="function"&&squad(S).includes(p))return kitOf(S.car)[0];if(p.kit)return p.kit;if(p.team&&typeof teamCol==="function"){const c=teamCol(p.team,null);if(c)return c[0]}}catch(e){}return "#3A4654"}
{const _fo=faceOf;faceOf=function(p){try{const id=pfOf(p);if(id){const a=p.age||27,ph=a<=22?"j":a<=30?"a":"v",n=id+"-"+ph;
  return `<span class="face pf" style="background-image:url(img/pf/${n}.webp);--kit:${pfKit(p)};--m:url(img/pf/m/${n}.png)"><i aria-hidden="true"></i></span>`}}catch(e){logE&&logE(e)}return _fo.apply(this,arguments)}}
try{if(typeof document!=="undefined"&&document.head&&document.createElement){const st=document.createElement("style");st.textContent=
 '.face.pf{display:block;position:relative;height:100%;aspect-ratio:1/1;margin:0 auto;background-size:cover;background-position:50% 30%;border-radius:12px;overflow:hidden;background-color:#0B0E13}'+
 '.face.pf i{position:absolute;inset:0;background:var(--kit);-webkit-mask:var(--m) center/cover no-repeat;mask:var(--m) center/cover no-repeat;mix-blend-mode:multiply;opacity:.92}'+
 '.fA .face.pf,.fig.img .cFace .face.pf,.tcC .face.pf{aspect-ratio:1/1;background-size:cover}'+
 '.tcC .face.pf{height:40px}';
 document.head.appendChild(st)}}catch(e){}
/* cor de pele das cenas de gol vem do rosto novo (PFSKIN), não mais do rosto antigo */
if(typeof skinOf==="function"&&typeof PFSKIN!=="undefined"){const _sk=skinOf;skinOf=function(p){try{const id=p&&pfOf(p);if(id&&PFSKIN[id]!=null)return PFSKIN[id]}catch(e){}return _sk(p)}}
