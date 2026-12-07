# Bárbara & Rafael — Site de Casamento

Site do casamento de Bárbara e Rafael (**25 de fevereiro de 2028 · 16h30 · Villa Vezzane, Mairiporã/SP**), construído com React, TanStack Start, Vite e Tailwind CSS v4.

- **Aplicação publicada:** https://barbara-e-rafael.lovable.app
- **Editor no Lovable:** https://lovable.dev/projects/6fc709d8-c034-44a3-bd65-60cdbca345a5

## Estrutura do projeto

```text
├── public/                 # Arquivos estáticos servidos na raiz (favicon, robots.txt)
├── src/
│   ├── assets/             # Fotos do casal (.asset.json), local e monograma
│   ├── components/
│   │   ├── ui/             # Primitivos de UI utilizados pelo projeto
│   │   └── wedding/        # Seções e ornamentos da página do casamento
│   ├── data/               # Conteúdo do site (casal, galeria, padrinhos, presentes, pix, FAQ)
│   ├── hooks/              # Hooks React (ex.: animação de reveal ao rolar)
│   ├── lib/                # Utilitários (Pix estático, stub de backend, classes, erros)
│   ├── routes/             # Rotas do TanStack Router (__root.tsx e index.tsx)
│   └── test/               # Configuração e testes com Vitest
├── AGENTS.md               # Convenções do projeto e integração com o Lovable
├── package.json            # Dependências e scripts
└── vite.config.ts          # Configuração do Vite e TanStack Start
```

## Conteúdo e estado atual

- O conteúdo das seções fica centralizado em `src/data/*`. Seções com listas vazias (`story`, `reception`, `gifts`, `groomsmen`) permanecem ocultas automaticamente em `src/routes/index.tsx` (ou exibem aviso de "em andamento" no caso de padrinhos).
- O envio de confirmação de presença e mural de recados usa atualmente o stub `src/lib/backend.ts` até que um back-end seja conectado.

## Desenvolvimento local

```sh
bun install
bun run dev
```

### Scripts disponíveis

| Comando             | Descrição                                           |
| ------------------- | --------------------------------------------------- |
| `bun run dev`       | Inicia o servidor de desenvolvimento Vite           |
| `bun run build`     | Gera o build de produção                            |
| `bun run preview`   | Pré-visualiza o build localmente                    |
| `bun run lint`      | Executa ESLint + verificação de formatação Prettier |
| `bun run typecheck` | Executa verificação de tipos com `tsc --noEmit`     |
| `bun run format`    | Formata os arquivos com Prettier                    |
| `bun run test`      | Executa a suíte de testes com Vitest                |
