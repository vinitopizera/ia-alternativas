# RISKS.md

## Técnicos

### OG Image inexistente
- **Problema:** `Base.astro` referencia `/og-default.png` que não existe em `public/`
- **Impacto:** Compartilhamentos no WhatsApp/Twitter sem preview de imagem
- **Solução:** Criar imagem 1200x630px e salvar em `public/og-default.png`

### Sitemap manual desatualizado
- **Problema:** `public/sitemap.xml` precisa ser atualizado manualmente a cada nova página
- **Impacto:** Google demora mais para indexar páginas novas
- **Solução:** Lembrar de atualizar sitemap após cada deploy com páginas novas

### @astrojs/sitemap removido
- **Problema:** O plugin de sitemap automático foi removido por causar erro de build
- **Impacto:** Sitemap não é gerado automaticamente
- **Nota:** Não tentar reinstalar sem testar localmente primeiro

## De negócio

### Aprovação do afiliado Writesonic
- **Risco:** Candidatura pode ser recusada ou demorar
- **Mitigation:** Candidatar-se a ElevenLabs e Murf AI em paralelo

### Comissão menor que esperada
- **Nota:** Writesonic paga 20%/12 meses (não 30% vitalício como estimado inicialmente)
- **Impacto:** Receita menor por indicação; compensado por volume de páginas

### Dependência de um afiliado
- **Risco:** Writesonic aparece em 4 páginas mas ainda não tem link aprovado
- **Mitigation:** Diversificar com ElevenLabs, Murf AI, HeyGen

### Indexação lenta
- **Risco:** Site novo sem backlinks; Google pode demorar 4-12 semanas para indexar
- **Mitigation:** Sitemap submetido; schema markup implementado; aguardar

## Operacional

### Deploy manual
- **Risco:** Toda atualização requer rodar build + wrangler manualmente
- **Comando completo:**
```powershell
$env:Path = [System.Environment]::GetEnvironmentVariable("Path","Machine") + ";" + [System.Environment]::GetEnvironmentVariable("Path","User")
cd "D:\claude code\ia-alternativas"
npx astro build
npx wrangler pages deploy dist --project-name ia-alternativas --branch main
```

### Wrangler login expira
- **Risco:** Token do Cloudflare pode expirar
- **Solução:** Rodar `npx wrangler login` novamente (abre browser para autenticação)
- **Conta:** vipideol@gmail.com

### Preços desatualizados
- **Risco:** Preços de ferramentas mudam frequentemente
- **Mitigation:** Cada artigo já tem aviso "Preços mudam — confirme no site oficial"
- **Ação recomendada:** Revisar preços nos JSONs a cada 3 meses
