import { useState } from "react";
import axios from "../api/axios.api";

export default function TransactionForm({ refresh }) {
  const [form, setForm] = useState({
    amount: "",
    type: "expense",
    category: "",
    description: "",
    date: "",
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    await axios.post("/transactions/create", {
      ...form,
      amount: Number(form.amount),
    });

    setForm({
      amount: "",
      type: "expense",
      category: "",
      description: "",
      date: "",
    });

    refresh();
  };

  return (
    <form onSubmit={handleSubmit}>
      <div className="flex flex-col mb-4 space-y-3">
        {/* Amount */}
        <input
          name="amount"
          type="number"
          placeholder="Amount"
          value={form.amount}
          onChange={handleChange}
          className="p-2 border border-white/20 bg-transparent text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />

        {/* Type */}
        <select
          name="type"
          value={form.type}
          onChange={handleChange}
          className="p-2 border border-white/20 bg-transparent text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          <option value="expense" className="text-black">
            Expense
          </option>
          <option value="income" className="text-black">
            Income
          </option>
        </select>

        {/* Category */}
        <input
          name="category"
          placeholder="Category (Food, Salary, Transport...)"
          value={form.category}
          onChange={handleChange}
          className="p-2 border border-white/20 bg-transparent text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />

        {/* Description */}
        <input
          name="description"
          placeholder="Description"
          value={form.description}
          onChange={handleChange}
          className="p-2 border border-white/20 bg-transparent text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />

        {/* Date */}
        <input
          name="date"
          type="date"
          value={form.date}
          onChange={handleChange}
          className="p-2 border border-white/20 bg-transparent text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
        />

        {/* Button */}
        <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg shadow-md transition">
          Add Transaction
        </button>
      </div>
    </form>
  );
}
