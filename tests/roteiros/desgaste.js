/* 356: desgaste, lesão por risco, sinal, aviso antes do jogo e do treino, rival também, elenco até 40, base. Só na Carreira offline. */
const L = require("../lib");
module.exports = Bot => {
  const b = new Bot("desgaste"), falta = (c, m) => { if (!c) b.fail("desgaste", m); };
  b.tap("mode", d => d.v === "carr"); b.tap("cPais", d => d.v === "BR"); b.tap("cDiv", d => d.v === "3"); b.tap("cClub"); b.tap("cTec");
  if (b.scr() !== "setup") b.tap("go", d => d.to === "setup"); b.tap("startDraft"); if (!L.draft(b)) return b;
  for (let i = 0; i < 30 && b.scr() !== "hub"; i++) if (!L.step(b)) break;
  while (b.has("drawOk") || b.has("spon")) { if (b.has("drawOk")) b.tap("drawOk"); else b.tap("spon"); }
  const r = b.ev(`(()=>{const R={err:[]},E=(c,m)=>{if(!c)R.err.push(m)};const _rd=render;S.car.pre={y:1,w:6};
   /* elenco até 40, com um por posição sobrando */
   S.res=S.res||[];E(SQN===40,"limite "+SQN);let id=8e5;const P0=squad(S).slice();for(const q of P0.concat(P0)){if(squad(S).length>=40)break;const k=JSON.parse(JSON.stringify(q));k.id=id++;k.name="R"+k.id;k.short=k.name;S.res.push(k)}
   E(squad(S).length===40,"não coube 40: "+squad(S).length);E(/Elenco cheio/.test(carBuy(S,"free",((mkList(S,"free")[0]||{}).p||{}).id)||"Elenco cheio"),"passou de 40");
   const base=svStr({S});saveBase(S);
   /* 1. recupera pelos dias: 3 dias recupera menos que 7; velho menos que novo; treino leve mais que forte */
   const T=S.season,z=S.slots[3].p,cansa=(dias,age,tri)=>{z.dg=40;z.fd=45;z.age=age;S.car.tri=tri;const ev=T.cal[T.step];S.car.diaJ=ev.t-dias*864e5;LES356.dia(S);return z.sta};
   const a=cansa(3,25,"n"),c=cansa(7,25,"n"),v=cansa(3,35,"n"),l=cansa(3,25,"l"),f=cansa(3,25,"f");E(a<c&&v<a&&l>a&&f<a,"descanso: "+[a,c,v,l,f]);E(c>=84&&a>=58&&a<=92,"faixa do fôlego "+a+" "+c);R.fol=[a,c,v,l,f];LES356.dia(S);const s1=z.sta;LES356.dia(S);E(z.sta===s1,"o dia passou duas vezes");
   /* 2. cada motivo aumenta o risco, e o sinal acompanha */
   const nv=o=>{Object.assign(z,{dg:5,fd:0,sq:0,vl:0,age:25},o);return LES356.risco(z)};S.car.tri="n";const f0=nv({}).f;for(const [n,o] of Object.entries({desgaste:{dg:45},sequencia:{sq:9},idade:{age:35},volta:{vl:2}})){const q=nv(o);E(q.f>f0*1.1&&q.pq.length,n+" não pesa")}S.car.tri="f";E(nv({}).f>f0,"treino forte não pesa");S.car.tri="l";E(nv({}).f<f0,"treino leve não ajuda");S.car.tri="n";
   E(nv({}).n===0,"descansado não está verde");E(nv({dg:22,sq:5}).n===1,"amarelo "+nv({dg:22,sq:5}).f);E(nv({dg:40,sq:8}).n===2,"vermelho "+nv({dg:40,sq:8}).f);
   /* 3. nunca deixa a posição vazia: só um goleiro são, ele não se machuca */
   const g=S.slots.find(x=>x.pos==="GOL");S.res=S.res.filter(p=>p.pos[0]!=="GOL");S.bench=S.bench.map(p=>p&&p.pos[0]==="GOL"?null:p);M={tick:3};squad(S).forEach(p=>{p.hurt=false;p.unav=0;p.dg=0});g.p.dg=100;let gol=0;for(let i=0;i<4000;i++){const s=LES356.pick(S);if(s&&s.pos==="GOL")gol++}E(!gol,"machucou o único goleiro");
   /* no máximo alguns fora ao mesmo tempo */
   S.res.slice(0,5).forEach(p=>{p.unav=3;p.why="lesão"});let n=0;for(let i=0;i<500;i++)if(LES356.pick(S))n++;E(!n,"passou do teto de lesionados juntos");
   /* duração */
   const D={l:0,m:0,g:0,x:0};S.mq=.1;for(let i=0;i<4000;i++){const d=LES356.dur(S);D[d<=2?"l":d<=5?"m":"g"]++;if(d>=20)D.x++}E(D.l>2100&&D.m>800&&D.g>350&&D.g<800&&D.x>5&&D.x<90,"duração "+JSON.stringify(D));R.dur=D;
   /* 4. online e outros modos ficam como eram */
   const X=svParse(base).S;X.car.ol={};E(!LES356.on(X),"valeu no online");const S9=S;S=X;E(SQN===25,"elenco online "+SQN);S=S9;X.car.ol=null;X.mode="temp";E(!LES356.on(X),"valeu na Temporada");
   /* 5. rival cansa mais em semana cheia */
   const md=d=>{let t=0,k=0;for(let i=0;i<60;i++){const O=JSON.parse(JSON.stringify(evTeam(S,T,seasonEvent(T,S))));delete O.r356;S.car.desc=d;const st=T.step;T.step=30;LES356.rival(S,O);T.step=st;O.slots.forEach(q=>{if(q.p){t+=q.p.sta;k++}})}return t/k};const m3=md(3),m7=md(7);E(m3<m7-4&&m7<96,"rival "+m3+" "+m7);R.riv=[Math.round(m3),Math.round(m7)];
   /* 6. cria da base: vale menos até jogar */
   const k=JSON.parse(JSON.stringify(S.bench.find(Boolean)));k.age=17;k.ovr=80;k.pot=92;k.gp=0;k.log=[[1,"chegou ao sub-17"]];const v0=cval(k);k.gp=25;const v1=cval(k);E(v0<v1*.45,"cria da base "+v0/v1);k.log=[[1,"veio do mercado"]];k.gp=0;E(Math.abs(cval(k)-v1)<1e-9,"mexeu no preço de quem não é da base");
   S=svParse(base).S;S.rules=RULES.carr;S.pool=S.car.pool;M=null;carCols(S.car);carFix(S);S.car.pre={y:1,w:6};htab="jogo";go("hub");return R})()`);
  r.err.forEach(e => b.fail("regra", e));
  /* aviso: titular no vermelho segura o começo do jogo e oferece poupar */
  const verm = () => b.ev(`(()=>{S.slots.filter(z=>z.pos!=="GOL").slice(0,2).forEach(z=>{z.p.dg=70;z.p.sq=9});S.car.diaJ=S.season.cal[S.season.step].t;if(M)M.av6=0;render()})()`);
  b.tap("prep"); verm(); b.tap("kick"); falta(b.scr() === "pre" && b.has("r6Poupa") && b.has("r6Vai") && /no vermelho/.test(b.html()), "não avisou antes de jogar com gente no vermelho");
  const antes = b.ev("S.slots.map(z=>z.p.id)"); b.tap("r6Poupa"); falta(b.ev("S.slots.map(z=>z.p.id)").filter((x, i) => x !== antes[i]).length === 2, "poupar não trocou os 2"); falta(b.ev("LES356.verm(S).length") === 0, "ainda tem vermelho");
  verm(); b.tap("kick"); b.tap("r6Vai"); falta(b.scr() === "match", "jogar assim não começou o jogo");
  for (let i = 0; i < 80 && b.scr() !== "hub"; i++) if (!L.step(b)) break;
  falta(b.ev(`S.slots.some(z=>z.p&&z.p.dg>3)&&S.car.diaJ>0`), "o jogo não deixou desgaste");
  /* treino forte com gente no vermelho pede confirmação */
  b.ev(`(()=>{go("hub");S.slots.slice(0,2).forEach(z=>{z.p.dg=80;z.p.sq=9});S.car.diaJ=S.season.cal[S.season.step].t;htab="jogo";render()})()`);
  falta(b.has("triS"), "sem intensidade no treino"); b.tap("triS", d => d.v === "f"); falta(b.ev("LES356.inten(S.car)") === "n" && b.has("triS", d => d.v === "ff"), "treino forte sem aviso"); b.tap("triS", d => d.v === "ff"); falta(b.ev("LES356.inten(S.car)") === "f", "não marcou forte");
  /* uma temporada inteira simulando, com virada de ano */
  const y = b.ev("S.car.year"); b.ev("J343.set(0)"); for (let i = 0; i < 900 && b.ev("(CS||S).car.year") === y; i++) { if (b.scr() === "hub" && b.has("j3Sim")) { b.tap("j3Sim"); continue; } if (!L.step(b)) break; } falta(b.ev("(CS||S).car.year") > y, "não virou o ano (" + b.scr() + ")");
  b.note = JSON.stringify(r); return b;
};
