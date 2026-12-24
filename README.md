# Allsports

Catálogo público de aplicações Android, preparado para GitHub Pages.

## Estrutura

- `index.html`: página inicial.
- `assets/style.css`: estilos responsivos.
- `assets/app.js`: pesquisa, filtros e renderização do catálogo.
- `assets/logo.svg`: logótipo.
- `apps.json`: dados públicos das aplicações.

## Adicionar uma aplicação

Acrescenta objetos ao array em `apps.json`:

```json
[
  {
    "name": "Nome da aplicação",
    "description": "Descrição curta e informativa.",
    "category": "Ferramentas",
    "version": "1.0.0",
    "size": "25 MB",
    "icon": "assets/apps/minha-app.png",
    "downloadUrl": "https://servidor-exemplo.com/minha-app.apk"
  }
]
```

Usa apenas ficheiros que tens autorização para distribuir. Confirma a origem, a integridade e a segurança dos APKs antes de os publicar. Identifica claramente o programador e a fonte da aplicação sempre que possível.

## Ativar GitHub Pages

No repositório, abre **Settings → Pages**. Em **Build and deployment**, escolhe **Deploy from a branch**, seleciona a branch `main` e a pasta `/ (root)`, depois guarda.

O endereço esperado será `https://bigset09.github.io/allsports/`.
