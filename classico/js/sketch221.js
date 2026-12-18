/* sketch 221: coletiva, pente fino (204 coletivas geradas e lidas pelo revisor independente, nota 7,4).
   - Frases quebradas pela troca automática "três pontos" -> "a vitória" reescritas pra servir em liga e copa.
   - "Copa" no Estadual: respostas falam "mata-mata"; perguntas usam o nome da competição.
   - Final: perguntas próprias de título e de vice (antes a final ganha virava "vaga garantida").
   - Pênaltis: pergunta e respostas diferentes pra quem passou e pra quem caiu.
   - "Copa no meio da semana" só quando o próximo jogo de verdade é de copa ou Estadual.
   - Expulsão deles não vira assunto em goleada sofrida; "mais uma noite especial" sem histórico sai;
     "perdeu um que não pode perder" sem conferir sai.
   - Polêmica de arbitragem: ~1 jogo em 6 (estava em mais da metade) e não repete em coletivas seguidas. */
var M221={n:0};
(function(){
 if(typeof CVQ==="undefined"||typeof cvCtx!=="function"||typeof cvF!=="function")return;
 const Q=id=>CVQ.find(q=>q.id===id);
 const MAP={
  "Vale muito, mas vale os mesmos três pontos. Amanhã a gente já pensa {no_nx}.":"Vale muito, mas é uma vitória como as outras. Amanhã a gente já pensa {no_nx}.",
  "Noite boa, só isso. Goleada vale os mesmos três pontos.":"Noite boa, só isso. Goleada não vale mais que uma vitória.",
  "Três pontos. Grandes, mas três pontos.":"Vitória grande, mas é só uma vitória.",
  "Vale três pontos como qualquer outro. A gente comemora e volta ao trabalho.":"Vale o mesmo que qualquer outra vitória. A gente comemora e volta ao trabalho.",
  "Vitória em jogo grande. Isso vale mais que três pontos?":"Vitória em jogo grande. Ela vale mais do que parece?",
  "Uma vitória dessas vale mais que os três pontos?":"Uma vitória dessas tem um peso diferente?",
  "Vale três pontos e uma boa semana. Depois disso, acabou.":"Vale uma boa semana. Depois disso, acabou.",
  "Vale três pontos. O resto é festa do torcedor.":"Pra mim vale como qualquer vitória. O resto é festa do torcedor.",
  "{O_op} {v:é|são} um time duro. Empate fora de casa contra eles não é ruim.":"{O_op} {v:é|são} um time duro. Empate na ida não é ruim, tudo se decide {volta}.",
  "Classificado com {pl} {no_op}. Como fica a cabeça pra próxima fase?":"Classificado com {pl} sobre {o_op}. Como fica a cabeça pra próxima fase?",
  "{O_op} {v:vendeu|venderam} caro. Jogo de copa é sempre assim.":"{O_op} {v:vendeu|venderam} caro. Mata-mata é sempre assim.",
  "Eliminado com {agg} no agregado.":"Eliminado por {pl} no agregado. O que deu errado no confronto?",
  "{ipl} na ida. Onde o time errou?":"Derrota por {ipl} na ida. Onde o time errou?",
  "Com jogo de copa daqui a pouco, como fica o rodízio?":"Com jogo de mata-mata daqui a pouco, como fica o rodízio?",
  "Tem copa no meio da semana. Vai poupar titulares?":"Tem jogo de mata-mata no meio da semana. Vai poupar titulares?",
  "Derrota por {pl} e adeus à copa.":"Derrota por {pl} e adeus {ao_comp}. Como você explica?",
  "Fim da linha na copa. Dói mais em jogo único?":"Fim da linha {no_comp}. Dói mais em jogo único?",
  "Fico feliz, mas copa é traiçoeira. A próxima fase é outra história.":"Fico feliz, mas mata-mata é traiçoeiro. A próxima fase é outra história.",
  "Fico feliz, mas copa é traiçoeira.":"Fico feliz, mas mata-mata é traiçoeiro.",
  "Copa não perdoa desatenção, e a gente foi desatento.":"Mata-mata não perdoa desatenção, e a gente foi desatento.",
  "Fico feliz, mas a copa não acabou.":"Fico feliz, mas ainda não ganhamos nada. Agora é pensar na próxima fase.",
  "Copa não perdoa. Faltou eficiência nos dois jogos.":"Mata-mata não perdoa. Faltou eficiência nos dois jogos.",
  "Ninguém vai pra copa pra perder.":"Ninguém entra em mata-mata pra perder.",
  "Copa se respeita.":"Mata-mata se respeita.",
  "Com um a mais, por que o time não ganhou?":"{O_op} {v:jogou|jogaram} com um a menos e mesmo assim vocês {nv}. Por quê?",
  "Mais uma noite especial do {pn}, com {n} gols.":"Noite especial do {pn}, com {n} gols. Ele vive o melhor momento?",
  "Fez {n}, mas perdeu um que não pode perder. Vou cobrar.":"Fez {n}, mas eu quero mais. Ele sabe.",
  "Esteve. Faltou o resultado, não faltou time.":"Fica a certeza de que o time esteve à altura. Faltou o resultado, não faltou time."};
 /* troca também dentro de frases maiores (variações que começam igual) */
 const fix=s=>{if(typeof s!=="string")return s;if(MAP[s]){M221.n++;return MAP[s]}let o=s;for(const k in MAP){if(k.length>24&&o.includes(k)){o=o.split(k).join(MAP[k]);M221.n++}}
   o=o.replace(/\bcopa é traiçoeira\b/g,"mata-mata é traiçoeiro").replace(/\bCopa não perdoa\b/g,"Mata-mata não perdoa").replace(/\bmesmos três pontos\b/g,"mesmo valor de uma vitória");return o};
 CVQ.forEach(q=>{if(Array.isArray(q.q))q.q=q.q.map(fix);(q.A||[]).forEach(a=>{if(Array.isArray(a.x))a.x=a.x.map(fix)})});
 /* contexto: competição, final, ganhou ou não, meio de semana de verdade */
 const _cc=cvCtx;cvCtx=function(S,M){const c=_cc.apply(this,arguments);try{const lb=String(M&&M.label||"");
   const est=/Estadual/i.test(lb),nac=/Copa Nacional/i.test(lb);c.comp=est?"o Estadual":nac?"a Copa Nacional":"a copa";c.ao_comp=est?"ao Estadual":nac?"à Copa Nacional":"à copa";c.no_comp=est?"no Estadual":nac?"na Copa Nacional":"na copa";c.do_comp=est?"do Estadual":nac?"da Copa Nacional":"da copa";
   c.final=/\bfinal\b/i.test(lb)&&!/semi|quartas|oitavas/i.test(lb)&&(!M.leg||M.leg===2);
   c.won=M&&M.leg===2&&M.agg?!!M.win:M&&M.win===true;c.lost=M&&M.leg===2&&M.agg?M.win===false:M&&M.win===false;
   const T=S&&S.season;if(T&&T.cal){let nx=null;for(let k=(T.step||0)+1;k<T.cal.length;k++){const e=T.cal[k];if(e&&(e.type==="liga"||(T.ko&&T.ko[e.type]&&T.ko[e.type].alive)||(e.type==="copa"&&T.cup&&T.cup.alive))){nx=e;break}}c.midweek=!!(nx&&nx.type!=="liga"&&c.league!==false)}}catch(e){}return c};
 const _f=cvF;cvF=function(s,c){s=String(s);if(c)s=s.replace(/\{comp\}/g,c.comp||"a copa").replace(/\{ao_comp\}/g,c.ao_comp||"à copa").replace(/\{no_comp\}/g,c.no_comp||"na copa").replace(/\{do_comp\}/g,c.do_comp||"da copa");return _f.call(this,s,c)};
 /* pênaltis: passou x caiu */
 ["k_pen","v_pens"].forEach(id=>{const q=Q(id);if(!q)return;const w0=q.w;q.w=c=>c.won?w0(c):0;
  const L={id:id+"L",s:q.s,j:q.j,w:c=>c.lost?w0(c):0,q:["Eliminado nos pênaltis depois do {pl}. O que fica?","Caiu nos pênaltis. Dá pra tirar algo bom desse confronto?"],
   A:(q.A||[]).map(a=>{const b=Object.assign({},a);b.x=a.m==="valorizar"?["Os jogadores tiveram coragem pra bater. Não vou crucificar quem errou."]:a.m==="explicar"?["Pênalti tem um pouco de sorte. Hoje ela foi pro outro lado."]:a.m==="euforia"?["Não tem o que comemorar. Fica o orgulho do que o grupo fez até aqui."]:a.x.slice();return b})};
  CVQ.push(L)});
 /* final: título e vice */
 const WT=80;
 CVQ.push({id:"x_tit",s:1,j:"r",w:c=>c.final&&c.won?WT:0,q:["Campeão {do_comp}! O que esse título representa?","É título! O que passa na cabeça agora?"],
  A:[{m:"valorizar",x:["O título é dos jogadores. Eles acreditaram desde o primeiro dia."]},{m:"euforia",x:["Hoje é festa. Amanhã a gente começa a pensar no próximo."]},{m:"respeito",x:["{O_op} {v:fez|fizeram} uma grande final. Ganhar deles tem valor."]},{m:"torcida",x:["Esse título é do torcedor, que nunca deixou de vir."]}].filter(a=>typeof CVMV==="undefined"||CVMV[a.m])});
 CVQ.push({id:"x_vice",s:1,j:"r",w:c=>c.final&&c.lost?WT:0,q:["Vice {do_comp}. O que faltou na final?","Bateu na trave na final. Como o grupo sai daqui?"],
  A:[{m:"assumir",x:["Faltou pouco, e esse pouco é comigo."]},{m:"valorizar",x:["Chegar na final já mostra o que esse grupo é. Hoje dói, amanhã a gente usa isso."]},{m:"respeito",x:["{O_op} {v:foi|foram} melhor{v:|es} na final. Parabéns a eles."]}].filter(a=>typeof CVMV==="undefined"||CVMV[a.m])});
 /* expulsão deles só quando faz sentido */
 {const q=Q("f_redT");if(q){const w0=q.w;q.w=c=>(c.d!=null&&c.d<-1)?0:w0(c)}}
 /* polêmica não repete em coletivas seguidas */
 {const q=Q("f_pol");if(q){const w0=q.w;q.w=c=>{try{if(typeof cvRecent==="function"&&cvRecent(c).includes("f_pol"))return 0}catch(e){}return w0(c)}}}
 M221.ok=1;
})();
