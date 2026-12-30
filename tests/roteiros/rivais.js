/* 339b: freio nos bônus, técnico que estuda, manias, alvo, torcida e encaixe dos dois lados no online. */
const L = require("../lib");
module.exports = Bot => {
  const b = new Bot("rivais");
  b.tap("mode", d => d.v === "carr"); b.tap("cPais", d => d.v === "BR"); b.tap("cDiv", d => d.v === "3"); b.tap("cClub"); b.tap("cTec");
  if (b.scr() !== "setup") b.tap("go", d => d.to === "setup"); b.tap("startDraft"); if (!L.draft(b)) return b;
  for (let i = 0; i < 30 && b.scr() !== "hub"; i++) if (!L.step(b)) break;
  const r = b.ev(`(()=>{const R={err:[]};const E=m=>R.err.push(m);M205.tqMode=()=>0;M230.on=()=>false;M230.onD=()=>false;const S0=JSON.stringify(S),volta=()=>{S=JSON.parse(S0);M=null;S.car.dif=1};
   const jogo=(o)=>{oppReset(o);M=startMatch(S,o);M.league=true;M.home=true;return M},roda=()=>{let q=0;while(!M.done&&q++<60){M.paused=null;stepTick(S,M)}},T=()=>S.season.tab.filter(c=>!c.me&&c.team).map(c=>c.team);
   /* freio: só no seu time, só acima do limite */
   volta();jogo(T()[0]);if(!(E341.freia(1.16,S)<1.12&&E341.freia(1.16,S)>1.09))E("freio fora do lugar");if(E341.freia(1.04,S)!==1.04||E341.freia(1.16,M.opp)!==1.16)E("freio pegou onde não devia");
   /* estuda: repetiu, vem preparado numa parte dos jogos; variou, não */
   {let n=0,c=0;S.car.mm=Array(8).fill("posse");for(let y=0;y<40;y++){S.car.played=y;const o=T()[y%T().length];jogo(o);if(M.est){n++;if(!COUNTER.posse.includes(o.plan))c++}}R.est=n;if(n<7||n>35)E("estudou "+n+" de 40 na média");if(c)E("estudou e veio com plano errado");
    S.car.mm=["posse","area","equil","pressao","posse","retranca"];let v=0;for(let y=0;y<20;y++){S.car.played=y;jogo(T()[y%15]);if(M.est)v++}if(v)E("estudou quem varia")}
   /* surpresa e memória do plano */
   {volta();S.car.mm=Array(8).fill("posse");let ok=0;for(let y=0;y<30&&!ok;y++){S.car.played=y;const o=T()[y%15];jogo(o);if(!M.est)continue;S.ins=Object.assign({},S.ins,planIns("equil"));setRoles(S);M.paused=null;stepTick(S,M);if(!M.sur)E("não pegou de surpresa");ok=1;roda();if(S.car.mm.slice(-1)[0]!=="equil"||S.car.mm.length!==8)E("não guardou o plano usado")}if(!ok)E("nenhum rival estudou")}
   /* manias: duas por técnico, diferentes, aparecem e ficam anotadas */
   {volta();let v=0;for(let i=0;i<30;i++){const o=T()[i%15];jogo(o);const t=E341.tecnico(o.name);if(t.m[0]===t.m[1]||!E341.MN[t.m[0]]||!E341.MN[t.m[1]])E("mania repetida ou vazia");roda();v+=Object.keys(M.x9.v).length}R.man=v;R.sab=Object.values(S.car.mnk||{}).reduce((a,x)=>a+x.length,0);if(v<10)E("mania quase não aparece: "+v);if(!R.sab)E("mania não fica anotada")}
   /* torcida: só em casa, uma vez, aparece no cartão */
   {volta();jogo(T()[2]);S.car.fan=90;for(let i=0;i<5;i++){M.paused=null;stepTick(S,M)}M.paused="p1";scr="match";if(!/Chamar a torcida/.test(shS134()))E("sem botão da torcida");clubAct("e1tor","",{dataset:{}});const u=M.tcd;if(!u||u.b<=0)E("torcida feliz não ajudou");clubAct("e1tor","",{dataset:{}});if(M.tcd!==u)E("chamou duas vezes");M.tcd=null;M.home=false;clubAct("e1tor","",{dataset:{}});if(M.tcd||/Chamar a torcida/.test(shS134()))E("torcida fora de casa")}
   /* telas */
   {volta();S.car.mm=Array(8).fill("posse");S.car.played=3;jogo(T()[4]);M.label="Rodada 3";scr="pre";ptab="adv";const h=V.pre();if(!/O técnico deles/.test(h))E("sem cartão do técnico");const lim=h.replace(/<svg[\\s\\S]*?<\\/svg>/g,""),pi=lim.search(/undefined|NaN/);if(pi>=0)E("texto quebrado no pré-jogo: "+lim.slice(Math.max(0,pi-120),pi+30))}
   /* online: mesma conta pros dois, sem técnico que estuda nem torcida */
   {volta();S.car.ol=1;const o=T()[5];oppReset(o);M=startMatch(S,o);if(M.est||M.al)E("regras do offline no online");o.plan="posse";const a=E339.fatorO(o);if(!(Math.abs(a)<=.11)||isNaN(a))E("conta do rival online quebrada "+a);const m0=mult(o,o.slots[3]);if(isNaN(m0))E("mult NaN");if(!E339.on())E("encaixe desligado no online");delete S.car.ol}
   volta();scr="hub";htab="jogo";return R})()`);
  b.note = JSON.stringify(r); [...new Set(r.err)].slice(0, 8).forEach(e => b.fail("rivais", e)); return b;
};
