import Image from 'next/image'
import { notFound } from 'next/navigation'
import { Content } from 'v0-cms/react'
import { cms } from '@/lib/cms'

export default async function RecipePage({ params }: { params: Promise<{ slug: string }> }) {
  const recipe = await cms.getEntry('recettes', (await params).slug)
  if (!recipe || !recipe.data.publie) notFound()
  const r = recipe.data
  return <main className="recipe-page section-wrap"><a className="text-link" href="/#recettes">← RETOUR AUX RECETTES</a><p className="eyebrow">{r.categorie}</p><h1>{r.titre}</h1><p>{r.description}</p><p>{r.preparation} de préparation · {r.cuisson} de cuisson · {r.difficulte}</p><Image src={r.image} alt={r.titre} width={1200} height={700}/><div className="recipe-details"><section><h2>Ingrédients</h2><Content markdown={r.ingredients}/></section><section><h2>Préparation</h2><Content markdown={r.etapes}/>{r.conseils && <><h2>Nos conseils</h2><Content markdown={r.conseils}/></>}</section></div></main>
}
