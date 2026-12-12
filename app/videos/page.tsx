import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, ArrowUpRight, Play } from 'lucide-react'
import { SiteHeader } from '@/components/site-header'
import { cms } from '@/lib/cms'
import { latestYouTubeVideos } from '@/lib/youtube'

export const metadata: Metadata = { title: 'Nos vidéos | Elimé & Oguh', description: 'Retrouvez les aventures culinaires d’Elimé et Oguh en vidéo.' }
const channel = 'https://www.youtube.com/@EliméetOguhcuisine'

export default async function VideosPage() {
  const [entries, latest] = await Promise.all([cms.getEntries('videos'), latestYouTubeVideos()])
  const featured = entries.filter(entry => entry.data.publie).sort((a, b) => Number(b.data.miseEnAvant) - Number(a.data.miseEnAvant)).filter(entry => {
    try { return ['https:', 'http:'].includes(new URL(entry.data.url).protocol) } catch { return false }
  })
  return <><SiteHeader/><main>
    <section className="collection-hero video-collection-hero"><div className="section-wrap collection-hero-inner"><div className="collection-intro"><p className="eyebrow"><span className="tiny-line"/> LE LABORATOIRE EN IMAGES</p><h1>Nos aventures <em>en vidéo.</em></h1><p>Des desserts, des expériences et quelques surprises : retrouve-nous derrière les fourneaux.</p><a className="button button-dark" href={channel} target="_blank" rel="noopener noreferrer"><Play size={14} fill="currentColor"/> NOTRE CHAÎNE YOUTUBE <ArrowUpRight size={16}/></a></div><div className="collection-image"><Image src="/images/mousse.png" alt="Mousses au chocolat, photographie d’illustration" fill sizes="(max-width: 760px) 100vw, 45vw" priority/><span>ELIMÉ & OGUH EN CUISINE</span></div></div></section>
    <section className="section-wrap section-space"><div className="section-heading"><p className="eyebrow">À REGARDER SANS MODÉRATION</p><h2>À la une du <em>labo.</em></h2><p>Nos dernières vidéos et nos coups de cœur, réunis au même endroit.</p></div>
      {(featured.length > 0 || !!latest?.length) ? <div className="collection-video-list">{featured.map(video => <a className="collection-video" key={video.slug} href={video.data.url} target="_blank" rel="noopener noreferrer"><span className="collection-play"><Play size={18} fill="currentColor"/></span><span><strong>{video.data.titre}</strong><small>{video.data.description || 'Voir la vidéo'}</small></span><ArrowUpRight size={18}/></a>)}{latest?.map(video => <a className="collection-video" key={video.id} href={video.url} target="_blank" rel="noopener noreferrer"><span className="collection-play"><Play size={18} fill="currentColor"/></span><span><strong>{video.title}</strong><small>Voir sur YouTube</small></span><ArrowUpRight size={18}/></a>)}</div> : <div className="collection-empty"><p>{latest === null ? 'Les vidéos ne sont pas disponibles ici pour le moment.' : 'Nos premières aventures culinaires arrivent bientôt !'}</p><a className="text-link" href={channel} target="_blank" rel="noopener noreferrer">DÉCOUVRIR LA CHAÎNE <ArrowUpRight size={16}/></a></div>}
    </section>
    <section className="collection-bottom section-wrap"><p className="eyebrow">À TON TOUR DE CUISINER</p><h2>Une envie de <em>sucré ?</em></h2><Link className="button button-dark" href="/recettes">VOIR NOS RECETTES <ArrowRight size={16}/></Link></section>
  </main></>
}
