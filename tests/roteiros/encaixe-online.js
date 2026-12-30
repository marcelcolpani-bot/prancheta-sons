/* 339b: no Campeonato online o encaixe e o treino valem, sobem com os jogos que rodam sozinhos, e a conta é a mesma pro outro técnico. */
const L = require("../lib");
module.exports = Bot => {
  const b = new Bot("encaixe-online");
  b.ev("globalThis.SH0=OL246.C0+(2*28+7)*864e5+13*36e5-Date.now();OLSHIFT=SH0");
  if (!b.tap("olcNew")) { b.fail("início", "sem Campeonato online"); return b; }
  b.ev(`(()=>{const z=olZ();z.n="Unidos do Teste FC";z.a="o Leão";z.e="Estádio do Teste";z.c=["#C8382B","#F2EFE4"]})()`);
  b.tap("olGo"); b.tap("startDraft"); if (!L.draft(b)) return b;
  for (let i = 0; i < 6 && b.scr() !== "hub"; i++) { const x = b.btns()[0]; if (!x) break; b.click(x.ds); }
  b.tap("spon");
  const r = b.ev(`(()=>{const R={err:[]},E=m=>R.err.push(m);if(!S.car.ol)return {err:["não é online"]};if(!E339.on())E("encaixe desligado no online");
   E339.sabe(S.car);clubAct("i9tr","retranca",{dataset:{k:"tp",v:"retranca"}});if(E339.sabe(S.car).tp!=="retranca")E("não escolheu o segundo plano");
   const a=JSON.parse(JSON.stringify(E339.sabe(S.car)));if(!/Treino tático/.test(trainH()))E("sem treino tático na tela");if(!/A cara do seu time/.test(tactic()))E("sem quadro na tática");
   const lg0=S.car.stats?0:0;OLSHIFT+=8*864e5;R.n=olCatchUp(S);const d=E339.sabe(S.car);R.antes=a.p;R.dep=d.p;if(!(R.n>=5))E("rodaram só "+R.n+" jogos");if(!(d.p.retranca>a.p.retranca+3))E("treino não subiu com os jogos: "+a.p.retranca+" pra "+d.p.retranca);
   /* equilíbrio: dois times iguais, a conta tem que dar igual pros dois */
   const T=S.season.tab.filter(c=>!c.me&&c.team).map(c=>c.team);let sm=0,k=0,mn=1,mx=-1;for(const o of T){oppReset(o);M=startMatch(S,o);if(M.est||M.al||E341.freia(1.2,S)!==1.2)E("regra só do offline entrou no online");const f=E339.fatorO(o);sm+=f;k++;mn=Math.min(mn,f);mx=Math.max(mx,f)}R.rival=[mn,sm/k,mx].map(x=>+(x*100).toFixed(1));R.meu=+(E339.fator()*100).toFixed(1);
   {const o=T[0];oppReset(o);M=startMatch(S,o);const p0=o.plan,f0=E339.fatorO(o),t0=Object.assign({},M.k0);M.tick=3;o.plan=p0==="posse"?"pressao":"posse";const f1=E339.fatorO(o);R.troca=[f0,f1].map(x=>+(x*100).toFixed(1));if(t0.p!==p0)E("não guardou o plano inicial dele")}
   /* o treino vai pro plano mais usado no jogo, não pro do apito final */
   {const o=T[1];oppReset(o);M=startMatch(S,o);S.ins=Object.assign({},S.ins,planIns("posse"));setRoles(S);const v0=E339.sabe(S.car).p.posse;let g=0;while(!M.done&&g++<400){if(M.tick===16){S.ins=Object.assign({},S.ins,planIns("area"));setRoles(S)}stepTick(S,M);M.pkC=null;M.tqC=null;M.paused=null}R.us=E339.usado(M,"p");if(R.us!=="posse")E("creditou o plano errado: "+R.us)}
   M=null;return R})()`);
  b.note = JSON.stringify(r); [...new Set(r.err)].slice(0, 8).forEach(e => b.fail("online", e)); return b;
};
