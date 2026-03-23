'use client'

export default function OrbitBackground({ intensity = 1 }: { intensity?: number }) {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-0" aria-hidden="true">
      {/* Atmospheric depth */}
      <div
        className="absolute inset-0"
        style={{
          background: `
            radial-gradient(ellipse 80% 60% at 50% 40%, rgba(11,181,233,${0.09 * intensity}) 0%, transparent 65%),
            radial-gradient(ellipse 60% 50% at 20% 80%, rgba(26,65,140,${0.18 * intensity}) 0%, transparent 60%),
            radial-gradient(ellipse 50% 40% at 80% 20%, rgba(11,181,233,${0.07 * intensity}) 0%, transparent 55%),
            radial-gradient(ellipse 100% 80% at 50% 100%, rgba(26,65,140,${0.25 * intensity}) 0%, transparent 50%)
          `,
        }}
      />

      {/* Solar rays — primary */}
      <div
        className="absolute animate-rays-slow"
        style={{
          width: '200%', height: '200%', top: '-50%', left: '-50%',
          background: `conic-gradient(
            from 0deg at 50% 52%,
            transparent 0deg, rgba(11,181,233,0.055) 4deg, transparent 8deg,
            transparent 28deg, rgba(26,65,140,0.07) 31deg, transparent 34deg,
            transparent 54deg, rgba(11,181,233,0.04) 57deg, transparent 60deg,
            transparent 82deg, rgba(61,214,255,0.045) 85deg, transparent 88deg,
            transparent 108deg, rgba(26,65,140,0.065) 111deg, transparent 114deg,
            transparent 134deg, rgba(11,181,233,0.05) 137deg, transparent 140deg,
            transparent 162deg, rgba(11,181,233,0.04) 165deg, transparent 168deg,
            transparent 188deg, rgba(26,65,140,0.07) 191deg, transparent 194deg,
            transparent 214deg, rgba(61,214,255,0.04) 217deg, transparent 220deg,
            transparent 240deg, rgba(11,181,233,0.06) 243deg, transparent 246deg,
            transparent 268deg, rgba(26,65,140,0.06) 271deg, transparent 274deg,
            transparent 294deg, rgba(11,181,233,0.045) 297deg, transparent 300deg,
            transparent 322deg, rgba(61,214,255,0.05) 325deg, transparent 328deg,
            transparent 348deg, rgba(26,65,140,0.065) 351deg, transparent 360deg
          )`,
          mixBlendMode: 'screen',
          willChange: 'transform',
        }}
      />

      {/* Solar rays — secondary counter-rotate */}
      <div
        className="absolute animate-rays-slow-rev"
        style={{
          width: '200%', height: '200%', top: '-50%', left: '-50%',
          background: `conic-gradient(
            from 180deg at 50% 52%,
            transparent 0deg, rgba(11,181,233,0.03) 3deg, transparent 6deg,
            transparent 42deg, rgba(26,65,140,0.05) 45deg, transparent 48deg,
            transparent 90deg, rgba(11,181,233,0.035) 93deg, transparent 96deg,
            transparent 132deg, rgba(61,214,255,0.03) 135deg, transparent 138deg,
            transparent 180deg, rgba(11,181,233,0.04) 183deg, transparent 186deg,
            transparent 224deg, rgba(26,65,140,0.045) 227deg, transparent 230deg,
            transparent 268deg, rgba(11,181,233,0.035) 271deg, transparent 274deg,
            transparent 316deg, rgba(61,214,255,0.03) 319deg, transparent 322deg,
            transparent 360deg
          )`,
          mixBlendMode: 'screen',
          willChange: 'transform',
          opacity: intensity < 1 ? 0.6 : 1,
        }}
      />

      {/* Center glow */}
      <div
        className="absolute rounded-full animate-glow-pulse"
        style={{
          width: 700, height: 700,
          background: 'radial-gradient(circle, rgba(11,181,233,0.14) 0%, rgba(11,181,233,0.06) 30%, transparent 65%)',
          top: '50%', left: '50%', transform: 'translate(-50%,-50%)',
          willChange: 'transform,opacity',
        }}
      />
      <div
        className="absolute rounded-full"
        style={{
          width: 280, height: 280,
          background: 'radial-gradient(circle, rgba(61,214,255,0.1) 0%, transparent 70%)',
          top: '50%', left: '50%', transform: 'translate(-50%,-50%)',
          animation: 'glowPulse 3s ease-in-out infinite reverse',
        }}
      />

      {/* Orbit rings */}
      <div className="absolute rounded-full animate-orbit-spin" style={{ width:520, height:180, border:'1px solid rgba(11,181,233,0.12)', top:'50%', left:'50%' }} />
      <div className="absolute rounded-full animate-orbit-spin-rev" style={{ width:820, height:280, border:'1px solid rgba(26,65,140,0.18)', top:'50%', left:'50%' }} />
      <div className="absolute rounded-full animate-orbit-spin" style={{ width:1100, height:380, border:'1px solid rgba(11,181,233,0.06)', top:'50%', left:'50%', animationDuration:'90s' }} />

      {/* Vignette */}
      <div
        className="absolute inset-0"
        style={{
          background: 'radial-gradient(ellipse 90% 90% at 50% 50%, transparent 40%, rgba(5,10,20,0.5) 75%, rgba(5,10,20,0.85) 100%)',
        }}
      />
    </div>
  )
}
