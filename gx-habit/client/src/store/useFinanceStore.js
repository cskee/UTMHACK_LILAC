import { create } from 'zustand';

const useFinanceStore = create((set, get) => ({
  transactions: [],
  balance: 0,
  isLoading: false,
  error: null,

  fetchTransactions: async () => {
    set({ isLoading: true });
    try {
      const res = await fetch('http://localhost:3001/api/transactions');
      const data = await res.json();
      set({ transactions: data.transactions, balance: data.balance, isLoading: false });
    } catch (err) {
      set({ error: err.message, isLoading: false });
    }
  },

  addTransaction: async (transactionData) => {
    set({ isLoading: true });
    try {
      const res = await fetch('http://localhost:3001/api/transactions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(transactionData),
      });
      const data = await res.json();
      set(state => ({
        transactions: [data.transaction, ...state.transactions],
        balance: data.balance,
        isLoading: false
      }));
      return data;
    } catch (err) {
      set({ error: err.message, isLoading: false });
      throw err;
    }
  }
}));

export default useFinanceStore;
