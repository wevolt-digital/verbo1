import type { Metadata } from 'next'
import { Mail, Phone, MapPin } from 'lucide-react'
import OrbitBackground from '@/components/OrbitBackground'
import SectionReveal from '@/components/SectionReveal'
import ContactForm from '@/components/ContactForm'

export const metadata: Metadata = {
  title: 'Contato',
  description: 'Entre em contato com a VERBO. Solicite uma proposta de internet via satélite para sua empresa ou propriedade.',
}

export default function ContatoPage() {
  return (
    <>
      <section className="min-h-[52vh] flex items-center pt-[72px] relative overflow-hidden">
        <OrbitBackground />
        <div className="relative z-10 max-w-6xl mx-auto px-[5%] w-full">
          <SectionReveal><span className="inline-block px-4 py-1.5 rounded-full bg-[rgba(11,181,233,0.1)] border border-[rgba(11,181,233,0.25)] text-[#0BB5E9] text-xs font-semibold uppercase tracking-widest mb-6">Fale Conosco</span></SectionReveal>
          <SectionReveal delay={0.1}><h1 className="text-[clamp(2.8rem,6vw,5rem)] font-extrabold leading-[1.1] tracking-[-0.03em] mb-4">Vamos <span className="gradient-text">conectar</span> você</h1></SectionReveal>
          <SectionReveal delay={0.2}><p className="text-xl text-[#7A9BB5] max-w-lg leading-relaxed">Nossa equipe entrará em contato em até 24 horas com uma proposta personalizada.</p></SectionReveal>
        </div>
      </section>

      <section className="py-20 px-[5%]">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-[1.1fr_0.9fr] gap-16 items-start">
          <SectionReveal>
            <h2 className="text-2xl font-bold mb-8">Solicite uma <span className="gradient-text">proposta</span></h2>
            <ContactForm />
          </SectionReveal>

          <SectionReveal delay={0.2}>
            <h3 className="font-semibold text-lg mb-5">Contato direto</h3>
            <div className="space-y-3 mb-6">
              {[
                { Icon: Mail,   label: 'E-mail',   value: 'contato@verbo.com.br' },
                { Icon: Phone,  label: 'Telefone', value: '+55 (11) 0000-0000' },
                { Icon: MapPin, label: 'Endereço', value: 'São Paulo, SP — Brasil' },
              ].map(c => (
                <div key={c.label} className="flex items-center gap-4 bg-white/[0.03] border border-[rgba(11,181,233,0.12)] rounded-2xl p-5 transition-all duration-300 hover:border-[rgba(11,181,233,0.3)]">
                  <div className="w-11 h-11 rounded-xl bg-[rgba(11,181,233,0.1)] flex items-center justify-center flex-shrink-0 text-[#0BB5E9]"><c.Icon size={20} strokeWidth={1.5} /></div>
                  <div><strong className="block text-sm font-semibold mb-0.5">{c.label}</strong><span className="text-[#7A9BB5] text-sm">{c.value}</span></div>
                </div>
              ))}
            </div>

            <a
              href="https://wa.me/5500000000000"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-3 w-full py-4 rounded-xl font-semibold text-white transition-all duration-200 hover:-translate-y-0.5"
              style={{ background: 'linear-gradient(135deg,#128C7E,#25D366)', boxShadow: '0 0 25px rgba(37,211,102,0.2)' }}
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/></svg>
              Falar no WhatsApp
            </a>

            <div className="mt-6 p-5 bg-white/[0.03] border border-[rgba(11,181,233,0.12)] rounded-2xl">
              <h4 className="text-sm font-semibold text-[#0BB5E9] mb-2">⏱ Tempo de resposta</h4>
              <p className="text-[#7A9BB5] text-sm leading-relaxed">Nossa equipe atende de segunda a sexta das 8h às 18h. Solicitações fora do horário são respondidas no próximo dia útil.</p>
            </div>
          </SectionReveal>
        </div>
      </section>
    </>
  )
}
