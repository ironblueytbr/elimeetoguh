import 'server-only'
import { eq } from 'drizzle-orm'
import { pgTable, text } from 'drizzle-orm/pg-core'
import { headers } from 'next/headers'
import { auth } from '@/lib/auth'
import { db } from '@/lib/db'

const siteAdmin = pgTable('site_admin', { userId: text('userId').primaryKey() })

export async function getAdministrator() {
  const session = await auth.api.getSession({ headers: await headers() })
  if (!session?.user) return null
  const administrators = await db.select({ userId: siteAdmin.userId }).from(siteAdmin).where(eq(siteAdmin.userId, session.user.id)).limit(1)
  return administrators.length ? session.user : null
}
