# Bárbara & Rafael

Site de casamento em React, TanStack Start e Tailwind CSS. Um Worker serve o site e a API, com um banco Cloudflare D1 por ambiente.

## Desenvolvimento no WSL

Use Node.js 24 e Bun no Ubuntu. O Bun instala as versões do `bun.lock`. Se as dependências já estiverem instaladas, basta executar `npm run dev`.

```sh
bun install --frozen-lockfile
npm run cf:types
npm run dev
```

O servidor usa a porta 8080 por padrão. Consulte a URL impressa pelo Vite se a porta estiver ocupada. O comando aplica as migrações locais pendentes antes de iniciar o Worker. Os dados locais ficam em `.wrangler/state` e não exigem login na Cloudflare.

Abra `/api/health` na mesma origem do site. A resposta deve conter `status` igual a `ok` e `environment` igual a `development`. O código HTTP 503 indica que o banco ou o esquema inicial está indisponível.

## Ambientes

| Ambiente | Worker | Banco D1 | Build |
| --- | --- | --- | --- |
| Local | barbara-e-rafael-dev | barbara-e-rafael-dev (simulado) | `npm run build` |
| Homologação | barbara-e-rafael-staging | barbara-e-rafael-staging | `npm run build:staging` |
| Produção | barbara-e-rafael | barbara-e-rafael-production | `npm run build:production` |

O plugin da Cloudflare seleciona o ambiente durante o build. Os scripts de publicação refazem o build antes de publicar. Em CI, selecione o build específico do ambiente e use `npx wrangler deploy` no mesmo diretório após o build. Evite publicar diretamente os artefatos de um build local.

Use `.dev.vars` para segredos locais e configure os segredos remotos separadamente por ambiente. Nunca coloque credenciais em variáveis `VITE_*` ou no repositório.

## Validação e publicação

```sh
npm run lint
npm run typecheck
npm test
npm run build
```

Para administrar recursos remotos pelo WSL, autentique-se com `npx wrangler login`. Confira a conta com `npx wrangler whoami`. Crie novas migrações numeradas em `migrations/` e teste primeiro com `npm run db:migrate:local`. Mantenha as alterações compatíveis com o Worker em execução.

| Ação remota | Homologação | Produção |
| --- | --- | --- |
| Aplicar migrações | `npm run db:migrate:staging` | `npm run db:migrate:production` |
| Publicar Worker e arquivos estáticos | `npm run deploy:staging` | `npm run deploy:production` |

Valide o site e `/api/health` em homologação antes de repetir a sequência em produção. Os comandos de publicação não aplicam migrações remotas.

## Estrutura e escopo

- `src/server.ts` encaminha as rotas de API para `src/server/api.ts` e as páginas para o TanStack Start.
- `wrangler.jsonc` define os Workers, a variável `APP_ENV` e a conexão `DB` de cada ambiente. Execute `npm run cf:types` após alterar os bindings.
- `migrations/0001_invitation.sql` cria as tabelas de confirmações e recados. O envio dos formulários ainda depende da implementação das rotas e da substituição dos stubs em `src/lib/backend.ts`.
- `src/data/` contém o conteúdo do site. Seções vazias ficam ocultas, com aviso em Padrinhos. Os exemplos de presentes são exclusivos do desenvolvimento e não processam pagamentos.
