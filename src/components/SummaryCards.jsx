import { FaArrowUp, FaArrowDown, FaWallet } from "react-icons/fa";

export default function SummaryCards({ transactions }) {
  const income = transactions
    .filter(t => t.type === "income")
    .reduce((s, t) => s + t.amount, 0);

  const expense = transactions
    .filter(t => t.type === "expense")
    .reduce((s, t) => s + t.amount, 0);

  const balance = income - expense;

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
      {/* Income */}
      <div className="card bg-green-50 border-green-500">
        <FaArrowUp className="icon text-green-600" />
        <p>Total Income</p>
        <h2 className="text-green-700">₹ {income}</h2>
      </div>

      {/* Expense */}
      <div className="card bg-red-50 border-red-500">
        <FaArrowDown className="icon text-red-600" />
        <p>Total Expense</p>
        <h2 className="text-red-700">₹ {expense}</h2>
      </div>

      {/* Balance */}
      <div className="card bg-blue-50 border-blue-500">
        <FaWallet className="icon text-blue-600" />
        <p>Balance</p>
        <h2
          className={`${
            balance < 0 ? "text-red-600" : "text-blue-700"
          }`}
        >
          ₹ {balance}
        </h2>
      </div>
    </div>
  );
}

