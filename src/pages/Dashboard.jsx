
import "./Dashboard.css";
import SummaryCards from "../components/SummaryCards";
import ExpenseOverview from "../components/ExpenseOverview";
import SpendingGraph from "../components/SpendingGraph";
import RecentTransactions from "../components/RecentTransactions";  
import SmartTips from "../components/SmartTips";
function Dashboard() {
  return (
    <div className="dashboard-container">

      {/* Sidebar */}
      <aside className="dashboard-sidebar">
        <h2>Spendly</h2>

        <nav>
          <a className="active">Dashboard</a>
          <a>Transactions</a>
          <a>Add Expense</a>
          <a>Analytics</a>
          <a>Settings</a>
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
            <button className="add-transaction-btn">
              + Add Transaction
            </button>

            <div className="user-profile">
              <div className="profile-avatar">U</div>
              <span>User</span>
            </div>
          </div>
        </header>

        {/* Dashboard Content */}
        <div className="dashboard-content">

          <SummaryCards />

          <ExpenseOverview />

          <SpendingGraph />

          <RecentTransactions />

          <SmartTips />

        </div>

      </main>
    </div>
  );
}

export default Dashboard;
