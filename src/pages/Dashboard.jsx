
import "./Dashboard.css";

function Dashboard() {
  return (
    <div className="dashboard-container">

      {/* Sidebar */}
      <aside className="dashboard-sidebar">
        <h2>Spendly</h2>

        <nav>
          <a className="active">Dashboard</a>
          <a >Transactions</a>
          <a >Add Expense</a>
          <a >Analytics</a>
          <a >Settings</a>
        </nav>
      </aside>

      {/* Main Content */}
      <main className="dashboard-main">

        <header className="dashboard-header">
          <div>
            <p>Welcome back, User!</p>
          </div>

         <div className="income">
          25,000/-
         </div>
         <div className="Expense">
          25,000/-
         </div>
         <div className="Balance">
          25,000/-
         </div>
        </header>
      </main>
   <div className="dashboard-content">
     <div className="expenseOverview">

     </div>
     <div className="graph">

     </div>
     <div className="recentTransactions">

     </div>
     <div className="smarttips">

     </div>
     </div>
    </div>
  );
}

export default Dashboard;
