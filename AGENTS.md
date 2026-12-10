---
description: Diretrizes do monorepo de apresentações Kelvenot/apresentacoes
---

# Regras do Repositório `apresentacoes`

- **Subpastas por apresentação**: Crie cada nova apresentação em `<slug>/index.html` (nunca crie um repositório GitHub separado por apresentação).
- **Isolamento de escopo**: Trate o menu inicial (`index.html` e ativos compartilhados da raiz) separadamente de cada apresentação (`<slug>/`). Ao auditar ou editar o catálogo raiz, não inclua mudanças ou verificações internas das apresentações (e vice-versa), salvo se solicitado explicitamente.
- **Caminhos relativos obrigatórios**: Em HTML, CSS e JS, use apenas caminhos relativos (`./assets/...` ou `assets/...`). Nunca use caminhos iniciando com `/` (ex.: `/assets/...`), pois quebram em subpastas no GitHub Pages.
- **Catálogo raiz (`index.html`)**:
  - Adicione um novo `<a class="card" href="./<slug>/">` na `.grid` sempre que incluir uma apresentação.
  - Mantenha a animação ambiente de fundo (`.bg-animation`) e **não adicione** rodapé (`<footer>`) com texto na página principal.
- **Deploy e confirmação via checkbox**: Ao concluir alterações locais prontas para publicação, pergunte sempre usando um **checkbox interativo** (`ask_question` com `is_multi_select: true`) se o usuário deseja fazer `commit` e `git push` para `main` (`.github/workflows/pages.yml` publica automaticamente em `https://kelvenot.github.io/apresentacoes/`). Só publique após aprovação.
