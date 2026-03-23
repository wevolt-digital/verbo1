import type { Metadata } from 'next'
import './globals.css'
import Header from './components/Header'
import Footer from './components/Footer'

export const metadata: Metadata = {
  title: { default: 'VERBO — Internet Via Satélite', template: '%s | VERBO' },
  description: 'VERBO conecta empresas, agronegócio e operações remotas com internet via satélite de alta performance. Cobertura nacional, instalação rápida.',
  keywords: ['internet via satélite', 'conectividade remota', 'internet para áreas remotas', 'conectividade corporativa', 'internet empresarial via satélite'],
  openGraph: { type: 'website', siteName: 'VERBO', title: 'VERBO — Internet Via Satélite', description: 'Conectividade via satélite premium para onde outras tecnologias não chegam.' },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <body>
        <a href="#main-content" className="sr-only focus:not-sr-only">Ir para o conteúdo principal</a>
        <Header />
        <main id="main-content">{children}</main>
        <Footer />
      </body>
    </html>
  )
}
