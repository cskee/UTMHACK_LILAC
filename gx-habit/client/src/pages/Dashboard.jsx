export default function Dashboard() {
  return (
    <div className="p-6 pb-24 animate-fade-in">
      <h1 className="text-2xl font-bold mb-6">Overview</h1>
      
      {/* Financial Health Score Placeholder */}
      <div className="glass-card p-6 flex flex-col items-center justify-center mb-6">
        <div className="relative w-32 h-32 flex items-center justify-center mb-4">
          {/* Mock Ring */}
          <svg className="w-full h-full transform -rotate-90">
            <circle cx="64" cy="64" r="56" stroke="currentColor" strokeWidth="12" fill="transparent" className="text-white/10" />
            <circle cx="64" cy="64" r="56" stroke="var(--color-gx-accent)" strokeWidth="12" fill="transparent" strokeDasharray="351.8" strokeDashoffset="80" className="transition-all duration-1000 ease-out" />
          </svg>
          <div className="absolute flex flex-col items-center">
            <span className="text-4xl font-bold text-white">78</span>
            <span className="text-xs text-[var(--color-gx-muted)] uppercase tracking-wider">Good</span>
          </div>
        </div>
        <p className="text-sm text-center text-[var(--color-gx-muted)]">
          Your Financial Health Score is up 4 points this week!
        </p>
      </div>

      {/* AI Nudge Placeholder */}
      <div className="bg-gradient-to-r from-[var(--color-gx-purple-dark)] to-indigo-900 rounded-2xl p-5 mb-6 shadow-lg border border-[var(--color-gx-purple)]/30 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full blur-3xl transform translate-x-1/2 -translate-y-1/2"></div>
        <div className="flex items-start gap-4 relative z-10">
          <div className="text-2xl pt-1">💡</div>
          <div>
            <h3 className="font-semibold text-white mb-1">Smart Insight</h3>
            <p className="text-sm text-white/80 leading-relaxed">
              You're spending 20% more on dining out this week. Skipping cafes for 3 days keeps you on track for your 'Holiday Stash'.
            </p>
          </div>
        </div>
      </div>
      
    </div>
  );
}
