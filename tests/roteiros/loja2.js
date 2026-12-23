/* sketch 79: loja nova (vitrine, prévia, kits, raridade), Passe da temporada, Vestiário com camisa lendária,
   Monte sua camisa, narrador do gol, tela inicial em cartões e adversário mostrando camisa e anel no duelo. */
const L = require("../lib");
module.exports = async Bot => {
  const b = new Bot("loja2"); b.check("no início");
  const h0 = b.html();
  if (/Sketch \d+|sketch \d+:/i.test(h0)) b.fail("tela inicial", "ainda mostra changelog de sketch");
  if (!/Novo nesta versão/.test(h0)) b.fail("tela inicial", "sem o aviso de novidade");
  b.tap("novOk"); if (/Novo nesta versão/.test(b.html())) b.fail("tela inicial", "o aviso não sumiu");
  for (const a of ["dlOpen", "diaOpen", "olOpen", "ljOpen", "psOpen", "vestOpen"]) if (!b.has(a)) b.fail("cartões online", "falta " + a);
  if (!/class="mode mS"/.test(b.html())) b.fail("cartões online", "não estão em cartão de modo");
  // loja
  b.ev(`ljAdd(5000,"teste")`); b.tap("ljOpen"); if (b.scr() !== "loja") { b.fail("loja", "não abriu"); return b; }
  const n = b.ev(`LJC.filter(x=>x.k==="kit"&&!x.old).length`); if (n < 60) b.fail("catálogo", n + " camisas");
  const h = b.html(); for (const t of ["Vitrine da semana", "Patrocínio da temporada", "Kits", "Vestiário", "Moedas", "Ofertas do dia"]) if (!h.includes(t)) b.fail("loja", "sem " + t);
  // vitrine com desconto
  const v = b.ev("vitrine().id"), pv = b.ev("vtPreco(vitrine())"), p0 = b.ev("vitrine().p"); if (!(pv < p0)) b.fail("vitrine", `preço ${pv} não é menor que ${p0}`);
  const mo0 = b.ev("ljLoad().mo"); b.click({ act: "ljBuyV", v }); if (!b.ev(`ljOwn("${v}")`) || b.ev("ljLoad().mo") !== mo0 - pv) b.fail("vitrine", "compra com desconto não bateu");
  // prévia de cada tipo
  for (const k of ["kit", "esc", "escf", "escp", "escs", "com", "mold", "bola", "mos", "tec"]) {
    const id = b.ev(`(ljShop("${k}").find(x=>!x.ev&&!x.pass&&!x.prem&&!ljOwn(x.id))||{}).id`); if (!id) { b.fail("catálogo", "sem item à venda em " + k); continue; }
    b.click({ act: "ljTab", v: k }); b.click({ act: "ljVer", v: id }); if (b.scr() !== "ljVer") { b.fail("prévia", k); continue; }
    if (k === "com" && !b.has("ljFesta")) b.fail("prévia", "festa sem o botão Ver a festa"); if (k === "com") b.tap("ljFesta");
    if (k === "nar" && !b.has("ljNar")) b.fail("prévia", "narrador sem o botão Ouvir");
    b.tap("ljBuy"); if (!b.ev(`ljOwn("${id}")`)) b.fail("compra", id); if (!/^esc[fps]/.test(k) && b.ev(`ljLoad().eq["${k}"]`) !== id) b.fail("uso", id + " não ficou em uso");
    b.tap("ljBackL");
  }
  if (b.ev(`LJORD.includes("nar")`) || b.ev(`ljBuy("nar-tv")`) !== "Esse não está à venda.") b.fail("narrador", "narração ainda à venda");
  // passar pro lado e voltar pro lugar da lista
  b.click({ act: "ljTab", v: "kit" }); b.ev("window.scrollY=0"); const k0 = b.ev(`ljVis("kit")[3].id`), k1 = b.ev(`ljVis("kit")[4].id`);
  b.click({ act: "ljVer", v: k0 }); if (b.scr() !== "ljVer") b.fail("deslizar", "prévia não abriu " + b.scr()); b.click({ act: "ljNav", v: "1" }); if (b.ev("lj.ver") !== k1) b.fail("deslizar", "não foi pro próximo item");
  b.click({ act: "ljNav", v: "-1" }); b.click({ act: "ljNav", v: "-1" }); if (b.ev("lj.ver") !== b.ev(`ljVis("kit")[2].id`)) b.fail("deslizar", "não voltou");
  if (!b.has("ljBackL")) b.fail("voltar", "sem botão em " + b.scr()); b.tap("ljBackL"); if (b.scr() !== "loja" || b.ev("lj.tab") !== "kit") b.fail("voltar", "não voltou pra aba de camisas: " + b.scr() + " " + b.ev("lj.tab") + " " + b.ev("lj.back"));
  b.click({ act: "ljFil", v: "tenho" }); if (b.ev(`ljVis("kit").some(x=>!ljOwn(x.id))`)) b.fail("filtro", "mostrou camisa que não tem"); b.click({ act: "ljFil", v: "todos" });
  b.click({ act: "ljRar", v: "3" }); if (b.ev(`ljVis("kit").some(x=>x.r!==3)`) || !b.ev(`ljVis("kit").length`)) b.fail("filtro", "raridade lendária errada"); b.click({ act: "ljTab", v: "kit" }); if (b.ev("lj.r") !== -1) b.fail("filtro", "raridade não zerou ao trocar de aba");
  // item do passe não se compra
  const pid = b.ev(`LJC.find(x=>x.pass).id`); if (b.ev(`ljBuy("${pid}")`) !== "Esse sai no Patrocínio da temporada.") b.fail("passe", "deu pra comprar item do passe");
  // kit
  const kid = b.ev("KITS[0].id"), kp = b.ev("kitPreco(KITS[0])"), m1 = b.ev("ljLoad().mo"); b.click({ act: "ljKit", v: kid });
  if (b.ev("kitFalta(KITS[0]).length")) b.fail("kit", "não completou"); if (b.ev("ljLoad().mo") !== m1 - kp) b.fail("kit", "preço errado");
  // passe
  b.ev("lj.sec='dest'"); b.ev("render()"); b.tap("psOpen"); if (b.scr() !== "passe") b.fail("passe", "não abriu");
  b.ev("psXp(250)"); b.click({ act: "psPega", v: "f0" }); if (!b.ev("psSt().f.includes(0)")) b.fail("passe", "não pegou o nível 1 grátis");
  b.click({ act: "psPega", v: "p0" }); if (b.ev("psSt().p.includes(0)")) b.fail("passe", "pegou o Premium sem pagar");
  b.click({ act: "pay", v: "passe" }); if (!b.ev("psSt().prem")) b.fail("passe", "não liberou o Premium");
  b.click({ act: "psPega", v: "p1" }); if (!b.ev("psSt().p.includes(1)")) b.fail("passe", "não pegou o Premium");
  b.tap("ljBackL");
  // monte sua camisa
  b.click({ act: "ljTab", v: "kit" }); b.click({ act: "ljVer", v: "k-meu" }); if (b.has("ljBuy")) b.tap("ljBuy"); else b.tap("mkOpen"); if (b.scr() !== "monte") b.fail("monte", "não abriu o editor depois de comprar " + b.scr() + " " + b.ev("lj.msg") + " own " + b.ev("ljOwn('k-meu')"));
  b.click({ act: "mkB", v: "6" }); b.click({ act: "mkT", v: "0" }); b.click({ act: "mkK", v: "#16C7C7" }); b.click({ act: "mkT", v: "1" }); b.click({ act: "mkK", v: "#111111" }); b.tap("mkOk"); b.ev("0"); if (b.scr() !== "loja") b.fail("monte", "depois de salvar: " + b.scr() + " " + b.ev("lj.msg"));
  const mk = b.ev("JSON.stringify([ljLoad().mk,ljLoad().eq.kit,ljItem('k-meu').c])"); if (mk !== JSON.stringify([{ b: 6, c: ["#16C7C7", "#111111"] }, "k-meu", ["#16C7C7", "#111111"]])) b.fail("monte", mk);
  // vestiário
  b.ev(`vestAdd({t:"Campeão da Série A",y:2031,club:"Unidos da Prancheta",c:["#1E5A32","#EFE6CF"],b:3})`);
  b.ev("lj.sec='dest'"); b.ev("render()"); b.tap("vestOpen"); if (b.scr() !== "vest") b.fail("vestiário", "não abriu"); else { const hv = b.html(); if (!/Série A/.test(hv) || !/class="qd qd3"/.test(hv)) b.fail("vestiário", "sem o quadro lendário"); }
  b.tap("ljBackL");
  // duelo: código leva a camisa e o anel
  const cs = b.ev(`(()=>{const o=cdDec(teamCode(botTeam(NBOTS[0])),"PR1-").o;return JSON.stringify(o.cs)})()`);
  if (!/k-meu/.test(cs)) b.fail("duelo", "código sem a camisa: " + cs);
  const bot = b.ev(`dlTeamCard(botTeam(NBOTS[1]),"Adversário")`); if (!/csV/.test(bot)) b.fail("duelo", "amigo de teste sem camisa e anel");
  b.check("fim");
  b.note = `cartões online, vitrine com ${p0 - pv} de desconto, 8 prévias compradas e em uso, kit, passe grátis e Premium, Monte sua camisa, Vestiário lendário, camisa e anel no código do duelo`;
  return b;
};
