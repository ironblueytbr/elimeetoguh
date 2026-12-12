import Link from 'next/link'
import { redirect } from 'next/navigation'
import { getAdministrator } from '@/lib/admin'
import { AdminSignOut } from '@/components/admin-sign-out'

export const metadata = { title: 'Administration | Elimé & Oguh', robots: { index: false, follow: false } }

export default async function AdminPage() {
  const administrator = await getAdministrator()
  if (!administrator) redirect('/admin/connexion')
  return <main className="admin-shell"><div className="admin-card"><Link href="/" className="admin-home">← RETOUR AU SITE</Link><p className="eyebrow">ELIMÉ & OGUH · ESPACE PRIVÉ</p><h1>Bonjour, {administrator.name}.</h1><p>La connexion est active. L’édition du contenu n’est pas encore disponible : elle doit d’abord être sécurisée.</p><AdminSignOut/></div></main>
}
