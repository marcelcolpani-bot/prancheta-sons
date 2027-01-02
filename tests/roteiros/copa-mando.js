/* Lote 1 (mundo vivo): mando de campo nas copas. Joga duas temporadas curtas e confere
   que a Copa Nacional tem jogo em casa e fora, ida e volta com agregado, e final em campo neutro. */
const L = require("../lib");
module.exports = Bot => {
  const b = new Bot("copa-mando"); b.check("no início");
  b.tap("mode", d => d.v === "carr"); b.tap("cDiv", d => d.v === "1"); b.tap("cClub"); b.tap("cTec"); b.tap("len", d => d.v === "curta");
  b.tap("go", d => d.to === "setup"); b.tap("startDraft");
  if (!L.draft(b)) return b;
  b.ev("window.__lab=[];window.__last=[];{const _p=startMatch;startMatch=function(){const m=_p.apply(this,arguments);setTimeout(()=>{},0);return m}}");
  b.ev("{const _k=seasonApply;seasonApply=function(T,S,M){const ev=T.cal[T.step];const isC=ev&&ev.type!=='liga'&&T.ko&&T.ko[ev.type];if(isC)window.__lab.push(M.label+' | '+M.gf+'x'+M.ga+' home='+M.home);if(isC&&(M.leg||M.ko1)){try{const C=cvNew(S,M);window.__cv=(window.__cv||[]);window.__cv.push([M.leg||'k',M.gf,M.ga,M.agg?M.agg.join('-'):'',M.win,C&&C.qs[0]?C.qs[0].id+': '+cvF(cvQ(C.qs[0].id).q[C.qs[0].qi],cvCtx(S,M)):'?'])}catch(e){window.__cv=(window.__cv||[]);window.__cv.push(['erro',String(e)])}}const r=_k.apply(this,arguments);if(isC)window.__last.push((T.last||[]).join(' / '));return r}}");
  /* roteiro de placares: cada confronto de ida e volta testa um caso (perde a ida e vira, empata no agregado, perde a volta e passa) */
  b.ev(`window.__k=0;window.__fx=[];{const _f=finish;finish=function(S,M){if(S&&S.car&&!M.league){const ev=S.season.cal[S.season.step];if(ev&&ev.type!=='liga'){
    const sc=[[0,1,2,0],[1,0,0,1],[2,0,0,1]][Math.floor(window.__k/2)%3];
    if(ev.leg===1){M.gf=sc[0];M.ga=sc[1]}else if(ev.leg===2){M.gf=sc[2];M.ga=sc[3]}else{M.gf=Math.max(M.gf,M.ga+1)}
    if(ev.leg)window.__k++;}}
   const r=_f.apply(this,arguments);try{if(S&&S.car&&M.leg)window.__fx.push({leg:M.leg,gf:M.gf,ga:M.ga,agg:M.agg||null,win:M.win,pens:M.pens||'',pend:!!M.pensPending,res:resTxt(),notaD:0})}catch(e){}return r}}`);
  let n = 0;
  for (let i = 0; i < 16 && !b.errors.length && b.ev("(CS||S)&&(CS||S).car?(CS||S).car.year:9") <= 2; i++) n += L.play(b, 10, {});
  const lab = b.ev("window.__lab"), last = b.ev("window.__last");
  const nac = lab.filter(x => /Copa (Nacional|Brasileira de Clubes)/.test(x));
  const ida = nac.filter(x => /, ida/.test(x)).length, volta = nac.filter(x => /, volta/.test(x)).length;
  const casa = nac.filter(x => /home=true/.test(x)).length, fora = nac.filter(x => /home=false/.test(x)).length, neutro = nac.filter(x => /campo neutro/.test(x)).length;
  b.note = `${n} partidas; Copa Nacional: ${nac.length} jogos, ${ida} idas, ${volta} voltas, ${casa} em casa, ${fora} fora, ${neutro} neutro`;
  if (!nac.length) b.fail("copa", "nenhum jogo de Copa Nacional");
  if (ida !== volta) b.fail("ida e volta", `idas ${ida} x voltas ${volta}`);
  if (!ida) b.fail("ida e volta", "nenhuma ida");
  if (!casa || !fora) b.fail("mando", `casa ${casa}, fora ${fora}`);
  if (!last.some(x => /agregado/.test(x))) b.fail("agregado", "nenhuma linha com agregado: " + last.slice(0, 6).join(" || "));
  if (nac.some(x => /, final/.test(x) && !/, (ida|volta)/.test(x))) b.fail("final", "final da Copa Nacional sem ida e volta: " + nac.filter(x => /, final/.test(x) && !/campo neutro/.test(x)).join(" ; "));
  const gap = b.ev("(()=>{const T=(CS||S).season;if(!T||!T.cal)return 'sem';const bad=[];T.cal.forEach((e,i)=>{if(e.leg===1){let k=i+1,lg=0;while(k<T.cal.length&&!(T.cal[k].type===e.type&&T.cal[k].stage===e.stage&&T.cal[k].leg===2)){if(T.cal[k].type==='liga')lg++;k++}if(k>=T.cal.length)bad.push(e.type+e.stage+' sem volta');else if(!lg&&e.type!=='est'&&i<T.cal.length-3)bad.push(e.type+e.stage+' colada')}});return bad.join(', ')})()");
  if (gap && gap !== "sem") b.fail("calendário", "ida e volta: " + gap);
  const cv = b.ev("window.__cv||[]");
  if (process.env.SHOW) console.log(cv.map(x => x.join(" | ")).join("\n"));
  if (!cv.length) b.fail("coletiva", "nenhuma coletiva de ida/volta medida");
  if (cv.some(x => x[0] === "erro")) b.fail("coletiva", "erro: " + cv.find(x => x[0] === "erro")[1]);
  if (cv.some(x => x[0] === 1 && !/^i_/.test(x[5]))) b.fail("coletiva", "ida sem pergunta de ida: " + cv.find(x => x[0] === 1 && !/^i_/.test(x[5])).join(" | "));
  if (cv.some(x => x[0] === 2 && x[4] != null && !/^(v_|x_tit|x_vice)/.test(x[5]))) b.fail("coletiva", "volta sem pergunta de confronto: " + cv.find(x => x[0] === 2 && !/^(v_|x_tit|x_vice)/.test(x[5])).join(" | "));
  if (cv.some(x => x[0] === 'k' && !/^(k_|q_class|q_big|o_cl|x_tit|x_vice)/.test(x[5]))) b.fail("coletiva", "jogo único de copa sem pergunta de mata-mata: " + cv.find(x => x[0] === 'k' && !/^(k_|q_class|q_big|o_cl|x_tit|x_vice)/.test(x[5])).join(" | "));
  if (cv.some(x => /três pontos/i.test(x[5]))) b.fail("coletiva", "vocabulário de liga em copa");
  const fx = b.ev("window.__fx");
  const lostIdaWon = fx.some((x, i) => x.leg === 2 && x.agg && x.gf > x.ga && fx[i - 1] && fx[i - 1].gf < fx[i - 1].ga && x.win === true);
  const aggTie = fx.filter(x => x.leg === 2 && x.agg && x.agg[0] === x.agg[1]);
  const lostVoltaPassed = fx.some(x => x.leg === 2 && x.agg && x.gf < x.ga && x.agg[0] > x.agg[1] && x.win === true);
  b.note += `; casos: virou depois de perder a ida ${lostIdaWon}, agregado empatado ${aggTie.length}, perdeu a volta e passou ${lostVoltaPassed}`;
  if (fx.some(x => x.leg === 1 && /Empate/.test(x.res) && x.gf !== x.ga)) b.fail("ida", "resultado da ida aparece como empate");
  if (fx.some(x => x.leg === 1 && x.gf < x.ga && !/Derrota na ida/.test(x.res))) b.fail("ida", "derrota na ida com texto errado: " + JSON.stringify(fx.find(x => x.leg === 1 && x.gf < x.ga)));
  if (!lostIdaWon) b.fail("agregado", "não testou perder a ida e virar");
  if (!lostVoltaPassed) b.fail("agregado", "não testou perder a volta e passar");
  if (!aggTie.length) b.fail("agregado", "não testou agregado empatado");
  if (aggTie.some(x => !x.pens && !x.pend)) b.fail("pênaltis", "agregado empatado sem pênaltis");
  if (fx.some(x => x.leg === 2 && x.agg && x.win != null && !/agregado/.test(x.res))) b.fail("texto", "resultado da volta sem agregado");
  if (process.env.SHOW) console.log(lab.join("\n") + "\n---\n" + last.join("\n"));
  return b;
};
