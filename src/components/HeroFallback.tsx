export function HeroFallback() {
  return (
    <div className="absolute inset-0 overflow-hidden bg-[#0c0a12]" aria-hidden="true">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_78%_36%,rgba(240,195,106,0.28),transparent_34%),radial-gradient(circle_at_22%_72%,rgba(255,106,61,0.2),transparent_32%),radial-gradient(circle_at_50%_10%,rgba(255,215,176,0.12),transparent_28%)]" />
      <div className="absolute right-[10%] top-[20%] h-72 w-72 rounded-full bg-[radial-gradient(circle_at_35%_30%,#ffe2a8,#ff6a3d_58%,transparent_72%)] opacity-70 blur-sm md:h-96 md:w-96" />
      <div className="absolute right-[22%] top-[42%] h-36 w-36 rounded-full bg-[radial-gradient(circle,#ff6a3d,transparent_70%)] opacity-50" />
      <div className="absolute left-[12%] top-[28%] h-40 w-24 rotate-12 rounded-[1.4rem] border border-[var(--color-gold)]/25 bg-white/5" />
    </div>
  )
}
