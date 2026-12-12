'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { createAuthClient } from 'better-auth/react'

const authClient = createAuthClient()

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
      const result = await authClient.signIn.email({ email: String(form.get('email')), password: String(form.get('password')) })
      if (result.error) { setError('Impossible de se connecter avec ces identifiants.'); return }
      router.push('/admin')
      router.refresh()
    } catch {
      setError('La connexion est momentanément indisponible.')
    } finally { setBusy(false) }
  }

  return <form onSubmit={submit} className="admin-form"><label htmlFor="email">Adresse e-mail</label><input id="email" name="email" type="email" autoComplete="username" required maxLength={254}/><label htmlFor="password">Mot de passe</label><input id="password" name="password" type="password" autoComplete="current-password" required maxLength={128}/>{error && <p role="alert" className="admin-error">{error}</p>}<button className="button button-dark" type="submit" disabled={busy}>{busy ? 'CONNEXION…' : 'SE CONNECTER'}</button></form>
}
