import Link from 'next/link'

const empresa = [
  { href: '/sobre', label: 'Sobre' },
  { href: '/politicas', label: 'Políticas' },
  { href: '/contato', label: 'Contato' },
]
const solucoes = ['Agronegócio', 'Logística', 'Governo', 'Empresas']

export default function Footer() {
  return (
    <footer className="bg-[#0A1628] border-t border-[rgba(11,181,233,0.12)] pt-16 pb-8 px-[5%]">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-10">
        <div className="md:col-span-2">
          <div className="text-2xl font-extrabold gradient-text mb-3">VERBO</div>
          <p className="text-[#7A9BB5] text-sm leading-relaxed max-w-xs">
            O movimento que conecta. Internet via satélite de alta performance para onde outras tecnologias não chegam.
          </p>
        </div>
        <div>
          <h4 className="text-[0.7rem] font-bold uppercase tracking-widest text-[#7A9BB5] mb-4">Empresa</h4>
          <ul className="space-y-2">
            {empresa.map(({ href, label }) => (
              <li key={href}><Link href={href} className="text-[#7A9BB5] hover:text-white text-sm transition-colors">{label}</Link></li>
            ))}
          </ul>
        </div>
        <div>
          <h4 className="text-[0.7rem] font-bold uppercase tracking-widest text-[#7A9BB5] mb-4">Soluções</h4>
          <ul className="space-y-2">
            {solucoes.map(s => (
              <li key={s}><span className="text-[#7A9BB5] text-sm">{s}</span></li>
            ))}
          </ul>
        </div>
      </div>
      <div className="max-w-6xl mx-auto mt-12 pt-6 border-t border-[rgba(11,181,233,0.08)] flex flex-col sm:flex-row items-center justify-between gap-2">
        <p className="text-[#7A9BB5] text-xs">© {new Date().getFullYear()} VERBO. Todos os direitos reservados.</p>
        <p className="text-[#7A9BB5] text-xs">Internet Via Satélite · Conectividade Global</p>
      </div>
    </footer>
  )
}
