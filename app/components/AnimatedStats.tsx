'use client'
import { useEffect, useRef, useState } from 'react'

const stats = [
  { value: 99.9,  suffix: '%',    label: 'Disponibilidade' },
  { value: 500,   suffix: '+Mbps', label: 'Velocidade máx.' },
  { value: 24,    suffix: 'h',    label: 'Suporte técnico' },
  { value: 5000,  suffix: '+km²', label: 'Cobertura' },
]

function Counter({ value, suffix }: { value: number; suffix: string }) {
  const [display, setDisplay] = useState('0')
  const ref = useRef<HTMLDivElement>(null)
  const started = useRef(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const obs = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !started.current) {
        started.current = true
        const duration = 1800
        const start = performance.now()
        const animate = (now: number) => {
          const progress = Math.min((now - start) / duration, 1)
          const ease = 1 - Math.pow(1 - progress, 3)
          const val = value < 100 ? (value * ease).toFixed(1) : Math.round(value * ease)
          setDisplay(String(val))
          if (progress < 1) requestAnimationFrame(animate)
        }
        requestAnimationFrame(animate)
        obs.unobserve(el)
      }
    }, { threshold: 0.3 })
    obs.observe(el)
    return () => obs.disconnect()
  }, [value])

  return (
    <div ref={ref} className="text-[2.2rem] font-extrabold text-[#0BB5E9] leading-none">
      {display}{suffix}
    </div>
  )
}

export default function AnimatedStats() {
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-10">
      {stats.map((s) => (
        <div
          key={s.label}
          className="bg-white/[0.04] border border-[rgba(11,181,233,0.15)] rounded-2xl p-7 text-center backdrop-blur-sm transition-all duration-300 hover:border-[rgba(11,181,233,0.4)] hover:-translate-y-1 hover:shadow-[0_0_30px_rgba(11,181,233,0.1)]"
        >
          <Counter value={s.value} suffix={s.suffix} />
          <div className="text-[0.8rem] text-[#7A9BB5] mt-2 font-medium">{s.label}</div>
        </div>
      ))}
    </div>
  )
}
