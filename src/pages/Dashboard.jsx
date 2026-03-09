import { useEffect, useState } from "react";
// eslint-disable-next-line no-unused-vars
import { motion, AnimatePresence } from "framer-motion";
import axios from "../api/axios.api";
import TransactionForm from "../components/TransactionForm";

export default function Dashboard() {
  const [transactions, setTransactions] = useState([]);

  const fetchTransactions = async () => {
    try {
      const res = await axios.get("/transactions/getAll");
      setTransactions(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    fetchTransactions();
  }, []);

  const deleteTransaction = async (id) => {
    await axios.delete(`/transactions/${id}`);
    fetchTransactions();
  };

  const transactionVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
    exit: { opacity: 0, x: -20 },
  };

  return (
    <div className="min-h-dvh w-full px-4 py-8 bg-linear-to-br from-slate-900 via-slate-800 to-slate-900 flex flex-col items-center">
      {/* Title */}
      <motion.h2
        className="text-3xl sm:text-4xl font-bold text-white mb-6"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        Transactions
      </motion.h2>

      {/* Form */}
      <motion.div
        className="w-full max-w-md mb-8 text-white"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <TransactionForm refresh={fetchTransactions} />
      </motion.div>

      {/* List */}
      <div className="w-full max-w-md space-y-4">
        <AnimatePresence>
          {transactions.length > 0 ? (
            transactions.map((transaction) => (
              <motion.div
                key={transaction._id}
                variants={transactionVariants}
                initial="hidden"
                animate="visible"
                exit="exit"
                layout
                className="bg-white/10 backdrop-blur-md border border-white/20 rounded-xl shadow-lg p-4 flex justify-between items-center"
              >
                {/* Transaction Info */}
                <div>
                  <h3 className="font-semibold text-lg text-white">
                    {transaction.category}
                  </h3>

                  <p className="text-sm text-slate-300">
                    {transaction.description || "No description"}
                  </p>

                  <p className="text-xs text-slate-400">
                    {new Date(transaction.date).toLocaleDateString()}
                  </p>
                </div>

                {/* Amount + Delete */}
                <div className="flex items-center gap-3">
                  <span
                    className={`font-bold text-lg ${
                      transaction.type === "income"
                        ? "text-green-400"
                        : "text-red-400"
                    }`}
                  >
                    {transaction.type === "income" ? "+" : "-"}$
                    {transaction.amount}
                  </span>

                  <motion.button
                    onClick={() => deleteTransaction(transaction._id)}
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    className="bg-red-600 hover:bg-red-700 text-white px-3 py-1 rounded-lg"
                  >
                    Delete
                  </motion.button>
                </div>
              </motion.div>
            ))
          ) : (
            <motion.p
              className="text-slate-400 text-center"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
            >
              No transactions yet. Add your first one!
            </motion.p>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
