import Link from 'next/link'
import SectionReveal from './SectionReveal'

interface Props {
  title: string
  subtitle: string
  primaryLabel: string
  primaryHref: string
  secondaryLabel?: string
  secondaryHref?: string
}

export default function CTASection({ title, subtitle, primaryLabel, primaryHref, secondaryLabel, secondaryHref }: Props) {
  return (
    <section className="relative overflow-hidden py-24 px-[5%] bg-[#0A1628] border-t border-b border-[rgba(11,181,233,0.12)]">
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(ellipse, rgba(11,181,233,0.1) 0%, transparent 70%)' }}
      />
      <div className="relative z-10 max-w-2xl mx-auto text-center">
        <SectionReveal>
          <h2 className="text-3xl md:text-4xl font-bold mb-4" dangerouslySetInnerHTML={{ __html: title }} />
        </SectionReveal>
        <SectionReveal delay={0.1}>
          <p className="text-[#7A9BB5] mb-10 text-lg">{subtitle}</p>
        </SectionReveal>
        <SectionReveal delay={0.2}>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link
              href={primaryHref}
              className="inline-flex items-center gap-2 px-8 py-4 rounded-full font-semibold text-white glow-cyan glow-cyan-hover transition-all duration-200 hover:-translate-y-0.5"
              style={{ background: 'linear-gradient(135deg,#1A418C,#0BB5E9)' }}
            >
              {primaryLabel}
            </Link>
            {secondaryLabel && secondaryHref && (
              <Link
                href={secondaryHref}
                className="inline-flex items-center gap-2 px-8 py-4 rounded-full font-semibold border border-[rgba(11,181,233,0.5)] text-[#0BB5E9] hover:bg-[rgba(11,181,233,0.1)] transition-all duration-250"
              >
                {secondaryLabel}
              </Link>
            )}
          </div>
        </SectionReveal>
      </div>
    </section>
  )
}
