'use client'
import { useState, useEffect } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Menu, X } from 'lucide-react'

const links = [
  { href: '/',          label: 'Home' },
  { href: '/sobre',     label: 'Sobre' },
  { href: '/politicas', label: 'Políticas' },
  { href: '/contato',   label: 'Contato' },
]

export default function Header() {
  const pathname = usePathname()
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', handler, { passive: true })
    return () => window.removeEventListener('scroll', handler)
  }, [])

  return (
    <header
      className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-[5%] h-[72px] transition-all duration-300"
      style={{
        background: 'rgba(5,10,20,0.85)',
        backdropFilter: 'blur(20px)',
        borderBottom: scrolled
          ? '1px solid rgba(11,181,233,0.25)'
          : '1px solid rgba(11,181,233,0.12)',
      }}
    >
      {/* Logo */}
      <Link href="/" className="text-2xl font-extrabold tracking-tight gradient-text select-none">
        VERBO
      </Link>

      {/* Desktop nav */}
      <nav className="hidden md:flex items-center gap-8" role="navigation" aria-label="Menu principal">
        {links.map(({ href, label }) => (
          <Link
            key={href}
            href={href}
            className={`text-sm font-medium transition-colors duration-200 ${
              pathname === href ? 'text-white' : 'text-[#7A9BB5] hover:text-white'
            }`}
          >
            {label}
          </Link>
        ))}
      </nav>

      {/* CTA */}
      <Link
        href="/contato"
        className="hidden md:inline-flex items-center gap-2 px-5 py-2 rounded-full border border-[#0BB5E9] text-[#0BB5E9] text-sm font-semibold transition-all duration-250 hover:bg-[#0BB5E9] hover:text-[#050A14]"
      >
        Fale Conosco
      </Link>

      {/* Mobile menu button */}
      <button
        className="md:hidden text-white p-2"
        onClick={() => setOpen(!open)}
        aria-label={open ? 'Fechar menu' : 'Abrir menu'}
      >
        {open ? <X size={22} /> : <Menu size={22} />}
      </button>

      {/* Mobile menu */}
      {open && (
        <div className="absolute top-[72px] left-0 right-0 bg-[#050A14]/95 backdrop-blur-xl border-b border-[rgba(11,181,233,0.15)] flex flex-col p-6 gap-4 md:hidden">
          {links.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              onClick={() => setOpen(false)}
              className={`text-base font-medium py-2 transition-colors ${
                pathname === href ? 'text-[#0BB5E9]' : 'text-[#7A9BB5]'
              }`}
            >
              {label}
            </Link>
          ))}
          <Link
            href="/contato"
            onClick={() => setOpen(false)}
            className="mt-2 w-full text-center px-5 py-3 rounded-full border border-[#0BB5E9] text-[#0BB5E9] font-semibold"
          >
            Fale Conosco
          </Link>
        </div>
      )}
    </header>
  )
}
