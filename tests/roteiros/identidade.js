/* 339: a cara do time (encaixe, plano e formação treinados), habilidades em campo e conversas. */
const L = require("../lib");
module.exports = Bot => {
  const b = new Bot("identidade");
  b.tap("mode", d => d.v === "carr"); b.tap("cPais", d => d.v === "BR"); b.tap("cDiv", d => d.v === "3"); b.tap("cClub"); b.tap("cTec");
  if (b.scr() !== "setup") b.tap("go", d => d.to === "setup"); b.tap("startDraft"); if (!L.draft(b)) return b;
  for (let i = 0; i < 30 && b.scr() !== "hub"; i++) if (!L.step(b)) break;
  const r = b.ev(`(()=>{const R={err:[]};const E=m=>R.err.push(m);M205.tqMode=()=>0;M230.on=()=>false;M230.onD=()=>false;const S0=JSON.stringify(S),volta=()=>{S=JSON.parse(S0);M=null};
   /* encaixe: nenhum elenco igual em tudo, e isso pesa */
   {const K=Object.keys(E339.RQ),F=K.map(k=>E339.time(k).F);R.F=F.map(Math.round);if(!E339.on())E("desligado na carreira");if(E339.time("equil").F!==50)E("equilibrado não é neutro");
    let am=0,n=0;S.season.tab.filter(c=>c.team).forEach(c=>{const f=K.map(k=>E339.time(k,c.team.slots).F);am+=Math.max(...f)-Math.min(...f);n++});R.amp=Math.round(am/n);if(R.amp<18)E("encaixe quase igual em todo plano: "+R.amp)}
   /* plano e formação sem treino custam, treino sobe, o parado cai */
   {const q=E339.sabe(S.car);S.ins=Object.assign({},S.ins,planIns("posse"));setRoles(S);q.p.posse=40;E339.suja();const a=E339.fator();q.p.posse=100;E339.suja();const c=E339.fator();if(!(c>a+.02))E("treino do plano não pesa");q.f[S.form]=40;E339.suja();if(!(E339.fator()<c-.02))E("treino da formação não pesa");
    volta();const p=E339.sabe(S.car);p.tp="area";p.tf="3-5-2";const v0=[p.p.area,p.f["3-5-2"],p.p.pressao];const o=S.season.tab.filter(c=>!c.me&&c.team)[0].team;}
   /* habilidade: no máximo 2, uma temporada, só quem leva jeito, e aparece no jogo */
   {volta();squad(S).forEach(p=>{if(habOf(p).length>2)E("mais de 2 habilidades")});const p=squad(S).find(x=>x.pos[0]!=="GOL");p.chx=["arr","dri","fin1"];if(habOf(p).length!==2)E("save antigo com 3 não foi limitado");if(p.chx.length!==3)E("apagou o save antigo");if(HABRD<25)E("aprende rápido demais");
    const z=squad(S).find(x=>x.pos[0]==="ZAG");z.chx=[];z.a.MAR=z.ovr-5;delete z.chT;habTrain(z.id,"mar");if(z.chT)E("aprendeu sem levar jeito");z.a.MAR=z.ovr+6;habTrain(z.id,"mar");if(!z.chT)E("não deixou treinar quem leva jeito");
    volta();S.slots.forEach(s=>{if(s.p&&["ATA","MEI"].includes(s.pos))s.p.chx=[s.pos==="ATA"?"arr":"vis"]});const O=S.season.tab.filter(c=>!c.me&&c.team).map(c=>c.team);let nn=0,g=0;for(let i=0;i<14;i++){const o=O[i%O.length];oppReset(o);M=startMatch(S,o);M.league=true;let q=0;while(!M.done&&q++<60){M.paused=null;stepTick(S,M)}if(M.hv)E("sobrou habilidade ligada");(M.hu||[]).forEach(x=>{if(x.eu){nn++;if(x.g)g++}})}R.hab=nn;R.habG=g;if(nn<3)E("habilidade não aparece: "+nn);if(E340.resumo()&&/undefined|NaN/.test(E340.resumo()))E("resumo quebrado")}
   /* conversas: dois insatisfeitos, os dois acessíveis, resolve, aviso some */
   {volta();scr="hub";S.car.played=8;const A=S.bench.filter(Boolean)[1],B=S.slots[3].p;M198.setSad(S,A,2,"joga pouco");M198.setSad(S,B,2,"proposta do Teste FC");htab="jogo";const av=nvNeeds(S).filter(x=>/quer(em)? conversar/.test(x.t));if(av.length!==1||av[0].v!=="conv")E("aviso errado: "+JSON.stringify(av));
    htab="conv";CV339.zera();let h=V.hub();if((h.match(/data-act="cvGo"/g)||[]).length!==2)E("a lista não mostra os dois");if(/undefined|NaN/.test(h.replace(/<svg[\\s\\S]*?<\\/svg>/g,"")))E("texto quebrado na lista");
    for(const p of [A,B]){clubAct("cvGo","",{dataset:{id:p.id}});const mel=o=>o.sort((a,b)=>b[1]-a[1])[0][0];clubAct("cvV",mel(Object.keys(CV339.A1).map(k=>[k,CV339.A1[k].v(p)])),{dataset:{}});clubAct("cvV",mel(CV339.st().a.map((a,i)=>[String(i),a.v])),{dataset:{}});clubAct("cvV",mel(CV339.ofertas(p).map((a,i)=>[String(i),a.v])),{dataset:{}});if(CV339.st().st===4)clubAct("cvV","sim",{dataset:{}});if(p.sad)E("conversa boa não resolveu "+p.sadW)}
    if(nvNeeds(S).some(x=>/conversar/.test(x.t)))E("aviso não sumiu");if(htab!=="conv")E("saiu da página de conversas");
    volta();S.car.played=8;const C=S.slots[4].p;C.trait="Sensível";M198.setSad(S,C,2,"contrato");clubAct("cvGo","",{dataset:{id:C.id}});clubAct("cvV","cobrar",{dataset:{}});const pi=o=>o.sort((a,b)=>a[1]-b[1])[0][0];clubAct("cvV",pi(CV339.st().a.map((a,i)=>[String(i),a.v])),{dataset:{}});clubAct("cvV",pi(CV339.ofertas(C).map((a,i)=>[String(i),a.v])),{dataset:{}});if(!C.sad)E("conversa ruim resolveu");if(CV339.espera().length)E("quem já conversou continua no aviso")}
   volta();if(!/Treino tático/.test(trainH()))E("sem treino tático");scr="hub";htab="elenco";const h2=V.hub();if(!/A cara do seu time/.test(h2+tactic()))E("sem o quadro na tática");if(/selecionado\\. Agora toque/.test(h2))E("frase antiga");
   render();return R})()`);
  b.note = JSON.stringify(r); [...new Set(r.err)].slice(0, 8).forEach(e => b.fail("identidade", e)); if (!r.hab) b.fail("cobertura", "nenhuma habilidade em campo"); return b;
};
