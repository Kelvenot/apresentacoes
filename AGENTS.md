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
- **Prévia local obrigatória antes do deploy**: Ao concluir alterações locais, suba um servidor local em segundo plano (`IsDaemon: true`) e disponibilize o link clicável via artefato `.url.json` (`http://localhost:<PORT>/<slug>/`) para que o usuário possa verificar a cópia local antes de publicar.
- **Deploy e confirmação via checkbox**: Somente após disponibilizar a prévia local, pergunte usando um **checkbox interativo** (`ask_question` com `is_multi_select: true`) se o usuário deseja fazer `commit` e `git push` para `main` (`.github/workflows/pages.yml` publica automaticamente em `https://kelvenot.github.io/apresentacoes/`). Só publique após aprovação.
