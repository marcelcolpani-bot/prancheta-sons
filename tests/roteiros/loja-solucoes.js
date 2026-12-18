/* Lote 6: soluções com anúncio ou moeda (2º toque), kits com nome de problema, Pacote Inicial com Início acelerado,
   Editor de times e perfil do jogador no mercado. */
const L = require("../lib");
module.exports = Bot => {
  const b = new Bot("loja-solucoes");
  b.ev("(()=>{const L=ljLoad();L.mo=1000;ljSave()})()");
  /* loja: kits e Pacote Inicial com 2º toque */
  b.ev("lj.msg='';go('loja')");
  if (!/Soluções pro seu time/.test(b.html())) b.fail("loja", "sem a vitrine de soluções");
  b.tap("kitBuy", d => d.v === "med");
  if (b.ev("ljLoad().mo") !== 1000) b.fail("2º toque", "kit cobrou no primeiro toque");
  b.tap("kitBuy", d => d.v === "med");
  if (b.ev("ljLoad().mo") !== 900 || b.ev("M207.tk().les") !== 3) b.fail("kit", "Kit Médico não entrou: " + b.ev("JSON.stringify([ljLoad().mo,M207.tk()])"));
  b.tap("piBuy"); b.tap("piBuy");
  if (!b.ev("ljLoad().pini") || b.ev("M207.tk().les") !== 6 || b.ev("ljLoad().mo") !== 1400) b.fail("Pacote Inicial", "conteúdo errado: " + b.ev("JSON.stringify([ljLoad().mo,M207.tk(),ljLoad().ia])"));
  b.tap("piBuy"); if (b.ev("ljLoad().mo") !== 1400) b.fail("Pacote Inicial", "comprou duas vezes");
  /* carreira nova com Início acelerado */
  b.ev("go('home')");
  b.tap("mode", d => d.v === "carr"); b.tap("cDiv", d => d.v === "1"); b.tap("cClub"); b.tap("cTec");
  b.tap("go", d => d.to === "setup"); b.tap("startDraft");
  if (!L.draft(b)) return b;
  if (!b.ev("S.car.ia") || b.ev("ljLoad().ia")) b.fail("Início acelerado", "não aplicou na carreira nova ou não foi consumido");
  /* tratamento com kit: arma e confirma */
  const pid = b.ev("(()=>{const p=squad(S)[0];p.unav=4;p.why='lesão';p.hurt=true;S.car.mon=null;return p.id})()");
  b.ev("htab='elenco';render()");
  const ex = b.ev(`fichaH(squad(S).find(p=>p.id===${pid}))`);
  if (!/data-act="solArm" data-v="lesBuy"/.test(ex)) b.fail("tratamento", "ficha sem o botão de tratamento com moeda/kit");
  b.ev(`clubAct('solArm','lesBuy',{dataset:{id:'${pid}'}})`);
  const tk0 = b.ev("M207.tk().les");
  b.ev("clubAct('solOk',undefined,{dataset:{}})");
  if (b.ev(`squad(S).find(p=>p.id===${pid}).unav`) !== 0) b.fail("tratamento", "não curou");
  if (b.ev("M207.tk().les") !== tk0 - 1) b.fail("tratamento", "não gastou o kit");
  /* sem kit e sem moeda: não cura e não cobra */
  b.ev("(()=>{const t=M207.tk();t.les=0;const L=ljLoad();L.mo=10;ljSave()})()");
  const pid2 = b.ev("(()=>{const p=squad(S)[1];p.unav=3;p.hurt=true;S.car.mon=null;return p.id})()");
  b.ev(`clubAct('solArm','lesBuy',{dataset:{id:'${pid2}'}})`); b.ev("clubAct('solOk',undefined,{dataset:{}})");
  if (b.ev(`squad(S).find(p=>p.id===${pid2}).unav`) !== 3) b.fail("tratamento", "curou sem pagar");
  if (b.ev("ljLoad().mo") !== 10) b.fail("tratamento", "cobrou sem curar");
  /* com moeda: 40 */
  b.ev("(()=>{const L=ljLoad();L.mo=100;ljSave()})()");
  b.ev(`clubAct('solArm','lesBuy',{dataset:{id:'${pid2}'}})`); b.ev("clubAct('solOk',undefined,{dataset:{}})");
  if (b.ev(`squad(S).find(p=>p.id===${pid2}).unav`) !== 0 || b.ev("ljLoad().mo") !== 60) b.fail("tratamento", "moeda: " + b.ev("ljLoad().mo"));
  /* perfil no mercado */
  const pf = b.ev(`(()=>{const it=mkList(S,'all')[0];if(!it)return null;return /Perfil: /.test(fichaH(it.p))})()`);
  if (pf === false) b.fail("mercado", "perfil do jogador não aparece no mercado");
  b.note = "kits, Pacote Inicial, tratamento com kit e com moeda, perfil no mercado";
  return b;
};
