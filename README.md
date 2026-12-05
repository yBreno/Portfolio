# Portfólio Breno Redusino

Portfólio estático em React, TypeScript, Vite e CSS. A home, o catálogo, o contato e o estudo de caso S.E.N.T.R.A. têm versões em português e inglês.

## Rodar no Windows

Use Node.js 24 LTS ou uma versão compatível com o campo `engines` do projeto.

```powershell
npm.cmd ci
npm.cmd run dev
```

Abra o endereço indicado pelo Vite. O site usa a base `/Portfolio/`, que corresponde ao caminho do projeto no GitHub Pages.

```powershell
npm.cmd run build
npm.cmd run preview
```

O build valida o TypeScript e gera `dist/`. A navegação com fragmentos de URL permite abrir o case e suas seções diretamente no Pages.

## Organização

- `src/content/` reúne o conteúdo da home, a navegação e as seções do S.E.N.T.R.A.
- `src/main.tsx` controla a navegação, o idioma e as seleções interativas.
- `src/motion.ts` concentra os efeitos de movimento e respeita a preferência do sistema por movimento reduzido.
- `obsoleto/` guarda o portfólio anterior com a estrutura de arquivos original.

## Publicar no GitHub Pages

1. Revise o pull request e confira o build antes da troca.
2. Quando a versão revisada estiver na branch `main`, selecione **GitHub Actions** em **Settings → Pages → Build and deployment → Source**.
3. Em **Actions**, execute **Validar portfólio e publicar no Pages** pela branch `main` e confirme a abertura em `https://ybreno.github.io/Portfolio/`.

Pull requests compilam o site para revisão. A publicação é manual e usa apenas `dist/`.
