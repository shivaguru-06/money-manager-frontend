import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import API from "./services/api";

import AddTransactionModal from "./components/AddTransactionModal";
import SummaryCards from "./components/SummaryCards";
import TransactionCard from "./components/TransactionCard";
import ExpenseChart from "./components/ExpenseChart";

function App() {
  const [open, setOpen] = useState(false);
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);

  // 🌙 Dark Mode
  const [darkMode, setDarkMode] = useState(false);

  // ✏️ Edit Transaction
  const [editTransaction, setEditTransaction] = useState(null);

  // 📅 Filter: week | month | year
  const [filter, setFilter] = useState("month");

  const loadTransactions = async () => {
    try {
      setLoading(true);
      const res = await API.get("/transactions");
      setTransactions(res.data);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadTransactions();
  }, []);

  // lock scroll when modal open
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "auto";
  }, [open]);

  // 📅 Filter logic
  const filteredTransactions = transactions.filter((t) => {
    const date = new Date(t.createdAt);
    const now = new Date();

    if (filter === "week") {
      const lastWeek = new Date();
      lastWeek.setDate(now.getDate() - 7);
      return date >= lastWeek;
    }

    if (filter === "month") {
      return (
        date.getMonth() === now.getMonth() &&
        date.getFullYear() === now.getFullYear()
      );
    }

    if (filter === "year") {
      return date.getFullYear() === now.getFullYear();
    }

    return true;
  });

  return (
    <div className={darkMode ? "dark" : ""}>
      <div className="min-h-screen bg-gray-100 dark:bg-gray-900 dark:text-white">

        {/* HEADER */}
        <motion.header
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.4 }}
          className="bg-white dark:bg-gray-800 shadow p-5 flex justify-between items-center"
        >
          <h1 className="text-2xl font-bold text-blue-600 dark:text-blue-400">
            Money Manager
          </h1>

          <div className="flex gap-3 items-center">
            {/* 🌙 Dark mode toggle */}
            <button
              onClick={() => setDarkMode(!darkMode)}
              className="px-3 py-2 rounded-lg bg-gray-200 dark:bg-gray-700"
            >
              {darkMode ? "☀️ Light" : "🌙 Dark"}
            </button>

            {/* Add Transaction */}
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => {
                setEditTransaction(null); // NEW
                setOpen(true);
              }}
              className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg shadow"
            >
              + Add Transaction
            </motion.button>
          </div>
        </motion.header>

        {/* MAIN */}
        <motion.main
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className={`max-w-6xl mx-auto p-6 transition-all
                      ${open ? "blur-sm scale-[0.98]" : ""}`}
        >
          <SummaryCards transactions={filteredTransactions} />
          <ExpenseChart transactions={filteredTransactions} />

          {/* 📅 Filter Toggle */}
          <div className="flex gap-2 mb-6">
            {["week", "month", "year"].map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`px-4 py-1 rounded-full text-sm transition
                  ${
                    filter === f
                      ? "bg-blue-600 text-white"
                      : "bg-gray-200 dark:bg-gray-700"
                  }`}
              >
                {f.toUpperCase()}
              </button>
            ))}
          </div>

          <h2 className="text-xl font-semibold mb-4">
            Recent Transactions
          </h2>

          {loading && (
            <p className="text-gray-500">Loading transactions...</p>
          )}

          {!loading && filteredTransactions.length === 0 && (
            <div className="text-center text-gray-500 mt-10">
              <p className="text-lg">No transactions yet</p>
              <p className="text-sm">
                Click “Add Transaction” to get started 🚀
              </p>
            </div>
          )}

          {/* Transactions */}
          <div className="space-y-4">
            <AnimatePresence>
              {filteredTransactions.map((t) => (
                <motion.div
                  key={t._id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.25 }}
                >
                  <TransactionCard
                    t={t}
                    onEdit={(tx) => {
                      setEditTransaction(tx);
                      setOpen(true);
                    }}
                  />
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </motion.main>

        {/* MODAL */}
        <AnimatePresence>
          {open && (
            <AddTransactionModal
              editData={editTransaction}
              onClose={() => {
                setOpen(false);
                setEditTransaction(null);
              }}
              onSuccess={loadTransactions}
            />
          )}
        </AnimatePresence>

      </div>
    </div>
  );
}

export default App;
