import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';

// Ao publicar no GitHub Pages, ajuste "site" e "base" para o seu repositório.
// Ex: site: 'https://seu-usuario.github.io', base: '/nome-do-repo'
export default defineConfig({
  site: 'https://seu-usuario.github.io',
  integrations: [tailwind()],
});
