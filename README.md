# Vila Rodinha — Cidade 2D

Jogo infantil de exploração urbana em **um único arquivo HTML** (CSS embutido, JS vanilla, sem frameworks).

## Versões

| Arquivo | Descrição |
|---|---|
| `index.html` | **Cidade 100% offline** desenhada em canvas — procedural, sem nenhuma API. É só abrir no navegador. |
| `google-maps.html` | Versão sobreposta ao **Google Maps** (Advanced Markers). Troque `YOUR_API_KEY` pela sua chave antes de rodar. |
| `index-monolito.html` | Versão monolítica original (arquivo único), mantida como referência. |

## Arquitetura (branch `refactor/arquitetura-modular`)

O jogo foi refactorizado em **34 módulos** sob o namespace `window.VR` — scripts clássicos (sem build, sem ES modules), ainda roda com duplo clique em `file://`. Para adicionar algo novo, crie/edite o módulo correspondente e anexe o `<script>` no `index.html`:

```
src/
├── core/       utils, state (estado global), config (tuning/mundo), loop (frame)
├── systems/    audio, sfx, physics, combat, economy, missions, events(fire), race, race-draw, input
├── world/      canvas, city-gen (procedural), city-draw, city-special, city-landmarks(2), zones, ambient, draw-fx, render
├── entities/   particles, npcs, npcs-draw, vehicles, vehicles-draw, robber, trash
└── ui/         ui (HUD/toast/minimap), alerts, pins
```

Convenções: cada arquivo é uma IIFE que anexa `VR.<módulo>` e exporta explicitamente no `return`; referências cruzadas usam `VR.<módulo>.<nome>` (resolvidas em runtime, ordem de carga no `index.html`).

## Modos de jogo

Ao abrir, um menu deixa escolher:

- **Cidade Livre** (1 jogador) — explore, atire, apague incêndios, catar lixo, pare bandidos
- **Corrida Maluca** (2 jogadores, tela dividida) — 2 voltas por 8 checkpoints ao redor da cidade
  - **P1**: setas + **Shift direito** (turbo) · **P2**: WASD + **espaço** (turbo)
  - Drift automático nas curvas, medidor de turbo, aviso de sentido errado, placar de volta/CP
  - Os dois carros batem um no outro (com dano!) e quem explodir renasce na rua mais próxima

## Como jogar (Cidade Livre)

- **Clique na rua** → piloto automático traça a rota pelo quarteirão (pathfinding BFS)
- **WASD / setas** → direção livre · **scroll do Magic Mouse** → acelerar/virar · **pinça** → zoom
- **H** buzina · **1–6** troca de veículo · **clique no minimapa** → ir até lá
- **Barra de vida em todos os carros**: pancadas tiram vida, abaixo de 35% o carro **pega fogo** (fumaça + chamas + perde velocidade) e a 0% **explode** — explosões causam dano em cadeia nos carros próximos!
- **Corações = vidas** (começa com 3, máximo 5): explosão custa 1 coração e 15 moedas; incêndio que queima tudo custa 1 coração; corações a 0 → tela de **FIM DE JOGO** com placar e botão de recomeçar
- **Economia fechada**: missões pagam moedas + 1 estrela (delegacia +15, parque +5, incêndio +20, bandido +25) · a cada **5 estrelas** ganha 1 coração · o **hospital** cura +1 coração (ou +10 moedas se já estiver cheio) · **oficina** conserta gastando moedas
- **Oficina**: pare no círculo verde da garagem e gaste moedas para consertar (1 moeda = 5 de vida), com faíscas e som de chave de boca — sem moedas, o conserto para

### Poderes especiais (ESPAÇO)

| Veículo | Poder |
|---|---|
| Carro de Polícia | Atira estrelas que danificam o carro do bandido até ele explodir |
| Caminhão de Bombeiro | Jato d'água que apaga incêndios |
| Caminhão de Lixo | TURBO-aspirador + **combo**: catar lixo rápido multiplica o pagamento no Aterro (até x9); sacos dourados valem +3 de combo |
| Esportivo Vermelho / Azul | **Drift automático** nas curvas (fumaça, marcas de pneu, pontos que viram moedas) + **TURBO** com medidor |
| Helicóptero | **Redemoinho**: levanta carros de NPC, atordoa o bandido e aspira o lixo do alto (voa por cima de tudo, sem colisão) |

### Eventos aleatórios

- **Roubo ao cofre** — um bandido rouba o banco e foge pelas ruas. Persiga com a polícia e acerte 5 estrelas nele antes que escape (60s). Recompensa: +15 moedas, +3 estrelas.
- **Incêndio** — delegacia, hospital, parque, banco ou torres pegam fogo. Apague com o bombeiro (75s) antes que queime tudo. Recompensa: +3 corações, +10 moedas.

## Detalhes técnicos

- Cidade procedural: 20 quarteirões, prédios com extrusão pseudo-3D, praça com fonte, parque, estacionamento, torres com heliponto
- Vida ambiente: 8 carros de NPC, pássaros, sombras de nuvens, fumaça de escapamento, marcas de pneu
- Colisões com prédios e outros carros (faíscas, tranco e quique) e explosões quando um tiro acerta um carro — fogo, fumaça, onda de choque e marca de queimado no asfalto; NPCs renascem depois. Dá até para atropelar o bandido!
- Ciclo do lixo com combo: carros explodidos deixam pneu e sucata na rua → caminhão cata (a caçamba enche visualmente, máx. 8) → despeja no Aterro pagando 5 moedas × combo (pegar lixo rápido sobe o multiplicador até x9; saco dourado raro dá +3) → os montes do aterro crescem a cada descarga
- Drift com física de deslizamento (ângulo de movimento separado do ângulo do carro), fumaça, marcas de pneu e placar que vira moedas ao soltar
- Helicóptero com rotor animado pairando acima da cidade; o redemoinho gira carros de NPC no ar (eles caem de volta) e atordoa o bandido para a polícia terminar o serviço
- Web Audio API: motor, buzina, tiros, água, turbo, sirenes — tudo sintetizado, zero assets
- GPS por BFS na malha viária, com redução de velocidade em curvas
