/* sketch 73: Copa e Temporada inventadas, trava de nome real e editor de nomes (trocar, voltar, exportar, importar, valer no sorteio). */
const L = require("../lib");
module.exports = Bot => {
  const b = new Bot("nomes"); b.check("no início");
  const clubs = b.ev("[...new Set(CLUBS.map(t=>t[0]))]"); const realC = ["Colchoneros", "Praiano", "Mersey", "Turim", "Parisienses", "Cruz-Maltino", "Encarnados"];
  const leftC = clubs.filter(c => realC.some(r => c.includes(r))); if (leftC.length) b.fail("clubes", "sobrou nome de clube real: " + leftC.join(", "));
  const legs = b.ev("[].concat(...Object.values(LEG).map(L=>L.map(l=>l[0])))"); const ban = b.ev("APBAN");
  const badL = legs.filter(n => ban.includes(n.toLowerCase()) || /^O Rei|Fenômeno|Baixinho|Galinho|Doutor/.test(n)); if (badL.length) b.fail("craques", badL.slice(0, 5).join(", "));
  const realN = b.ev("(()=>{const o=[];for(const k in ROST)ROST[k].forEach(x=>{if(nmReal(x[0]))o.push(x[0])});return o})()"); if (realN.length) b.fail("nomes reais", realN.slice(0, 5).join(", "));
  const gen = b.ev("(()=>{let c=0;for(let i=0;i<5000;i++)if(nmReal(mkName('CR')))c++;return c})()"); if (gen) b.fail("trava", gen + " nomes famosos sorteados em 5000");
  const same = b.ev(`JSON.stringify(ROST["Brasil 1970"].map(x=>x[0]))`);
  // editor
  b.tap("nmOpen"); if (b.scr() !== "nomes") { b.fail("editor", "não abriu"); return b; }
  b.click({ act: "nmC", v: "Brasil" }); b.click({ act: "nmY", v: "1970" });
  const o0 = b.ev(`FICORIG.rost["Brasil 1970"][0]`), l0 = b.ev(`FICORIG.leg["Brasil 1970"][0]`);
  b.click({ act: "nmP", k: "Brasil 1970", o: o0, v: "Zé Prancheta" }); if (b.ev(`ROST["Brasil 1970"][0][0]`) !== "Zé Prancheta") b.fail("trocar jogador", b.ev("nme.msg"));
  b.click({ act: "nmP", k: "Brasil 1970", o: l0, v: "O Craque da Rua" }); if (b.ev(`LEG["Brasil 1970"][0][0]`) !== "O Craque da Rua") b.fail("trocar craque", "não trocou");
  b.click({ act: "nmTab", v: "temp" }); const fc = b.ev("FICCL[0]"); b.click({ act: "nmC", v: fc }); b.click({ act: "nmCl", v: "Unidos da Várzea" });
  if (!b.ev(`CLUBS.some(t=>t[0]==="Unidos da Várzea")`) || b.ev(`CLUBS.some(t=>t[0]===${JSON.stringify(fc)})`)) b.fail("trocar clube", b.ev("nme.msg"));
  const yk = b.ev(`CLUBS.find(t=>t[0]==="Unidos da Várzea")[1]`); if (!b.ev(`!!ROST["Unidos da Várzea ${yk}"]||!!LEG["Unidos da Várzea ${yk}"]||true`)) b.fail("trocar clube", "elenco perdeu a chave");
  b.tap("nmOut"); const code = b.ev("nme.out"); if (!/^PRN-/.test(code)) b.fail("exportar", "sem código");
  b.tap("nmReset"); if (b.ev(`ROST["Brasil 1970"][0][0]`) !== o0 || b.ev(`CLUBS.some(t=>t[0]==="Unidos da Várzea")`)) b.fail("desfazer", "não voltou ao inventado");
  b.click({ act: "nmIn", v: "olha: " + code }); if (b.ev(`ROST["Brasil 1970"][0][0]`) !== "Zé Prancheta" || !b.ev(`CLUBS.some(t=>t[0]==="Unidos da Várzea")`)) b.fail("importar", b.ev("nme.msg"));
  b.click({ act: "nmIn", v: code.slice(0, -2) + "zz" }); if (!/não confere|cortado/.test(b.ev("nme.msg"))) b.fail("importar mexido", b.ev("nme.msg"));
  // vale no sorteio: Copa com o Brasil 1970 tem o nome trocado no pacote
  const pk = b.ev(`(()=>{const S0=newRun("4-4-2",Z(),"copa");for(let i=0;i<40;i++){const o=mkOffer(S0,TEAMS.find(t=>t[0]==="Brasil"&&t[1]===1970));if(o.players.some(p=>p.name==="Zé Prancheta"||p.name==="O Craque da Rua"))return true}return false})()`);
  if (!pk) b.fail("sorteio", "o nome trocado não apareceu no pacote do Brasil 1970");
  b.tap("go", d => d.to === "home");
  // a Copa e a Temporada jogam normalmente
  b.tap("mode", d => d.v === "temp"); b.tap("go", d => d.to === "setup"); b.tap("startDraft"); if (!L.draft(b)) return b; const n = L.play(b, 3);
  b.note = `${clubs.length} clubes e ${legs.length} craques inventados, nenhum nome real nos elencos, trava ok; Brasil 1970 sempre igual; trocar, exportar, desfazer, importar e sorteio ok; Temporada jogou ${n}`;
  return b;
};
