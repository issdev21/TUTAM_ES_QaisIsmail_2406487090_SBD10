import React, { useState, useContext, useEffect, useRef } from 'react';
import { TransactionContext } from '../context/TransactionContext';
import { AuthContext } from '../context/AuthContext';
import axios from '../axios';
import { FiTrash2, FiDownload } from 'react-icons/fi';

const Transactions = () => {
  const { transactions, getTransactions, addTransaction, deleteTransaction } = useContext(TransactionContext);
  const { user } = useContext(AuthContext);
  
  const [type, setType] = useState('expense');
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState('');
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [description, setDescription] = useState('');
  const [isRecurring, setIsRecurring] = useState(false);
  const [file, setFile] = useState(null);
  const [uploading, setUploading] = useState(false);
  const fileInputRef = useRef();

  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState('all');

  useEffect(() => {
    getTransactions();
  }, [getTransactions]);

  const uploadFileHandler = async () => {
    if (!file) return '';
    const formData = new FormData();
    formData.append('receipt', file);
    setUploading(true);
    try {
      const config = { headers: { 'Content-Type': 'multipart/form-data' } };
      const { data } = await axios.post('/upload', formData, config);
      setUploading(false);
      return data;
    } catch (error) {
      setUploading(false);
      return '';
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const receiptUrl = await uploadFileHandler();
    await addTransaction({
      type, amount: Number(amount), category, date, description, isRecurring, receiptUrl
    });
    setAmount(''); setCategory(''); setDescription(''); setIsRecurring(false); setFile(null);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const filteredTransactions = transactions.filter(t => {
    const matchesSearch = t.category.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          (t.description && t.description.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesType = filterType === 'all' || t.type === filterType;
    return matchesSearch && matchesType;
  });

  const exportCSV = () => {
    const headers = ['Date,Type,Category,Amount,Description\n'];
    const csvData = filteredTransactions.map(t => 
      `${new Date(t.date).toLocaleDateString()},${t.type},${t.category},${t.amount},${t.description || ''}`
    ).join('\n');
    const blob = new Blob([headers + csvData], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'fintrack_transactions.csv';
    a.click();
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      <div className="lg:col-span-1">
        <div className="bg-brand-900 rounded-xl border border-brand-800 p-6">
          <h2 className="text-2xl font-bold text-brand-100 mb-6">Add Transaction</h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-brand-300 mb-1">Type</label>
              <select value={type} onChange={(e) => setType(e.target.value)} className="w-full px-3 py-2 bg-brand-800 border border-brand-700 text-brand-100 rounded focus:outline-none focus:ring-2 focus:ring-brand-500">
                <option value="expense">Expense</option>
                <option value="income">Income</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-brand-300 mb-1">Amount</label>
              <input type="number" step="0.01" required value={amount} onChange={(e) => setAmount(e.target.value)} className="w-full px-3 py-2 bg-brand-800 border border-brand-700 text-brand-100 rounded focus:outline-none focus:ring-2 focus:ring-brand-500" />
            </div>
            <div>
              <label className="block text-sm font-medium text-brand-300 mb-1">Category</label>
              <input type="text" required value={category} onChange={(e) => setCategory(e.target.value)} placeholder="e.g., Groceries" className="w-full px-3 py-2 bg-brand-800 border border-brand-700 text-brand-100 rounded focus:outline-none focus:ring-2 focus:ring-brand-500" />
            </div>
            <div>
              <label className="block text-sm font-medium text-brand-300 mb-1">Date</label>
              <input type="date" required value={date} onChange={(e) => setDate(e.target.value)} className="w-full px-3 py-2 bg-brand-800 border border-brand-700 text-brand-100 rounded focus:outline-none focus:ring-2 focus:ring-brand-500" />
            </div>
            <div>
              <label className="block text-sm font-medium text-brand-300 mb-1">Description (Optional)</label>
              <input type="text" value={description} onChange={(e) => setDescription(e.target.value)} className="w-full px-3 py-2 bg-brand-800 border border-brand-700 text-brand-100 rounded focus:outline-none focus:ring-2 focus:ring-brand-500" />
            </div>
            <div className="flex items-center">
              <input type="checkbox" checked={isRecurring} onChange={(e) => setIsRecurring(e.target.checked)} className="w-4 h-4 text-brand-500 bg-brand-800 border-brand-700 rounded focus:ring-brand-500" />
              <label className="ml-2 text-sm font-medium text-brand-300">Recurring</label>
            </div>
            <div>
              <label className="block text-sm font-medium text-brand-300 mb-1">Receipt Image</label>
              <input type="file" onChange={(e) => setFile(e.target.files[0])} ref={fileInputRef} className="w-full text-sm text-brand-300 file:mr-4 file:py-2 file:px-4 file:rounded file:border-0 file:text-sm file:font-semibold file:bg-brand-700 file:text-brand-100 hover:file:bg-brand-600" />
              {uploading && <p className="text-sm text-brand-400 mt-1">Uploading...</p>}
            </div>
            <button type="submit" className="w-full py-2 bg-brand-500 hover:bg-brand-400 text-white font-semibold rounded transition-colors">Add Transaction</button>
          </form>
        </div>
      </div>

      <div className="lg:col-span-2 flex flex-col">
        <div className="bg-brand-900 rounded-xl border border-brand-800 p-6 flex-1 flex flex-col">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 space-y-4 md:space-y-0">
            <h2 className="text-2xl font-bold text-brand-100">History</h2>
            <div className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-2 w-full md:w-auto">
              <input 
                type="text" 
                placeholder="Search..." 
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="px-3 py-2 bg-brand-800 border border-brand-700 text-brand-100 rounded focus:outline-none focus:ring-2 focus:ring-brand-500"
              />
              <select 
                value={filterType} 
                onChange={(e) => setFilterType(e.target.value)}
                className="px-3 py-2 bg-brand-800 border border-brand-700 text-brand-100 rounded focus:outline-none focus:ring-2 focus:ring-brand-500"
              >
                <option value="all">All</option>
                <option value="income">Income</option>
                <option value="expense">Expense</option>
              </select>
              <button onClick={exportCSV} className="flex items-center justify-center px-4 py-2 bg-brand-700 hover:bg-brand-600 text-brand-100 rounded transition-colors">
                <FiDownload className="mr-2" /> CSV
              </button>
            </div>
          </div>
          
          <div className="space-y-4 overflow-y-auto pr-2 flex-1 max-h-[60vh]">
            {filteredTransactions.length === 0 ? (
              <p className="text-brand-400">No transactions found.</p>
            ) : (
              filteredTransactions.map((t) => (
                <div key={t._id} className="flex flex-col md:flex-row justify-between items-start md:items-center p-4 bg-brand-950 rounded-lg border border-brand-800 group">
                  <div className="mb-2 md:mb-0">
                    <p className="font-semibold text-brand-100">{t.category}</p>
                    <p className="text-sm text-brand-400">
                      {new Date(t.date).toLocaleDateString()} {t.description && `- ${t.description}`}
                    </p>
                    {t.isRecurring && <span className="text-xs bg-brand-700 text-brand-200 px-2 py-1 rounded mt-1 inline-block">Recurring</span>}
                    {t.receiptUrl && <a href={`http://localhost:5000${t.receiptUrl}`} target="_blank" rel="noopener noreferrer" className="text-xs text-brand-300 hover:text-brand-100 ml-2 underline">Receipt</a>}
                  </div>
                  <div className="flex items-center space-x-4">
                    <p className={`font-bold text-lg ${t.type === 'income' ? 'text-green-400' : 'text-red-400'}`}>
                      {t.type === 'income' ? '+' : '-'}{user?.currency} {t.amount.toFixed(2)}
                    </p>
                    <button onClick={() => deleteTransaction(t._id)} className="text-brand-400 hover:text-red-500 transition-colors opacity-100 md:opacity-0 group-hover:opacity-100">
                      <FiTrash2 size={20} />
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Transactions;