
import { useState } from "react";
import { useDispatch } from "react-redux";
import { X } from "lucide-react";
import { addTransaction, updateTransaction } from "../../features/transactions/transactionSlice";
import toast from "react-hot-toast";

function TransactionForm({ onClose, transaction = null }) {
  const dispatch = useDispatch();

  const [formData, setFormData] = useState({
    title: transaction?.title || "",
    amount: transaction?.amount || "",
    type: transaction?.type || "expense",
    category: transaction?.category || "Food",
    date: transaction?.date || new Date().toISOString().split("T")[0],
    description: transaction?.description || "",
  });

  const categories =
    formData.type === "income"
      ? ["Salary", "Freelance", "Investment", "Business", "Other"]
      : [
          "Food",
          "Shopping",
          "Transport",
          "Housing",
          "Bills",
          "Healthcare",
          "Entertainment",
          "Education",
          "Other",
        ];

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
      ...(name === "type"
        ? { category: value === "income" ? "Salary" : "Food" }
        : {}),
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (
      !formData.title.trim() ||
      !formData.amount ||
      Number(formData.amount) <= 0
    ) {
      toast.error("Please enter valid transaction details.");
      return;
    }

    const transactionData = {
      ...formData,
      title: formData.title.trim(),
      amount: Number(formData.amount),
    };

    if (transaction) {
      dispatch(
        updateTransaction({
          id: transaction.id,
          ...transactionData,
        })
      );

      toast.success("Transaction updated successfully!");
    } else {
      dispatch(addTransaction(transactionData));
      toast.success("Transaction added successfully!");
    }

    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4">
      <div className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-xl sm:p-8">
        <div className="mb-6 flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold text-slate-900">
              {transaction ? "Edit Transaction" : "Add Transaction"}
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              {transaction
                ? "Update your transaction details."
                : "Record your income or expenses."}
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-2 text-slate-500 transition hover:bg-slate-100"
          >
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="mb-2 block text-sm font-semibold text-slate-700">
              Transaction Type
            </label>

            <div className="grid grid-cols-2 gap-3">
              {["income", "expense"].map((type) => (
                <button
                  key={type}
                  type="button"
                  onClick={() =>
                    handleChange({
                      target: { name: "type", value: type },
                    })
                  }
                  className={`rounded-xl border px-4 py-3 text-sm font-semibold capitalize transition ${
                    formData.type === type
                      ? type === "income"
                        ? "border-emerald-500 bg-emerald-50 text-emerald-700"
                        : "border-rose-500 bg-rose-50 text-rose-700"
                      : "border-slate-200 text-slate-500 hover:bg-slate-50"
                  }`}
                >
                  {type}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold text-slate-700">
              Transaction Title
            </label>
            <input
              name="title"
              value={formData.title}
              onChange={handleChange}
              placeholder="e.g. Monthly salary"
              className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none transition focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100"
              required
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-700">
                Amount (₹)
              </label>
              <input
                type="number"
                name="amount"
                value={formData.amount}
                onChange={handleChange}
                placeholder="Enter amount"
                min="0.01"
                step="0.01"
                className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none transition focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100"
                required
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-700">
                Category
              </label>
              <select
                name="category"
                value={formData.category}
                onChange={handleChange}
                className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none focus:border-emerald-500"
              >
                {categories.map((category) => (
                  <option key={category} value={category}>
                    {category}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold text-slate-700">
              Date
            </label>
            <input
              type="date"
              name="date"
              value={formData.date}
              onChange={handleChange}
              className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-emerald-500"
              required
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold text-slate-700">
              Description (Optional)
            </label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              placeholder="Add a note about this transaction..."
              rows="3"
              className="w-full resize-none rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none transition focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100"
            />
          </div>

          <div className="flex gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 rounded-xl border border-slate-200 px-4 py-3 text-sm font-semibold text-slate-600 transition hover:bg-slate-50"
            >
              Cancel
            </button>

            <button
              type="submit"
              className="flex-1 rounded-xl bg-emerald-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-emerald-700"
            >
              {transaction ? "Update Transaction" : "Save Transaction"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default TransactionForm;
