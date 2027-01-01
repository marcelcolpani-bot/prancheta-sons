/* sketch 79: loja que vende (lógica; telas no js/ui-loja2.js).
   Raridade (Comum, Rara, Épica, Lendária) com preço por raridade; 60 camisas novas em 5 coleções + 12 camisas-base que viram
   a camisa lendária de cada título; 16 anéis de escudo, 12 festas do gol, 12 molduras, 16 bolas, 12 mosaicos, 4 roupas de técnico,
   3 narradores. Vitrine da semana com desconto, kits com desconto e Patrocínio da temporada (trilha grátis e Premium).
   Nada sorteado à venda: tudo compra direta. Itens antigos continuam valendo pra quem tem. Arte: js/arte15.js diz quais folhas existem. */
const RAR=[["Comum","#9AA4AE"],["Rara","#2F80ED"],["Épica","#9B51E0"],["Lendária","#F2C230"]];
const RARP=[60,120,250,500];
/* camisas: s = folha (B a F), i = posição; c = cores pro avatar no campo */
const KIT2=[
 ["B","Preto e ouro",["#141414","#D4AF37"],0],["B","Marinho e céu",["#14234A","#7EC8E3"],0],["B","Retrô creme",["#EFE6CF","#6B3A1E"],0],["B","Aros celestes",["#9CD3EE","#FFFFFF"],0],
 ["B","Bordô risca de giz",["#6D1A36","#D4AF37"],0],["B","Verde faixa branca",["#1E5A32","#FFFFFF"],0],["B","Laranja vivo",["#F28C28","#141414"],0],["B","Azul real divisa",["#1D4ED8","#FFFFFF"],0],
 ["B","Vermelho gola polo",["#C62828","#FFFFFF"],1],["B","Grafite neon",["#3A3F44","#E8F21D"],1],["B","Roxo lavanda",["#5B2A86","#C9B6E4"],1],["B","Gola verde e ouro",["#FFFFFF","#1E7A3C"],1],
 ["C","Raio neon",["#111111","#39E61A"],1],["C","Camuflado",["#3B4A2F","#6F7D4F"],1],["C","Pôr do sol",["#F28C28","#C2357A"],1],["C","Tabuleiro",["#111111","#FFFFFF"],1],
 ["C","Mármore e ouro",["#F2F0EA","#C9A227"],1],["C","Grafite de rua",["#7A7F86","#E5484D"],1],["C","Pixel 8 bits",["#2F80ED","#F2C230"],1],["C","Anos 90",["#E64FA1","#1FB5B0"],1],
 ["C","Respingo",["#C62828","#1D4ED8"],2],["C","Holográfica",["#C9D6F2","#E4C9F2"],2],["C","Onça dourada",["#C9A227","#141414"],2],["C","Curvas de nível",["#2E5E3A","#EFE6CF"],2],
 ["D","Selva tropical",["#1E7A3C","#F2C230"],2],["D","Carnaval",["#5B2A86","#F2C230"],2],["D","Ondas",["#0B3D91","#FFFFFF"],2],["D","Galáxia",["#2A1B5C","#6E7BFF"],2],
 ["D","Escamas de dragão",["#0F6B4A","#D4AF37"],2],["D","Fundo do mar",["#0FA3A3","#0B3D91"],2],["D","Dunas",["#D9792B","#8A3B1E"],2],["D","Aurora boreal",["#0E1A3A","#39E6A0"],2],
 ["D","Cerejeira",["#F6C6D4","#7A3B4A"],2],["D","Lava vulcânica",["#1A1A1A","#FF6A2E"],2],["D","Tempestade",["#3A3F44","#FFFFFF"],2],["D","Onça da mata",["#1E4A2A","#111111"],2],
 ["E","Natal tricô",["#B3202A","#1E6B3A"],2,1],["E","Halloween",["#141414","#F28C28"],2,1],["E","Festa junina",["#F2C230","#E5484D"],2,1],["E","Carnaval de gala",["#5B2A86","#1E7A3C"],2,1],
 ["E","Namorados",["#C62828","#F6A5C0"],2,1],["E","Taças de ouro",["#FFFFFF","#D4AF37"],2,1],["E","Réveillon",["#0E1A3A","#D4AF37"],2,1],["E","Páscoa",["#F6E3B4","#B7D9F2"],2,1],
 ["E","Black Friday",["#0A0A0A","#2A2A2A"],2,1],["E","Anos 70",["#7A4A2A","#F28C28"],2,1],["E","Anos 50",["#EFE6CF","#4A3A2A"],2,1],["E","Oceano reciclado",["#1C6FB0","#9CD3EE"],2,1],
 ["F","Ouro maciço",["#D4AF37","#141414"],3],["F","Platina",["#D8DCE0","#8A9099"],3],["F","Chamas",["#141414","#FF6A2E"],3],["F","Gelo eterno",["#BFE6F5","#FFFFFF"],3],
 ["F","Circuito dourado",["#0A0A0A","#F2C230"],3],["F","Veludo real",["#4B1A6B","#D4AF37"],3],["F","Diamante",["#F4F7FA","#9CD3EE"],3,0,1],["F","Fênix",["#8A1A1A","#F2C230"],3,0,1],
 ["F","Buraco negro",["#0A0A14","#6E3BD8"],3,0,1],["F","Obsidiana",["#121212","#FF4D2E"],3,0,1],["F","Esmeralda",["#0F7A4A","#7BE0A8"],3,0,1],["F","Prisma",["#E5E5F7","#F2C230"],3,0,1]];
KIT2.forEach(([s,n,c,r,ev,pass],j)=>LJC.push({id:"k2-"+s.toLowerCase()+(j%12),k:"kit",n,c,r,s,i:j%12,p:ev||pass?undefined:RARP[r],ev:ev||undefined,pass:pass||undefined}));

/* sketch 80: Leva 16, mais 120 camisas (monocor, pastel, listras, neon, combinações, relevo, retrô, culturas, natureza, luxo) */
const KIT3=[
 ["G","Branca gola marinho",["#F7F7F5","#14234A"],0],["G","Marinho e creme",["#14234A","#EFE6CF"],0],["G","Preta fio vermelho",["#141414","#C62828"],0],["G","Verde-garrafa V ouro",["#0F4D2C","#D4AF37"],0],["G","Vinho gola creme",["#6D1A2B","#EFE6CF"],0],["G","Celeste lisa",["#8EC9EE","#FFFFFF"],0],["G","Areia",["#D9C29A","#6B4A2B"],0],["G","Tijolo",["#A8372B","#F2EFE4"],0],["G","Chumbo e laranja",["#4A4F55","#F28C28"],1],["G","Creme gola verde",["#EFE6CF","#1E5A32"],1],["G","Petróleo e ouro",["#16526B","#D4AF37"],1],["G","Chocolate e celeste",["#4A2A1A","#8EC9EE"],1],["H","Menta redemoinho",["#A8E6CF","#FFFFFF"],0],["H","Bebê risca branca",["#B8DDF5","#FFFFFF"],0],["H","Lilás",["#C8A2E8","#5B2A86"],0],["H","Pêssego gola creme",["#F6B89A","#EFE6CF"],0],["H","Amarelo-manteiga",["#F7E59A","#9A9A9A"],0],["H","Rosa e cinza",["#F4B6C2","#C9CDD2"],1],["H","Espuma do mar",["#9FE2D2","#FFFFFF"],1],["H","Céu que some",["#9CCBF0","#FFFFFF"],1],["H","Sálvia aros creme",["#B5CDA3","#EFE6CF"],0],["H","Coral e marinho",["#F08A7E","#14234A"],1],["H","Gelo jacquard",["#CDE7F7","#FFFFFF"],1],["H","Baunilha arco-íris",["#F5EBCF","#9CC7F0"],1],["I","Risca colorida",["#FFFFFF","#9CC7F0"],1],["I","Marinho risca dupla",["#14234A","#C62828"],1],["I","Preta fio central",["#141414","#C62828"],1],["I","Azul e grená",["#1C3F94","#8E1B2E"],1],["I","Creme aros no peito",["#EFE6CF","#1E5A32"],1],["I","Vermelha risca diagonal",["#C62828","#FFFFFF"],1],["I","Cinza tracejada",["#6B7076","#FFFFFF"],1],["I","Onda celeste",["#8EC9EE","#FFFFFF"],2],["I","Verde tom sobre tom",["#1E5A32","#123D22"],1],["I","Laranja e preto fino",["#F28C28","#141414"],1],["I","Branca aro marinho",["#FFFFFF","#14234A"],1],["I","Petróleo que some",["#14706E","#BFE6E3"],2],["J","Volt",["#E8F21D","#141414"],1],["J","Limão elétrico",["#4CE61A","#14234A"],2],["J","Laranja neon",["#FF6A1A","#FFFFFF"],1],["J","Ciano",["#2DE2F0","#141414"],1],["J","Preta e neon",["#141414","#4CE61A"],1],["J","Violeta elétrico",["#6A2BE0","#C6F21D"],2],["J","Turquesa pincelada",["#1EC8C8","#0E8A8A"],2],["J","Ácida meio a meio",["#E8F21D","#141414"],2],["J","Coral neon",["#FF5A4A","#14234A"],1],["J","Linhas ciano",["#141414","#2DE2F0"],2],["J","Cobalto e laranja",["#1F5FE0","#F28C28"],1],["J","Faixa neon",["#FFFFFF","#4CE61A"],2],["K","Vinho e creme",["#6D1A2B","#EFE6CF"],1],["K","Petróleo e laranja",["#14706E","#D9682B"],1],["K","Marinho e areia",["#14234A","#D9C29A"],1],["K","Oliva e rosa",["#5E6B2F","#F4B6C2"],2],["K","Chumbo e mostarda",["#3A3F44","#D9A21E"],1],["K","Azul-poeira aros tijolo",["#7D93B2","#A8372B"],2],["K","Verde e lilás",["#1E5A32","#C8A2E8"],2],["K","Creme listra setenta",["#EFE6CF","#8A4A1E"],2],["K","Preta e verde ouro",["#141414","#0F5A32"],2],["K","Celeste e grená",["#8EC9EE","#8E1B2E"],1],["K","Terracota faixa creme",["#B8502E","#EFE6CF"],2],["K","Roxa e menta",["#4A2370","#9FE2BF"],2],["L","Sol de pedra",["#EFE6CF","#14234A"],2],["L","Barroco marinho",["#14306E","#FFFFFF"],2],["L","Degraus petróleo",["#123F57","#D4AF37"],2],["L","Coluna bordada",["#F5F1E6","#B3202A"],2],["L","Juba dourada",["#141414","#D4AF37"],3],["L","Filigrana menta",["#9FE2BF","#D4AF37"],2],["L","Damasco vinho",["#7A1F2B","#D4AF37"],2],["L","Escamas royal",["#1D4ED8","#FFFFFF"],2],["L","Chamas tom sobre tom",["#2E3237","#D4AF37"],3],["L","Mosaico pérola",["#F7F7F5","#14234A"],2],["L","Folhagem",["#11524F","#EFE6CF"],2],["L","Leão de marfim",["#F3ECD6","#1E5A32"],3],["M","Branca gola tricolor",["#FFFFFF","#14234A"],2],["M","Vermelha gola V",["#B3202A","#FFFFFF"],2],["M","Marrom gola de cordão",["#5A3420","#EFE6CF"],3],["M","Celeste gola redonda",["#8EC9EE","#FFFFFF"],2],["M","Preta friso ouro",["#141414","#D4AF37"],3],["M","Esmeralda gola polo",["#0F7A4A","#FFFFFF"],2],["M","Marinho faixa creme",["#14234A","#EFE6CF"],2],["M","Laranja setenta",["#F28C28","#141414"],2],["M","Creme verde e amarela",["#EFE6CF","#1E7A3C"],2],["M","Grená mangas celestes",["#7A1F2B","#8EC9EE"],3],["M","Branca listra sombra",["#FFFFFF","#141414"],2],["M","Roxa gola dourada",["#4A2370","#D4AF37"],3],["N","Degraus andinos",["#B8502E","#EFE6CF"],2],["N","Nó celta",["#F3ECD6","#0F4D2C"],2],["N","Cerejeira índigo",["#283A7A","#FFFFFF"],2],["N","Estrela de azulejo",["#D9C29A","#14706E"],2],["N","Grega",["#141414","#D4AF37"],2],["N","Tulipas cobalto",["#1F4FB5","#FFFFFF"],2],["N","Nuvens rubras",["#9E1B22","#D4AF37"],2],["N","Medalhão persa",["#F3ECD6","#14234A"],3],["N","Trama ocre",["#C9921E","#141414"],2],["N","Paisley petróleo",["#11524F","#EFE6CF"],2],["N","Floco nórdico",["#C9CDD2","#C62828"],2],["N","Lótus do Nilo",["#14234A","#D9B86A"],3],["O","Asa de águia",["#2E3237","#C0C6CC"],3],["O","Tigre",["#D9682B","#141414"],2],["O","Onça",["#E0A91E","#0F4D2C"],2],["O","Carvalho",["#1E5A32","#EFE6CF"],2],["O","Plumas",["#F7F7F5","#8EC9EE"],2],["O","Escama verde-mar",["#11524F","#D4AF37"],3],["O","Lobo",["#14234A","#9A9EA3"],3],["O","Coral",["#F0704E","#FFFFFF"],2],["O","Montanhas",["#4A6492","#F28C28"],2],["O","Raios",["#141414","#E8F21D"],3],["O","Ave do paraíso",["#0F6B45","#D4AF37"],3],["O","Coroa de louros",["#EFE6CF","#7A1F2B"],2],["P","Rosácea",["#14234A","#C0C6CC"],3],["P","Leque déco",["#141414","#D4AF37"],3],["P","Mármore",["#F7F7F5","#141414"],3],["P","Arcos góticos",["#6D1A2B","#EFE6CF"],3],["P","Guilhoché",["#0F4D2C","#D4AF37"],3],["P","Pied-de-poule",["#14234A","#FFFFFF"],3],["P","Espinha de peixe",["#4A2A1A","#8EC9EE"],3],["P","Damasco real",["#4A2370","#D4AF37"],3],["P","Art nouveau",["#E6D6B4","#0F4D2C"],3],["P","Treliça de estádio",["#3A3F44","#C62828"],3],["P","Teto barroco",["#F3ECD6","#14234A"],3],["P","Sol negro",["#141414","#D4AF37"],3]];
KIT3.forEach(([s,n,c,r],j)=>{const id="k3-"+s.toLowerCase()+(j%12);if(!LJC.some(x=>x.id===id))LJC.push({id,k:"kit",n,c,r,s,i:j%12,p:RARP[r]})});
/* itens antigos: raridade e peça da arte nova; os que viraram item novo saem da vitrine mas seguem valendo pra quem tem */
const OLDMAP={"kit-ouro":[0,1],"kit-neon":[0,1],"kit-creme":[0,1],"kit-mar":[0,1],"kit-grena":[0,1],"kit-giz":[1],"kit-sol":[1],
 "mold-folha":[1,2],"mold-neon":[1,9],"mold-giz":[0,0],"mold-rel":[2,6],"mold-campo":[2,8],"mold-prem":[3,3],
 "esc-louro":[1,0],"esc-estrela":[1,1],"esc-fita":[0,12],"esc-fogo":[2,2],"esc-raio":[2,3],
 "com-papel":[0,0],"com-fogos":[1,1],"com-band":[1,2],"com-trovao":[2,7],"com-chuva":[2,9]};
LJC.forEach(x=>{const o=OLDMAP[x.id];if(!o)return;x.r=o[0];if(o[1]!=null)x.i=o[1];if(x.k==="kit"&&!x.ev)x.old=1});
const addIt=(k,L)=>L.forEach(([id,n,r,i,o])=>{if(!LJC.some(x=>x.id===id))LJC.push(Object.assign({id,k,n,r,i,p:o&&(o.ev||o.pass||o.prem)?undefined:RARP[r]},o||{}))});
addIt("esc",[["esc-asas","Asas",2,6],["esc-coroa","Coroa",2,5],["esc-gelo","Cristais de gelo",1,4],["esc-corr","Corrente",1,7],["esc-rosa","Rosas e espinhos",2,8],["esc-onda","Ondas",0,9],
 ["esc-sol","Raios de sol",1,10],["esc-diam","Diamantes",3,11],["esc-oliva","Ramos de prata",0,13],["esc-neon","Circuito neon",2,14],["esc-drag","Dragão",3,15,{pass:1}]]);
addIt("com",[["com-bal","Balões",0,5,{c:["#E5484D","#F2C230","#2F80ED","#FFFFFF"]}],["com-serp","Serpentinas",0,4,{c:["#F2C230","#E64FA1","#1FB5B0"]}],
 ["com-fum","Fumaça verde e amarela",1,6,{c:["#1E7A3C","#F2C230"],txt:"A TORCIDA FAZ FESTA"}],["com-sinal","Sinalizadores",2,3,{c:["#FF3B2E","#FF8A3D","#FFD23F"],txt:"FOGO NA ARQUIBANCADA"}],
 ["com-drone","Drones",3,8,{c:["#FFFFFF","#9CD3EE","#F2C230"],txt:"ESTRELA NO CÉU"}],["com-bolha","Bolhas gigantes",1,10,{c:["#BFE6F5","#F6C6D4","#FFFFFF"]}],
 ["com-cach","Mar de cachecóis",2,11,{c:["#1E5A32","#EFE6CF"],txt:"A ARQUIBANCADA CANTA",pass:1}]]);
LJC.filter(x=>x.k==="com"&&!x.c).forEach(x=>x.c=["#F2C230","#FFFFFF"]);
addIt("mold",[["mold-prata","Filigrana de prata",1,1],["mold-holo","Holográfica",2,3],["mold-chama","Chamas",2,4],["mold-gelo","Gelo",2,5],["mold-gal","Galáxia",3,7],
 ["mold-diam","Platina e diamante",3,10,{pass:1}],["mold-deco","Art déco",2,11]]);
addIt("bola",[["bola-cls","Clássica",0,0],["bola-retro","Couro retrô",1,1],["bola-ouro","Ouro",3,2],["bola-neon","Neon",1,3],["bola-gal","Galáxia",2,4],["bola-fogo","Fogo",2,5],
 ["bola-gelo","Gelo",2,6],["bola-preta","Preta fosca",1,7],["bola-arco","Arco-íris",1,8],["bola-camu","Camuflada",0,9],["bola-estr","Estrelas",1,10],["bola-carna","Carnaval",2,11],
 ["bola-natal","Natal",2,12,{ev:1}],["bola-cromo","Cromada",3,13,{pass:1}],["bola-pixel","Pixel",1,14],["bola-tigre","Tigre",2,15]]);
addIt("mos",[["mos-leao","Leão",2,0],["mos-aguia","Águia",2,1],["mos-sol","Sol nascente",1,2],["mos-camisa","Camisa gigante",1,3],["mos-coroa","Coroa",3,4],["mos-onda","Onda",1,5],
 ["mos-chama","Chamas",2,6],["mos-taca","Taça",3,7,{pass:1}],["mos-maos","Mãos ao alto",0,8],["mos-cor","Coração",0,9],["mos-faixa","Faixas",0,10],["mos-noite","Noite estrelada",2,11]]);
addIt("tec",[["tec-terno","Terno e gravata",1,12],["tec-agas","Agasalho do clube",0,13],["tec-sobre","Sobretudo e cachecol",2,14],["tec-polo","Polo e boné",0,15]]);
addIt("nar",[["nar-radio","Seu Rádio (clássico)",2,8],["nar-tv","Gritão da TV",2,9],["nar-zoe","Zoeiro",2,10]]);
Object.assign(LJK,{bola:"Bola do jogo",mos:"Mosaico da torcida",tec:"Roupa do técnico",nar:"Narração do gol"});
LJK.com="Festa do gol";
/* sketch 81: formas e desenhos de escudo (liberam no Personalizar o clube); narração fica fora até ficar boa */
const NARON=false;
addIt("escf",[["escf-9","Clássico",0,9],["escf-10","Francês",0,10],["escf-11","Espanhol",0,11],["escf-12","Suíço",0,12],["escf-13","Arco ogival",1,13],["escf-14","Castelo",1,14],["escf-15","Topo em onda",1,15],["escf-16","Cantos recortados",0,16],["escf-17","Redondo",0,17],["escf-18","Oval",0,18],["escf-19","Hexágono",0,19],["escf-20","Octógono",0,20],["escf-21","Quadrado redondo",0,21],["escf-22","Losango",0,22],["escf-23","Triângulo",0,23],["escf-24","Flâmula",1,24],["escf-25","Com coroa",2,25],["escf-26","Louros",2,26],["escf-27","Com asas",2,27],["escf-28","Três estrelas",2,28],["escf-29","Fita",1,29],["escf-30","Lanças cruzadas",2,30],["escf-31","Borda dourada",1,31],["escf-32","Corda",1,32],["escf-33","Com bola",1,33],["escf-34","Pergaminho",2,34],["escf-35","Sol",2,35],["escf-36","Patas de leão",3,36],["escf-37","Chanfrado",1,37],["escf-38","Borda dupla",1,38],["escf-39","Gota com estrela",1,39],["escf-40","Com torre",2,40]]);
addIt("escp",[["escp-4","Três listras",0,4],["escp-5","Risca fina",0,5],["escp-6","Aros",0,6],["escp-7","Faixa diagonal",0,7],["escp-8","Xadrez",1,8],["escp-9","Quartos",1,9],["escp-10","Divisa",1,10],["escp-11","Cruz",1,11],["escp-12","Aspa",1,12],["escp-13","Meio a meio",0,13],["escp-14","Chefe",0,14],["escp-15","Raios",2,15],["escp-16","Ondas",1,16],["escp-17","Losangos",1,17],["escp-18","Alvo",1,18],["escp-19","Moldura",1,19]]);
addIt("escs",[["escs-3-1","Leão",2,0],["escs-3-2","Águia",2,1],["escs-3-3","Lobo",2,2],["escs-3-4","Touro",2,3],["escs-3-5","Urso",2,4],["escs-3-6","Tigre",2,5],["escs-3-7","Tubarão",2,6],["escs-3-8","Falcão",2,7],["escs-3-9","Cavalo",2,8],["escs-3-10","Raposa",2,9],["escs-3-11","Coruja",2,10],["escs-3-12","Serpente",2,11],["escs-3-13","Dragão",3,12],["escs-3-14","Grifo",3,13],["escs-3-15","Rinoceronte",2,14],["escs-3-16","Pantera",2,15],["escs-4-1","Pinheiro",0,16],["escs-4-2","Palmeira",0,17],["escs-4-3","Folha de carvalho",0,18],["escs-4-4","Rosa",0,19],["escs-4-5","Lua e estrela",0,20],["escs-4-6","Sol",0,21],["escs-4-7","Floco de neve",0,22],["escs-4-8","Tempestade",0,23],["escs-4-9","Montanhas",0,24],["escs-4-10","Onda",0,25],["escs-4-11","Vulcão",0,26],["escs-4-12","Cachoeira",0,27],["escs-4-13","Lótus",0,28],["escs-4-14","Cacto",0,29],["escs-4-15","Trigo",0,30],["escs-4-16","Trevo",0,31],["escs-5-1","Coroa real",0,32],["escs-5-2","Espadas",0,33],["escs-5-3","Elmo",0,34],["escs-5-4","Broquel",0,35],["escs-5-5","Castelo",0,36],["escs-5-6","Galeão",0,37],["escs-5-7","Locomotiva",0,38],["escs-5-8","Ponte",0,39],["escs-5-9","Tocha",0,40],["escs-5-10","Chave antiga",0,41],["escs-5-11","Ampulheta",0,42],["escs-5-12","Rosa dos ventos",0,43],["escs-5-13","Fábrica",0,44],["escs-5-14","Moinho",0,45],["escs-5-15","Farol",0,46],["escs-5-16","Balão",0,47],["escs-6-1","Bola",1,48],["escs-6-2","Chuteira",1,49],["escs-6-3","Taça",1,50],["escs-6-4","Gol",1,51],["escs-6-5","Bola em chamas",1,52],["escs-6-6","Bola alada",1,53],["escs-6-7","Bola coroada",1,54],["escs-6-8","Estrela veloz",1,55],["escs-6-9","Raio",1,56],["escs-6-10","Foguete",1,57],["escs-6-11","Átomo",1,58],["escs-6-12","Engrenagem",1,59],["escs-6-13","Estrela cadente",1,60],["escs-6-14","Pássaro trovão",1,61],["escs-6-15","Diamante",1,62],["escs-6-16","Infinito",1,63],["escs-7-1","Tucano",1,64],["escs-7-2","Arara",1,65],["escs-7-3","Onça",1,66],["escs-7-4","Capivara",1,67],["escs-7-5","Caju",1,68],["escs-7-6","Coqueiro",1,69],["escs-7-7","Chapéu de couro",1,70],["escs-7-8","Berimbau",1,71],["escs-7-9","Camelo",1,72],["escs-7-10","Canguru",1,73],["escs-7-11","Bisão",1,74],["escs-7-12","Elefante",1,75],["escs-7-13","Cerejeira",1,76],["escs-7-14","Folha de bordo",1,77],["escs-7-15","Oliveira",1,78],["escs-7-16","Agave",1,79]]);
if(!NARON)LJC.forEach(x=>{if(x.k==="nar")x.p=undefined});
LJK.esc="Anel do escudo";LJK.escf="Forma do escudo";LJK.escp="Desenho do escudo";LJK.escs="Símbolo do escudo";
const LJORD=["kit","escf","escs","escp","esc","com","mold","bola","mos",...(NARON?["nar"]:[]),"tec","som"];
const ljRar=it=>RAR[it&&it.r!=null?it.r:0];
const ljShop=k=>LJC.filter(x=>x.k===k&&(!x.old||ljOwn(x.id))).sort((a,b)=>(b.mk?1:0)-(a.mk?1:0)||(a.r||0)-(b.r||0)||(a.p||9e3)-(b.p||9e3));

/* ---- vitrine da semana: um item Épico ou Lendário à venda com 25% de desconto ---- */
const VTDESC=0.25;
const ljWeek=()=>{const d=new Date(ljDay()+"T12:00:00Z");return Math.floor((d-Date.UTC(2026,0,5))/(7*864e5))};
function vitrine(){const L=LJC.filter(x=>x.p&&(x.r||0)>=2&&!x.old),w=ljWeek();return L[((w%L.length)+L.length)%L.length]}
const vtPreco=it=>Math.round(it.p*(1-VTDESC)/5)*5;

/* ---- kits: 4 itens do mesmo tema com 30% de desconto no que você ainda não tem ---- */
const KITS=[{id:"kt-fogo",n:"Kit Fogo",it:["k2-f2","esc-fogo","com-sinal","mold-chama"]},{id:"kt-gelo",n:"Kit Gelo",it:["k2-f3","esc-gelo","com-bolha","mold-gelo"]},
 {id:"kt-gal",n:"Kit Galáxia",it:["k2-d3","esc-neon","com-drone","mold-gal"]},{id:"kt-ouro",n:"Kit Ouro",it:["k2-f0","esc-estrela","com-fogos","mold-folha"]},
 {id:"kt-carna",n:"Kit Carnaval",it:["k2-d1","esc-sol","com-serp","bola-carna"]},{id:"kt-rua",n:"Kit Rua",it:["k2-c5","esc-corr","com-fum","bola-preta"]},
 {id:"kt-real",n:"Kit Realeza",it:["k3-p7","esc-coroa","com-fogos","mold-deco"]},{id:"kt-selva",n:"Kit Selva",it:["k3-o2","esc-louro","com-fum","bola-tigre"]},
 {id:"kt-pastel",n:"Kit Pastel",it:["k3-h0","esc-oliva","com-bal","bola-gelo"]},{id:"kt-neon",n:"Kit Neon",it:["k3-j0","esc-neon","com-trovao","bola-neon"]}];
const kitFalta=K=>K.it.filter(id=>!ljOwn(id));
const kitPreco=K=>Math.round(kitFalta(K).reduce((a,id)=>a+(ljItem(id).p||RARP[ljItem(id).r||0]),0)*0.7/5)*5;
function ljBuyKit(kid){const K=KITS.find(x=>x.id===kid),L=ljLoad();if(!K)return "Kit não existe.";const f=kitFalta(K);if(!f.length)return "Você já tem o kit todo.";const pr=kitPreco(K);
  if(L.mo<pr)return "Faltam "+(pr-L.mo)+" moedas.";L.mo-=pr;f.forEach(id=>{L.own.push(id);L.eq[ljItem(id).k]=id});L.log.unshift([Date.now(),-pr,K.n]);ljSave();return ""}
function ljBuyV(id){const it=ljItem(id),L=ljLoad(),v=vitrine();if(!it||!v||v.id!==id)return ljBuy(id);if(ljOwn(id))return "Você já tem.";const pr=vtPreco(it);
  if(L.mo<pr)return "Faltam "+(pr-L.mo)+" moedas.";L.mo-=pr;L.own.push(id);L.eq[it.k]=id;L.log.unshift([Date.now(),-pr,"vitrine: "+it.n]);ljSave();return ""}
/* moedas: um pacote maior */
if(!LJPK.some(x=>x[0]===2500))LJPK.push([2500,"baú"]);
/* preços em reais: o único lugar onde ficam. prem = Premium (compra única) e passe = trilha Premium do Passe de uma temporada, pra quem não tem o Premium.
   [PREÇO A DEFINIR] Premium: valor provisório, sugestão R$ 19,90 compra única (correção de 03/12). Trocar aqui e a tela acompanha. */
const LJBRL={120:"R$ 4,90",400:"R$ 14,90",1000:"R$ 29,90",2500:"R$ 59,90",prem:"R$ 19,90",passe:"R$ 14,90"};

/* ---- Patrocínio da temporada: 30 níveis em 28 dias. XP: 10 por partida, +10 na vitória. Trilha grátis pra todos; Premium (R$ 14,90) libera a segunda ---- */
const PSN=30,PSDIAS=28;let PSXP=60;/* 353: 220 a partir da temporada de 25/01/2027; quem troca é a loja-certa, junto com a trilha */
const psId=()=>"P"+Math.floor((new Date(ljDay()+"T12:00:00Z")-Date.UTC(2026,10,2))/(PSDIAS*864e5));
const psFim=()=>{const n=+psId().slice(1),f=Date.UTC(2026,10,2)+(n+1)*PSDIAS*864e5;return Math.max(0,Math.ceil((f-new Date(ljDay()+"T12:00:00Z"))/864e5))};
/* correção de 03/12: a trilha grátis dava 15 a 30 moedas por nível (540 no mês); agora PSFMO por nível (120 no mês). Os itens continuam iguais. */
const PSFMO=5;
const PSFREE=Array.from({length:PSN},(_,i)=>i%5===4?{it:["bola-cls","esc-onda","mos-maos","com-bal","tec-agas","mos-faixa"][(i/5|0)%6]}:{mo:PSFMO});
const PSPREM=Array.from({length:PSN},(_,i)=>{const L=["k2-b8","k2-c0","bola-neon","esc-sol","k2-c9","com-fum","mold-prata","k2-d4","mos-leao","k2-d7","esc-asas","k2-f6","bola-gal","mold-holo","k2-f7","com-sinal","k2-c11","mos-noite","k2-f8","esc-drag","k2-d9","bola-cromo","mold-diam","k2-f9","mos-taca","com-cach","k2-f10","esc-diam","k2-f11","mold-gal"];return i%3===1?{mo:40}:{it:L[i]}});
function psSt(){const L=ljLoad(),id=psId();if(!L.ps||L.ps.id!==id)L.ps={id,xp:0,prem:false,f:[],p:[]};if(L.prem&&!L.ps.prem)L.ps.prem=true;return L.ps} /* correção de 03/12: o Premium inclui a trilha Premium do Passe */
const psNivel=()=>Math.min(PSN,Math.floor(psSt().xp/PSXP));
function psXp(n){const P=psSt(),a=psNivel();P.xp+=n;ljSave();const b=psNivel();return b>a?"Patrocínio da temporada: nível "+b+"!":""}
function psPega(tr,i){const P=psSt(),L=ljLoad(),R=(tr==="p"?PSPREM:PSFREE)[i];if(!R||i>=psNivel())return "Nível ainda não alcançado.";if(tr==="p"&&!P.prem)return "Esse é da trilha paga do Patrocínio.";
  const got=P[tr];if(got.includes(i))return "Já pegou.";got.push(i);if(R.mo)ljAdd(R.mo,"passe nível "+(i+1));if(R.it&&!L.own.includes(R.it)){L.own.push(R.it)}ljSave();return ""}
{const _pb=payBuy;payBuy=function(what){if(what==="passe"){const P=psSt();P.prem=true;ljSave();return "Trilha paga liberada nesta temporada (teste, sem cobrança)."}return _pb.apply(this,arguments)}}
{const _m=ljMatch;ljMatch=function(S2,M2,kind,extra){let msg=_m.apply(this,arguments);const w=M2&&(M2.win===true||M2.gf>M2.ga);const x=globalThis.R353&&R353.partida?R353.partida(M2,w):psXp(10+(w?10:0));return [msg,x].filter(Boolean).join(" ")}}

/* ---- Vestiário: camisas da coleção e camisas lendárias conquistadas (título vira quadro com placa) ---- */
function vestAdd(e){const L=ljLoad();L.vest=L.vest||[];if(!L.vest.some(x=>x.t===e.t&&x.y===e.y&&x.club===e.club)){L.vest.push(e);ljSave();return true}return false}
{const _ce=carEnd;carEnd=function(S2){const r=_ce.apply(this,arguments);try{const car=S2.car,e=car.end,h=car.hist[car.hist.length-1];if(e&&h){
  const cl=(COL[h.club]||["#1E5A32","#EFE6CF"]).slice(0,2),T=[h.pos===1&&"Campeão da "+DIVN[h.d],h.cup&&"Campeão da Copa Nacional",h.kc&&"Campeão continental",h.km&&"Campeão mundial"].filter(Boolean);
  T.forEach(t=>{if(vestAdd({t,y:h.y,club:h.club,c:cl,b:(h.club.length+h.y)%12}))e.lend=(e.lend||[]).concat(t)})}}catch(er){}return r}}
/* item do Passe não se compra */
{const _b=ljBuy;ljBuy=function(id){const it=ljItem(id);if(it&&it.pass&&!ljOwn(id))return "Esse sai no Patrocínio da temporada.";if(it&&!it.p&&!it.ev&&!it.prem&&!ljOwn(id))return "Esse não está à venda.";return _b.apply(this,arguments)}}

/* sketch 79: Monte sua camisa (modelo + duas cores, pinta as camisas-base) */
const MKCOR=["#FFFFFF","#F2EFE4","#E9D9B8","#111111","#3A3F44","#8C939A","#16261D","#0F5A32","#2E8B57","#9FE2BF","#C6F21D","#F2C230","#F28C28","#FF5A36","#C62828","#7A1F2B","#F4B6C2","#C8A2E8","#5B2A86","#0B1F4B","#1C6FB0","#7EC8F0","#16C7C7","#8A5A2B"];
const MKN=()=>typeof ART15!=="undefined"&&ART15.has("camisas-base2")?24:12;
if(!LJC.some(x=>x.id==="k-meu")){const it={id:"k-meu",k:"kit",n:"Minha camisa",r:1,p:180,mk:true};Object.defineProperty(it,"c",{get(){const m=ljLoad().mk;return m?m.c.slice():["#F2C230","#16261D"]},enumerable:true});LJC.push(it)}
function mkGet(){const L=ljLoad();return L.mk||{b:0,c:["#F2C230","#16261D"]}}
function mkSet(b,c){const L=ljLoad();L.mk={b:Math.max(0,Math.min(MKN()-1,b|0)),c:[c[0],c[1]||c[0]]};ljSave()}
/* sketch 84: aceleradores com limite (decisão do Marcel: dinheiro pode acelerar compra de jogador e estrutura, sem disparidade absurda).
   Carreira (offline): Obra pela metade e Aporte do patrocinador, cada um 1 vez por temporada.
   Liga de amigos (online): nada à venda que mude o jogo (sketch 97).
   Duelo e Desafio diário: nada à venda que mude o jogo. */
const ACE=[{id:"ace-obra",n:"Obra pela metade",p:150,m:"carr",d:"O patrocinador paga metade da próxima melhoria de estrutura do seu clube na Carreira. Você ainda precisa ter a outra metade no caixa."},
  {id:"ace-aporte",n:"Aporte do patrocinador",p:250,m:"carr",d:"Entra no caixa do seu clube na Carreira um quarto da cota de TV do ano. Bom pra fechar uma contratação."}];
/* sketch 97 (D29): o Aporte da torcida saiu da Liga de amigos. Lá é disputa entre pessoas, então nada pago entra no caixa. */
function aceSt(id){const a=ACE.find(x=>x.id===id);if(!a)return {ok:false,why:"Item desconhecido."};
  if(a.m==="carr"){const car=typeof S!=="undefined"&&S&&S.car;if(!car)return {ok:false,why:"Abra a sua Carreira pra usar."};const A=car.ace&&car.ace.y===car.year?car.ace:{};
    if(id==="ace-obra"&&(A.obra||car.aceObra))return {ok:false,why:"Já usado nesta temporada."};if(id==="ace-aporte"&&A.ap)return {ok:false,why:"Já usado nesta temporada."};return {ok:true}}
  const OL=typeof olLoad==="function"?olLoad():null,L=OL&&OL.liga;if(!L||!OL.club)return {ok:false,why:"Entre numa Liga de amigos pra usar."};const me=L.clubs&&L.clubs[olMeI(L)];if(!me)return {ok:false,why:"Entre numa Liga de amigos pra usar."};
  if(me.ace===L.season)return {ok:false,why:"Já usado nesta temporada da liga."};return {ok:true}}
/* correção de 03/12: aceleradores fora da venda. Moeda volta a ser só cosmético. Quem já comprou a Obra pela metade mantém o desconto (o stUp abaixo continua). */
const ACEON=false;
function aceBuy(id){if(!ACEON)return "Os aceleradores saíram da loja: moeda agora é só pra visual.";const a=ACE.find(x=>x.id===id),st=aceSt(id);if(!st.ok)return st.why;const Lj=ljLoad();if(Lj.mo<a.p)return "Faltam "+(a.p-Lj.mo)+" moedas.";
  if(a.m==="carr"){const car=S.car;if(!car.ace||car.ace.y!==car.year)car.ace={y:car.year};
    if(id==="ace-obra"){car.aceObra=1;car.ace.obra=1}else{const v=(car.cota||cotaOf(car))*0.25;car.cash+=v;if(car.fin)car.fin.o=(car.fin.o||0)+v;car.ace.ap=1}if(typeof save==="function")save()}
  else{const OL=olLoad(),L=OL.liga,me=L.clubs[olMeI(L)];me.cash=+((me.cash||0)+OLCASH*0.1).toFixed(2);me.ace=L.season;if(typeof olSave==="function")olSave(OL)}
  Lj.mo-=a.p;Lj.log.unshift([Date.now(),-a.p,a.n]);ljSave();return ""}
{const _su=stUp;stUp=function(S,k){const car=S&&S.car;if(!car||!car.aceObra||car.freeUp>0)return _su.apply(this,arguments);const c=stCost(car,k);if(c==null)return _su.apply(this,arguments);
  car.cash+=c/2;const er=_su.apply(this,arguments);if(er)car.cash-=c/2;else{car.aceObra=0}return er}}
if(ACEON){LJK.ace="Acelerar";if(!LJORD.includes("ace"))LJORD.push("ace")}
