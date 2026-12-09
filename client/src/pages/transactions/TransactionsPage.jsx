
import { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import {
  Wallet,
  TrendingUp,
  TrendingDown,
  ArrowLeftRight,
  Plus,
  ArrowUpRight,
  ArrowDownRight,
  CalendarDays,
  Receipt,
  Pencil,
  Trash2,
  Download,
  FileSpreadsheet,
} from "lucide-react";
import toast from "react-hot-toast";

import TransactionForm from "../../components/transactions/TransactionForm";
import LogoutButton from "../../features/auth/LogoutButton";
import { deleteTransaction } from "../../features/transactions/transactionSlice";
import TransactionFilters from "../../components/transactions/TransactionFilters";

function TransactionsPage() {

  const dispatch = useDispatch();

  const [searchTerm, setSearchTerm] = useState("");
  const [selectedType, setSelectedType] = useState("all")
  const [selectedCategory, setSelectedCategory] = useState("all")

  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");

  const transactions = useSelector(
    (state) => state.transactions.transactions
  );

  const [showTransactionForm, setShowTransactionForm] = useState(false);
  const [editingTransaction, setEditingTransaction] = useState(null);

  // Calculate total income
  const totalIncome = transactions
    .filter((item) => item.type === "income")
    .reduce((total, item) => total + Number(item.amount), 0);

  // Calculate total expenses
  const totalExpenses = transactions
    .filter((item) => item.type === "expense")
    .reduce((total, item) => total + Number(item.amount), 0);

  // Calculate available balance
  const balance = totalIncome - totalExpenses;

  // Format currency in INR
  const formatCurrency = (amount) =>
    new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    }).format(amount);

  // Summary cards
  const summaryCards = [
    {
      title: "Total Income",
      value: formatCurrency(totalIncome),
      icon: TrendingUp,
      color: "text-emerald-600",
      background: "bg-emerald-50",
      description: "Money received",
    },
    {
      title: "Total Expenses",
      value: formatCurrency(totalExpenses),
      icon: TrendingDown,
      color: "text-rose-600",
      background: "bg-rose-50",
      description: "Money spent",
    },
    {
      title: "Available Balance",
      value: formatCurrency(balance),
      icon: Wallet,
      color: "text-blue-600",
      background: "bg-blue-50",
      description: "Income minus expenses",
    },
    {
      title: "Transactions",
      value: transactions.length,
      icon: ArrowLeftRight,
      color: "text-purple-600",
      background: "bg-purple-50",
      description: "Total recorded activities",
    },
  ];

  // Close transaction modal
  const closeTransactionForm = () => {
    setShowTransactionForm(false);
    setEditingTransaction(null);
  };

  // Delete transaction
  const handleDelete = (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this transaction?"
    );

    if (confirmed) {
      dispatch(deleteTransaction(id));
      toast.success("Transaction deleted successfully!");
    }
  };

  // Open edit modal
  const handleEdit = (transaction) => {
    setShowTransactionForm(false);
    setEditingTransaction(transaction);
  };

  // Filtering Logic
  const filteredTransactions = transactions.filter((transaction) => {
  const matchesSearch = transaction.title
    .toLowerCase()
    .includes(searchTerm.toLowerCase());

  const matchesType =
    selectedType === "all" || transaction.type === selectedType;

  const matchesCategory =
    selectedCategory === "all" ||
    transaction.category === selectedCategory;

  const matchesStartDate =
    !startDate || transaction.date >= startDate;

  const matchesEndDate =
    !endDate || transaction.date <= endDate;

  return (
    matchesSearch &&
    matchesType &&
    matchesCategory &&
    matchesStartDate &&
    matchesEndDate
  );
});

const sortedTransactions = [...filteredTransactions].sort(
  (a, b) => new Date(b.date) - new Date(a.date)
);

const resetFilters = () => {
    setSearchTerm("");
    setSelectedType("all");
    setSelectedCategory("");
    setStartDate("");
    setEndDate("");
};

const handleExportCSV = () => {
    if(filteredTransactions.length === 0){
        toast.error("No transactions available to export");
        return;
    }

    const headers = [
        "Title",
        "Amount",
        "Type",
        "Category",
        "Date",
        "Description",
    ];

    const escapeCSV = (value) => `${String(value ?? "").replace(/"/g, '""')}"`;

    const csvRows = [
        headers.map(escapeCSV).join(","),
        ...sortedTransactions.map((transaction) => 
        [
            transaction.title,
            transaction.amount,
            transaction.type,
            transaction.category,
            transaction.date,
            transaction.description,
        ]
            .map(escapeCSV)
            .join(",")
        ),
    ];

    const csvContent = "\uFEEF" + csvRows.join("\n");
    
    const blob = new Blob([csvContent], {
        type: "text/csv; charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = `spendwise-transactions-${new Date()
        .toISOString()
        .split("T")[0]}.csv`;

        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        




}




  return (
    <section className="min-h-screen bg-slate-50 px-6 py-24">
      <div className="mx-auto max-w-7xl">

        {/* Header */}
        <div className="mb-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <p className="text-sm font-bold tracking-widest text-emerald-600">
              FINANCIAL MANAGEMENT
            </p>

            <h1 className="mt-4 text-3xl font-bold text-slate-900 md:text-4xl">
              Transactions
            </h1>

            <p className="mt-4 max-w-xl text-slate-500">
              Track, manage and monitor all your income and expenses
              in one place.
            </p>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col items-stretch gap-3 sm:items-end">
            <LogoutButton />

            <button
              type="button"
              onClick={() => {
                setEditingTransaction(null);
                setShowTransactionForm(true);
              }}
              className="flex items-center justify-center gap-2 rounded-xl bg-emerald-600 px-5 py-3 font-semibold text-white shadow-sm transition hover:bg-emerald-700"
            >
              <Plus size={19} />
              Add Transaction
            </button>
          </div>
        </div>

        {/* Summary Cards */}
        <div className="mb-8 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {summaryCards.map((card) => {
            const Icon = card.icon;

            return (
              <div
                key={card.title}
                className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-md"
              >
                <div className="flex items-center justify-between">
                  <p className="text-sm font-medium text-slate-500">
                    {card.title}
                  </p>

                  <div className={`rounded-xl p-3 ${card.background}`}>
                    <Icon size={21} className={card.color} />
                  </div>
                </div>

                <h2 className="mt-5 text-2xl font-bold text-slate-900">
                  {card.value}
                </h2>

                <p className="mt-2 text-xs text-slate-400">
                  {card.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* Transaction Table */}
        <TransactionFilters
            searchTerm={searchTerm}
            setSearchTerm={setSearchTerm}
            selectedType={selectedType}
            setSelectedType={setSelectedType}
            selectedCategory={selectedCategory}
            setSelectedCategory={setSelectedCategory}
            startDate={startDate}
            setStartDate={setStartDate}
            endDate={endDate}
            setEndDate={setEndDate}
            onReset={resetFilters}
/>
        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">

          {/* Table Header */}
          <div className="flex flex-col justify-between gap-4 border-b border-slate-100 p-6 sm:flex-row sm:items-center">
            <div>
              <h2 className="text-lg font-bold text-slate-900">
                Recent Transactions
              </h2>

              <p className="mt-1 text-sm text-slate-500">
                Your latest financial activities
              </p>
            </div>

            <div className="flex items-center gap-2 text-sm text-slate-500">
              <Receipt size={17} />
              {filteredTransactions.length} records
            </div>
          </div>

          {/* Table Content */}
          {sortedTransactions.length > 0 ? (
            <div className="overflow-x-auto">
              <table className="w-full text-left">

                <thead className="bg-slate-50 text-xs font-semibold uppercase tracking-wider text-slate-500">
                  <tr>
                    <th className="px-6 py-4">Transaction</th>
                    <th className="px-6 py-4">Category</th>
                    <th className="px-6 py-4">Date</th>
                    <th className="px-6 py-4">Type</th>
                    <th className="px-6 py-4 text-right">Amount</th>
                    <th className="px-6 py-4 text-center">Actions</th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-slate-100">
                  {sortedTransactions.map((transaction) => {
                    const isIncome = transaction.type === "income";

                    return (
                      <tr
                        key={transaction.id}
                        className="transition hover:bg-slate-50"
                      >

                        {/* Transaction Details */}
                        <td className="px-6 py-5">
                          <div className="flex items-center gap-3">
                            <div
                              className={`rounded-xl p-3 ${
                                isIncome
                                  ? "bg-emerald-50"
                                  : "bg-rose-50"
                              }`}
                            >
                              {isIncome ? (
                                <ArrowDownRight
                                  size={19}
                                  className="text-emerald-600"
                                />
                              ) : (
                                <ArrowUpRight
                                  size={19}
                                  className="text-rose-600"
                                />
                              )}
                            </div>

                            <div>
                              <p className="font-semibold text-slate-800">
                                {transaction.title}
                              </p>

                              <p className="mt-1 text-xs text-slate-400">
                                {transaction.description || "No description"}
                              </p>
                            </div>
                          </div>
                        </td>

                        {/* Category */}
                        <td className="px-6 py-5">
                          <span className="rounded-lg bg-slate-100 px-3 py-1.5 text-xs font-medium text-slate-600">
                            {transaction.category}
                          </span>
                        </td>

                        {/* Date */}
                        <td className="px-6 py-5 text-sm text-slate-500">
                          <div className="flex items-center gap-2">
                            <CalendarDays size={15} />

                            {new Date(
                              `${transaction.date}T00:00:00`
                            ).toLocaleDateString("en-IN", {
                              day: "2-digit",
                              month: "short",
                              year: "numeric",
                            })}
                          </div>
                        </td>

                        {/* Transaction Type */}
                        <td className="px-6 py-5">
                          <span
                            className={`rounded-full px-3 py-1.5 text-xs font-semibold ${
                              isIncome
                                ? "bg-emerald-50 text-emerald-700"
                                : "bg-rose-50 text-rose-700"
                            }`}
                          >
                            {isIncome ? "Income" : "Expense"}
                          </span>
                        </td>

                        {/* Amount */}
                        <td
                          className={`px-6 py-5 text-right font-bold ${
                            isIncome
                              ? "text-emerald-600"
                              : "text-rose-600"
                          }`}
                        >
                          {isIncome ? "+" : "-"}
                          {formatCurrency(transaction.amount)}
                        </td>

                        {/* Actions */}
                        <td className="px-6 py-5">
                          <div className="flex justify-center gap-2">

                            {/* Edit Button */}
                            <button
                              type="button"
                              onClick={() => handleEdit(transaction)}
                              title="Edit transaction"
                              className="rounded-lg p-2 text-slate-500 transition hover:bg-emerald-50 hover:text-emerald-600"
                            >
                              <Pencil size={17} />
                            </button>

                            {/* Delete Button */}
                            <button
                              type="button"
                              onClick={() => handleDelete(transaction.id)}
                              title="Delete transaction"
                              className="rounded-lg p-2 text-slate-500 transition hover:bg-rose-50 hover:text-rose-600"
                            >
                              <Trash2 size={17} />
                            </button>

                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          ) : (
            /* Empty State */
            <div className="px-6 py-16 text-center">
              <Receipt
                size={40}
                className="mx-auto text-slate-300"
              />

              <h3 className="mt-4 font-semibold text-slate-800">
                No transactions yet
              </h3>

              <p className="mt-2 text-sm text-slate-500">
                Start recording your income and expenses.
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Add / Edit Transaction Modal */}
      {(showTransactionForm || editingTransaction) && (
        <TransactionForm
          key={editingTransaction?.id || "new-transaction"}
          transaction={editingTransaction}
          onClose={closeTransactionForm}
        />
      )}
    </section>
  );
}

export default TransactionsPage;
