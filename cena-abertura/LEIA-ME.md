# Cena de abertura (não faz parte do jogo)

Nenhum arquivo do jogo carrega esta pasta. Serve pra gravar vídeo e como fundo dos motions.

- **Trocar o nome:** edite só `logo-config.js` (texto) ou ponha um PNG ou SVG transparente na pasta e escreva o nome dele em `arquivo`. Depois grave de novo.
- **Ver no navegador:** suba um servidor na raiz do jogo (`python3 -m http.server 8123`) e abra `/cena-abertura/`. Opções no endereço: `?logo=0` sem nome, `?modo=fundo` com os refletores já acesos, `?w=1920&h=1080` tamanho.
- **Gravar:** `python3 gravar.py v abertura pasta` ou `h` pra horizontal. Sai com e sem nome, 60 fps. `fundo` grava 9 s pra virar loop de 8 s.
- **Trilha:** `python3 som.py som.wav`. Usa música e torcida que já são do jogo; estalos, chuva e batida são gerados.
- **Usar num motion:** `const c = ELCena.criar(canvas,{modo:"fundo",cor:[.18,.90,.77]}); c.desenhar(segundos);` O mesmo segundo dá sempre o mesmo quadro. `cor` é a cor das placas, bandeiras e detalhes.

Tempo: refletores em 0,70 · 1,31 · 1,93 · 2,54 · 3,16 · 3,77 s, nome em 5,0 s, fim em 8,0 s.
