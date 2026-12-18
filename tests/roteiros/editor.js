/* sketch 121: segunda e terceira camisa, e o editor do mundo (clube, campeonato, estádio). */
const L = require("../lib");
module.exports = Bot => {
  const b = new Bot("editor"); b.check("no início");
  b.tap("mode", d => d.v === "carr"); b.tap("cDiv", d => d.v === "1"); b.tap("cClub"); b.tap("cTec"); b.tap("len", d => d.v === "curta");
  b.tap("go", d => d.to === "setup"); b.tap("startDraft");
  if (!L.draft(b)) return b;
  const k = b.ev(`(()=>{const car=(CS||S).car;const K=kitsOf(car);return K.length+":"+K.map(x=>x.join("/")).join("|")})()`);
  const other = b.ev(`(()=>{const car=(CS||S).car;return car.world[0].find(c=>c.n!==car.me).n})()`);
  const me0 = b.ev("(CS||S).car.me");
  b.ev(`(()=>{const car=(CS||S).car;car.edQ={};car.edQ[${JSON.stringify(other)}]="Real Pedreira Teste";car.edQ[car.me]="Meu Clube Teste";car.lgN={"BR:0":"Liga Ouro Teste","BR:nac":"Taça Teste"};car.estN="Estádio Teste";edApply(car);return 1})()`);
  const lg = b.ev(`divNm("BR",0)+"|"+KN.nac[0]`);
  let n = 0;
  for (let i = 0; i < 20 && !b.errors.length && b.ev("(CS||S).car.year") <= 1; i++) n += L.play(b, 10);
  const yr = b.ev("(CS||S).car.year"), me1 = b.ev("(CS||S).car.me");
  const has = b.ev(`(()=>{const car=(CS||S).car;return !!bibClub(car,"Real Pedreira Teste")+":"+!!bibClub(car,${JSON.stringify(other)})})()`);
  const tab = b.ev(`(()=>{const T=(CS||S).season;return T&&T.tab?T.tab.some(r=>r.name==="Real Pedreira Teste"||r.name==="Meu Clube Teste"):"sem tabela"})()`);
  b.note = `${n} partidas, ano ${yr}; camisas ${k}; liga ${lg}; clube ${me0} -> ${me1}; renomeado ${has}; na tabela ${tab}`;
  if (!/^3:/.test(k)) b.fail("camisas", k);
  if (lg !== "Liga Ouro Teste|Taça Teste") b.fail("campeonato", lg);
  if (yr >= 2 && me1 !== "Meu Clube Teste") b.fail("nome do clube", me1);
  if (yr >= 2 && has !== "true:false") b.fail("outro clube", has);
  return b;
};
