import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { SiteHeader } from '@/components/site-header'
import { RecipeCatalog } from '@/components/recipe-catalog'
import { cms } from '@/lib/cms'

export const metadata: Metadata = { title: 'Nos recettes | Elimé & Oguh', description: 'Découvrez les recettes gourmandes du laboratoire sucré d’Elimé et Oguh.' }

export default async function RecipesPage() {
  const entries = await cms.getEntries('recettes')
  const recipes = entries.filter(entry => entry.data.publie).map(entry => ({ slug: entry.slug, ...entry.data }))

  return <><SiteHeader/><main>
    <section className="collection-hero"><div className="section-wrap collection-hero-inner"><div className="collection-intro"><p className="eyebrow"><span className="tiny-line"/> LE CARNET GOURMAND</p><h1>Des recettes à <em>partager.</em></h1><p>Des idées sucrées, une pincée de folie et beaucoup de gourmandise. Bienvenue dans notre carnet de recettes.</p><a href="#carnet" className="text-link">EXPLORER LE CARNET <ArrowRight size={16}/></a></div><div className="collection-image"><Image src="/images/tarte.png" alt="Tartelette aux fraises, photographie d’illustration" fill sizes="(max-width: 760px) 100vw, 45vw" priority/><span>LE PLAISIR DE FAIRE SOI-MÊME</span></div></div></section>
    <section id="carnet" className="recipes section-space"><div className="section-wrap"><div className="section-heading centered"><p className="eyebrow">À VOS FOURNEAUX</p><h2>Notre carnet <em>gourmand.</em></h2><p>Choisis ton envie du moment et retrouve toutes nos recettes ici.</p></div><RecipeCatalog recipes={recipes}/></div></section>
    <section className="collection-bottom section-wrap"><p className="eyebrow">ENCORE UN PEU DE GOURMANDISE ?</p><h2>La suite se passe <em>en vidéo.</em></h2><Link className="button button-dark" href="/videos">DÉCOUVRIR NOS VIDÉOS <ArrowRight size={16}/></Link></section>
  </main></>
}
