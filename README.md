# Mr Guarda Chuva — Europa

Loja em espanhol, com catálogo e preços em EUR preservados. Hospedagem preparada para Cloudflare Workers com arquivos estáticos incluídos no repositório.

## Desenvolvimento

Use Bun 1.4.4 e Node 22 ou posterior. Não troque versões fixadas do TanStack, Nitro ou Vite para realizar a implantação.

```sh
bun install --frozen-lockfile
bun run dev
```

O ambiente Lovable continua usando a mesma configuração de desenvolvimento.

## Cloudflare Workers

```sh
bun run check:assets
bun run test -- --maxWorkers=2
bun run build
bun run deploy:check
bun run deploy
```

Configure primeiro as variáveis e segredos descritos em [docs/cloudflare-deploy.md](docs/cloudflare-deploy.md). O build gera a configuração final de Wrangler; não publique apenas a pasta de imagens como um site estático.

- [Análise da compatibilidade](docs/cloudflare-analysis.md)
- [Guia de implantação e GitHub](docs/cloudflare-deploy.md)
- [Inventário de mídia e integridade](docs/media-inventory.json)

Todas as 48 mídias originais estão em `public/images`, além dos dois favicons existentes. Os antigos ponteiros em `src/assets` permanecem como registro de origem, mas não são importados pela loja.

As vendas estão ativadas com Stripe em EUR, com frete grátis e endereço internacional de entrega. Os 32 preços das variações usam identificadores do catálogo Stripe. Banco e serviço de recomendações não foram migrados pela preparação da hospedagem.
