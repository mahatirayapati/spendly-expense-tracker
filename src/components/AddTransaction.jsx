import { useState } from "react";
import "./AddTransaction.css";

function AddTransaction({onClose, onAddTransaction, editingTransaction, onUpdateTransaction}) {
   const [title, setTitle] = useState(editingTransaction?.title || "");
const [amount, setAmount] = useState(editingTransaction?.amount || "");
const [type, setType] = useState(editingTransaction?.type || "expense");
const [category, setCategory] = useState(
  editingTransaction?.category || "Food & Groceries"
);
const [date, setDate] = useState(editingTransaction?.date || "");
const handleSubmit = (e) => {
    e.preventDefault();

    const transactionData = {
        id: editingTransaction ? editingTransaction.id : Date.now(),
        title,
        amount: parseFloat(amount),
        type,
        category,
        date,
    };

    if (editingTransaction) {
        onUpdateTransaction(transactionData);
    } else {
        onAddTransaction(transactionData);
    }

    onClose();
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
