
import "./SpendingGraph.css";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer
} from "recharts";

function SpendingGraph({ transactions }) {

  const monthlyData = transactions
    .filter((transaction) => transaction.type === "expense")
    .reduce((months, transaction) => {
      const date = new Date(transaction.date);

      if (isNaN(date.getTime())) return months;

      const monthKey = `${date.getFullYear()}-${date.getMonth()}`;

      const existingMonth = months.find(
        (item) => item.monthKey === monthKey
      );

      if (existingMonth) {
        existingMonth.expenses += transaction.amount;
      } else {
        months.push({
          monthKey,
          month: date.toLocaleString("en-IN", { month: "short", year: "2-digit" }),
          expenses: transaction.amount
        });
      }

      return months;
    }, [])
    .sort((a, b) => a.monthKey.localeCompare(b.monthKey));

  return (
    <div className="spending-graph">
      <h2>Spending Trends</h2>

      {monthlyData.length === 0 ? (
        <p>No spending data available yet.</p>
      ) : (
        <div className="spending-chart">
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={monthlyData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip
                formatter={(value) =>
                  `₹${Number(value).toLocaleString("en-IN")}`
                }
              />
              <Line
                type="monotone"
                dataKey="expenses"
                stroke="#8b5cf6"
                strokeWidth={3}
                dot={{ r: 5 }}
                activeDot={{ r: 7 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      )}
    </div>
  );
}

export default SpendingGraph;
