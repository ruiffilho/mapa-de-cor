# Municípios do Brasil

Quiz: digite o nome de um município e o território inteiro é pintado no mapa. Site estático, com login opcional pelo Firebase.

## Ligar o login (plano gratuito Spark)

1. Em console.firebase.google.com, crie um projeto. O Google Analytics é opcional e o jogo não usa.
2. Em Authentication, ative os provedores **Google** e **E-mail/senha**.
3. Em Authentication > Settings > Domínios autorizados, adicione `ruiffilho.github.io` (ou o domínio do site).
4. Em Firestore Database, crie o banco em modo de produção, região `southamerica-east1` (São Paulo).
5. Na aba Regras do Firestore, cole o conteúdo de `firestore.rules` e publique.
6. Em Configurações do projeto > Seus apps, registre um app **Web** e copie `apiKey`, `authDomain`, `projectId` e `appId` para `config.js`.

Com `config.js` vazio, o jogo funciona sem login e salva só no navegador.

## Arquivos

- `index.html`: o jogo
- `conta.js`: login e sincronização
- `config.js`: dados do projeto Firebase (públicos por natureza; a proteção vem das regras)
- `firestore.rules`: cada pessoa só acessa o próprio progresso
- `municipios.json`: limites municipais simplificados e população do Censo 2022
- `curiosidades.json`: curiosidades escritas à mão, por código do IBGE; as demais são calculadas em `index.html`
- `firebase.js`, `topojson.js`: bibliotecas (Firebase 13.5.0, topojson-client 3.1.0)

Fontes: malha do IBGE via luizpedone/municipal-brazilian-geodata, população do Censo Demográfico 2022 (IBGE, tabela SIDRA 9514, conferida com a 4709), países vizinhos do Natural Earth (world-atlas). Inspirado em cityquiz.io, de Ian Fisher.

Curiosidades: títulos de Capital Nacional conferidos nas leis federais do Planalto (2007 a 2026); capacidades de estádios e população de países, da Wikipédia; todos aproximados. As curiosidades não devem citar outros municípios, para não dar dica.
