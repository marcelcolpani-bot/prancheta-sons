/* sketch 122: Explorar na aba Copas (tabelas e números de qualquer liga, elenco e sub-17 de qualquer clube). */
const L = require("../lib");
module.exports = Bot => {
  const b = new Bot("explorar"); b.check("no início");
  b.tap("mode", d => d.v === "carr"); b.tap("cDiv", d => d.v === "1"); b.tap("cClub"); b.tap("cTec"); b.tap("len", d => d.v === "curta");
  b.tap("go", d => d.to === "setup"); b.tap("startDraft");
  if (!L.draft(b)) return b;
  let n = 0;
  for (let i = 0; i < 3 && !b.errors.length; i++) n += L.play(b, 4);
  const r = b.ev(`(()=>{const S0=CS||S,car=S0.car,me=car.pais||"BR";const own=exPlayers(car,me,car.div).filter(x=>x.g>0).length;
    const es=exTable(car,"ES",0),esP=exPlayers(car,"ES",0),top=esP.slice().sort((a,b)=>b.g-a.g)[0];
    const c=car.world[0][0];EX.club=c.n;const ch=exClubH(car).length;const s=exS17(car,c).length;EX.club=null;
    htab="exp";const h=V.hub();htab="jogo";
    return JSON.stringify({own,esN:es.length,esJ:es[0].w+es[0].d+es[0].l,top:top?top.g:0,ch,s,hub:/Explorar/.test(h)&&/exC/.test(h)})})()`);
  b.note = `${n} partidas; ${r}`;
  const o = JSON.parse(r || "{}");
  if (!o.hub) b.fail("tela", "Explorar não apareceu");
  if (!o.own) b.fail("artilheiros", "sem gols na própria liga");
  if (!o.esJ || !o.top) b.fail("liga de fora", r);
  if (!o.ch || o.s !== 12) b.fail("clube", r);
  return b;
};
