# Bloqueio de canais no YouTube

Extensão para o Edge/Chrome que esconde e trava canais, vídeos e pesquisas do YouTube pelo nome.

## Instalar
1. Abrir `edge://extensions` e ligar o **Modo do desenvolvedor**.
2. **Carregar sem pacote** e escolher esta pasta.
3. Em **Detalhes**, marcar **Permitir no InPrivate**.

## Acrescentar um nome
Escrever em `lista.json` (`bloqueados` esconde e trava; `pesquisas` trava só a busca pela palavra inteira).
A extensão lê o arquivo a cada 10 s. Conferir com `node teste.js`.

Mexer em `content.js` ou `manifest.json` pede **Recarregar** na tela de extensões.

## O que não cobre
Só lê texto (título, canal, descrição), não a imagem. Não vale para outro navegador, TV ou celular.
