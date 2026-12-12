'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { createAuthClient } from 'better-auth/react'
import { usernameClient } from 'better-auth/client/plugins'

const authClient = createAuthClient({ plugins: [usernameClient()] })

export function AdminLogin() {
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)
  const router = useRouter()

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setError('')
    setBusy(true)
    const form = new FormData(event.currentTarget)
    try {
      const result = await authClient.signIn.username({ username: String(form.get('username')).trim(), password: String(form.get('password')) })
      if (result.error) { setError('Impossible de se connecter avec ces identifiants.'); return }
      router.push('/admin')
      router.refresh()
    } catch {
      setError('La connexion est momentanément indisponible.')
    } finally { setBusy(false) }
  }

  return <form onSubmit={submit} className="admin-form"><label htmlFor="username">Nom d’utilisateur</label><input id="username" name="username" type="text" autoComplete="username" required minLength={3} maxLength={30}/><label htmlFor="password">Mot de passe</label><input id="password" name="password" type="password" autoComplete="current-password" required maxLength={128}/>{error && <p role="alert" className="admin-error">{error}</p>}<button className="button button-dark" type="submit" disabled={busy}>{busy ? 'CONNEXION…' : 'SE CONNECTER'}</button></form>
}
