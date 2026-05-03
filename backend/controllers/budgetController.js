const Budget = require('../models/Budget');

const getBudgets = async (req, res) => {
  try {
    const budgets = await Budget.find({ user: req.user.id });
    res.status(200).json(budgets);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const setBudget = async (req, res) => {
  try {
    const { category, amount, month, year } = req.body;
    let budget = await Budget.findOne({ user: req.user.id, category, month, year });

    if (budget) {
      budget.amount = amount;
      const updatedBudget = await budget.save();
      res.status(200).json(updatedBudget);
    } else {
      budget = await Budget.create({
        user: req.user.id,
        category,
        amount,
        month,
        year
      });
      res.status(201).json(budget);
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { getBudgets, setBudget };