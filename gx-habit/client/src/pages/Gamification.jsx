export default function Gamification() {
  return (
    <div className="p-6 pb-24 animate-fade-in">
      <div className="mb-8">
        <h1 className="text-2xl font-bold mb-2">Streaks & Badges</h1>
        <p className="text-sm text-[var(--color-gx-muted)]">Keep the momentum going.</p>
      </div>

      {/* Current Streak */}
      <div className="bg-gradient-to-br from-orange-500/20 to-red-500/10 border border-orange-500/30 rounded-3xl p-6 mb-8 flex flex-col items-center justify-center relative overflow-hidden">
        <div className="absolute -top-10 -right-10 w-40 h-40 bg-orange-500/20 blur-3xl rounded-full"></div>
        <div className="text-6xl mb-2 filter drop-shadow-[0_0_15px_rgba(249,115,22,0.5)]">🔥</div>
        <div className="text-4xl font-black text-white mb-1 tracking-tight">14 Days</div>
        <p className="text-orange-200 text-sm font-medium">Budget Guardian Streak</p>
      </div>

      {/* Badges */}
      <h3 className="font-semibold mb-4">Your Badges</h3>
      <div className="grid grid-cols-3 gap-4 mb-8">
        <div className="glass-card aspect-square flex flex-col items-center justify-center p-3 text-center border-[var(--color-gx-accent)]/30">
          <span className="text-3xl mb-2 block">🛡️</span>
          <span className="text-[10px] font-bold uppercase tracking-wider text-[var(--color-gx-muted)]">First RM100</span>
        </div>
        <div className="glass-card aspect-square flex flex-col items-center justify-center p-3 text-center border-[var(--color-gx-purple)]/30">
          <span className="text-3xl mb-2 block">✨</span>
          <span className="text-[10px] font-bold uppercase tracking-wider text-[var(--color-gx-muted)]">7 Day Streak</span>
        </div>
        <div className="glass-card aspect-square flex flex-col items-center justify-center p-3 text-center opacity-40 grayscale">
          <span className="text-3xl mb-2 block">🔒</span>
          <span className="text-[10px] font-bold uppercase tracking-wider text-[var(--color-gx-muted)]">No Splurge</span>
        </div>
      </div>

      {/* Squad */}
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-semibold">Savings Squad</h3>
        <button className="text-xs text-[var(--color-gx-purple-light)] font-medium">View All</button>
      </div>
      <div className="glass-card p-5">
        <div className="flex justify-between items-center mb-4">
          <h4 className="font-medium text-sm">Graduation Trip</h4>
          <span className="text-xs bg-white/10 px-2 py-1 rounded-md">4/5 Members</span>
        </div>
        <div className="flex -space-x-3 mb-4">
          {[1,2,3,4].map(i => (
            <div key={i} className="w-8 h-8 rounded-full bg-gradient-to-tr from-gray-700 to-gray-500 border-2 border-[var(--color-gx-card)] flex items-center justify-center text-xs font-bold shadow-sm">
              U{i}
            </div>
          ))}
          <div className="w-8 h-8 rounded-full bg-white/5 border-2 border-dashed border-white/20 flex items-center justify-center text-xs text-white/50">
            +
          </div>
        </div>
        <div className="w-full bg-white/10 rounded-full h-1.5">
          <div className="bg-gradient-to-r from-[var(--color-gx-purple)] to-[var(--color-gx-accent)] h-1.5 rounded-full" style={{ width: '65%' }}></div>
        </div>
      </div>
    </div>
  );
}
