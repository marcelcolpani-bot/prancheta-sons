/* sketch 135 (08/dez): coletiva com lógica e frases que fazem sentido (Marcel: "ganhei, tive mais chances, e me cobraram?").
   O problema: o fecho "mas o resultado foi justo" morava no grupo "o adversário mereceu". Depois de uma vitória o jogo
   lia como "eles mereceram", conferia com as chances (5 x 1 pra você) e te acusava de mentir.
   1) Cada fecho só aparece no resultado em que faz sentido (vitória, empate, derrota), e só quando o lance existiu.
   2) Fecho novo "justo": "a vitória foi justa" / "o empate foi justo", conferido do seu lado.
   3) Réplica diz o que você afirmou e qual número desmente ("Você disse que..., mas foram 5 chances suas contra 1").
   4) Reação coerente: "desculpa" só quando o fecho é desculpa; senão "os números não batem".
   5) Colagem: sem dois "mas" na mesma frase; abertura não entra antes de resposta direta ("Entendo.", "Não.", "Pesou...").
   6) Topo das respostas: confirmações explicam o número em português. */

/* ---------- resultado do jogo pra coletiva ---------- */
function res135(M,P){if(!M||(P&&P.pre))return "";if(M.win===true)return "w";if(M.win===false)return "l";return M.gf>M.ga?"w":M.gf<M.ga?"l":"d"}
const n135=v=>(Math.round(v*10)/10).toFixed(1).replace(".",",");
const chc135=F=>(F.bigU===0?"nenhuma chance clara sua":F.bigU===1?"1 chance clara sua":F.bigU+" chances claras suas")+" contra "+(F.bigT===0?"nenhuma":F.bigT)+" deles";

/* ---------- 1. onde cada fecho faz sentido ---------- */
const RSOK135={bem:"ld",merec:"ld",justo:"wd",juiz:"ld",pont:"wld",defe:"wld",part:"wld",torc:"ld",prox:"ld",naop:"wd",evol:"wld",unid:"wld",apre:"wld",venc:"w"};
function rsOk135(P,M,r){const ok=RSOK135[r];if(!ok||P.pre)return true;const rs=res135(M,P);if(!rs)return true;if(!ok.includes(rs))return false;
  if(r==="defe"&&!(M.ga>=1))return false;if(r==="juiz"&&!M.pol&&!(((M.stats||{}).rU||0)>0))return false;return true}

/* ---------- 2. fecho "justo" e verificações em português ---------- */
PRR.justo={p:[-1,0,1],x:["e o resultado foi justo","e a gente mereceu","e ninguém pode dizer que foi sorte","e o placar foi justo","e o resultado foi merecido"],t:F=>F.gf>F.ga||F.win?(F.xgf>=F.xga-0.3||F.bigU>F.bigT):Math.abs(F.xgf-F.xga)<0.8&&Math.abs(F.bigU-F.bigT)<=2,
  ok:{cr:2,g:0.1},no:{cr:-4},why:F=>"foram "+chc135(F)+", e gols esperados "+n135(F.xgf)+" x "+n135(F.xga)};
PRR.bem.why=F=>"a posse foi de "+Math.round(F.pos)+"% e foram "+chc135(F);
PRR.merec.t=F=>F.xga>=F.xgf+0.4||F.bigT>F.bigU;PRR.merec.why=F=>"foram "+chc135(F);
PRR.juiz.why=F=>F.pol?"teve lance polêmico":F.red?"teve expulsão":"não teve lance polêmico nem expulsão";
PRR.pont.why=F=>"vocês criaram chances pra "+n135(F.xgf)+" gols e fizeram "+F.gf;
PRR.defe.why=F=>"a nota média da defesa foi "+n135(F.nDef);
PRR.evol.why=F=>"a nota média do time foi "+n135(F.nAll);
PRR.unid.why=F=>"a moral do grupo está "+(F.mor>=0?"boa":"baixa");
PRR.venc.why=F=>"o placar foi "+F.gf+" a "+F.ga;

/* o que você afirmou, pra réplica do jornalista */
const CL135={bem:"o time jogou bem",merec:"o adversário foi melhor",juiz:"a arbitragem pesou",pont:"faltou pontaria",defe:"a defesa vacilou",
  evol:"o time está evoluindo",unid:"o grupo está unido",venc:"o resultado foi de vocês"};
const clTxt135=(P,M)=>P.r==="justo"?(res135(M,P)==="d"?"o empate foi justo":"a vitória foi justa"):CL135[P.r]||"isso";

/* fechos reescritos. c: w vitória, l derrota, d empate (qualquer um deles); p teve lance polêmico, r expulsão (precisa ter); * sempre */
PRFX18.bem=[["ld","mas o time jogou bem"],["ld","mas a gente jogou melhor do que o placar mostra"],["ld","mas o desempenho foi bom"],["l","mas o desempenho não merecia essa derrota"],["d","mas a gente fez o suficiente pra vencer"],["lp","mas a gente jogou bem, e {polc} mudou tudo"],["dp","mas a gente jogou bem, e {polc} tirou a vitória"]];
PRFX18.merec=[["l","mas temos que reconhecer que eles foram melhores"],["l","mas o {op} mereceu"],["l","mas o {op} foi melhor e mereceu"],["d","mas o {op} jogou melhor e o empate saiu barato"],["d","mas o {op} foi melhor hoje"]];
PRFX18.justo=[["w","e a vitória foi justa"],["w","e a gente mereceu ganhar"],["w","e ninguém pode dizer que foi sorte"],["d","e o empate foi justo"],["d","e o empate ficou de bom tamanho"]];
PRFX18.juiz=[["ld","mas a arbitragem pesou"],["ld","mas teve lance que mudou a partida"],["lp","mas {polc} pesou demais"],["dp","mas {polc} tirou a vitória da gente"],["lp","mas, se não fosse {polc}, o jogo era outro"],["lr","mas a expulsão mudou tudo"],["dr","mas a expulsão mudou o jogo"]];
PRFX18.pont=[["ld","mas faltou pontaria"],["ld","mas a gente criou e não converteu"],["ld","mas desperdiçamos chances"],["w","mas dava pra ter feito mais gols"],["w","mas dava pra ter matado o jogo antes"],["l","mas a bola não quis entrar"]];
PRFX18.defe=[["wld","mas a defesa vacilou"],["wld","mas atrás a gente precisa melhorar"],["ld","mas a defesa ainda preocupa"],["w","mas não dá pra tomar {ga} gol(s) assim"]];
PRFX18.torc=[["ld","mas a torcida tem razão de cobrar"],["ld","mas entendo a revolta da torcida"],["l","mas o torcedor merecia mais"],["l","mas a torcida tem todo o direito de estar chateada"]];
PRFX18.prox=[["ld","mas a resposta vem no próximo jogo"],["ld","mas no próximo jogo vocês vão ver outro time"],["ld","mas isso muda já na próxima"]];
PRFX18.naop=[["*","mas não prometo nada"],["w","mas é cedo pra falar em título"],["w","mas ninguém ganhou nada ainda"],["w","mas ninguém aqui vai se achar por causa de um jogo"],["d","mas ainda tem muito campeonato"]];
PRFX18.venc=[["w","e o que importa é que ganhamos"],["w","e o resultado veio"],["w","e os três pontos ficaram aqui"],["wp","e, mesmo com {polc}, o resultado foi nosso"],["wr","e, mesmo com a expulsão, a vitória ficou aqui"]];

/* escolhe um fecho que case com o jogo; se nenhum casa, não oferece */
function fxOk135(c,cx){if(c==="*")return true;const rs=cx.w?"w":cx.l?"l":cx.d?"d":"",R=c.replace(/[pr]/g,""),X=c.replace(/[wld]/g,"");
  if(R&&rs&&!R.includes(rs))return false;if(X.includes("p")&&!cx.p)return false;if(X.includes("r")&&!cx.r)return false;return true}
prFxPick18=function(P,r){const L=PRFX18[r];if(!L)return null;P.fx18=P.fx18||{};const cx=P.cx||{};
  if(P.fx18[r]!=null&&L[P.fx18[r]]&&fxOk135(L[P.fx18[r]][0],cx))return L[P.fx18[r]][1];
  const ok=L.map((x,i)=>i).filter(i=>fxOk135(L[i][0],cx));if(!ok.length)return null;
  const sp=ok.filter(i=>/[pr]/.test(L[i][0])),pool=sp.length&&Math.random()<0.6?sp:ok;P.fx18[r]=pool[Math.floor(Math.random()*pool.length)];return L[P.fx18[r]][1]};

/* a lista de fechos da pergunta passa pelo filtro de resultado; vitória e empate ganham o "justo" */
{const _pm=prMake;prMake=function(S,M,pre){const P=_pm.apply(this,arguments);if(!P)return P;
  try{if(!P.pre){const rs=res135(M,P);if(P.cx){P.cx.w=rs==="w";P.cx.l=rs==="l";P.cx.d=rs==="d"}let L=(P.rs||[]).slice();if((rs==="w"||rs==="d")&&!L.includes("justo")&&L.some(r=>["merec","venc","bem","evol","unid"].includes(r)))L.splice(1,0,"justo");
    P.rs=L.filter(r=>rsOk135(P,M,r))}}catch(e){logE(e)}return P}}

/* ---------- 5. colagem ---------- */
const DIR135=/^(Sim|Não|Entendo|Pode ser|Vale|Foi|Pesou|Claro|Talvez|Tem razão|Concordo|Errei|Mentira|Nunca|Jamais|Óbvio|Com certeza|Acredito|Prometo|Respeito|Ninguém)\b/;
{const _rr=prRoll18;prRoll18=function(S,P,t){const o=_rr.apply(this,arguments);try{if(o&&o.ab>=0){const L=prPool18(P,t),m=((L||[])[o.mi]||"").replace(/^@\w+\s+/,"");if(DIR135.test(m)||(/\bmas\b/i.test(PRAB18[t][o.ab]||"")&&/\bmas\b/i.test(m)))o.ab=-1}}catch(e){}return o}}
prSay18=function(S,P){if(!P.t)return "";P.o18=P.o18||{};if(!P.o18[P.t]){const o=prRoll18(S,P,P.t);if(!o)return null;P.o18[P.t]=o}
  let t=prBody18(P,P.t);if(t==null)return null;
  if(P.r&&prRsOk(P,P.r)){const f=prFxPick18(P,P.r);if(f){let ff=prFill18(P,f).replace(/gol\(s\)/,(P.jj&&P.jj.ga)===1?"gol":"gols");
    const own=/(^|[^a-zà-ú])mas([^a-zà-ú]|$)/i.test(t);
    if(/[?!]$/.test(t)||(own&&/^mas\b/.test(ff))){if(/^mas\b/.test(ff))ff=ff.replace(/^mas,?\s*/,m=>m.includes(",")?"E, ":"E ");t=t.replace(/\.?$/,/[?!]$/.test(t)?"":".")+" "+ff.charAt(0).toUpperCase()+ff.slice(1)+"."}
    else t=t.replace(/\.$/,"")+", "+ff+"."}}
  return t};

/* ---------- 3 e 4. réplica e reação ---------- */
const DESC135=["bem","juiz","prox","pont"];
{const _pg=prGo;prGo=function(S,M,P){if(!P||P.done||!P.t)return _pg.apply(this,arguments);
  const men0=PRFU.men,no0=PRREP.no,cl=clTxt135(P,M);
  try{PRFU.men=[(j,w)=>"Você disse que "+cl+". Mas "+w+". Dá pra sustentar isso?",(j,w)=>"Professor, você falou que "+cl+", só que "+w+". Viu o mesmo jogo que a gente?",(j,w)=>"Com todo o respeito: "+cl+"? Os números dizem outra coisa, "+w+"."];
    PRREP.no=DESC135.includes(P.r)?["Ninguém comprou a desculpa.","Soou como desculpa.","A imprensa não engoliu."]:["Os números não batem com o que você disse.","A imprensa foi conferir os números, e não bateu.","Os números desmentiram a fala."]}catch(e){}
  try{return _pg.apply(this,arguments)}finally{PRFU.men=men0;PRREP.no=no0}}}

/* ---------- 7. perguntas que pressupõem um resultado só saem nele ---------- */
const QRES135={"exp:0:0":"ld","exp:0:2":"ld","exp:2:1":"ld","pol:0:2":"ld","pol:0:7":"ld","pol:2:0":"ld","pol:2:1":"ld",
  "clas:1:7":"w","clas:2:0":"w","clas:2:1":"w","clas:2:3":"w","clas:2:5":"w","clas:2:9":"w"};
{const _pq=prPickQ;prPickQ=function(S,k){let x=_pq.apply(this,arguments);try{const rs=typeof M!=="undefined"&&M&&!M.done?"":(typeof M!=="undefined"&&M?res135(M):"");
  if(rs)for(let i=0;i<12;i++){const id=k+":"+x[0]+":"+x[1],ok=QRES135[id];if(!ok||ok.includes(rs))break;x=_pq.apply(this,arguments)}}catch(e){}return x}}

/* ---------- 8. pergunta na voz do jornalista e nomes com maiúscula ---------- */
const jorn135=t=>String(t||"").replace(/a nosso favor/g,"a favor de vocês").replace(/um gol nosso/g,"um gol de vocês").replace(/o contra-ataque nosso/g,"o contra-ataque de vocês").replace(/\bnosso\b/g,"de vocês");
{const _pm=prMake;prMake=function(S,M,pre){const P=_pm.apply(this,arguments);if(!P)return P;
  try{if(M&&M.pol&&M.pol.t)P.q=P.q.split(M.pol.t).join(jorn135(M.pol.t));
    const nm=[P.jj&&P.jj.pn,P.jj&&P.jj.op,S.car&&S.car.me].filter(Boolean);
    nm.forEach(n=>{const f=String(n).split(" ")[0];if(f&&f[0]!==f[0].toLowerCase())P.q=P.q.replace(new RegExp("(, |: )"+f.charAt(0).toLowerCase()+f.slice(1)+"\\b"),"$1"+f)})}catch(e){logE(e)}return P}}

/* ---------- 9. manchete da reação bate com o efeito; réplica de quem desconversou ---------- */
PRFU.desc=[()=>"Fugiu da pergunta! O torcedor merece uma resposta.",()=>"Isso não responde, professor. Fugiu da pergunta?",()=>"A pergunta foi direta, professor. Fugiu por quê?"];
const OKH135=PRREP.ok.slice(),MIX135=["A fala dividiu opiniões.","Repercussão morna.","Teve quem gostou, mas pegou mal lá dentro."];
{const _pg=prGo;prGo=function(S,M,P){const r=_pg.apply(this,arguments);try{if(P&&P.res){const i=P.res.lastIndexOf('Você: "');if(i>=0){let seg=P.res.slice(i);
  if(/Credibilidade -/.test(seg)||/injusta|não gostou|soou vazio|não pegou bem/.test(seg))OKH135.forEach(h=>{if(seg.includes(h))seg=seg.replace(h,MIX135[Math.floor(Math.random()*MIX135.length)])});
  P.res=P.res.slice(0,i)+seg}}}catch(e){logE(e)}return P&&P.res!=null&&typeof r==="string"?(r===""?r:P.res):r}}
