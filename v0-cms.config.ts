import { z } from 'zod'
import { defineCollection, defineConfig, fields } from 'v0-cms/config'

export default defineConfig({
  collections: {
    recettes: defineCollection({
      label: 'Recettes',
      body: false,
      titleField: 'titre',
      schema: z.object({
        titre: z.string().min(1), description: fields.textarea(), image: fields.image(),
        categorie: z.enum(['Gâteaux', 'Biscuits', 'Desserts au chocolat', 'Crèmes et mousses', 'Desserts fruités', 'Autres créations']),
        preparation: z.string(), cuisson: z.string(), difficulte: z.string(),
        ingredients: fields.markdown(), etapes: fields.markdown(), conseils: fields.markdown().optional(),
        publie: z.boolean().default(false),
      }),
    }),
    galerie: defineCollection({
      label: 'Galerie', body: false, titleField: 'legende',
      schema: z.object({ legende: z.string(), image: fields.image(), ordre: z.number().default(0), publie: z.boolean().default(false) }),
    }),
    videos: defineCollection({
      label: 'Vidéos', body: false, titleField: 'titre',
      schema: z.object({ titre: z.string(), description: fields.textarea(), url: fields.url(), miseEnAvant: z.boolean().default(false), publie: z.boolean().default(false) }),
    }),
    pages: defineCollection({
      label: 'Textes du site', body: false, titleField: 'titre',
      schema: z.object({ titre: z.string(), contenu: fields.markdown() }),
    }),
  },
})
