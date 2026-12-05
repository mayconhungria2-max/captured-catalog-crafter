# Implantação pelo GitHub em Cloudflare Workers

## Arquitetura preservada

TanStack Start → Vite → **Nitro 3 cloudflare-module** → Workers + Static Assets. Não há um segundo adaptador Cloudflare, plugins duplicados, configuração Pages, SPA fallback ou configuração Nitro antiga. O entrypoint `src/server.ts` permanece intacto.

`wrangler.json` da raiz define nome, data de compatibilidade, `nodejs_compat` e observabilidade. Nitro mescla esses campos e gera a configuração final com `main`, `ASSETS`, diretório estático, `no_bundle` e regras ESModule. `.wrangler/deploy/config.json` aponta para a configuração emitida; não copie manualmente os caminhos de saída para a raiz. Em um build externo padrão, Nitro usa `.output`; no Lovable os diretórios de publicação são ajustados pelo ambiente. A configuração gerada, não um caminho fixo, é a fonte de verdade.

Documentação do adaptador: https://nitro.build/deploy/providers/cloudflare

## Variáveis de compilação (públicas)

Configure no ambiente `cloudflare-production` do GitHub ou nas variáveis de build da Cloudflare:

- `VITE_SUPABASE_URL`: endpoint público do backend atual.
- `VITE_SUPABASE_PUBLISHABLE_KEY`: chave publicável atual.
- `VITE_SUPABASE_PROJECT_ID`: identificador usado pelo cliente gerado.

Esses nomes foram mantidos por compatibilidade com os clientes gerados. Use os valores da configuração atual, sem copiar qualquer chave privada. O `.env` gerado já contém apenas configuração pública e não foi alterado. `.env.example` documenta os nomes. Não coloque credenciais privadas no `.env` versionado.

## Configuração do Worker (execução)

Em Workers & Pages → Worker → Settings → Variables and Secrets, configure:

- `SUPABASE_URL`: mesmo endpoint público do backend usado no navegador; não use um endpoint interno exclusivo da hospedagem anterior.
- `SUPABASE_PUBLISHABLE_KEY`: mesma chave publicável.
- `LOVABLE_API_KEY`: segredo privado para o serviço de recomendações já existente; crie/obtenha uma chave autorizada para a sua conta e configure somente no Worker. Sem ela, a loja e a cesta funcionam, mas as recomendações retornam a indisponibilidade já prevista.
- `STRIPE_SECRET_KEY`: chave real autorizada pelo proprietário para o checkout em EUR; obrigatória para abrir pagamentos e confirmar o resultado. Configure somente como segredo do Worker, nunca no GitHub, no código ou em variável `VITE_`.

Alternativamente, após existir o Worker: `bunx wrangler secret put LOVABLE_API_KEY` e `bunx wrangler secret put STRIPE_SECRET_KEY`. Nunca passe o valor na linha de comando nem o adicione ao Git. As configurações públicas de execução também podem ser inseridas por `wrangler secret put SUPABASE_URL` e `wrangler secret put SUPABASE_PUBLISHABLE_KEY`.

Não é necessária uma chave administrativa de banco para os fluxos atuais. Não tente obter a chave administrativa ou senha da instância gerenciada. Banco e autenticação existentes não foram alterados ou apagados; hospedar fora do Lovable não migra esses serviços automaticamente. Se futuramente houver OAuth, configure o domínio Cloudflare como URL de site/redirecionamento permitido no provedor antes de usar login nesse domínio.

## Opção A: Cloudflare Workers Builds conectado ao GitHub

1. Crie/conecte um Worker ao repositório e à branch desejada. Nome: `mr-guarda-chuva-europa` (igual ao Wrangler; altere ambos se escolher outro).
2. Diretório raiz: raiz do repositório. Use Bun 1.4.4 e Node 22+; instalação: `bun install --frozen-lockfile`.
3. Configure as três variáveis públicas de build acima e as configurações de execução no Worker.
4. Build: `bun run check:assets && bun run test -- --maxWorkers=2 && bun run build`.
5. Deploy: `bun run deploy`. O Wrangler instalado usa a configuração gerada e envia código SSR e arquivos estáticos.
6. Não escolha Cloudflare Pages, não configure `public` como único resultado do build e não ative uma segunda integração Vite Cloudflare.

## Opção B: GitHub Actions manual

Workflow: `.github/workflows/cloudflare.yml`; não dispara publicação automática ao salvar código.

1. Crie o ambiente GitHub `cloudflare-production`; adicione as três **Variables** públicas de build.
2. Adicione **Secrets** `CLOUDFLARE_API_TOKEN` e `CLOUDFLARE_ACCOUNT_ID`. Token com permissão Workers Scripts: Edit, limitado à conta de destino; o token deve ter acesso ao envio dos Static Assets. Não o envie no chat ou coloque no código.
3. Configure os segredos de execução no Worker separadamente. O token de implantação não é o segredo da IA.
4. Execute GitHub → Actions → Deploy to Cloudflare Workers → Run workflow. O workflow instala o lockfile, confere mídia, roda testes, compila, faz dry-run e só então publica.

Use A ou B para evitar implantações duplicadas. Depois do primeiro deploy, confirme `/`, URLs individuais de produto, cesta e imagens no domínio da Cloudflare. Não há `CLOUDFLARE_ACCOUNT_ID` ou token gravado neste repositório.

## Comandos locais

```sh
bun install --frozen-lockfile
bun run check:assets
bun run test -- --maxWorkers=2
bun run build
bun run deploy:check
bun run preview:worker
# Em outro terminal, após inspeção e autorização de publicação:
bunx wrangler login
bun run deploy
```

`deploy:check` empacota sem publicar; `preview:worker` executa o resultado no runtime Workers local. Sempre compile antes dos dois para criar o redirecionamento Wrangler. Após o build, também pode conferir as cópias estáticas com `node scripts/check-assets.mjs CAMINHO_DO_DIRETORIO_PUBLICO_GERADO`.

## Limites importantes

- Fotos e vídeo não dependem mais da hospedagem ou proxy de assets do Lovable. Nenhuma imagem original foi substituída.
- Fontes Google, WhatsApp, Instagram, backend e Lovable AI continuam como serviços externos intencionalmente preservados. A hospedagem do site é independente; esta tarefa não remove esses serviços.
- Checkout em EUR está ativado com Stripe, frete grátis e endereço internacional de entrega. O Worker precisa de `STRIPE_SECRET_KEY`; sem esse segredo, catálogo e cesta continuam funcionando, mas o pagamento falha em modo fechado sem cobrança.
- A sincronização remota do GitHub e a publicação na sua conta só podem ser confirmadas após conexão/execução do workflow. Preparar arquivos e commits não confirma um deploy remoto.
- Não exponha `.env` via `public`, não crie segredos com prefixo `VITE_` e não inclua tokens em logs. O arquivo `.gitignore` é gerenciado pela plataforma; antes de adicionar arquivos privados fora do Lovable, confira a política de ignore no repositório local.