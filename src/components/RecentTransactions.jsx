
import "./RecentTransactions.css";

function RecentTransactions({ transactions ,onDeleteTransaction,onEditTransaction,onViewAll})  {
  return (
    <div className="recent-transactions">
      <div className="section-heading">
        <h2>Recent Transactions</h2>
        <span onClick={onViewAll}>View All</span>
      </div>
{transactions.length === 0 ? (
  <p className="empty-transactions">
    No transactions yet. Add your first transaction!
  </p>
) : (
  transactions.slice(0,3).map((transaction) => (
    <div className="transaction-item" key={transaction.id}>
      <div>
        <h3>{transaction.title}</h3>
        <p>{transaction.category}</p>
      </div>

      <span
        className={`transaction-amount ${
          transaction.type === "income" ? "income" : "expense"
        }`}
      >
        {transaction.type === "income" ? "+ " : "- "}
        ₹{transaction.amount.toLocaleString("en-IN")}
      </span>

      <button
        className="delete-transaction-btn"
        onClick={() => onDeleteTransaction(transaction.id)}
      >
        Delete
      </button>

      <button
        className="edit-transaction-btn"
        onClick={() => onEditTransaction(transaction)}
      >
        Edit
      </button>
    </div>
  ))
)}
    </div>
  );
}

export default RecentTransactions;
