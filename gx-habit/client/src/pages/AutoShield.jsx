export default function AutoShield() {
  return (
    <div className="p-6 pb-24 animate-fade-in">
      <div className="mb-8">
        <h1 className="text-2xl font-bold mb-2">AutoShield</h1>
        <p className="text-sm text-[var(--color-gx-muted)]">Automate your savings effortlessly.</p>
      </div>

      {/* Round-up Toggle */}
      <div className="glass-card p-5 mb-6 flex items-center justify-between">
        <div>
          <h3 className="font-semibold mb-1">Round-Up Savings</h3>
          <p className="text-xs text-[var(--color-gx-muted)]">Round up transactions to nearest RM 5</p>
        </div>
        <div className="w-12 h-6 bg-[var(--color-gx-accent)] rounded-full relative cursor-pointer shadow-inner">
          <div className="w-5 h-5 bg-white rounded-full absolute right-0.5 top-0.5 shadow-md"></div>
        </div>
      </div>

      {/* Goal Pockets */}
      <h3 className="font-semibold mb-4 flex items-center gap-2">
        <span className="text-[var(--color-gx-purple-light)]">■</span> Goal Stashes
      </h3>
      
      <div className="grid gap-4">
        {/* Stash 1 */}
        <div className="glass-card p-5 border-l-4 border-l-[var(--color-gx-purple-light)]">
          <div className="flex justify-between items-end mb-3">
            <div>
              <span className="text-2xl mb-1 block">✈️</span>
              <h4 className="font-semibold">Japan Trip</h4>
            </div>
            <div className="text-right">
              <span className="block font-bold text-lg">RM 1,200</span>
              <span className="text-xs text-[var(--color-gx-muted)]">of RM 3,000</span>
            </div>
          </div>
          <div className="w-full bg-white/10 rounded-full h-2">
            <div className="bg-[var(--color-gx-purple-light)] h-2 rounded-full" style={{ width: '40%' }}></div>
          </div>
        </div>
        
        {/* Stash 2 */}
        <div className="glass-card p-5 border-l-4 border-l-[var(--color-gx-accent)]">
          <div className="flex justify-between items-end mb-3">
            <div>
              <span className="text-2xl mb-1 block">💻</span>
              <h4 className="font-semibold">New MacBook</h4>
            </div>
            <div className="text-right">
              <span className="block font-bold text-lg">RM 450</span>
              <span className="text-xs text-[var(--color-gx-muted)]">of RM 4,500</span>
            </div>
          </div>
          <div className="w-full bg-white/10 rounded-full h-2">
            <div className="bg-[var(--color-gx-accent)] h-2 rounded-full" style={{ width: '10%' }}></div>
          </div>
        </div>
      </div>
    </div>
  );
}
