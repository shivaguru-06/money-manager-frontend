import { useState } from "react";
import API from "../services/api";
import toast from "react-hot-toast";

export default function AddTransactionModal({ onClose, onSuccess }) {
  const [form, setForm] = useState({
    type: "expense",
    amount: "",
    category: "",
    division: "Personal",
    description: "",
    account: "Cash",
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const submit = async () => {
    if (!form.amount || !form.category) {
      toast.error("Amount and Category are required");
      return;
    }

    try {
      setLoading(true);

      await API.post("/transactions", {
        ...form,
        amount: Number(form.amount),
      });

      toast.success("Transaction added successfully 🎉");

      await onSuccess();
      onClose();
    } catch (err) {
      toast.error("Failed to save transaction");
    } finally {
      setLoading(false);
    }
  };

  return (
    /* 🌫️ Backdrop */
    <div className="fixed inset-0 z-50 flex items-center justify-center
                    bg-black/70 backdrop-blur-sm">

      {/* 🪟 Modal */}
      <div
        className="w-[400px] p-6 rounded-2xl shadow-2xl relative animate-scaleIn
                   bg-white text-black
                   dark:bg-gray-900 dark:text-white"
      >
        {/* Title */}
        <p className="text-sm mb-1 text-gray-500 dark:text-gray-400">
          Track your income and expenses
        </p>
        <h2 className="text-xl font-bold mb-5">
          Add Transaction
        </h2>

        {/* Type */}
        <select
          name="type"
          value={form.type}
          onChange={handleChange}
          className="input
                     bg-white text-black
                     dark:bg-gray-800 dark:text-white dark:border-gray-700"
        >
          <option value="income">Income</option>
          <option value="expense">Expense</option>
        </select>

        {/* Amount */}
        <input
          type="number"
          name="amount"
          placeholder="Amount"
          onChange={handleChange}
          className="input
                     bg-white text-black
                     dark:bg-gray-800 dark:text-white dark:border-gray-700"
        />

        {/* Category */}
        <input
          name="category"
          placeholder="Category (Food, Fuel…)"
          onChange={handleChange}
          className="input
                     bg-white text-black
                     dark:bg-gray-800 dark:text-white dark:border-gray-700"
        />

        {/* Division */}
        <select
          name="division"
          onChange={handleChange}
          className="input
                     bg-white text-black
                     dark:bg-gray-800 dark:text-white dark:border-gray-700"
        >
          <option>Personal</option>
          <option>Office</option>
        </select>

        {/* Description */}
        <input
          name="description"
          placeholder="Description"
          onChange={handleChange}
          className="input
                     bg-white text-black
                     dark:bg-gray-800 dark:text-white dark:border-gray-700"
        />

        {/* Actions */}
        <div className="flex gap-3 mt-6">
          <button
            onClick={submit}
            disabled={loading}
            className="btn-primary"
          >
            {loading ? "Saving..." : "Save"}
          </button>

          <button
            onClick={onClose}
            className="btn-secondary
                       bg-gray-200 text-black
                       dark:bg-gray-700 dark:text-white"
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
}
