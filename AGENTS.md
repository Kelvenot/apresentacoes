---
description: Diretrizes do monorepo de apresentações Kelvenot/apresentacoes
---

# Regras do Repositório `apresentacoes`

- **Subpastas por apresentação**: Crie cada nova apresentação em `<slug>/index.html` (nunca crie um repositório GitHub separado por apresentação).
- **Caminhos relativos obrigatórios**: Em HTML, CSS e JS, use apenas caminhos relativos (`./assets/...` ou `assets/...`). Nunca use caminhos iniciando com `/` (ex.: `/assets/...`), pois quebram em subpastas no GitHub Pages.
- **Catálogo raiz (`index.html`)**:
  - Adicione um novo `<a class="card" href="./<slug>/">` na `.grid` sempre que incluir uma apresentação.
  - Mantenha a animação ambiente de fundo (`.bg-animation`) e **não adicione** rodapé (`<footer>`) com texto na página principal.
- **Deploy**: Faça commit e `git push` para `main` (`.github/workflows/pages.yml` publica automaticamente em `https://kelvenot.github.io/apresentacoes/`).
