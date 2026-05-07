import { useEffect } from 'react';
import useFinanceStore from '../store/useFinanceStore';

export default function Dashboard() {
  const { transactions, balance, fetchTransactions, isLoading } = useFinanceStore();

  useEffect(() => {
    fetchTransactions();
  }, [fetchTransactions]);

  const formatDate = (isoString) => {
    const date = new Date(isoString);
    return date.toLocaleDateString('en-MY', { day: 'numeric', month: 'short' });
  };

  return (
    <div className="p-6 pb-24 animate-fade-in">
      {/* Header with Balance */}
      <div className="mb-6">
        <h1 className="text-sm text-[var(--color-gx-muted)] font-medium mb-1">Total Balance</h1>
        <div className="text-3xl font-bold flex items-baseline gap-1">
          <span className="text-xl">RM</span>
          {balance.toFixed(2)}
        </div>
      </div>
      
      {/* Financial Health Score */}
      <div className="glass-card p-6 flex flex-col items-center justify-center mb-6 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-32 h-32 bg-[var(--color-gx-purple-light)]/10 rounded-full blur-3xl transform translate-x-1/2 -translate-y-1/2"></div>
        <div className="relative w-32 h-32 flex items-center justify-center mb-4">
          <svg className="w-full h-full transform -rotate-90">
            <circle cx="64" cy="64" r="56" stroke="currentColor" strokeWidth="12" fill="transparent" className="text-[var(--color-gx-border)]" />
            <circle cx="64" cy="64" r="56" stroke="var(--color-gx-accent)" strokeWidth="12" fill="transparent" strokeDasharray="351.8" strokeDashoffset="80" className="transition-all duration-1000 ease-out" />
          </svg>
          <div className="absolute flex flex-col items-center">
            <span className="text-4xl font-bold text-[var(--color-gx-text)]">78</span>
            <span className="text-[10px] text-[var(--color-gx-muted)] uppercase tracking-wider font-bold">Good</span>
          </div>
        </div>
        <p className="text-sm text-center text-[var(--color-gx-muted)]">
          Your Financial Health Score is up 4 points this week!
        </p>
      </div>

      {/* AI Nudge */}
      <div className="bg-gradient-to-r from-[var(--color-gx-purple-dark)] to-indigo-900 rounded-2xl p-5 mb-8 shadow-lg border border-[var(--color-gx-purple)]/30 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full blur-3xl transform translate-x-1/2 -translate-y-1/2"></div>
        <div className="flex items-start gap-4 relative z-10">
          <div className="text-2xl pt-1">💡</div>
          <div>
            <h3 className="font-semibold text-white mb-1 text-sm">Smart Insight</h3>
            <p className="text-[13px] text-white/80 leading-relaxed">
              You're spending 20% more on dining out this week. Skipping cafes for 3 days keeps you on track for your 'Holiday Stash'.
            </p>
          </div>
        </div>
      </div>
      
      {/* Recent Transactions */}
      <div>
        <div className="flex justify-between items-end mb-4">
          <h3 className="font-bold text-lg">Recent Transactions</h3>
          <button className="text-xs text-[var(--color-gx-purple-light)] font-medium">View All</button>
        </div>
        
        {isLoading ? (
          <div className="text-center text-[var(--color-gx-muted)] py-4">Loading...</div>
        ) : (
          <div className="flex flex-col gap-3">
            {transactions.slice(0, 5).map((tx) => (
              <div key={tx.id} className="glass-card p-4 flex justify-between items-center">
                <div className="flex items-center gap-3">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center text-lg ${tx.type === 'income' ? 'bg-[var(--color-gx-accent)]/20 text-[var(--color-gx-accent)]' : 'bg-[var(--color-gx-card)] border border-[var(--color-gx-border)]'}`}>
                    {tx.category === 'Dining' ? '🍔' : tx.category === 'Subscriptions' ? '📺' : tx.category === 'Salary' ? '💰' : '🏷️'}
                  </div>
                  <div>
                    <h4 className="font-semibold text-sm">{tx.category}</h4>
                    <p className="text-xs text-[var(--color-gx-muted)]">{tx.note || formatDate(tx.date)}</p>
                  </div>
                </div>
                <div className={`font-bold ${tx.type === 'income' ? 'text-[var(--color-gx-accent)]' : ''}`}>
                  {tx.type === 'income' ? '+' : '-'}RM {tx.amount.toFixed(2)}
                </div>
              </div>
            ))}
            {transactions.length === 0 && (
              <div className="text-center text-[var(--color-gx-muted)] text-sm py-6">
                No transactions yet. Tap + to add one!
              </div>
            )}
          </div>
        )}
      </div>
      
    </div>
  );
}
