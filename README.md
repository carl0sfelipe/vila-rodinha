# Vila Rodinha — Cidade 2D

Jogo infantil de exploração urbana em **um único arquivo HTML** (CSS embutido, JS vanilla, sem frameworks).

## Versões

| Arquivo | Descrição |
|---|---|
| `index.html` | **Cidade 100% offline** desenhada em canvas — procedural, sem nenhuma API. É só abrir no navegador. |
| `google-maps.html` | Versão sobreposta ao **Google Maps** (Advanced Markers). Troque `YOUR_API_KEY` pela sua chave antes de rodar. |

## Como jogar (index.html)

- **Clique na rua** → piloto automático traça a rota pelo quarteirão (pathfinding BFS)
- **WASD / setas** → direção livre · **scroll do Magic Mouse** → acelerar/virar · **pinça** → zoom · **girar 2 dedos (Safari)** → drift
- **H** buzina · **1 2 3 4** troca de veículo · **clique no minimapa** → ir até lá

### Poderes especiais (ESPAÇO)

| Veículo | Poder |
|---|---|
| Carro de Polícia | Atira estrelas que param bandidos |
| Caminhão de Bombeiro | Jato d'água que apaga incêndios |
| Caminhão de Lixo | TURBO absurdo + aspirador: cata o entulho das explosões (e o lixo da rua), enche a caçamba e despeja no **Aterro** (+5 moedas por pedaço) |
| Carro Esportivo | DASH elétrico com rastro de raios |

### Eventos aleatórios

- **Roubo ao cofre** — um bandido rouba o banco e foge pelas ruas. Persiga com a polícia e acerte 5 estrelas nele antes que escape (60s). Recompensa: +15 moedas, +3 estrelas.
- **Incêndio** — delegacia, hospital, parque, banco ou torres pegam fogo. Apague com o bombeiro (75s) antes que queime tudo. Recompensa: +3 corações, +10 moedas.

## Detalhes técnicos

- Cidade procedural: 20 quarteirões, prédios com extrusão pseudo-3D, praça com fonte, parque, estacionamento, torres com heliponto
- Vida ambiente: 8 carros de NPC, pássaros, sombras de nuvens, fumaça de escapamento, marcas de pneu
- Colisões com prédios e outros carros (faíscas, tranco e quique) e explosões quando um tiro acerta um carro — fogo, fumaça, onda de choque e marca de queimado no asfalto; NPCs renascem depois. Dá até para atropelar o bandido!
- Ciclo do lixo: carros explodidos deixam pneu e sucata na rua → caminhão de lixo cata (a caçamba enche visualmente, máx. 8) → leva ao Aterro no canto da cidade → os montes de lixo do aterro crescem a cada descarga
- Web Audio API: motor, buzina, tiros, água, turbo, sirenes — tudo sintetizado, zero assets
- GPS por BFS na malha viária, com redução de velocidade em curvas
