import "./SummaryCards.css";
function SummaryCards() {
  return (
    <div className="summary-cards">

      <div className="summary-card income-card">
        <p>Total Income</p>
        <h2>₹25,000</h2>
        <span>This month</span>
      </div>

      <div className="summary-card expense-card">
        <p>Total Expenses</p>
        <h2>₹12,500</h2>
        <span>This month</span>
      </div>

      <div className="summary-card balance-card">
        <p>Available Balance</p>
        <h2>₹12,500</h2>
        <span>Remaining balance</span>
      </div>

    </div>
  );
}

export default SummaryCards;
