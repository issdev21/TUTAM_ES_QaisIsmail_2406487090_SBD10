import React, { useState, useContext, useEffect } from 'react';
import { BudgetContext } from '../context/BudgetContext';
import { TransactionContext } from '../context/TransactionContext';

const Budgets = () => {
  const { budgets, getBudgets, setBudget } = useContext(BudgetContext);
  const { transactions, getTransactions } = useContext(TransactionContext);
  
  const [category, setCategory] = useState('');
  const [amount, setAmount] = useState('');
  const currentMonth = new Date().getMonth() + 1;
  const currentYear = new Date().getFullYear();

  useEffect(() => {
    getBudgets();
    getTransactions();
  }, [getBudgets, getTransactions]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    await setBudget({
      category,
      amount: Number(amount),
      month: currentMonth,
      year: currentYear
    });
    setCategory('');
    setAmount('');
  };

  const currentMonthExpenses = transactions.filter(t => 
    t.type === 'expense' && 
    new Date(t.date).getMonth() + 1 === currentMonth &&
    new Date(t.date).getFullYear() === currentYear
  );

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      <div className="lg:col-span-1">
        <div className="bg-brand-900 rounded-xl border border-brand-800 p-6">
          <h2 className="text-2xl font-bold text-brand-100 mb-6">Set Budget Goal</h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-brand-300 mb-1">Category</label>
              <input 
                type="text" 
                required 
                value={category} 
                onChange={(e) => setCategory(e.target.value)}
                className="w-full px-3 py-2 bg-brand-800 border border-brand-700 text-brand-100 rounded focus:outline-none focus:ring-2 focus:ring-brand-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-brand-300 mb-1">Monthly Limit</label>
              <input 
                type="number" 
                step="0.01"
                required 
                value={amount} 
                onChange={(e) => setAmount(e.target.value)}
                className="w-full px-3 py-2 bg-brand-800 border border-brand-700 text-brand-100 rounded focus:outline-none focus:ring-2 focus:ring-brand-500"
              />
            </div>
            <button 
              type="submit" 
              className="w-full py-2 bg-brand-500 hover:bg-brand-400 text-white font-semibold rounded transition-colors"
            >
              Save Budget
            </button>
          </form>
        </div>
      </div>

      <div className="lg:col-span-2">
        <div className="bg-brand-900 rounded-xl border border-brand-800 p-6 h-full">
          <h2 className="text-2xl font-bold text-brand-100 mb-6">Budget Tracking (Current Month)</h2>
          <div className="space-y-6">
            {budgets.filter(b => b.month === currentMonth && b.year === currentYear).length === 0 ? (
              <p className="text-brand-400">No active budgets for this month.</p>
            ) : (
              budgets.filter(b => b.month === currentMonth && b.year === currentYear).map(budget => {
                const spent = currentMonthExpenses
                  .filter(t => t.category.toLowerCase() === budget.category.toLowerCase())
                  .reduce((acc, curr) => acc + curr.amount, 0);
                
                const percentage = Math.min((spent / budget.amount) * 100, 100);
                const isOver = spent > budget.amount;

                return (
                  <div key={budget._id} className="bg-brand-950 p-4 rounded-lg border border-brand-800">
                    <div className="flex justify-between items-end mb-2">
                      <div>
                        <h3 className="font-semibold text-brand-100">{budget.category}</h3>
                        <p className="text-sm text-brand-400">${spent.toFixed(2)} / ${budget.amount.toFixed(2)}</p>
                      </div>
                      <span className={`text-sm font-bold ${isOver ? 'text-red-400' : 'text-brand-300'}`}>
                        {percentage.toFixed(1)}%
                      </span>
                    </div>
                    <div className="w-full bg-brand-800 rounded-full h-2.5">
                      <div 
                        className={`h-2.5 rounded-full ${isOver ? 'bg-red-500' : 'bg-brand-500'}`} 
                        style={{ width: `${percentage}%` }}
                      ></div>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Budgets;