import { useState } from "react";
import "./AddTransaction.css";

function AddTransaction({onClose}) {
    const [title, setTitle] = useState("");
const [amount, setAmount] = useState("");
const [type, setType] = useState("expense");
const [category, setCategory] = useState("Food & Groceries");
const [date, setDate] = useState("");
const handleSubmit = (e) => {
    e.preventDefault();
    const newTransaction = {
        id:  Date.now(),
        title,
        amount: parseFloat(amount),
        type,
        category,
        date,
    };
    console.log("New Transaction:", newTransaction);
};
  return (
    <div className="add-transaction-overlay">
      <div className="add-transaction-modal">
<button
  type="button"
  className="close-modal-btn"
  onClick={onClose}
>
  ×
</button>
        <h2>Add Transaction</h2>

        <form onSubmit={handleSubmit}>

          <div className="form-group">
            <label>Transaction Title</label>
            <input type="text" placeholder="Enter transaction name" 
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label>Amount</label>
            <input type="number" placeholder="Enter amount" 
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label>Transaction Type</label>
            <select value={type} onChange={(e) => setType(e.target.value)}>
              <option value="expense">Expense</option>
              <option value="income">Income</option>
            </select>
          </div>

          <div className="form-group">
            <label>Category</label>
            <select value={category} onChange={(e) => setCategory(e.target.value)}>
              <option>Food & Groceries</option>
              <option>Shopping</option>
              <option>Utilities</option>
              <option>Transportation</option>
              <option>Entertainment</option>
              <option>Salary</option>
              <option>Other</option>
            </select>
          </div>

          <div className="form-group">
            <label>Date</label>
            <input type="date" value={date} onChange={(e) => setDate(e.target.value)} />
          </div>

          <button type="submit" className="save-transaction-btn">
            Save Transaction
          </button>

        </form>

      </div>
    </div>
  );
}

export default AddTransaction;
