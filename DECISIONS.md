# DECISIONS.md

## Nicho e estratégia

**Decisão:** Focar em "Melhores alternativas ao [SaaS específico]" em PT-BR
**Motivo:** Termos genéricos ("melhores ferramentas de IA") dominados por CNN Brasil, TechTudo. Termos de nicho (Jasper, Copy.ai) têm baixa concorrência em PT-BR e afiliados recorrentes naturais.

**Decisão:** Português do Brasil como idioma principal
**Motivo:** Concorrência muito menor que inglês; afiliados pagam igual; mercado subatendido.

## Stack técnica

**Decisão:** Astro (static site) + Cloudflare Pages
**Motivo:** Build no servidor do Cloudflare (usuário não precisa rodar npm local), grátis, rápido, ideal para SEO.

**Decisão:** Conteúdo em JSON (não MDX nem banco de dados)
**Motivo:** Simples de escalar, fácil de editar, permite rota dinâmica `[slug].astro` gerando N páginas de 1 template.

**Decisão:** Remover @astrojs/sitemap
**Motivo:** Causava erro de build "Cannot read properties of undefined (reading 'reduce')". Substituído por sitemap.xml manual no `public/`.

## Monetização

**Decisão:** Priorizar Writesonic como afiliado principal
**Motivo:** 20% recorrente por 12 meses; aparece naturalmente em múltiplas páginas (jasper, copy-ai, grammarly, chatgpt); encaixe genuíno no conteúdo.

**Decisão:** Afiliado Writesonic via FirstPromoter (affiliates.writesonic.com)
**Nota:** Comissão é 20%/12 meses (não 30% vitalício como estimado inicialmente — confirmado na página do programa).

## Design

**Decisão:** Tema dark (#07090f base) com acentos azul/violeta
**Motivo:** Mercado de IA usa dark themes; credibilidade técnica; contraste adequado.

**Decisão:** Dados de prós/contras e notas numéricas nos JSONs
**Motivo:** Aumenta credibilidade percebida; permite tabela comparativa; diferencia do concorrente genérico.

**Decisão:** Schema markup rico (FAQ + Article + Breadcrumb + WebSite)
**Motivo:** Rich snippets no Google aumentam CTR; FAQ schema pode aparecer como perguntas diretas nos resultados.

## Segurança

**Decisão:** Headers via `public/_headers` (Cloudflare Pages)
**Motivo:** Proteção sem servidor; zero configuração extra; HSTS + CSP + anti-clickjacking grátis.

## Contas

**Decisão:** Usar conta Google vipideol@gmail.com para Cloudflare e Search Console
**Motivo:** Preferência do usuário (separado do e-mail pessoal marcosolivs@gmail.com).
