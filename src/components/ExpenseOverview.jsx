
import "./ExpenseOverview.css";
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
  Legend
} from "recharts";

function ExpenseOverview({ transactions }) {

  const categoryData = transactions
    .filter((transaction) => transaction.type === "expense")
    .reduce((categories, transaction) => {
      const existingCategory = categories.find(
        (item) => item.name === transaction.category
      );

      if (existingCategory) {
        existingCategory.value += transaction.amount;
      } else {
        categories.push({
          name: transaction.category,
          value: transaction.amount
        });
      }

      return categories;
    }, []);

  const COLORS = [
    "#8b5cf6",
    "#6d28d9",
    "#a78bfa",
    "#c4b5fd",
    "#f4c76a",
    "#ec4899"
  ];

  return (
    <div className="expense-overview">
      <h2>Expense Overview</h2>

      {categoryData.length === 0 ? (
        <p>No expense data available yet.</p>
      ) : (
        <div className="expense-chart">
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={categoryData}
                dataKey="value"
                nameKey="name"
                cx="50%"
                cy="50%"
                innerRadius={65}
                outerRadius={105}
                paddingAngle={4}
              >
                {categoryData.map((entry, index) => (
                  <Cell
                    key={entry.name}
                    fill={COLORS[index % COLORS.length]}
                  />
                ))}
              </Pie>

              <Tooltip
                formatter={(value) => `₹${Number(value).toLocaleString("en-IN")}`}
              />

              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </div>
      )}
    </div>
  );
}

export default ExpenseOverview;
