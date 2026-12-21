# Servidor do Campeonato online (Elástico FC)

O que está aqui é o lado do servidor, pronto pra ligar num projeto Firebase. O jogo no celular já segue as mesmas regras com bots.

## Peças
- `../js/ol-regras.js`: as regras (calendário de 28 dias, janelas, prazos, travas, atividade, remontagem, copas, livres). O mesmo arquivo roda no celular e no servidor.
- `../js/ol-api.js`: a tomada do celular. Hoje `OLAPI.mode = "local"`. Ligar: `OLAPI.mode = "servidor"` e `OLAPI.conn = { enviar, pedir }` chamando as functions abaixo.
- `functions/index.js`: as functions.
  - `visto`: abriu o app (ativo, afastado, congelado).
  - `enviarProposta`: valida as travas e reserva o dinheiro.
  - `responderProposta`: aceitar, recusar ou contrapropor (uma de cada lado, 12h por vez).
  - `relogio` (a cada 5 min): vence as propostas e joga as partidas que chegaram na hora.
  - `remontagem` (dia 28, 23h50): sobe e desce, remonta as ligas com 14 humanos, cria bots, monta o calendário, gera os livres e envelhece os elencos.
- `functions/motor.js`: carrega o jogo inteiro no servidor (o mesmo jeito dos testes automáticos) pra usar o mesmo motor.
- `firestore.rules`: o celular só lê; quem escreve é o servidor.
- `functions/teste.js`: simula um país com 300 técnicos por 6 meses e confere as regras (`node functions/teste.js`).

## Pra ligar (no dia)
1. Criar o projeto Firebase (plano Blaze, por causa das functions agendadas) e ativar Auth e Firestore.
2. `firebase deploy` dentro de `server/` (o predeploy copia o jogo e as regras).
3. No celular: login (`kz-nuvem.js` já tem conta), `OLAPI.mode = "servidor"` e trocar as funções locais de liga, propostas e livres pelas chamadas.
4. Partida no servidor com o motor completo: montar o time a partir do save do clube (`clubes/{id}.save`) e chamar `startMatch`/`stepTick` como `olPlayOne` faz. Hoje `motor.partida` usa o modelo de força dos jogos entre bots.
