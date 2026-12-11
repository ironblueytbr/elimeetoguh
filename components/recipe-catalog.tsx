'use client'

import { useState } from 'react'
import { Search, ArrowUpRight } from 'lucide-react'
import Image from 'next/image'

export type Recipe = { slug: string; titre: string; description: string; image: string; categorie: string; preparation: string; cuisson: string; difficulte: string }
const categories = ['Tout', 'Gâteaux', 'Biscuits', 'Desserts au chocolat', 'Crèmes et mousses', 'Desserts fruités', 'Autres créations']
export function RecipeCatalog({ recipes }: { recipes: Recipe[] }) {
  const [category, setCategory] = useState('Tout')
  const [query, setQuery] = useState('')
  const visible = recipes.filter(r => (category === 'Tout' || r.categorie === category) && `${r.titre} ${r.description}`.toLocaleLowerCase('fr').includes(query.toLocaleLowerCase('fr')))
  return <div className="catalog"><div className="catalog-controls"><div className="filters" aria-label="Catégories de recettes">{categories.map(c => <button key={c} className={category === c ? 'active' : ''} aria-pressed={category === c} onClick={() => setCategory(c)}>{c}</button>)}</div><label className="search"><Search size={17} /><span className="sr-only">Rechercher une recette</span><input value={query} onChange={e => setQuery(e.target.value)} placeholder="Rechercher..." /></label></div>
    {visible.length ? <div className="recipe-grid">{visible.map(r => <article className="recipe-card" key={r.slug}><Image src={r.image} alt="" width={800} height={600} /><p className="eyebrow">{r.categorie}</p><h3>{r.titre}</h3><p>{r.description}</p><p>{r.preparation} de préparation · {r.cuisson} de cuisson · {r.difficulte}</p><a className="text-link" href={`/recettes/${r.slug}`}>VOIR LA RECETTE <ArrowUpRight size={16}/></a></article>)}</div> : <div className="empty-recipes"><span className="empty-star">✳</span><p>{recipes.length ? 'Aucune recette ne correspond à votre recherche.' : 'Notre laboratoire prépare ses premières créations... Revenez bientôt !'}</p><span>LES BONNES CHOSES PRENNENT UN PEU DE TEMPS</span></div>}
  </div>
}
