import React, { useContext, useEffect } from 'react';
import { TransactionContext } from '../context/TransactionContext';
import { PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const COLORS = ['#5d7c8b', '#416e7e', '#2d606d', '#1b4e5c', '#0b3e49', '#9ab2b7', '#7a9b9f'];

const Dashboard = () => {
  const { transactions, getTransactions, loading } = useContext(TransactionContext);

  useEffect(() => {
    getTransactions();
  }, [getTransactions]);

  const income = transactions.filter(t => t.type === 'income').reduce((acc, curr) => acc + curr.amount, 0);
  const expense = transactions.filter(t => t.type === 'expense').reduce((acc, curr) => acc + curr.amount, 0);
  const balance = income - expense;

  const expensesByCategory = transactions
    .filter(t => t.type === 'expense')
    .reduce((acc, curr) => {
      const existing = acc.find(item => item.name === curr.category);
      if (existing) existing.value += curr.amount;
      else acc.push({ name: curr.category, value: curr.amount });
      return acc;
    }, [])
    .sort((a, b) => b.value - a.value);

  const barData = [
    { name: 'Income vs Expense', Income: income, Expense: expense }
  ];

  if (loading) return <div className="text-brand-100">Loading dashboard...</div>;

  return (
    <div className="space-y-6">
      <h2 className="text-3xl font-bold text-brand-100">Overview</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-brand-900 p-6 rounded-xl border border-brand-800">
          <h3 className="text-brand-400 text-sm font-medium mb-2">Total Balance</h3>
          <p className={`text-3xl font-bold ${balance >= 0 ? 'text-brand-100' : 'text-red-400'}`}>
            Rp{balance.toFixed(2)}
          </p>
        </div>
        <div className="bg-brand-900 p-6 rounded-xl border border-brand-800">
          <h3 className="text-brand-400 text-sm font-medium mb-2">Total Income</h3>
          <p className="text-3xl font-bold text-green-400">+Rp{income.toFixed(2)}</p>
        </div>
        <div className="bg-brand-900 p-6 rounded-xl border border-brand-800">
          <h3 className="text-brand-400 text-sm font-medium mb-2">Total Expense</h3>
          <p className="text-3xl font-bold text-red-400">-Rp{expense.toFixed(2)}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-8">
        <div className="bg-brand-900 rounded-xl border border-brand-800 p-6">
          <h3 className="text-xl font-semibold text-brand-100 mb-4">Expenses by Category</h3>
          <div className="h-64">
            {expensesByCategory.length > 0 ? (
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={expensesByCategory}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={80}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {expensesByCategory.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#0a2e3c', borderColor: '#1b4e5c', color: '#b7c9cd' }}
                    itemStyle={{ color: '#b7c9cd' }}
                  />
                </PieChart>
              </ResponsiveContainer>
            ) : (
              <div className="h-full flex items-center justify-center text-brand-400">No expense data</div>
            )}
          </div>
        </div>

        <div className="bg-brand-900 rounded-xl border border-brand-800 p-6">
          <h3 className="text-xl font-semibold text-brand-100 mb-4">Cash Flow</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={barData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1b4e5c" vertical={false} />
                <XAxis dataKey="name" stroke="#5d7c8b" />
                <YAxis stroke="#5d7c8b" />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#0a2e3c', borderColor: '#1b4e5c', color: '#b7c9cd' }}
                  cursor={{ fill: '#0b3e49' }}
                />
                <Bar dataKey="Income" fill="#4ade80" radius={[4, 4, 0, 0]} barSize={40} />
                <Bar dataKey="Expense" fill="#f87171" radius={[4, 4, 0, 0]} barSize={40} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;