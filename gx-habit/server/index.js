const express = require('express');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

// Mock Financial State
const userState = {
  name: 'Sarah',
  income_range: 'RM 3,000 - 4,000',
  fhs_score: 78,
  streak_count: 14,
  balance: 2450.00,
  goals: [
    { name: 'Japan Trip', target: 3000, current: 1200 },
    { name: 'New MacBook', target: 4500, current: 450 }
  ],
  recent_spending: [
    { category: 'Dining', amount: 450, budget: 350 },
    { category: 'Groceries', amount: 200, budget: 300 },
    { category: 'Subscriptions', amount: 120, budget: 80 }
  ]
};

// Mock Transactions
let transactions = [
  { id: 1, type: 'expense', amount: 12.50, category: 'Dining', note: 'Nasi Lemak', date: new Date(Date.now() - 86400000).toISOString() },
  { id: 2, type: 'expense', amount: 55.00, category: 'Subscriptions', note: 'Netflix', date: new Date(Date.now() - 172800000).toISOString() },
  { id: 3, type: 'income', amount: 3500.00, category: 'Salary', note: 'May Salary', date: new Date(Date.now() - 432000000).toISOString() }
];

// Transaction Endpoints
app.get('/api/transactions', (req, res) => {
  res.json({ transactions, balance: userState.balance });
});

app.post('/api/transactions', (req, res) => {
  const { type, amount, category, note } = req.body;
  const newTx = {
    id: transactions.length + 1,
    type,
    amount: parseFloat(amount),
    category,
    note,
    date: new Date().toISOString()
  };
  
  transactions.unshift(newTx); // Add to beginning
  
  // Update mock balance
  if (type === 'income') {
    userState.balance += parseFloat(amount);
  } else {
    userState.balance -= parseFloat(amount);
  }

  res.status(201).json({ transaction: newTx, balance: userState.balance });
});

// AI Coach endpoint
app.post('/api/coach/chat', async (req, res) => {
  const { message } = req.body;
  const msgLower = message.toLowerCase();

  let reply = "I'm here to help you build financial resilience. What's on your mind?";

  // Simple mock logic simulating the Claude API based on plan scenarios
  if (msgLower.includes('how am i doing') || msgLower.includes('health')) {
    reply = `You're doing great, ${userState.name}! Your balance is RM ${userState.balance.toFixed(2)}, and your Financial Health Score is ${userState.fhs_score}/100. Keep it up!`;
  } else if (msgLower.includes('subscription') || msgLower.includes('spending')) {
    reply = `Looking at your recent spending, you've spent RM 120 on subscriptions (RM 40 over budget). Do you want me to list them out so we can see if there's anything you can cancel?`;
  } else if (msgLower.includes('afford') && msgLower.includes('trip')) {
    reply = `Based on your current savings rate for your 'Japan Trip' stash (RM 1,200/RM 3,000), you're on track to reach your goal in 4 months. If you activate the RM 5 round-up on all transactions, you could cut that down to 3 months!`;
  } else if (msgLower.includes('yes') || msgLower.includes('list')) {
    reply = "Sure. You have Netflix (RM 55), Spotify (RM 15), and a Gym Membership (RM 50). Since you haven't visited the gym in 3 weeks, pausing that could save you RM 50/month.";
  } else if (msgLower.includes('dining') || msgLower.includes('food')) {
    const diningExpenses = transactions.filter(t => t.category === 'Dining').reduce((acc, t) => acc + t.amount, 0);
    reply = `You have spent RM ${diningExpenses.toFixed(2)} on Dining recently. Try cooking at home to keep this under control!`;
  }

  // Simulate network delay and streaming-like response
  setTimeout(() => {
    res.json({ response: reply });
  }, 1000);
});

const PORT = 3001;
app.listen(PORT, () => {
  console.log(`GX Habit Mock API server running on port ${PORT}`);
});
