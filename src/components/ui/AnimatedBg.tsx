export function AnimatedBg() {
  return (
    <div
      aria-hidden
      className="fixed inset-0 z-0 pointer-events-none overflow-hidden select-none"
    >
      {/* Large orange circle — top-left */}
      <div
        className="absolute -top-40 -left-40 w-[480px] h-[480px] rounded-full border-[6px] border-neo-accent/15 animate-float-up"
        style={{ animationDelay: '0s' }}
      />

      {/* Medium orange circle — mid-left */}
      <div
        className="absolute top-1/2 -left-24 w-56 h-56 rounded-full border-4 border-neo-accent/10 animate-float-down"
        style={{ animationDelay: '3s' }}
      />

      {/* Large yellow square — bottom-right */}
      <div
        className="absolute -bottom-32 -right-32 w-[400px] h-[400px] bg-neo-secondary/8 border-[6px] border-neo-secondary/15 animate-float-down"
        style={{ animationDelay: '1.5s' }}
      />

      {/* Small yellow square — top-right */}
      <div
        className="absolute top-24 -right-10 w-32 h-32 bg-neo-secondary/10 border-4 border-neo-secondary/20 animate-float-up"
        style={{ animationDelay: '4s' }}
      />

      {/* Violet diamond — center-right */}
      <div
        className="absolute top-1/3 -right-20 w-52 h-52 border-4 border-neo-muted/20 bg-neo-muted/8 animate-drift"
        style={{ animationDelay: '0.5s' }}
      />

      {/* Small violet diamond — bottom-left */}
      <div
        className="absolute bottom-1/4 left-16 w-24 h-24 border-4 border-neo-muted/20 bg-neo-muted/10 animate-drift"
        style={{ animationDelay: '6s' }}
      />

      {/* Spinning small orange square — top-center */}
      <div
        className="absolute top-32 left-1/3 w-12 h-12 bg-neo-accent/12 border-2 border-neo-accent/20 animate-spin-slow"
        style={{ animationDelay: '0s' }}
      />

      {/* Spinning small black square — bottom-center */}
      <div
        className="absolute bottom-40 right-1/3 w-10 h-10 bg-black/5 border-2 border-black/10 animate-spin-slow"
        style={{ animationDelay: '5s', animationDuration: '14s' }}
      />

      {/* Giant background text */}
      <div
        className="absolute top-1/2 left-1/2 font-black text-[22rem] leading-none text-black animate-pulse-scale whitespace-nowrap"
        style={{ WebkitTextStroke: '2px rgba(0,0,0,0.04)', color: 'transparent' }}
      >
        MBA
      </div>
    </div>
  )
}
