/* sketch 191: coletiva, acabamento (revisão 8,5/10): base menos frequente e casada com as respostas, banco cobra por
   escolha do técnico, uma pergunta de contexto de temporada por coletiva, manchete de promessa sobre a base. */
(function(){
 if(typeof CVQ==="undefined")return;
 const Q=id=>CVQ.find(q=>q.id===id);
 const addX=(id,M)=>{const q=Q(id);if(!q)return;Object.keys(M).forEach(k=>{const a=q.A.find(x=>x.m===k);if(a)M[k].forEach(s=>{if(!a.x.includes(s))a.x.push(s)})})};
 const qb=Q("q_base");if(qb){qb.w=c=>c.youngN>=2&&!c.young&&c.res!=="w"&&c.nw>=2?3:0;qb.q=["A torcida pede mais garotos da base. Eles vão ter espaço?","Os meninos da base vão ter mais chance daqui pra frente?","Com o time sem vencer, não é hora de dar espaço pra base?"]}
 addX("q_base",{prometer:["Vão ter. Tem garoto pronto e ele vai entrar.","Vão. A base é o futuro e o presente desse clube.","Pode esperar novidade. Tem menino batendo na porta."],
  proteger:["Vão, mas sem jogar o menino no fogo num momento desses.","Com cuidado. Estrear garoto em crise pode queimar um talento.","No jogo certo. Eu protejo quem está chegando."],
  explicar:["Quem estiver melhor joga, tenha 19 ou 33 anos.","Eles estão sendo observados todo dia. A hora vai chegar pelo treino.","Não é idade, é momento. Quando estiverem prontos, jogam."]});
 const fb=Q("f_banco");if(fb)fb.A.forEach(a=>{if(a.m==="cobrar")a.fair=1});
 const CTXF=["q_base","q_rod","f_meta","q_titulo","q_vaga","q_acabou","q_ref","q_sonho","q_lider"];
 const _pick=cvPickQ;cvPickQ=function(c,s,used,C){if(CTXF.some(x=>used.includes(x)))used=used.concat(CTXF);return _pick.call(this,c,s,used,C)};
 const _head=cvHead;cvHead=function(S,M,C){let h=_head.apply(this,arguments);try{if(/faz promessa/.test(h)){const p=C.log.find(x=>x.m==="prometer");if(p&&p.qid==="q_base")h=h.replace(/faz promessa, e a torcida vai cobrar/,"promete espaço para a base")}}catch(e){}return h};
})();
