import { useState } from "react";
import axios from "../api/axios.api";

export default function ExpenseForm({ refresh }) {
  const [form, setForm] = useState({ title: "", amount: "" });

  const handleSubmit = async (e) => {
    e.preventDefault();
    await axios.post("/expenses/create", form);
    setForm({ title: "", amount: "" });
    refresh();
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        placeholder="Title"
        value={form.title}
        onChange={(e) => setForm({ ...form, title: e.target.value })}
      />
      <input
        placeholder="Amount"
        value={form.amount}
        onChange={(e) => setForm({ ...form, amount: e.target.value })}
      />
      <button>Add</button>
    </form>
  );
}
