import Image from 'next/image'
import Link from 'next/link'
import OrbitBackground from '@/components/OrbitBackground'
import SectionReveal from '@/components/SectionReveal'
import AnimatedStats from '@/components/AnimatedStats'
import CTASection from '@/components/CTASection'
import { ArrowRight, Wheat, Truck, Landmark, Settings, CalendarDays, Briefcase, Globe, Zap, Wrench, Target, Radio, Satellite, Signal } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'

const sectors: { Icon: LucideIcon; title: string; desc: string }[] = [
  { Icon: Wheat,        title: 'Agronegócio',      desc: 'Conectividade para fazendas, monitoramento remoto de culturas e gestão rural inteligente.' },
  { Icon: Truck,        title: 'Logística',         desc: 'Rastreamento em tempo real e comunicação contínua para frotas em rotas remotas.' },
  { Icon: Landmark,     title: 'Governo',           desc: 'Conectividade para municípios, escolas e postos de saúde em regiões de difícil acesso.' },
  { Icon: Settings,     title: 'Operações Remotas', desc: 'Plataformas offshore, mineração e canteiros com conectividade garantida.' },
  { Icon: CalendarDays, title: 'Eventos',           desc: 'Banda larga temporária para grandes eventos em locais sem infraestrutura fixa.' },
  { Icon: Briefcase,    title: 'Empresas',          desc: 'Backup e conectividade principal para empresas que não podem arriscar indisponibilidade.' },
]

const benefits = [
  { title: 'Antena compacta de fácil instalação', desc: 'Montagem com kit completo incluso e guia passo a passo' },
  { title: 'Hardware resistente a intempéries', desc: 'Certificação IP67, operação de -40°C a +60°C, ventos de até 200km/h' },
  { title: 'Configuração em menos de 1 hora', desc: 'App de instalação guiada com apontamento automático para satélite' },
  { title: 'Monitoramento remoto em tempo real', desc: 'Dashboard com métricas de rede, alertas e gestão centralizada' },
]

const diffs: { Icon: LucideIcon; title: string; desc: string }[] = [
  { Icon: Globe,  title: 'Cobertura Remota',    desc: 'Chegamos onde a fibra não chega e o 4G não alcança. Do Pantanal à Amazônia.' },
  { Icon: Zap,    title: 'Alta Disponibilidade', desc: '99.9% de uptime com SLA garantido em contrato. Redundância orbital automática.' },
  { Icon: Wrench, title: 'Instalação Rápida',    desc: 'Setup completo em poucas horas com nossa equipe técnica especializada.' },
  { Icon: Target, title: 'Suporte 24/7',         desc: 'Equipe técnica sempre disponível com monitoramento proativo da sua conexão.' },
]

export default function HomePage() {
  return (
    <>
      {/* HERO */}
      <section className="min-h-screen flex items-center pt-[72px] relative overflow-hidden">
        <OrbitBackground />
        <div className="relative z-10 max-w-[860px] mx-auto px-[5%] w-full flex flex-col items-center text-center">
          <SectionReveal>
            <span className="inline-block px-4 py-1.5 rounded-full bg-[rgba(11,181,233,0.1)] border border-[rgba(11,181,233,0.25)] text-[#0BB5E9] text-xs font-semibold uppercase tracking-widest mb-6">
              Conectividade Via Satélite
            </span>
          </SectionReveal>
          <SectionReveal delay={0.1}>
            <h1 className="text-[clamp(2.8rem,6vw,5rem)] font-extrabold leading-[1.1] tracking-[-0.03em] mb-6">
              <span className="gradient-text">Conexão que</span><br />orbita o impossível
            </h1>
          </SectionReveal>
          <SectionReveal delay={0.2}>
            <p className="text-lg text-[#7A9BB5] max-w-[560px] leading-relaxed mb-10">
              VERBO leva internet via satélite de alta performance para onde outras tecnologias não chegam. Do campo ao canteiro de obras.
            </p>
          </SectionReveal>
          <SectionReveal delay={0.3}>
            <div className="flex flex-wrap gap-4 justify-center mb-16">
              <Link
                href="/contato"
                className="inline-flex items-center gap-2 px-8 py-4 rounded-full font-semibold text-white transition-all duration-200 hover:-translate-y-0.5"
                style={{ background: 'linear-gradient(135deg,#1A418C,#0BB5E9)', boxShadow: '0 0 30px rgba(11,181,233,0.3)' }}
              >
                Solicitar Proposta <ArrowRight size={16} />
              </Link>
              <Link
                href="/sobre"
                className="inline-flex items-center gap-2 px-8 py-4 rounded-full font-semibold border border-[rgba(11,181,233,0.5)] text-[#0BB5E9] hover:bg-[rgba(11,181,233,0.1)] transition-all duration-250"
              >
                Conheça a VERBO
              </Link>
            </div>
          </SectionReveal>
          <SectionReveal delay={0.35} className="w-full max-w-[780px]">
            <div className="relative rounded-2xl overflow-hidden border border-[rgba(11,181,233,0.2)]" style={{ boxShadow: '0 0 60px rgba(11,181,233,0.15), 0 0 120px rgba(26,65,140,0.2)' }}>
              <Image
                src="https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?w=900&q=80"
                alt="Satélite em órbita terrestre — tecnologia VERBO"
                width={900}
                height={500}
                className="w-full h-auto block"
                priority
              />
              <div className="absolute inset-0 rounded-2xl" style={{ background: 'linear-gradient(135deg,rgba(11,181,233,0.05) 0%,transparent 60%)' }} />
            </div>
          </SectionReveal>
        </div>
      </section>

      {/* INSTITUTIONAL */}
      <section className="py-24 px-[5%] relative" style={{ background: 'linear-gradient(180deg,#050A14 0%,#0A1628 50%,#050A14 100%)' }}>
        <div className="max-w-6xl mx-auto">
          <SectionReveal>
            <span className="inline-block px-4 py-1.5 rounded-full bg-[rgba(11,181,233,0.1)] border border-[rgba(11,181,233,0.25)] text-[#0BB5E9] text-xs font-semibold uppercase tracking-widest mb-4">Sobre a VERBO</span>
          </SectionReveal>
          <SectionReveal delay={0.1}>
            <h2 className="text-[clamp(2rem,4vw,3.2rem)] font-bold leading-[1.2] tracking-tight mb-0">
              O <span className="gradient-text">movimento</span> que conecta o Brasil
            </h2>
          </SectionReveal>
          <SectionReveal delay={0.15}>
            <div className="h-[2px] my-8 relative overflow-visible">
              <div className="h-full animate-draw-line" style={{ background: 'linear-gradient(90deg,transparent,#0BB5E9,transparent)', width: 0 }} />
            </div>
          </SectionReveal>
          <SectionReveal delay={0.2}>
            <p className="text-[#7A9BB5] text-lg leading-relaxed max-w-[640px] mb-2">
              Somos uma empresa de conectividade via satélite comprometida em levar internet de alta qualidade para negócios, propriedades rurais e operações em locais remotos. Nossa tecnologia orbita para que você nunca fique desconectado.
            </p>
          </SectionReveal>
          <AnimatedStats />
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="py-24 px-[5%] bg-[#0A1628]">
        <div className="max-w-6xl mx-auto text-center">
          <SectionReveal><span className="inline-block px-4 py-1.5 rounded-full bg-[rgba(11,181,233,0.1)] border border-[rgba(11,181,233,0.25)] text-[#0BB5E9] text-xs font-semibold uppercase tracking-widest mb-4">Tecnologia</span></SectionReveal>
          <SectionReveal delay={0.1}><h2 className="text-[clamp(2rem,4vw,3.2rem)] font-bold mb-4">Da <span className="gradient-text">órbita</span> até você</h2></SectionReveal>
          <SectionReveal delay={0.2}><p className="text-[#7A9BB5] text-lg max-w-lg mx-auto mb-14">Entenda como a VERBO transforma sinal espacial em conexão real para o seu negócio.</p></SectionReveal>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 relative">
            <div className="hidden md:block absolute top-8 left-[12.5%] right-[12.5%] h-px" style={{ background: 'linear-gradient(90deg,#1A418C,#0BB5E9,#1A418C)' }} />
            {[
              { Icon: Radio,     title: 'Transmissão', desc: 'Sinal parte dos servidores terrestres com alta velocidade e baixa latência' },
              { Icon: Satellite, title: 'Órbita',       desc: 'Satélite LEO recebe e retransmite o sinal em tempo real de baixa altitude' },
              { Icon: Signal,    title: 'Recepção',     desc: 'Antena compacta capta o sinal com precisão, mesmo em áreas remotas' },
              { Icon: Zap,       title: 'Conexão',      desc: 'Internet de alta qualidade disponível instantaneamente para sua operação' },
            ].map((step, i) => (
              <SectionReveal key={step.title} delay={0.1 * (i + 1)}>
                <div className="relative z-10 text-center px-2">
                  <div className="w-16 h-16 rounded-full border border-[#0BB5E9] flex items-center justify-center text-2xl mx-auto mb-5 animate-step-pulse" style={{ background: 'linear-gradient(135deg,#1A418C,rgba(11,181,233,0.3))', boxShadow: '0 0 20px rgba(11,181,233,0.2)', animationDelay: `${i * 0.75}s` }}>
                    <step.Icon size={22} strokeWidth={1.5} />
                  </div>
                  <h3 className="font-semibold mb-2">{step.title}</h3>
                  <p className="text-[#7A9BB5] text-sm leading-relaxed">{step.desc}</p>
                </div>
              </SectionReveal>
            ))}
          </div>
        </div>
      </section>

      {/* SECTORS */}
      <section className="py-24 px-[5%]">
        <div className="max-w-6xl mx-auto">
          <SectionReveal><span className="inline-block px-4 py-1.5 rounded-full bg-[rgba(11,181,233,0.1)] border border-[rgba(11,181,233,0.25)] text-[#0BB5E9] text-xs font-semibold uppercase tracking-widest mb-4">Mercados</span></SectionReveal>
          <SectionReveal delay={0.1}><h2 className="text-[clamp(2rem,4vw,3.2rem)] font-bold mb-10">Conectamos <span className="gradient-text">todos os setores</span></h2></SectionReveal>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {sectors.map((s, i) => (
              <SectionReveal key={s.title} delay={0.07 * i}>
                <div className="bg-white/[0.03] border border-[rgba(11,181,233,0.15)] rounded-2xl p-7 cursor-default transition-all duration-300 hover:bg-[rgba(11,181,233,0.06)] hover:border-[rgba(11,181,233,0.45)] hover:-translate-y-1.5 hover:shadow-[0_0_30px_rgba(11,181,233,0.12)]">
                  <s.Icon size={28} strokeWidth={1.5} className="mb-4 text-[#0BB5E9]" />
                  <h3 className="font-semibold mb-2">{s.title}</h3>
                  <p className="text-[#7A9BB5] text-sm leading-relaxed">{s.desc}</p>
                </div>
              </SectionReveal>
            ))}
          </div>
        </div>
      </section>

      {/* PRODUCTS */}
      <section className="py-24 px-[5%] bg-[#0A1628]">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <SectionReveal>
              <div className="relative rounded-2xl overflow-hidden border border-[rgba(11,181,233,0.2)]" style={{ boxShadow: '0 0 60px rgba(11,181,233,0.12)' }}>
                <Image src="https://images.unsplash.com/photo-1614728894747-a83421e2b9c9?w=700&q=80" alt="Equipamento de conectividade via satélite VERBO" width={700} height={500} className="w-full h-auto block" />
                <div className="absolute inset-0" style={{ background: 'linear-gradient(135deg,rgba(11,181,233,0.08),transparent)' }} />
              </div>
            </SectionReveal>
            <div>
              <SectionReveal><span className="inline-block px-4 py-1.5 rounded-full bg-[rgba(11,181,233,0.1)] border border-[rgba(11,181,233,0.25)] text-[#0BB5E9] text-xs font-semibold uppercase tracking-widest mb-4">Soluções</span></SectionReveal>
              <SectionReveal delay={0.1}><h2 className="text-[clamp(2rem,4vw,3.2rem)] font-bold mb-4">Equipamentos de <span className="gradient-text">alta performance</span></h2></SectionReveal>
              <SectionReveal delay={0.15}><p className="text-[#7A9BB5] text-lg leading-relaxed mb-8">Hardware projetado para operar em qualquer condição. Compacto, resistente e com instalação simplificada.</p></SectionReveal>
              <div className="space-y-5">
                {benefits.map((b, i) => (
                  <SectionReveal key={b.title} delay={0.1 * (i + 1)}>
                    <div className="flex items-start gap-4">
                      <div className="w-6 h-6 rounded-full bg-[rgba(11,181,233,0.15)] border border-[#0BB5E9] flex items-center justify-center flex-shrink-0 mt-0.5 text-[#0BB5E9] text-xs font-bold">✓</div>
                      <div><h4 className="font-semibold mb-1">{b.title}</h4><p className="text-[#7A9BB5] text-sm">{b.desc}</p></div>
                    </div>
                  </SectionReveal>
                ))}
              </div>
              <SectionReveal delay={0.6}>
                <Link href="/contato" className="inline-flex items-center gap-2 mt-8 px-7 py-3.5 rounded-full font-semibold text-white transition-all duration-200 hover:-translate-y-0.5" style={{ background: 'linear-gradient(135deg,#1A418C,#0BB5E9)', boxShadow: '0 0 30px rgba(11,181,233,0.3)' }}>
                  Solicitar Demonstração <ArrowRight size={16} />
                </Link>
              </SectionReveal>
            </div>
          </div>
        </div>
      </section>

      {/* DIFFERENTIALS */}
      <section className="py-24 px-[5%]">
        <div className="max-w-6xl mx-auto">
          <SectionReveal className="text-center"><span className="inline-block px-4 py-1.5 rounded-full bg-[rgba(11,181,233,0.1)] border border-[rgba(11,181,233,0.25)] text-[#0BB5E9] text-xs font-semibold uppercase tracking-widest mb-4">Por que VERBO</span></SectionReveal>
          <SectionReveal delay={0.1} className="text-center"><h2 className="text-[clamp(2rem,4vw,3.2rem)] font-bold mb-10">Conectividade <span className="gradient-text">sem fronteiras</span></h2></SectionReveal>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {diffs.map((d, i) => (
              <SectionReveal key={d.title} delay={0.1 * i}>
                <div className="relative overflow-hidden bg-white/[0.03] border border-[rgba(11,181,233,0.15)] rounded-2xl p-8 transition-all duration-300 hover:border-[rgba(11,181,233,0.35)] hover:-translate-y-1 group">
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300" style={{ background: 'radial-gradient(circle at 0% 0%,rgba(11,181,233,0.08),transparent 60%)' }} />
                  <d.Icon size={28} strokeWidth={1.5} className="mb-4 text-[#0BB5E9]" />
                  <h3 className="font-semibold mb-2">{d.title}</h3>
                  <p className="text-[#7A9BB5] text-sm leading-relaxed">{d.desc}</p>
                </div>
              </SectionReveal>
            ))}
          </div>
        </div>
      </section>

      {/* COVERAGE */}
      <section className="py-24 px-[5%] bg-[#0A1628]">
        <div className="max-w-6xl mx-auto text-center">
          <SectionReveal><span className="inline-block px-4 py-1.5 rounded-full bg-[rgba(11,181,233,0.1)] border border-[rgba(11,181,233,0.25)] text-[#0BB5E9] text-xs font-semibold uppercase tracking-widest mb-4">Cobertura</span></SectionReveal>
          <SectionReveal delay={0.1}><h2 className="text-[clamp(2rem,4vw,3.2rem)] font-bold mb-10">Onde quer que <span className="gradient-text">você esteja</span></h2></SectionReveal>
          <SectionReveal delay={0.2}>
            <div className="relative rounded-3xl border border-[rgba(11,181,233,0.15)] h-72 md:h-96 overflow-hidden" style={{ background: 'linear-gradient(135deg,#0D1E35,#0A1628)' }}>
              <div className="absolute inset-0 opacity-40" style={{ backgroundImage: 'linear-gradient(rgba(11,181,233,0.15) 1px,transparent 1px),linear-gradient(90deg,rgba(11,181,233,0.15) 1px,transparent 1px)', backgroundSize: '60px 60px' }} />
              {[
                { top:'38%', left:'62%', size:20, label:'São Paulo', lTop:'32%', lLeft:'59%', delay: undefined },
                { top:'55%', left:'50%', size:16, label:'Brasília',  lTop:'49%', lLeft:'47%', delay:'0.4s' },
                { top:'45%', left:'38%', size:22, label:'Manaus',    lTop:'40%', lLeft:'28%', delay:'0.8s' },
                { top:'28%', left:'55%', size:14, label:'Fortaleza', lTop:'22%', lLeft:'52%', delay:'1.2s' },
                { top:'62%', left:'72%', size:18, label:'Curitiba',  lTop:'57%', lLeft:'69%', delay:'0.6s' },
                { top:'70%', left:'35%', size:12, label:'Cuiabá',    lTop:'65%', lLeft:'32%', delay:'1s' },
              ].map(p => (
                <div key={p.label}>
                  <div className="absolute animate-map-pulse rounded-full" style={{ width:p.size, height:p.size, top:p.top, left:p.left, transform:'translate(-50%,-50%)', background:`radial-gradient(circle,#0BB5E9 0%,rgba(11,181,233,0.3) 40%,transparent 70%)`, animationDelay: p.delay }} />
                  <div className="absolute text-[#0BB5E9] text-[0.65rem] font-semibold px-2 py-0.5 rounded bg-[rgba(11,181,233,0.12)] border border-[rgba(11,181,233,0.2)] whitespace-nowrap" style={{ top:p.lTop, left:p.lLeft }}>{p.label}</div>
                </div>
              ))}
              <svg className="absolute inset-0 w-full h-full opacity-20" viewBox="0 0 100 100" preserveAspectRatio="none">
                <line x1="62" y1="38" x2="50" y2="55" stroke="#0BB5E9" strokeWidth="0.3" strokeDasharray="2,2"/>
                <line x1="50" y1="55" x2="38" y2="45" stroke="#0BB5E9" strokeWidth="0.3" strokeDasharray="2,2"/>
                <line x1="62" y1="38" x2="72" y2="62" stroke="#0BB5E9" strokeWidth="0.3" strokeDasharray="2,2"/>
                <line x1="50" y1="55" x2="35" y2="70" stroke="#1A418C" strokeWidth="0.3" strokeDasharray="2,2"/>
              </svg>
            </div>
          </SectionReveal>
          <SectionReveal delay={0.3}><p className="text-[#7A9BB5] mt-6 max-w-lg mx-auto">Cobertura nacional com expansão contínua. Do interior do Brasil ao mundo.</p></SectionReveal>
        </div>
      </section>

      <CTASection
        title='Pronto para <span class="gradient-text">conectar</span> sua operação?'
        subtitle="Solicite uma proposta e descubra como a VERBO pode transformar a conectividade do seu negócio."
        primaryLabel="Solicitar Proposta"
        primaryHref="/contato"
        secondaryLabel="Conheça a VERBO"
        secondaryHref="/sobre"
      />
    </>
  )
}
