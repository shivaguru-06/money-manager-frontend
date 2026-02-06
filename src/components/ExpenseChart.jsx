import { PieChart, Pie, Cell, Tooltip } from "recharts";

const COLORS = ["#ef4444", "#22c55e", "#3b82f6", "#f97316"];

export default function ExpenseChart({ transactions }) {
  const data = Object.values(
    transactions
      .filter(t => t.type === "expense")
      .reduce((acc, t) => {
        acc[t.category] = acc[t.category] || { name: t.category, value: 0 };
        acc[t.category].value += t.amount;
        return acc;
      }, {})
  );

  return (
    <div className="bg-white dark:bg-gray-800 p-4 rounded-xl shadow mb-6">
      <h3 className="font-semibold mb-2">Expense Breakdown</h3>

      <PieChart width={300} height={250}>
        <Pie
          data={data}
          cx={150}
          cy={120}
          outerRadius={90}
          dataKey="value"
          label
          animationDuration={800}
        >
          {data.map((_, i) => (
            <Cell key={i} fill={COLORS[i % COLORS.length]} />
          ))}
        </Pie>
        <Tooltip />
      </PieChart>
    </div>
  );
}
