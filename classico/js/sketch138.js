/* sketch 138 (08/dez): média de gols mais baixa (Marcel: "tá saindo muito gol").
   Medido em 300 jogos: 2,87 gols por jogo no seu time e cerca de 2,8 nos jogos dos outros. Alvo: perto de 2,4, como no futebol brasileiro.
   Seu jogo: cada finalização converte 23% menos (pênalti fica igual). Jogos dos outros: média de gol multiplicada por GL (temporada.js). */
const GSH=0.77;
{const _vs=vShot;vShot=function(p,r,m){const v=_vs.apply(this,arguments);return r==="penalti"?v:v*GSH}}
