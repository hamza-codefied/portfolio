export function AmbientBackground() {
  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-navy-950">
      <div className="animate-float absolute -top-32 left-[-10%] h-[32rem] w-[32rem] rounded-full bg-gold-500/10 blur-[120px]" />
      <div
        className="animate-float absolute top-1/3 right-[-15%] h-[36rem] w-[36rem] rounded-full bg-navy-500/30 blur-[130px]"
        style={{ animationDelay: '2s' }}
      />
      <div
        className="animate-float absolute bottom-[-15%] left-1/4 h-[28rem] w-[28rem] rounded-full bg-gold-600/10 blur-[120px]"
        style={{ animationDelay: '4s' }}
      />
      <div className="noise-overlay absolute inset-0 opacity-40 mix-blend-overlay" />
    </div>
  );
}
