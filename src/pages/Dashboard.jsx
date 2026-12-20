
import "./Dashboard.css";
import SummaryCards from "../components/SummaryCards";
import ExpenseOverview from "../components/ExpenseOverview";
import SpendingGraph from "../components/SpendingGraph";
import RecentTransactions from "../components/RecentTransactions";  
import SmartTips from "../components/SmartTips";
import { useState } from "react";
import AddTransaction from "../components/AddTransaction";
function Dashboard() {
  const [activePage, setActivePage] = useState("Dashboard");
  const [showTransaction, setShowTransaction] = useState(false);
const [transactions, setTransactions] = useState([]);
const [editingTransaction, setEditingTransaction] = useState(null);
const handleAddTransaction = (newTransaction) => {
  setTransactions((prevTransactions) => 
    [newTransaction, ...prevTransactions]);
};
const handleDeleteTransaction = (id) => {
  setTransactions((prevTransactions) =>
    prevTransactions.filter((transaction) => transaction.id !== id)
  );
}
const handleEditTransaction = (transaction) => {
  setEditingTransaction(transaction);
  setShowTransaction(true);
};
const handleUpdateTransaction = (updatedTransaction) => {
  setTransactions((prevTransactions) =>
    prevTransactions.map((transaction) =>
      transaction.id === updatedTransaction.id
        ? updatedTransaction
        : transaction
    )
  );
};
  return (
    <div className="dashboard-container">

      {/* Sidebar */}
      <aside className="dashboard-sidebar">
        <h2>Spendly</h2>

        <nav>
  <button
    className={activePage === "Dashboard" ? "active" : ""}
    onClick={() => setActivePage("Dashboard")}
  >
    Dashboard
  </button>

  <button
    className={activePage === "Transactions" ? "active" : ""}
    onClick={() => setActivePage("Transactions")}
  >
    Transactions
  </button>

 <button
  className={activePage === "Add Expense" ? "active" : ""}
  onClick={() => {
    setActivePage("Add Expense");
    setEditingTransaction(null);
    setShowTransaction(true);
  }}
>
  Add Expense
</button>

  <button
    className={activePage === "Analytics" ? "active" : ""}
    onClick={() => setActivePage("Analytics")}
  >
    Analytics
  </button>

  <button
    className={activePage === "Settings" ? "active" : ""}
    onClick={() => setActivePage("Settings")}
  >
    Settings
  </button>
</nav>
      </aside>

      {/* Main Content */}
      <main className="dashboard-main">

        {/* Header */}
        <header className="dashboard-header">
          <div className="header-welcome">
            <h1>Good Evening! 👋</h1>
            <p>
              Here's what's happening with your finances today.
            </p>
          </div>

         <div className="header-actions">
  <div className="user-profile">
    <div className="profile-avatar">U</div>
    <span>User</span>
  </div>
</div>
        </header>
     {showTransaction && (
      <AddTransaction onClose={() => {
        setEditingTransaction(null);
        setShowTransaction(false);
        setActivePage("Dashboard");
      } }
      onAddTransaction={handleAddTransaction}
      editingTransaction={editingTransaction}
onUpdateTransaction={handleUpdateTransaction}/>
     )} 
        {/* Dashboard Content */}
      <div className="dashboard-content">

  {activePage === "Dashboard" && (
  <>
    <SummaryCards transactions={transactions} />

    <RecentTransactions
      transactions={transactions}
      onDeleteTransaction={handleDeleteTransaction}
      onEditTransaction={handleEditTransaction}
      onViewAll={() => setActivePage("Transactions")}
    />

    <SmartTips />
  </>
)}

  {activePage === "Transactions" && (
  <RecentTransactions
    transactions={transactions}
    onDeleteTransaction={handleDeleteTransaction}
    onEditTransaction={handleEditTransaction}
  />
)}

  {activePage === "Analytics" && (
  <>
    <h2 className="analytics-heading">Financial Analytics</h2>

    <SummaryCards transactions={transactions} />

    <ExpenseOverview transactions={transactions} />

    <SpendingGraph transactions={transactions} />
  </>
)}

  {activePage === "Settings" && (
    <h2>Settings Page</h2>
  )}

</div>

      </main>
    </div>
  );
}

export default Dashboard;
