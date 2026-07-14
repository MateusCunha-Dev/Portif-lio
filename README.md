# Portfólio de Dados & Backend

Site estático feito com **Astro + Tailwind CSS**, pensado para vitrine de projetos de Dados
e Java/backend via estudos de caso em Markdown.

## Como rodar localmente

```bash
npm install
npm run dev
```

Acesse `http://localhost:4321`.

## Como adicionar um novo projeto

1. Crie um arquivo em `src/content/projects/nome-do-projeto.md`
2. Preencha o frontmatter (título, resumo, categoria, stack, imagem de capa, link do GitHub)
3. Escreva o estudo de caso no corpo do Markdown (Problema → Solução → Resultados)
4. Coloque a imagem de capa em `public/images/`

A página `/projetos/nome-do-projeto` é gerada automaticamente — não precisa mexer em código.

## Onde personalizar

- **Nome, bio, contato**: `src/components/Hero.astro`, `About.astro`, `Contact.astro`, `Footer.astro`
- **Skills**: `src/components/Skills.astro`
- **Cores/fontes**: `tailwind.config.mjs`
- **CV**: coloque seu PDF em `public/cv.pdf`

## Deploy gratuito

**Vercel / Netlify**: conecte o repositório do GitHub, ambos detectam Astro automaticamente
(build command `npm run build`, output `dist/`). Nenhuma configuração extra é necessária.

**GitHub Pages**: ajuste `site` e `base` em `astro.config.mjs` para o endereço do seu repositório
antes do build, e use a action oficial `withastro/action` no workflow do GitHub Actions.

## Próximos passos sugeridos

- Adicionar mais 2-3 estudos de caso (mínimo 1 de Dados, 1 de Java, 1 de Web)
- Trocar todos os placeholders (nome, links, textos "escreva aqui") pelo seu conteúdo real
- Rodar `npx astro check` antes de cada deploy para pegar erros de tipagem
