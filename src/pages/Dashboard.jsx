import { useEffect, useState } from "react";
import axios from "../api/axios.api";
import ExpenseForm from "../components/ExpenseForm";

export default function Dashboard() {
  const [expenses, setExpenses] = useState([]);

  const fetchExpenses = async () => {
    const res = await axios.get("/expenses/getAll");
    setExpenses(res.data);
  };

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    fetchExpenses();
  }, []);

  const deleteExpense = async (id) => {
    await axios.delete(`/expenses/${id}`);
    fetchExpenses();
  };

  return (
    <div>
      <h2>My Expenses</h2>
      <ExpenseForm refresh={fetchExpenses} />
      {expenses.map((expense) => (
        <div key={expense._id}>
          {expense.title} - ${expense.amount}
          <button onClick={() => deleteExpense(expense._id)}>Delete</button>
        </div>
      ))}
    </div>
  );
}
