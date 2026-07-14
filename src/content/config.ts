import { defineCollection, z } from 'astro:content';

const projects = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    summary: z.string(), // resumo curto pro card da listagem
    category: z.enum(['Dados', 'Backend', 'Web']),
    stack: z.array(z.string()), // ex: ["Python", "Pandas", "Power BI"]
    coverImage: z.string(), // caminho em /public/images
    githubUrl: z.string().url(),
    liveUrl: z.string().url().optional(), // se algum dia tiver demo hospedada
    featured: z.boolean().default(false),
    order: z.number().default(0), // controla a ordem de exibição
  }),
});

export const collections = { projects };
