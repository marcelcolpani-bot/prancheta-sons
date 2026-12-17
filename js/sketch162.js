/* sketch 162 (14/dez): coletiva no tom do jogo (Instinct: "perguntas desconectadas da partida").
   Amostra de 4 jogos: a polêmica de arbitragem dominava e escalava sem motivo ("Vai processar alguém?", "Teve armação?",
   "Esse juiz é torcedor deles?") até depois de vitória por 1 a 0.
   - Vitória: polêmica de arbitragem só às vezes, e só com perguntas leves.
   - Empate e derrota: some o exagero (processo, armação, juiz torcedor, escândalo); fica a pergunta sobre o lance.
   - Prefixos que brigavam com a pergunta ("Uma curiosidade:" antes de pergunta séria, "Polêmica no ar: Escândalo!") saem. */
const PRHARD=/processar|ofício|armação|torcedor d[oa]|Escândalo|maior erro de arbitragem|Roubado|revoltad|perdeu a cabeça|decidiu o jogo/i;
const PRSOFT_W=["O lance polêmico mudou alguma coisa no seu planejamento?","Como você viu a arbitragem hoje?","O time conseguiu manter a cabeça no lugar depois daquele lance?","A vitória fica maior pelo que aconteceu no lance polêmico?"];
const PRSOFT_L=["Como você viu o lance que gerou a reclamação?","A arbitragem pesou no resultado?","O que você disse pro time depois daquele lance?","Dá pra separar o lance polêmico do que o time fez em campo?"];
{const _pm=prMake;prMake=function(S,M,pre){let P=_pm.apply(this,arguments);try{if(!P||pre||!M)return P;
  if(P.k==="pol"){const w=M.gf>M.ga,big=Math.abs(M.gf-M.ga)>=2;if((w&&Math.random()<0.5)||(big&&Math.random()<0.65)){for(let t=0;t<3;t++){const P2=_pm.apply(this,arguments);if(P2&&P2.k!=="pol"){P=P2;break}}}
    if(P.k==="pol"&&typeof P.q==="string"&&(PRHARD.test(P.q)||w&&/VAR|federação|reclamar|armação|juiz/i.test(P.q))){const L=w?PRSOFT_W:PRSOFT_L;P.q=L[Math.floor(Math.random()*L.length)]}}
  if(typeof P.q==="string"){P.q=P.q.replace(/^Polêmica no ar:\s*Escândalo!\s*/,"").replace(/^(Uma curiosidade|Polêmica no ar):\s*(?=.*(juiz|arbitragem|polêmic|lance|VAR))/i,"").replace(/^Atenção, torcedor!\s*/,"");P.q=P.q.charAt(0).toUpperCase()+P.q.slice(1)}}catch(e){logE(e)}return P}}
