# PROJECT.md — IA Alternativas

## Visão geral
Site de comparativos programáticos de ferramentas de IA em português (PT-BR).
Monetização via links de afiliados recorrentes (SaaS).

## Stack
- **Framework:** Astro 4.16.0 (static site)
- **Hosting:** Cloudflare Pages (free tier)
- **Domínio:** https://ia-alternativas.pages.dev
- **Deploy:** `npx wrangler pages deploy dist --project-name ia-alternativas --branch main`
- **Build:** `npx astro build`
- **Node:** v24.18.0 / npm 11.16.0
- **Diretório:** `D:\claude code\ia-alternativas\`

## Modelo de negócio
- Páginas "Melhores alternativas ao [SaaS]" em PT-BR
- SEO de cauda longa (baixa concorrência vs. mídia grande)
- Afiliados recorrentes: comissão mensal por assinatura indicada
- Afiliado principal: **Writesonic** (20% recorrente por 12 meses) — cadastro enviado, aguardando aprovação

## Arquitetura de conteúdo
- Dados em JSON: `src/data/alternativas/*.json`
- Rota dinâmica: `src/pages/alternativas/[slug].astro`
- Homepage: `src/pages/index.astro`
- Layout global: `src/layouts/Base.astro`
- Páginas estáticas: `sobre.astro`, `privacidade.astro`

## Schema JSON de cada ferramenta (campos obrigatórios)
```json
{
  "slug": "nome-da-ferramenta",
  "alvo": "Nome da Ferramenta",
  "titulo": "...",
  "descricao": "...",
  "intro": "...",
  "criterio": "...",
  "tools": [{
    "nome": "", "emoji": "", "tags": [],
    "nota": 0.0, "preco_tier": 1,
    "resumo": "", "ideal": "", "preco": "",
    "url": "", "afiliado": false,
    "pros": [], "cons": []
  }],
  "veredito": "...",
  "faq": [{ "p": "", "r": "" }]
}
```
- `preco_tier`: 1=grátis/barato, 2=médio, 3=caro, 4=premium
- `afiliado: true` = link com `rel="sponsored nofollow noopener"`
