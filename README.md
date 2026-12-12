# Gama Chess Analyzer

Aplicativo web instalável (PWA) para celular Android e computador Windows/macOS/Linux.

## O que já está incluído
- Tabuleiro interativo e navegação lance a lance.
- Importação de PGN colado ou por arquivo `.pgn`.
- Exemplo de partida para testar.
- Interface em português, adaptável a celular e desktop.
- Base PWA: pode ser instalada pelo navegador e mantém os arquivos principais em cache.
- Integração inicial com Stockfish no navegador.

## Como testar
A aplicação usa módulos JavaScript e precisa ser servida por HTTP/HTTPS (não abra `index.html` diretamente como arquivo).

1. Extraia a pasta.
2. Publique os arquivos em um host estático HTTPS (por exemplo, GitHub Pages, Netlify ou Cloudflare Pages), ou rode um servidor local.
3. Abra o endereço publicado no Chrome ou Edge.

Para servidor local com Python:
```bash
python -m http.server 8000
```
Depois acesse `http://localhost:8000`.

## Instalar no celular
No Android, abra o endereço HTTPS no Chrome, toque no menu ⋮ e escolha **Instalar app** ou **Adicionar à tela inicial**.

## Instalar no computador
No Chrome ou Edge, abra o endereço HTTPS. Use o ícone de instalação na barra de endereço ou Menu > **Instalar Gama Chess Analyzer**. Ele abre em janela própria, como um programa.

## Sobre o Stockfish
O motor é carregado por um Worker hospedado junto ao aplicativo. O Worker importa o build Stockfish 19 lite single-threaded do CDN e aponta o WebAssembly para o mesmo diretório do pacote. A primeira carga exige internet. O app não envia PGNs a um servidor próprio.

## Limitações desta primeira versão
- A análise atual calcula a melhor resposta do motor em cada posição e mostra a avaliação; ainda não classifica com rigor todos os lances como brilhante, excelente, imprecisão, erro ou blunder.
- A avaliação apresentada é a avaliação da posição analisada, não uma nota oficial do Chess.com.
- O motor usa o build `stockfish-19-lite-single.js` e seu arquivo WASM correspondente no CDN. O arquivo `engine-worker.js`, servido pela mesma origem do app, inicializa o motor e resolve o caminho do WASM.
- Para publicar com URL própria, é necessário hospedar a pasta em um serviço HTTPS. O ZIP contém o aplicativo, mas não cria uma hospedagem pública automaticamente.

