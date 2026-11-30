# Análise antes da correção da implantação

## Estado encontrado em 29/11/2026
- TanStack Start 1.168.61, Router 1.170.42, React 19, Vite 8.1.7, Nitro 3.0.260603-beta. Versões efetivamente instaladas e lockfile mantidos.
- O pacote de configuração do projeto já registra TanStack, React, Tailwind, aliases e Nitro. Adicionar novamente esses plugins ou combinar Nitro e @cloudflare/vite-plugin duplicaria a integração.
- Nitro 3 instalado possui integração oficial cloudflare-module e gera Wrangler com entrypoint, binding ASSETS, regras de módulos e redirecionamento .wrangler/deploy/config.json. Sua documentação aceita um Wrangler na raiz, mesclado à saída.
- O wrapper tipado aceita preset, deployConfig e nodeCompat, mas não cloudflare.wrangler. A tentativa de configurar Wrangler nesse campo causou erro de tipos; será movida para wrangler.json na raiz.
- 36 mídias de produtos/páginas + 12 de avaliações = 48 originais disponíveis (47 imagens + 1 vídeo). Antes da transferência eram ponteiros CDN, não os arquivos binários no Git. Download inicial concluído e tamanhos conferidos. Há imagens PNG com nome .webp: conferir assinatura e acertar a extensão sem alterar os bytes.
- Logotipo desenhado no próprio código; favicon.svg e favicon.ico existentes. Nenhuma necessidade de substituição ou redesenho.
- Catálogo estático: 20 produtos, 13 categorias, variações e preços aprovados em EUR. Cesta/favoritos locais, separados da loja brasileira.
- Checkout já está comercialmente bloqueado; não há pagamentos ou pedidos confirmados a migrar. Conta e rastreamento não constituem sistemas ativos de autenticação/pedidos.
- Clientes de Lovable Cloud presentes, mas nenhum cadastro de produtos dependente de banco. Preservar clientes gerados, middleware de autenticação e CSRF.
- Recomendações usam serviço Lovable AI e exigem LOVABLE_API_KEY no servidor externo. Hospedagem independente não significa retirar o serviço de IA ou migrar banco/auth sem autorização.
- Fontes Google, WhatsApp e Instagram são integrações externas existentes, não arquivos de imagem ausentes.
- Não há credenciais Cloudflare disponíveis para publicar nem acesso verificável ao estado de sincronização do GitHub.

## Alterações planejadas
1. Corrigir integração única Nitro → Workers, sem mudar o desenvolvimento Lovable.
2. Manter arquivos originais no public/images e corrigir extensões/caminhos; manter ponteiros antigos apenas como registro de origem.
3. Instalar Wrangler com versão fixada, documentar build/deploy, CI GitHub e variáveis públicas/segredos separados.
4. Verificar inventário, testes existentes, páginas, cesta, imagens e compilação emitida automaticamente pelo ambiente; testar artefato em workerd quando disponível.
5. Entregar relatório com resultados e limites, sem afirmar publicação ou sincronização remota não verificadas.
