import Link from 'next/link'
import { redirect } from 'next/navigation'
import { getAdministrator } from '@/lib/admin'
import { AdminSignOut } from '@/components/admin-sign-out'

export const metadata = { title: 'Administration | Elimé & Oguh', robots: { index: false, follow: false } }

export default async function AdminPage() {
  const administrator = await getAdministrator()
  if (!administrator) redirect('/admin/connexion')
  return <main className="admin-shell"><div className="admin-card"><Link href="/" className="admin-home">← RETOUR AU SITE</Link><p className="eyebrow">ELIMÉ & OGUH · ESPACE PRIVÉ</p><h1>Bonjour, {administrator.name}.</h1><p>La gestion sécurisée du contenu est encore en cours de configuration. Le tableau de contenu de la prévisualisation reste disponible séparément dans v0.</p><AdminSignOut/></div></main>
}
