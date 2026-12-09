
import { createSlice, nanoid } from "@reduxjs/toolkit";

const initialState = {
  transactions: [
    {
      id: nanoid(),
      title: "Monthly Salary",
      amount: 45000,
      type: "income",
      category: "Salary",
      date: "2026-12-01",
      description: "Monthly salary credited",
    },
    {
      id: nanoid(),
      title: "Groceries",
      amount: 2500,
      type: "expense",
      category: "Food",
      date: "2026-12-03",
      description: "Monthly grocery shopping",
    },
    {
      id: nanoid(),
      title: "Freelance Project",
      amount: 12000,
      type: "income",
      category: "Freelance",
      date: "2026-12-04",
      description: "Website development project",
    },
    {
      id: nanoid(),
      title: "Electricity Bill",
      amount: 1800,
      type: "expense",
      category: "Bills",
      date: "2026-12-05",
      description: "Monthly electricity payment",
    },
    {
      id: nanoid(),
      title: "Restaurant",
      amount: 950,
      type: "expense",
      category: "Food",
      date: "2026-12-07",
      description: "Dinner with friends",
    },
  ],
};

const transactionSlice = createSlice({
  name: "transactions",
  initialState,
  reducers: {
    addTransaction: {
      reducer: (state, action) => {
        state.transactions.unshift(action.payload);
      },
      prepare: (transaction) => ({
        payload: {
          id: nanoid(),
          ...transaction,
        },
      }),
    },

    updateTransaction: (state, action) => {
      const index = state.transactions.findIndex(
        (item) => item.id === action.payload.id
      );

      if (index !== -1) {
        state.transactions[index] = action.payload;
      }
    },

    deleteTransaction: (state, action) => {
      state.transactions = state.transactions.filter(
        (item) => item.id !== action.payload
      );
    },
  },
});

export const {
  addTransaction,
  updateTransaction,
  deleteTransaction,
} = transactionSlice.actions;

export default transactionSlice.reducer;
