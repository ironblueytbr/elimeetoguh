import Link from 'next/link'
import { AdminLogin } from '@/components/admin-login'

export const metadata = { title: 'Connexion administration | Elimé & Oguh', robots: { index: false, follow: false } }

export default function AdminLoginPage() {
  return <main className="admin-shell"><div className="admin-card"><Link href="/" className="admin-home">← RETOUR AU SITE</Link><p className="eyebrow">ELIMÉ & OGUH · ESPACE PRIVÉ</p><h1>Ravi de vous retrouver.</h1><p>Connectez-vous pour accéder à votre espace administrateur.</p><AdminLogin/></div></main>
}
