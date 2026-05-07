import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { X, ArrowRight, ArrowLeft } from 'lucide-react';
import useFinanceStore from '../store/useFinanceStore';

export default function AddTransaction() {
  const navigate = useNavigate();
  const addTransaction = useFinanceStore(state => state.addTransaction);
  
  const [type, setType] = useState('expense');
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState('Food & Beverage');
  const [note, setNote] = useState('');
  
  const categories = type === 'expense' 
    ? ['Food & Beverage', 'Transport', 'Online Shopping', 'Subscriptions', 'Groceries', 'Entertainment', 'Other']
    : ['Salary', 'Transfer', 'Allowance', 'Other'];

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!amount || isNaN(amount)) return;
    
    await addTransaction({ type, amount, category, note });
    navigate('/dashboard'); // Return to dashboard after adding
  };

  return (
    <div className="flex flex-col h-full bg-[var(--color-gx-bg)] animate-fade-in relative z-50">
      <div className="flex items-center justify-between p-6 pb-2 border-b border-[var(--color-gx-border)]">
        <h1 className="text-xl font-bold">Add Record</h1>
        <button onClick={() => navigate(-1)} className="p-2 rounded-full bg-white/5 hover:bg-white/10 transition-colors">
          <X size={20} />
        </button>
      </div>

      <div className="flex-1 p-6 overflow-y-auto">
        {/* Type Toggle */}
        <div className="flex bg-[var(--color-gx-card)] p-1 rounded-xl mb-8 border border-[var(--color-gx-border)]">
          <button 
            className={`flex-1 py-2 text-sm font-semibold rounded-lg flex justify-center items-center gap-2 transition-all duration-300 ${type === 'expense' ? 'bg-[var(--color-gx-danger)] text-white shadow-md' : 'text-[var(--color-gx-muted)] hover:text-[var(--color-gx-text)]'}`}
            onClick={() => setType('expense')}
          >
            <ArrowRight size={16} /> Expense
          </button>
          <button 
            className={`flex-1 py-2 text-sm font-semibold rounded-lg flex justify-center items-center gap-2 transition-all duration-300 ${type === 'income' ? 'bg-[var(--color-gx-accent)] text-white shadow-md' : 'text-[var(--color-gx-muted)] hover:text-[var(--color-gx-text)]'}`}
            onClick={() => setType('income')}
          >
            <ArrowLeft size={16} /> Income
          </button>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-6">
          {/* Amount */}
          <div className="flex flex-col items-center justify-center mb-4">
            <span className="text-[var(--color-gx-muted)] text-sm mb-2">Amount</span>
            <div className="flex items-end justify-center">
              <span className="text-2xl font-bold text-[var(--color-gx-muted)] mr-1 pb-1">RM</span>
              <input 
                type="number" 
                step="0.01"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                placeholder="0.00"
                autoFocus
                className="text-5xl font-black bg-transparent w-full max-w-[200px] text-center focus:outline-none placeholder:text-white/20"
                required
              />
            </div>
          </div>

          {/* Category */}
          <div>
            <label className="block text-sm text-[var(--color-gx-muted)] mb-2 font-medium">Category</label>
            <div className="flex flex-wrap gap-2">
              {categories.map(cat => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategory(cat)}
                  className={`px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200 border ${category === cat ? 'bg-[var(--color-gx-purple)] border-[var(--color-gx-purple)] text-white shadow-md shadow-[var(--color-gx-purple)]/20' : 'bg-[var(--color-gx-card)] border-[var(--color-gx-border)] text-[var(--color-gx-muted)] hover:border-white/20'}`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Note */}
          <div>
            <label className="block text-sm text-[var(--color-gx-muted)] mb-2 font-medium">Note (Optional)</label>
            <input 
              type="text" 
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="e.g. Nasi Lemak, Grab ride..."
              className="w-full bg-[var(--color-gx-card)] border border-[var(--color-gx-border)] rounded-xl p-4 text-sm focus:outline-none focus:border-[var(--color-gx-purple)] transition-colors"
            />
          </div>

          {/* Submit */}
          <button 
            type="submit" 
            className="w-full mt-6 bg-gradient-to-r from-[var(--color-gx-purple-light)] to-[var(--color-gx-purple-dark)] text-white font-bold py-4 rounded-xl shadow-lg shadow-[var(--color-gx-purple)]/30 active:scale-[0.98] transition-transform flex justify-center items-center gap-2"
          >
            Save Record
          </button>
        </form>
      </div>
    </div>
  );
}
