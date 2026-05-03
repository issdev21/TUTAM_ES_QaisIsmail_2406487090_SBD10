import React, { createContext, useState, useCallback } from 'react';
import axios from '../axios';

export const TransactionContext = createContext();

export const TransactionProvider = ({ children }) => {
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const getTransactions = useCallback(async () => {
    try {
      setLoading(true);
      const { data } = await axios.get('/transactions');
      setTransactions(data);
      setLoading(false);
    } catch (err) {
      setError(err.response?.data?.message || 'Error fetching transactions');
      setLoading(false);
    }
  }, []);

  const addTransaction = async (transactionData) => {
    try {
      const { data } = await axios.post('/transactions', transactionData);
      setTransactions((prev) => [data, ...prev]);
    } catch (err) {
      setError(err.response?.data?.message || 'Error adding transaction');
      throw err;
    }
  };

  const deleteTransaction = async (id) => {
    try {
      await axios.delete(`/transactions/${id}`);
      setTransactions((prev) => prev.filter((t) => t._id !== id));
    } catch (err) {
      setError(err.response?.data?.message || 'Error deleting transaction');
    }
  };

  return (
    <TransactionContext.Provider value={{
      transactions,
      loading,
      error,
      getTransactions,
      addTransaction,
      deleteTransaction
    }}>
      {children}
    </TransactionContext.Provider>
  );
};