# Apresentações (`apresentacoes`)

Monorepo para centralizar e publicar apresentações estáticas (HTML/CSS/JS) em um único repositório com **GitHub Pages**.

## Estrutura

```text
apresentacoes/
├── index.html                  # Catálogo principal das apresentações
├── shared/                     # Recursos compartilhados opcionais (fontes, estilos, scripts)
├── educa-digital/              # Apresentação Educa+ Digital
├── .github/workflows/pages.yml # Deploy automático no GitHub Pages
└── .nojekyll                   # Desativa processamento Jekyll no Pages
```

## Como adicionar uma nova apresentação

1. Crie uma subpasta na raiz com o slug da apresentação (ex.: `minha-apresentacao/`).
2. Garanta que o ponto de entrada seja `minha-apresentacao/index.html`.
3. **Regra de caminhos**: use apenas caminhos relativos (`./assets/...` ou `assets/...`), nunca caminhos iniciando com `/` (ex.: `/assets/...`), para que tudo funcione corretamente dentro da subpasta no GitHub Pages.
4. Adicione um novo card no `index.html` da raiz apontando para `./minha-apresentacao/`.
5. Faça `git commit` e `git push` para `main` — o workflow publica automaticamente.

## Preview local

Na raiz do repositório:

```bash
python -m http.server 8080
```

Acesse `http://localhost:8080/` para ver o catálogo e `http://localhost:8080/educa-digital/` para testar a subpasta.
