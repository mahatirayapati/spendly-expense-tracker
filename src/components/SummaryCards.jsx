
import "./SummaryCards.css";

function SummaryCards({ transactions }) {

  const totalIncome = transactions
    .filter((transaction) => transaction.type === "income")
    .reduce((total, transaction) => total + transaction.amount, 0);

  const totalExpenses = transactions
    .filter((transaction) => transaction.type === "expense")
    .reduce((total, transaction) => total + transaction.amount, 0);

  const balance = totalIncome - totalExpenses;

  return (
    <div className="summary-cards">

      <div className="summary-card income-card">
        <p>Total Income</p>
        <h2>₹{totalIncome.toLocaleString("en-IN")}</h2>
        <span>Total income</span>
      </div>

      <div className="summary-card expense-card">
        <p>Total Expenses</p>
        <h2>₹{totalExpenses.toLocaleString("en-IN")}</h2>
        <span>Total expenses</span>
      </div>

      <div className="summary-card balance-card">
        <p>Available Balance</p>
        <h2>₹{balance.toLocaleString("en-IN")}</h2>
        <span>Remaining balance</span>
      </div>

    </div>
  );
}

export default SummaryCards;
