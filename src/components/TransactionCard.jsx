import {
  FaUtensils,
  FaMoneyBillWave,
  FaGasPump,
  FaFilm,
  FaHeartbeat,
  FaEdit,
  FaLock,
} from "react-icons/fa";
import { motion } from "framer-motion";

// 🧠 Category → Icon mapping
const categoryIcons = {
  salary: <FaMoneyBillWave />,
  food: <FaUtensils />,
  fuel: <FaGasPump />,
  movie: <FaFilm />,
  medical: <FaHeartbeat />,
};

export default function TransactionCard({ t, onEdit }) {
  const createdAt = new Date(t.createdAt);
  const hoursPassed = (Date.now() - createdAt.getTime()) / (1000 * 60 * 60);
  const hoursLeft = Math.max(0, 12 - Math.floor(hoursPassed));
  const canEdit = hoursPassed < 12;

  // pick icon based on category
  const icon =
    categoryIcons[t.category?.toLowerCase()] || <FaMoneyBillWave />;

  return (
    <motion.div
      whileHover={{ scale: 1.01 }}
      className="bg-white dark:bg-gray-800 rounded-xl shadow-sm p-4
                 flex justify-between items-center transition"
    >
      {/* LEFT */}
      <div className="flex items-start gap-3">
        <div className="p-3 bg-gray-100 dark:bg-gray-700 rounded-full text-lg">
          {icon}
        </div>

        <div>
          <p className="font-semibold text-lg">{t.category}</p>

          <p className="text-sm text-gray-500 dark:text-gray-400">
            {t.division} • {createdAt.toLocaleString()}
          </p>

          {/* ⏳ 12-hour info */}
          {canEdit ? (
            <p className="text-xs text-green-500 mt-1">
              Editable for {hoursLeft} hour{hoursLeft !== 1 && "s"}
            </p>
          ) : (
            <p className="text-xs text-red-500 mt-1 flex items-center gap-1">
              <FaLock /> Edit locked
            </p>
          )}
        </div>
      </div>

      {/* RIGHT */}
      <div className="flex items-center gap-4">
        <p
          className={`text-lg font-bold ${
            t.type === "income" ? "text-green-500" : "text-red-500"
          }`}
        >
          {t.type === "income" ? "+" : "-"} ₹{t.amount}
        </p>

        {/* ✏️ Edit button */}
        <button
          disabled={!canEdit}
          onClick={() => canEdit && onEdit(t)}
          className={`p-2 rounded-full transition
            ${
              canEdit
                ? "text-blue-500 hover:bg-blue-100 dark:hover:bg-gray-700"
                : "text-gray-400 cursor-not-allowed"
            }`}
          title={canEdit ? "Edit Transaction" : "Edit time expired"}
        >
          {canEdit ? <FaEdit /> : <FaLock />}
        </button>
      </div>
    </motion.div>
  );
}
