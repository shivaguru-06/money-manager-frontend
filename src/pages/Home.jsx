import { useState } from "react";
import AddTransactionModal from "../components/AddTransactionModal";

export default function Home() {
  const [open, setOpen] = useState(false);

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-4">Money Manager</h1>

      <button
        onClick={() => setOpen(true)}
        className="bg-blue-600 text-white px-4 py-2 rounded"
      >
        + Add Income / Expense
      </button>

      {open && <AddTransactionModal close={() => setOpen(false)} />}
    </div>
  );
}
