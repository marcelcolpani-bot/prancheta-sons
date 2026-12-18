/* sketch 189: coletiva, rodada 7 (revisão 8,2/10). Réplica de defesa fala de defesa, manchete de culpa pelo resultado,
   abertura de jogo grande sempre diz que é jogo grande, resposta do artilheiro substituído é valorizar, promessa leve
   depois de vitória não é punida, meta sem "faltando o que falta" cedo, mais variedade nos blocos finais. */
(function(){
 if(typeof CVQ==="undefined")return;
 const Q=id=>CVQ.find(q=>q.id===id);
 const addX=(id,M)=>{const q=Q(id);if(!q)return;Object.keys(M).forEach(k=>{const a=q.A.find(x=>x.m===k);if(a)M[k].forEach(s=>{if(!a.x.includes(s))a.x.push(s)})})};
 /* tema da última afirmação conferida */
 let topic="";
 const _eff=cvEff;cvEff=function(S,M,Qx,k,dry){const o=prCred(S),b0=o.cred;const r=_eff.apply(this,arguments);try{const A=cvAns(Qx,k),c=cvCtxQ(S,M,Qx);
   if(A&&A.chk&&r.lie)topic=Qx.id;
   if(A&&A.m==="prometer"&&r.chips.some(x=>/Pouca gente acredita/.test(x))){
     const light=c.res==="w"||["q_tor","q_vaga","f_vaia","q_press","f_prox"].includes(Qx.id)||(Qx.id==="q_z4"&&c.pos>c.n-6);
     if(light){r.chips=r.chips.map(x=>/Pouca gente acredita/.test(x)?"Fica anotado":x).filter((x,i,a)=>a.indexOf(x)===i);r.out=r.out.map(x=>x==="pouca gente acreditou"?"a promessa ficou anotada":x);if(!dry){o.cred=Math.min(100,o.cred+3)}r.cr=(r.cr||0)+3}}
 }catch(e){}return r};
 const _f=cvF;cvF=function(s,c){s=String(s);if(/\{rec\}/.test(s)&&topic==="f_piece"){s=s.replace(/\{rec\}/g,c&&c.ga>=2?["Tem razão. "+c.ga+" gols não é detalhe. A defesa precisa melhorar.","Reconheço. Falhamos atrás, e isso eu vou corrigir."][(c.gf+c.ga)%2]:"Reconheço. A defesa não foi tão bem quanto eu disse.")}return _f(s,c)};
 /* abertura de jogo grande nomeia o jogo grande */
 const ocd=Q("o_cl_d");if(ocd)ocd.q=["Empate no jogo grande. Fica um gosto de quê?","Empate com {o_op} num jogo desse tamanho. Satisfeito?","{pl} contra {o_op} no jogo grande. Como você sai dele?"];
 const ocw=Q("o_cl_w");if(ocw)ocw.q=ocw.q.map(s=>s==="O que essa vitória sobre {o_op} significa?"?"O que significa vencer {o_op} num jogo desses?":s);
 /* artilheiro substituído: valorizar */
 const fs=Q("f_sub");if(fs)fs.A.forEach(a=>{if(a.sc){a.m="valorizar";a.x=["Fez o gol e já tinha cumprido o papel dele. Merece o descanso.","Fez o dele. Tirei pra preservar quem decidiu o jogo."]}});
 /* meta sem "faltando o que falta" cedo */
 const fm=Q("f_meta");if(fm)fm.q=["A meta da diretoria é terminar em {goal}º, e hoje vocês estão em {pos}º. Ainda dá?","Em {pos}º, a meta de {goal}º lugar ainda é realista?"];
 /* manchete: culpa pelo resultado certo */
 const _head=cvHead;cvHead=function(S,M,C){const h=_head.apply(this,arguments);try{if(/assume a culpa pela derrota/.test(h)){if(M.gf>M.ga)return h.replace("assume a culpa pela derrota","assume os erros mesmo vencendo");if(M.gf===M.ga)return h.replace("assume a culpa pela derrota","assume a culpa pelo tropeço")}}catch(e){}return h};
 /* variedade nos blocos que fecham a coletiva */
 addX("f_plan",{explicar:["Quando a bola começou a chegar limpa no ataque.","Quando a gente parou de errar na saída de bola.","O momento em que o adversário cansou e a gente acelerou."],valorizar:["A reação depois do susto. O grupo não se abalou.","Quando os mais experientes chamaram o jogo."],desviar:["Prefiro ver o vídeo antes de cravar um momento.","Teve mais de um. Amanhã eu vejo com calma."]});
 addX("q_aval",{valorizar:["O time tem cara. Isso eu já consigo ver.","Tem coisa boa acontecendo. Falta consolidar.","Estou no caminho que imaginei, com ajustes."],assumir:["Os números ainda não refletem o trabalho, e técnico vive de número.","Ainda não entreguei o que prometi. Sei disso."],humor:["Prefiro não me dar nota. Vai que eu me reprovo.","Na minha casa a nota é dez. Aqui vocês decidem."]});
 addX("q_nx",{respeito:["Equipe intensa. Vai ser jogo de muita disputa.","Time que sabe sofrer e sair no contra-ataque. Atenção total."],confianca:["Vamos jogar do nosso jeito, pra vencer.","A gente vai lá impor o nosso jogo."],euforia:["Primeiro recuperar quem jogou. Depois a gente fala disso.","Deixa eu descansar hoje. Amanhã eu respondo melhor."]});
 addX("f_desf",{assumir:["Faltou gente, mas faltou também da nossa parte.","Ausência não explica tudo. A gente errou."],explicar:["Pesa no entrosamento. Mas é o elenco que temos.","Tiveram que jogar meninos sem ritmo. Normal sentir."],cobrar:["Quem entra precisa agarrar a chance. Hoje não agarrou."]});
 addX("f_desf_w",{valorizar:["Que esse grupo é grande de verdade.","Que dá pra confiar em todo mundo do elenco."],explicar:["Que o modelo de jogo está bem assimilado.","Que a preparação foi bem feita na semana."]});
 addX("q_sem",{euforia:["Feliz, e já sabendo que tem jogo duro pela frente.","Contente, mas pé no chão."],valorizar:["Animado. Ganhar assim une o grupo.","Leve e confiante."]});
 addX("q_sem_d",{explicar:["Inconformado. A vitória estava ali.","Chateado, mas consciente."],proteger:["Unido. Ninguém joga ninguém pra fora.","Firme. O grupo sabe que fez coisa boa."]});
})();
