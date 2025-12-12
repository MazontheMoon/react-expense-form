import { useState } from "react";

function ExpenseForm() {
   const [name, setName] = useState("");
   const [amount, setAmount] = useState("");
   const [date, setDate] = useState("");
   const [category, setCategory] = useState("");

   const handleSubmit = (event) => {
     event.preventDefault();
     alert(`Expense Submitted: ${name}, ${amount}, ${date}, ${category}`);
   }

  return (
    <div id="expenseForm" className="d-flex justify-content-center my-4">
      <form className="border p-4 rounded" onSubmit={handleSubmit}>
        <div className="mb-3">
          <label for="name" className="form-label">Title</label>
          <input
            type="text"
            id="name"
            name="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Enter expense title"
            className="form-control"
          />
        </div>
        <div className="form-group mb-3">
          <label for="amount" className="form-label">Amount: €</label>
          <input
            type="text"
            id="amount"
            name="amount"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            placeholder="Enter expense amount"
            className="form-control"
          />
        </div>

        <div className="form-group mb-3">
          <label for="date" className="form-label">Spend Date</label>
          <input type="date" id="date" name="date" value={date}
            onChange={(e) => setDate(e.target.value)} placeholder="Enter date" className="form-control" />
        </div>

        <div className="form-group mb-3">
          <label for="category" className="form-label">Category</label>
          <select id="category" name="category" value={category}
            onChange={(e) => setCategory(e.target.value)} className="form-control">
            <option value="">Select</option>
            <option value="Food">Mortgage</option>
            <option value="Entertainment">Utilities</option>
            <option value="Academic">Food</option>
            <option value="Car Loan">Car Loan</option>
            <option value="University Fees">University Fees</option>
            <option value="Entertainment">Entertainment</option>
          </select>
        </div>

        <button type="submit" class="btn btn-primary">
          Submit
        </button>
      </form>
    </div>
  );
}

export default ExpenseForm;
