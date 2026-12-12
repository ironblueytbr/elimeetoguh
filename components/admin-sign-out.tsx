'use client'

import { createAuthClient } from 'better-auth/react'
import { useRouter } from 'next/navigation'

const authClient = createAuthClient()
export function AdminSignOut() {
  const router = useRouter()
  return <button type="button" className="button button-outline admin-signout" onClick={async () => { await authClient.signOut(); router.push('/admin/connexion'); router.refresh() }}>SE DÉCONNECTER</button>
}
