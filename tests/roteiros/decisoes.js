/* 338: preparação, troca com função, grito com risco e dono sem diretoria. */
const L = require("../lib");
module.exports = Bot => {
  const b = new Bot("decisoes");
  b.tap("mode", d => d.v === "carr"); b.tap("cPais", d => d.v === "BR"); b.tap("cDiv", d => d.v === "3"); b.tap("cClub"); b.tap("cTec");
  if (b.scr() !== "setup") b.tap("go", d => d.to === "setup"); b.tap("startDraft"); if (!L.draft(b)) return b;
  for (let i = 0; i < 30 && b.scr() !== "hub"; i++) if (!L.step(b)) break;
  const r = b.ev(`(()=>{const R={err:[],prep:0,fun:0,pegou:0,falhou:0,fimPrep:0};const E=m=>R.err.push(m);M205.tqMode=()=>0;M230.on=()=>false;M230.onD=()=>false;const S0=JSON.stringify(S),O=S.season.tab.filter(c=>!c.me&&c.team).map(c=>c.team);S.car.dif=1;
   const joga=(i,pre,pz)=>{S=JSON.parse(S0);S.car.dif=1;const o=O[i%O.length];oppReset(o);M=startMatch(S,o);M.league=true;pre&&pre();S.ent=entros(S);let g=0;while(!M.done&&g++<80){if(M.paused){pz&&pz(M.paused);M.paused=null}else stepTick(S,M)}};
   for(let i=0;i<60;i++){
    joga(i,()=>{const k=COUNTER[M.opp.plan].find(p=>planFits(p,S.form));if(k){S.ins=Object.assign({},S.ins,planIns(k));setRoles(S)}},p=>{scr="match";
      for(const t of ["aux","time"]){tab=t;const h=V.match();if(/undefined|NaN/.test(h.replace(/<script[\\s\\S]*?<\\/script>/g,"")))E("texto quebrado na aba "+t);if(t==="time"&&M.subs<MAXSUB&&p!=="tq"&&!/Quem muda o jogo agora/.test(h))E("sem cartão de quem muda o jogo");if(t==="time"){const c=(h.match(/<h3>Quem muda o jogo agora[\\s\\S]*?<\\/div><\\/div>|<h3>Quem muda o jogo agora[\\s\\S]*?<\\/div>/)||[""])[0],T=[...c.matchAll(/class="d3T">([^<]+)</g)].map(m=>m[1]);if(/Trava<|Velocista|Maestro|Referência/.test(c))E("etiqueta antiga");if(new Set(T).size!==T.length)E("efeito explicado mais de uma vez");if(T.length){R.card=(R.card||0)+1;T.forEach(x=>{R.et=R.et||{};R.et[x]=(R.et[x]||0)+1});if(!/Cada reserva pode ter um efeito diferente se entrar agora\\. O efeito dura 30 minutos\\./.test(c))E("sem a explicação no topo");const J=(c.match(/class="d3J"/g)||[]).length,U=(c.match(/, no lugar de /g)||[]).length;if(!J||J!==U||J>3)E("jogador sem posição ou sem quem sai")}}}
      if(p==="p1"||p==="p2"){const c=D338.chance("inc");if(!(c>=.1&&c<=.85))E("chance fora: "+c);tab="aux";if(!/% de pegar/.test(V.match()))E("botão sem a chance");clubAct("shout","inc",{dataset:{v:"inc"}});if(!M.sh)E("grito não ligou");else{M.sh.ok?R.pegou++:R.falhou++;if((M.sh.b>0)!==M.sh.ok)E("efeito não bate com o resultado");if(M.sh.u!==(p==="p1"?9:18))E("duração errada")}}
      if(p==="ht"){let f=null;S.bench.forEach((q,bi)=>{if(f||!q||q.pos[0]==="GOL")return;S.slots.forEach((z,si)=>{if(f||!z.p||z.out||z.pos==="GOL")return;const x=D338.funcao(q,z.pos);if(x)f={q,z,bi,x}})});
       if(f){const o=f.z.p;f.z.p=f.q;f.q.nota=6;f.q.ms=MS();S.bench[f.bi]=o;const n=M.d3.f.length;stepTick(S,M);if(M.d3.f.length!==n+1)E("função não ligou");else R.fun++;
        const m1=mult(S,S.slots.find(z=>SECTOR[z.pos]===f.x.sec&&z.pos!=="GOL"&&z.p&&!z.out)),k=M.d3.f;M.d3.f=[];const m0=mult(S,S.slots.find(z=>SECTOR[z.pos]===f.x.sec&&z.pos!=="GOL"&&z.p&&!z.out));M.d3.f=k;if(!(m1>m0))E("função sem efeito")}}});
    if(M.d3&&M.d3.ok){R.prep++;if(M.d3.p===0)R.fimPrep++;else E("preparação não acabou")}
    if(M.d3&&M.d3.f.length>3)E("mais de 3 funções");
   }
   /* improvisado não traz função; simulação paralela não mexe na partida */
   {S=JSON.parse(S0);const o=O[0];oppReset(o);M=startMatch(S,o);const gk=S.bench.find(p=>p&&p.pos[0]==="GOL");if(gk&&D338.funcao(gk,"ATA"))E("goleiro no ataque ganhou função");const k=JSON.stringify([M.d3||0,M.log.length]);simRest(S,M,null,5);if(JSON.stringify([M.d3||0,M.log.length])!==k)E("simulação mexeu na partida")}
   /* técnico deles: pior encaixe e trocas, conforme a dificuldade; nada no tutorial */
   {const L=[0,0,0];let rp=0;for(let q=0;q<3;q++)for(let i=0;i<12;i++){S=JSON.parse(S0);S.car.dif=q;const o=O[i%O.length];oppReset(o);M=startMatch(S,o);M.league=true;const k=Object.keys(COUNTER).find(p=>COUNTER[p].includes(M.opp.plan)&&!COUNTER[M.opp.plan].includes(p));if(k){S.ins=Object.assign({},S.ins,planIns(k));setRoles(S)}S.ent=entros(S);stepTick(S,M);
     const z=M.opp.slots.find(z=>z.p&&z.pos==="ZAG");if(q&&M.d3.rp>0){rp++;const a1=mult(M.opp,z),v=M.d3.rp;M.d3.rp=0;const a0=mult(M.opp,z);M.d3.rp=v;if(!(a1>a0))E("pior encaixe sem efeito")}if(!q&&M.d3.rp>0)E("Fácil com pior encaixe");
     let g=0;while(!M.done&&g++<40){M.paused=null;stepTick(S,M)}L[q]+=M.d3.r.length}
    R.rival=L;R.rp=rp;if(!(L[0]<L[1]&&L[1]<=L[2]+4))E("trocas deles não sobem com a dificuldade: "+L);if(rp<5)E("pior encaixe quase não aparece: "+rp);
    S=JSON.parse(S0);S.tut2=1;oppReset(O[0]);M=startMatch(S,O[0]);let g=0;while(!M.done&&g++<40){M.paused=null;stepTick(S,M)}if(D338.nivel()!==0)E("tutorial com dificuldade")}
   /* antes do jogo: aposta, sem entregar o plano sorteado */
   S=JSON.parse(S0);S.car.dif=1;oppReset(O[0]);M=startMatch(S,O[0]);scr="pre";ptab="adv";const h=V.pre();if(!/<h3>Preparação<\\/h3>/.test(h))E("pré-jogo sem preparação");
   /* dono */
   S=JSON.parse(S0);M=null;scr="hub";htab="car";if(!/presidente/.test(V.hub()))E("empregado sem diretoria");S.car.own={n:S.car.me,y:1,paid:1,warn:0};const d=V.hub();if(!/Você é o dono/.test(d))E("dono sem o cartão dele");if(/Confiança da diretoria|Abrir a reunião/.test(d))E("dono ainda vê diretoria");htab="jogo";if(/Reunião de pré-temporada/.test(V.hub()))E("dono com reunião");
   S=JSON.parse(S0);htab="jogo";return R})()`);
  b.note = JSON.stringify(r); [...new Set(r.err)].slice(0, 8).forEach(e => b.fail("decisões", e));
  for (const [k, n] of [["prep", 15], ["fun", 10], ["card", 20], ["pegou", 20], ["falhou", 5]]) if (r[k] < n) b.fail("cobertura", k + " só " + r[k]);
  return b;
};
