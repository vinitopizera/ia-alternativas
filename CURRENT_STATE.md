# CURRENT_STATE.md

## Site ao vivo
URL: https://ia-alternativas.pages.dev
Status: ✅ Online, 23 páginas buildadas

## Páginas existentes (23 total)
| Página | Arquivo | Afiliado |
|--------|---------|----------|
| / | index.astro | — |
| /sobre | sobre.astro | — |
| /privacidade | privacidade.astro | — |
| /alternativas/chatgpt | chatgpt.json | Writesonic |
| /alternativas/jasper | jasper.json | Writesonic |
| /alternativas/notion-ai | notion-ai.json | — |
| /alternativas/copy-ai | copy-ai.json | Writesonic |
| /alternativas/grammarly | grammarly.json | Writesonic |
| /alternativas/midjourney | midjourney.json | — |
| /alternativas/elevenlabs | elevenlabs.json | — |
| /alternativas/github-copilot | github-copilot.json | — |
| /alternativas/runway-ml | runway-ml.json | — |
| /alternativas/synthesia | synthesia.json | — |
| /alternativas/canva-pro | canva-pro.json | — |
| /alternativas/cursor | cursor.json | — |
| /alternativas/descript | descript.json | — |
| /alternativas/zapier | zapier.json | — |
| /alternativas/murf-ai | murf-ai.json | — |
| /alternativas/make | make.json | — |
| /alternativas/adobe-firefly | adobe-firefly.json | — |
| /alternativas/perplexity | perplexity.json | — |
| /alternativas/notion | notion.json | — |
| /alternativas/bing-copilot | bing-copilot.json | Writesonic |

## Arquivos críticos
```
D:\claude code\ia-alternativas\
├── src/
│   ├── layouts/Base.astro        # Layout global, CSS, scripts, header, footer
│   ├── pages/
│   │   ├── index.astro           # Homepage com stats, trust bar, grid
│   │   ├── sobre.astro           # Página sobre/metodologia
│   │   ├── privacidade.astro     # Política de privacidade (LGPD)
│   │   └── alternativas/
│   │       └── [slug].astro      # Template de artigo (comparison table, cards, FAQ)
│   └── data/alternativas/        # 15 arquivos JSON de conteúdo
├── public/
│   ├── _headers                  # Headers HTTP de segurança (Cloudflare)
│   ├── robots.txt
│   └── sitemap.xml               # 18 URLs com lastmod 2026-06-27
└── astro.config.mjs              # site: 'https://ia-alternativas.pages.dev'
```

## Google Search Console
- Propriedade verificada: https://ia-alternativas.pages.dev
- Método: Tag HTML (meta tag no Base.astro)
- Sitemap submetido: sitemap.xml (versão anterior com 7 URLs)
- **Pendente:** resubmeter sitemap com as 18 URLs atuais

## Afiliado Writesonic
- Status: candidatura enviada (27/06/2026)
- Comissão: 20% recorrente por 12 meses
- Plataforma: FirstPromoter (affiliates.writesonic.com)
- Aguardando: e-mail de aprovação com link de afiliado
- Após aprovação: substituir `https://writesonic.com` pelo link de afiliado nos JSONs

## Segurança implementada
- `public/_headers` com: X-Frame-Options, CSP, HSTS, X-XSS-Protection, Permissions-Policy
- Sem cookies de rastreamento
- rel="sponsored nofollow noopener" nos links afiliados

## SEO implementado
- Schema FAQ em cada artigo
- Schema Article em cada artigo
- Schema BreadcrumbList em cada artigo
- Schema WebSite + Organization na homepage
- Open Graph + Twitter Card em todas as páginas
- Breadcrumbs visuais nos artigos
- meta robots com max-snippet e max-image-preview

## Variáveis de ambiente / contas
- Cloudflare: conta vipideol@gmail.com
- Google Search Console: vipideol@gmail.com
