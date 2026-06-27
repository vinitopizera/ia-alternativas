# NEXT_STEPS.md

## Prioridade 1 — Imediato (hoje)

### 1. Resubmeter sitemap no Search Console
- Acesse: https://search.google.com/search-console
- Propriedade: https://ia-alternativas.pages.dev
- Menu: Sitemaps → remover o antigo → adicionar `sitemap.xml`
- Motivo: sitemap anterior tinha 7 URLs; agora são 18

### 2. Inserir link de afiliado Writesonic (após aprovação)
- Aguardar e-mail da FirstPromoter/Writesonic
- Obter link único (formato: `https://writesonic.com?via=SEUID`)
- Substituir `"url": "https://writesonic.com"` + `"afiliado": false` por link + `"afiliado": true` em:
  - `chatgpt.json` (ferramenta Writesonic)
  - `jasper.json` (ferramentas Writesonic + Writesonic Chatsonic)
  - `copy-ai.json` (ferramenta Writesonic)
  - `grammarly.json` (ferramenta Writesonic)
- Após editar JSONs: rebuild + deploy

## Prioridade 2 — Esta semana

### 3. Cadastrar mais programas de afiliados
Ferramentas já no site sem afiliado ativo:
| Ferramenta | Programa | Comissão estimada |
|-----------|----------|------------------|
| ElevenLabs | elevenlabs.io/affiliates | ~22% recorrente |
| Murf AI | murf.ai (via PartnerStack) | ~20% |
| Synthesia | synthesia.io/affiliates | ~20% |
| Runway ML | runway.ml | verificar |
| HeyGen | heygen.com/affiliate | ~20% |

### 4. Novas páginas de conteúdo (alta prioridade por volume de busca)
Criar JSONs completos (mesmo formato dos existentes):
- `make.json` — "alternativas ao Make/Integromat" (automação)
- `adobe-firefly.json` — "alternativas ao Adobe Firefly"
- `perplexity.json` — "alternativas ao Perplexity AI"
- `bing-copilot.json` — "alternativas ao Copilot da Microsoft"
- `google-bard.json` — "alternativas ao Google Gemini"
- `notion.json` — "alternativas ao Notion" (sem IA, mais buscado)

### 5. Atualizar sitemap após novas páginas
Adicionar URLs novas ao `public/sitemap.xml`

## Prioridade 3 — Próximas semanas

### 6. Adicionar modificador "grátis" em títulos
Ex: "alternativas gratuitas ao X" — intenção de busca diferente, menos concorrência
Criar variações de páginas ou seções dedicadas

### 7. Interligação interna
Adicionar seção "Veja também" no rodapé de cada artigo linkando para comparativos relacionados

### 8. Monitorar Search Console
- Após 2-4 semanas: verificar quais páginas aparecem nas buscas
- Usar dados reais para priorizar próximas páginas
- Identificar queries com impressões mas sem cliques (oportunidades)
