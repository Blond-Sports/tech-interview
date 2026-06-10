import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Blond — Accréditations',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr">
      <body className="bg-gray-50 min-h-screen">
        <header className="bg-white border-b px-6 py-4">
          <span className="font-semibold text-gray-900">Blond</span>
          <span className="ml-2 text-sm text-gray-500">Gestion des accréditations</span>
        </header>
        <main className="max-w-3xl mx-auto px-6 py-8">
          {children}
        </main>
      </body>
    </html>
  )
}
