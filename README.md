# Namedrop

Site: https://ruiffilho.github.io/namedrop/

Jogos de mapa: digite o nome de um país, idioma, moeda ou religião, de um município do Brasil, de um distrito de São Paulo, de uma linha ou estação de trem e metrô ou de uma rua de Rio Grande (RS) e veja o lugar ganhar cor. Site estático, com login opcional pelo Firebase.

## Ligar o login (plano gratuito Spark)

1. Em console.firebase.google.com, crie um projeto. O Google Analytics é opcional e o jogo não usa.
2. Em Authentication, ative os provedores **Google** e **E-mail/senha**.
3. Em Authentication > Settings > Domínios autorizados, adicione `ruiffilho.github.io` (ou o domínio do site).
4. Em Firestore Database, crie o banco em modo de produção, região `southamerica-east1` (São Paulo).
5. Na aba Regras do Firestore, cole o conteúdo de `firestore.rules` e publique.
6. Em Configurações do projeto > Seus apps, registre um app **Web** e copie `apiKey`, `authDomain`, `projectId` e `appId` para `config.js`.

Com `config.js` vazio, o jogo funciona sem login e salva só no navegador.

## Arquivos

- `index.html`: menu, com `brasil.svg`, `sp.svg`, `trilhos.svg` e `ruas.svg`
- `municipios/`: jogo dos municípios (`municipios.json`, `curiosidades.json`)
- `paises/`, `paises-e-territorios/`, `idiomas/`, `moedas/`, `religioes/`: jogos do mundo, todos com os dados de `mundo/mundo.json`
- `sao-paulo/`: jogo dos 96 distritos da capital paulista (`distritos.json`)
- `trilhos-sp/`: jogo das linhas e estações de metrô e trem da Grande São Paulo (`trilhos.json`)
- `ruas/`: jogo das ruas de Rio Grande (`ruas.json`)
- `conta.js`, `config.js`, `firebase.js`: login e progresso, usados por todos os jogos
- `firestore.rules`: cada pessoa só acessa o próprio progresso
- `topojson.js`: topojson-client 3.1.0
- `municipios.json` e `curiosidades.json` na raiz são cópias da versão antiga e não são mais usados

## Fontes

- Municípios: malha do IBGE via luizpedone/municipal-brazilian-geodata; população do Censo Demográfico 2022 (IBGE); países vizinhos do Natural Earth (world-atlas).
- Curiosidades: títulos de Capital Nacional das leis federais (Planalto, 2007 a 2026); estádios e países da Wikipédia, com números aproximados. Não devem citar outros municípios, para não dar dica.
- Mundo: contornos do Natural Earth (domínio público), simplificados, em projeção Equal Earth; população, moedas e nomes do Unicode CLDR e do projeto world-countries (ODbL); idiomas oficiais revistos à mão; religião com mais seguidores a partir do CIA World Factbook, com ajustes manuais (Panamá, República Dominicana e casos sem divisão por ramo). Crimeia aparece na Ucrânia, Golã na Síria, Somalilândia na Somália e o norte de Chipre em Chipre. Curiosidades de conhecimento geral.
- Distritos de São Paulo: limites e subprefeituras do GeoSampa (Prefeitura de São Paulo), simplificados, dezembro de 2026; população do Censo 2022 (IBGE), em tabela da Prefeitura. Curiosidades escritas de conhecimento geral.
- Trilhos de São Paulo: traçado e estações do projeto metro-3d (GTFS da SPTrans e trilhos do OpenStreetMap, ODbL); Ambuitá do OpenStreetMap; nomes conferidos nas listas públicas da rede em dezembro de 2026. Só entram estações abertas. Curiosidades de conhecimento geral.
- Ruas: © colaboradores do OpenStreetMap, sob a licença ODbL, extraídas em dezembro de 2026. Vias só com número ou letra não entram na conta; as regiões foram definidas à mão.

Inspirado em cityquiz.io, de Ian Fisher.
