
import "./RecentTransactions.css";

function RecentTransactions() {
  return (
    <div className="recent-transactions">
      <div className="section-heading">
        <h2>Recent Transactions</h2>
        <span>View All</span>
      </div>

      <div className="transaction-item">
        <div>
          <h3>Grocery Shopping</h3>
          <p>Food & Groceries</p>
        </div>
        <span className="transaction-amount expense">
          - ₹2,500
        </span>
      </div>

      <div className="transaction-item">
        <div>
          <h3>Monthly Salary</h3>
          <p>Income</p>
        </div>
        <span className="transaction-amount income">
          + ₹25,000
        </span>
      </div>

      <div className="transaction-item">
        <div>
          <h3>Electricity Bill</h3>
          <p>Utilities</p>
        </div>
        <span className="transaction-amount expense">
          - ₹1,200
        </span>
      </div>

      <div className="transaction-item">
        <div>
          <h3>Shopping</h3>
          <p>Personal</p>
        </div>
        <span className="transaction-amount expense">
          - ₹3,000
        </span>
      </div>
    </div>
  );
}

export default RecentTransactions;
