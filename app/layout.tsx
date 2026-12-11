import type { Metadata, Viewport } from 'next'
import { Cormorant_Garamond, Montserrat } from 'next/font/google'
import './globals.css'

const heading = Cormorant_Garamond({ subsets: ['latin'], weight: ['400', '500', '600', '700'], variable: '--font-heading' })
const body = Montserrat({ subsets: ['latin'], variable: '--font-body' })

export const metadata: Metadata = {
  title: 'Elimé & Oguh Cuisine | Notre laboratoire sucré',
  description: 'Deux cuisiniers, beaucoup trop de chocolat. Découvrez l’univers gourmand d’Elimé et Oguh et devenez juge de leurs prochaines vidéos.',
}
export const viewport: Viewport = { themeColor: '#F5EFE5', colorScheme: 'light' }
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="fr" className="bg-background"><body className={`${heading.variable} ${body.variable} font-sans antialiased`}>{children}</body></html>
}
