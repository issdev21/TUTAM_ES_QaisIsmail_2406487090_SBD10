import React, { createContext, useState, useCallback } from 'react';
import axios from '../axios';

export const BudgetContext = createContext();

export const BudgetProvider = ({ children }) => {
  const [budgets, setBudgets] = useState([]);
  const [loading, setLoading] = useState(false);

  const getBudgets = useCallback(async () => {
    try {
      setLoading(true);
      const { data } = await axios.get('/budgets');
      setBudgets(data);
      setLoading(false);
    } catch (err) {
      setLoading(false);
    }
  }, []);

  const setBudget = async (budgetData) => {
    try {
      const { data } = await axios.post('/budgets', budgetData);
      setBudgets((prev) => {
        const exists = prev.find(b => b._id === data._id);
        if (exists) return prev.map(b => b._id === data._id ? data : b);
        return [...prev, data];
      });
    } catch (err) {
      throw err;
    }
  };

  return (
    <BudgetContext.Provider value={{ budgets, getBudgets, setBudget, loading }}>
      {children}
    </BudgetContext.Provider>
  );
};