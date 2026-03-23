import type { Metadata } from 'next'
import Link from 'next/link'
import { Target, Telescope, Sparkles } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import OrbitBackground from '@/components/OrbitBackground'
import SectionReveal from '@/components/SectionReveal'
import CTASection from '@/components/CTASection'

export const metadata: Metadata = {
  title: 'Sobre',
  description: 'Conheça a VERBO, empresa de conectividade via satélite comprometida com o movimento que conecta.',
}

const chips = ['Movimento','Ação','Conexão','Inovação','Confiança','Tecnologia','Orbital','Global','Dinâmica','Confiabilidade','Modernidade','Performance']
const values: { Icon: LucideIcon; title: string; text: string }[] = [
  { Icon: Target, title: 'Missão', text: 'Democratizar o acesso à internet de qualidade em todo o território nacional, eliminando barreiras geográficas e acelerando o desenvolvimento de regiões remotas.' },
  { Icon: Telescope, title: 'Visão', text: 'Ser a principal referência em conectividade via satélite na América Latina, reconhecida pela confiabilidade, inovação e impacto positivo no desenvolvimento econômico.' },
  { Icon: Sparkles, title: 'Valores', text: 'Movimento, confiança, inovação e compromisso. Acreditamos que toda empresa merece conexão de qualidade, independente de onde esteja.' },
]

export default function SobrePage() {
  return (
    <>
      {/* HERO */}
      <section className="min-h-[65vh] flex items-center pt-[72px] relative overflow-hidden">
        <OrbitBackground intensity={0.85} />
        <div className="relative z-10 max-w-6xl mx-auto px-[5%] w-full">
          <SectionReveal><span className="inline-block px-4 py-1.5 rounded-full bg-[rgba(11,181,233,0.1)] border border-[rgba(11,181,233,0.25)] text-[#0BB5E9] text-xs font-semibold uppercase tracking-widest mb-6">Nossa História</span></SectionReveal>
          <SectionReveal delay={0.1}><h1 className="text-[clamp(2.8rem,6vw,5rem)] font-extrabold leading-[1.1] tracking-[-0.03em] mb-6">Somos o <span className="gradient-text">verbo</span><br />que conecta</h1></SectionReveal>
          <SectionReveal delay={0.2}><p className="text-xl text-[#7A9BB5] max-w-[580px] leading-relaxed">Fundada com o propósito de eliminar o isolamento digital, a VERBO nasce da convicção de que conectividade é infraestrutura essencial — não privilégio.</p></SectionReveal>
        </div>
      </section>

      {/* ESSENCE */}
      <section className="py-24 px-[5%]">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <SectionReveal><span className="inline-block px-4 py-1.5 rounded-full bg-[rgba(11,181,233,0.1)] border border-[rgba(11,181,233,0.25)] text-[#0BB5E9] text-xs font-semibold uppercase tracking-widest mb-4">Essência</span></SectionReveal>
            <SectionReveal delay={0.1}><h2 className="text-[clamp(2rem,4vw,3.2rem)] font-bold mb-6">Ação que <span className="gradient-text">conecta</span></h2></SectionReveal>
            {[
              'O nome VERBO não é acidental. <strong class="text-white">Verbos</strong> são ação. São <strong class="text-[#0BB5E9]">movimento</strong>. São a força que transforma intenção em realidade.',
              'Nossa missão é ser o agente de <strong class="text-[#0BB5E9]">conexão</strong> entre pessoas, empresas e oportunidades que a distância insiste em separar.',
              'Com tecnologia de satélites de baixa órbita (LEO), entregamos latência reduzida, alta velocidade e <strong class="text-white">confiabilidade</strong> que transforma operações remotas em negócios competitivos.',
            ].map((p, i) => (
              <SectionReveal key={i} delay={0.15 * (i + 1)}>
                <p className="text-[#7A9BB5] leading-relaxed mb-5 text-[0.95rem]" dangerouslySetInnerHTML={{ __html: p }} />
              </SectionReveal>
            ))}
          </div>
          {/* Orbit SVG visual */}
          <SectionReveal delay={0.2} className="flex items-center justify-center">
            <div className="relative w-72 h-72">
              <svg className="absolute inset-0 w-full h-full" style={{ animation: 'orbitSpin2 25s linear infinite' }} viewBox="0 0 288 288" fill="none">
                <ellipse cx="144" cy="144" rx="125" ry="48" stroke="rgba(11,181,233,0.3)" strokeWidth="1"/>
              </svg>
              <svg className="absolute inset-0 w-full h-full" style={{ animation: 'orbitSpin2 35s linear infinite reverse' }} viewBox="0 0 288 288" fill="none">
                <ellipse cx="144" cy="144" rx="105" ry="86" stroke="rgba(26,65,140,0.4)" strokeWidth="1"/>
              </svg>
              <svg className="absolute inset-0 w-full h-full" style={{ animation: 'orbitSpin2 50s linear infinite' }} viewBox="0 0 288 288" fill="none">
                <ellipse cx="144" cy="144" rx="76" ry="125" stroke="rgba(11,181,233,0.15)" strokeWidth="1"/>
              </svg>
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-4 h-4 rounded-full bg-[#0BB5E9]" style={{ boxShadow: '0 0 24px #0BB5E9, 0 0 8px #fff' }} />
              <div className="absolute top-1/2 left-1/2 w-2.5 h-2.5 rounded-full bg-white" style={{ boxShadow: '0 0 10px #0BB5E9', marginLeft: '-5px', marginTop: '-5px', animation: 'satOrbit3 8s linear infinite', transformOrigin: '0 0' }} />
            </div>
          </SectionReveal>
        </div>
      </section>

      {/* VALUES */}
      <section className="py-24 px-[5%] bg-[#0A1628] text-center">
        <div className="max-w-6xl mx-auto">
          <SectionReveal><span className="inline-block px-4 py-1.5 rounded-full bg-[rgba(11,181,233,0.1)] border border-[rgba(11,181,233,0.25)] text-[#0BB5E9] text-xs font-semibold uppercase tracking-widest mb-4">Propósito</span></SectionReveal>
          <SectionReveal delay={0.1}><h2 className="text-[clamp(2rem,4vw,3.2rem)] font-bold mb-10"><span className="gradient-text">Missão, Visão</span> e Valores</h2></SectionReveal>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 text-left">
            {values.map((v, i) => (
              <SectionReveal key={v.title} delay={0.1 * i}>
                <div className="bg-white/[0.03] border border-[rgba(11,181,233,0.15)] rounded-2xl p-8 transition-all duration-300 hover:border-[rgba(11,181,233,0.4)] hover:-translate-y-1">
                  <v.Icon size={28} strokeWidth={1.5} className="mb-4 text-[#0BB5E9]" />
                  <h3 className="font-semibold text-[#0BB5E9] mb-3">{v.title}</h3>
                  <p className="text-[#7A9BB5] text-sm leading-relaxed">{v.text}</p>
                </div>
              </SectionReveal>
            ))}
          </div>
        </div>
      </section>

      {/* CHIPS */}
      <section className="py-24 px-[5%] text-center">
        <div className="max-w-4xl mx-auto">
          <SectionReveal><span className="inline-block px-4 py-1.5 rounded-full bg-[rgba(11,181,233,0.1)] border border-[rgba(11,181,233,0.25)] text-[#0BB5E9] text-xs font-semibold uppercase tracking-widest mb-4">Identidade</span></SectionReveal>
          <SectionReveal delay={0.1}><h2 className="text-[clamp(2rem,4vw,3.2rem)] font-bold mb-8">A personalidade <span className="gradient-text">da marca</span></h2></SectionReveal>
          <SectionReveal delay={0.2}>
            <div className="flex flex-wrap gap-3 justify-center">
              {chips.map(c => (
                <span key={c} className="px-5 py-2 rounded-full bg-[rgba(11,181,233,0.08)] border border-[rgba(11,181,233,0.2)] text-[#0BB5E9] text-sm font-semibold cursor-default transition-all duration-250 hover:bg-[rgba(11,181,233,0.15)] hover:border-[#0BB5E9] hover:scale-105">
                  {c}
                </span>
              ))}
            </div>
          </SectionReveal>
        </div>
      </section>

      <CTASection
        title='Vamos construir <span class="gradient-text">conexão</span> juntos?'
        subtitle="Fale com nosso time e descubra a solução ideal para a sua operação."
        primaryLabel="Entre em Contato"
        primaryHref="/contato"
        secondaryLabel="← Voltar ao início"
        secondaryHref="/"
      />

      <style>{`
        @keyframes orbitSpin2 { from { transform: rotateX(60deg) rotateZ(0deg); } to { transform: rotateX(60deg) rotateZ(360deg); } }
        @keyframes satOrbit3 {
          0%   { transform: translateX(120px) translateY(0px); }
          25%  { transform: translateX(0px) translateY(-50px); }
          50%  { transform: translateX(-120px) translateY(0px); }
          75%  { transform: translateX(0px) translateY(50px); }
          100% { transform: translateX(120px) translateY(0px); }
        }
      `}</style>
    </>
  )
}
