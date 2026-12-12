'use client'

import { useState } from 'react'
import { Menu, X } from 'lucide-react'

const links = [['Accueil', '/#accueil'], ['Notre histoire', '/#histoire'], ['Recettes', '/recettes'], ['Nos créations', '/#creations'], ['Vidéos', '/videos']]
export function SiteHeader() {
  const [open, setOpen] = useState(false)
  return <header className="site-header"><div className="header-inner">
    <a href="/#accueil" className="brand" aria-label="Elimé et Oguh Cuisine, accueil"><span>ELIMÉ <i>&</i> OGUH</span><small>CUISINE DE DESSERTS</small></a>
    <nav className={`nav-links ${open ? 'is-open' : ''}`} aria-label="Navigation principale">{links.map(([label, href]) => <a key={href} href={href} onClick={() => setOpen(false)}>{label}</a>)}<a className="mobile-judge" href="/#juge" onClick={() => setOpen(false)}>Devenir juge</a></nav>
    <a className="header-cta" href="/#juge">DEVENIR JUGE <span>↗</span></a>
    <button className="menu-button" aria-label={open ? 'Fermer le menu' : 'Ouvrir le menu'} aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
  </div></header>
}
