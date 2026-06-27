# Como publicar o site (passo a passo)

Você não precisa instalar nada no PC. O site é compilado na nuvem.

## Parte 1 — Subir o código pro GitHub (uma vez)

1. Crie uma conta grátis em https://github.com (se ainda não tiver).
2. Clique em **New repository**. Nome: `ia-alternativas`. Deixe **público**. Crie.
3. Na página do repositório vazio, clique em **uploading an existing file**.
4. Arraste TODA a pasta `ia-alternativas` (todos os arquivos e subpastas) para lá.
   - NÃO suba a pasta `node_modules` nem `dist` (elas nem existem ainda, então tudo bem).
5. Clique em **Commit changes**.

> Alternativa sem arrastar: me avise e eu te passo os 4 comandos de git.

## Parte 2 — Publicar no Cloudflare Pages (uma vez)

1. Crie conta grátis em https://dash.cloudflare.com/sign-up
2. No menu, vá em **Workers & Pages** → **Create** → aba **Pages** → **Connect to Git**.
3. Autorize o GitHub e escolha o repositório `ia-alternativas`.
4. Configure o build:
   - **Framework preset:** `Astro`
   - **Build command:** `npm run build`
   - **Build output directory:** `dist`
5. Clique em **Save and Deploy**. Em ~2 minutos o site estará no ar.
6. O Cloudflare te dá uma URL tipo `https://ia-alternativas.pages.dev`. Me mande essa URL.

## Parte 3 — Avisar o Google (uma vez)

1. Acesse https://search.google.com/search-console
2. Adicione a propriedade usando a URL `.pages.dev` que o Cloudflare te deu.
3. Em **Sitemaps**, envie: `sitemap-index.xml`

Pronto. A partir daí, toda vez que adicionarmos conteúdo (eu gero, você faz upload no GitHub),
o site se reconstrói e republica sozinho.

## Atualizar a URL no código

Depois que tiver sua URL real, me avise. Preciso trocar o endereço em dois arquivos
(`astro.config.mjs` e `public/robots.txt`) — eu faço isso pra você.
