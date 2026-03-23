'use client'
import { useState } from 'react'
import { CheckCircle } from 'lucide-react'

export default function ContactForm() {
  const [sent, setSent] = useState(false)
  const [loading, setLoading] = useState(false)

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)
    setTimeout(() => { setLoading(false); setSent(true) }, 1200)
  }

  const inputClass = "w-full px-4 py-3.5 rounded-xl bg-white/[0.04] border border-white/10 text-white font-['Sora'] text-sm outline-none transition-all duration-250 focus:border-[#0BB5E9] focus:shadow-[0_0_0_3px_rgba(11,181,233,0.12)] placeholder:text-[#7A9BB5]"
  const labelClass = "block text-[0.75rem] font-semibold uppercase tracking-wider text-[#7A9BB5] mb-2"

  if (sent) return (
    <div className="flex flex-col items-center justify-center gap-4 py-16 text-center bg-white/[0.03] border border-[rgba(11,181,233,0.25)] rounded-2xl">
      <CheckCircle size={52} className="text-[#0BB5E9]" />
      <h3 className="text-xl font-semibold text-[#0BB5E9]">Mensagem enviada!</h3>
      <p className="text-[#7A9BB5] text-sm max-w-xs">Nossa equipe entrará em contato em até 24 horas.</p>
    </div>
  )

  return (
    <form onSubmit={handleSubmit} className="space-y-5" noValidate>
      <div className="grid grid-cols-2 gap-4">
        <div><label className={labelClass}>Nome *</label><input className={inputClass} type="text" placeholder="Seu nome completo" required /></div>
        <div><label className={labelClass}>Empresa *</label><input className={inputClass} type="text" placeholder="Nome da empresa" required /></div>
      </div>
      <div className="grid grid-cols-2 gap-4">
        <div><label className={labelClass}>E-mail *</label><input className={inputClass} type="email" placeholder="email@empresa.com.br" required /></div>
        <div><label className={labelClass}>Telefone</label><input className={inputClass} type="tel" placeholder="(11) 99999-9999" /></div>
      </div>
      <div><label className={labelClass}>Cidade / Estado *</label><input className={inputClass} type="text" placeholder="Ex: Cuiabá, MT" required /></div>
      <div><label className={labelClass}>Mensagem</label><textarea className={`${inputClass} resize-y min-h-[120px]`} placeholder="Descreva sua necessidade de conectividade..." /></div>
      <button
        type="submit"
        disabled={loading}
        className="w-full flex items-center justify-center gap-2 py-4 rounded-full font-semibold text-white transition-all duration-200 hover:-translate-y-0.5 disabled:opacity-70"
        style={{ background: 'linear-gradient(135deg,#1A418C,#0BB5E9)', boxShadow: '0 0 30px rgba(11,181,233,0.3)' }}
      >
        {loading ? 'Enviando...' : 'Enviar Solicitação'}
      </button>
    </form>
  )
}
