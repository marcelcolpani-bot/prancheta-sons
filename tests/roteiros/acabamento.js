/* 348: textos que a varredura das telas pegou não podem voltar. */
const L = require("../lib");
module.exports = Bot => {
  const b = new Bot("acabamento");
  b.tap("mode", d => d.v === "carr"); b.tap("cPais", d => d.v === "BR"); b.tap("cDiv", d => d.v === "3"); b.tap("cClub"); b.tap("cTec");
  if (b.scr() !== "setup") b.tap("go", d => d.to === "setup"); b.tap("startDraft"); if (!L.draft(b)) return b;
  for (let i = 0; i < 30 && b.scr() !== "hub"; i++) if (!L.step(b)) break;
  const r = b.ev(`(()=>{const R={err:[],pecas:0,neutro:0};const E=m=>R.err.push(m);const S0=JSON.stringify(S),O=S.season.tab.filter(c=>!c.me&&c.team).map(c=>c.team);M205.tqMode=()=>0;M230.on=()=>false;M230.onD=()=>false;
   const ruim=(h,q)=>{const t=h.replace(/<style[\\s\\S]*?<\\/style>|<script[\\s\\S]*?<\\/script>/g,"").replace(/<[^>]+>/g," ");const m=t.match(/.{0,30}(\\d+[.,]\\d{3,}|\\d\\.\\d|1 chances? nossas|\\bno Álbum\\b|fica no hub|Seu posse|Seu pressão|Seu bola|Seu retranca|\\.\\. [A-Z]|undefined|NaN).{0,20}/);if(m)E(q+": "+m[0].trim())};
   for(let i=0;i<40;i++){S=JSON.parse(S0);const o=O[i%O.length];oppReset(o);M=startMatch(S,o);M.league=true;M.label="Rodada 1";const P=Object.keys(PLANS).filter(k=>planFits(k,S.form));S.ins=Object.assign({},S.ins,planIns(P[i%P.length]));setRoles(S);S.ent=entros(S);
     scr="pre";for(const t of ["adv","time","plano"]){ptab=t;const h=V.pre();if(/Peça que muda isso/.test(h))R.pecas++;ruim(h,"pré-jogo "+t)}
     scr="match";let g=0;while(!M.done&&g++<80){if(M.paused){if(["p1","p2"].includes(M.paused)){for(const m of [-1,0,1]){S.ins.ment=m;const h=shS134(),x=h.match(/<button class="shG best"[^>]*>/);if(x&&/disabled/.test(x[0]))E("grito indicado está travado")}tab="aux";ruim(V.match(),"parada")}M.paused=null}else stepTick(S,M)}
     const x=(M.extra||[]).find(e=>e[0]==="Encaixe dos planos");if(x){if(/neutro/.test(x[1]))R.neutro++;ruim(x[1],"análise")}}
   S=JSON.parse(S0);const v=/Vale (R\\$ [\\d.,]+(?: (?:mil|mi|bi)\\b)?)/;for(const [n,e] of [[.0006,"R$ 600"],[.012,"mil"],[12,"mi"]]){const m=("Vale "+money(n)+" e ganha").match(v);if(!m||m[1]!==money(n))E("valor cortado: "+money(n))}
   scr="hub";htab="jogo";return R})()`);
  b.note = JSON.stringify(r); [...new Set(r.err)].slice(0, 8).forEach(e => b.fail("texto", e));
  if (r.pecas < 5) b.fail("cobertura", "peças " + r.pecas); return b;
};
