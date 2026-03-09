import { useState, useContext } from "react";
// eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion";
import { NavLink, useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext.context";

export default function SidebarNav() {
  const [isOpen, setIsOpen] = useState(true);
  const { logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const links = [
    { name: "Dashboard", path: "/" },
    { name: "Transactions", path: "/transactions" },
    { name: "Analytics", path: "/analytics" },
    { name: "Profile", path: "/profile" },
  ];

  return (
    <motion.div
      animate={{ width: isOpen ? 220 : 70 }}
      className="min-h-dvh bg-slate-900 text-white flex flex-col border-r border-slate-700"
    >
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-4 border-b border-slate-700">
        {isOpen && (
          <h1 className="text-lg font-bold tracking-wide">FinanceApp</h1>
        )}

        <button
          onClick={() => setIsOpen(!isOpen)}
          className="text-slate-400 hover:text-white"
        >
          ☰
        </button>
      </div>

      {/* Navigation Links */}
      <nav className="flex flex-col gap-2 p-3 grow">
        {links.map((link) => (
          <NavLink
            key={link.name}
            to={link.path}
            className={({ isActive }) =>
              `flex items-center gap-3 px-3 py-2 rounded-lg transition ${
                isActive
                  ? "bg-blue-600 text-white"
                  : "hover:bg-slate-800 text-slate-300"
              }`
            }
          >
            <span className="text-lg">•</span>

            {isOpen && (
              <motion.span
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-sm"
              >
                {link.name}
              </motion.span>
            )}
          </NavLink>
        ))}
      </nav>

      {/* Logout */}
      <div className="p-3 border-t border-slate-700">
        <button
          onClick={handleLogout}
          className="w-full flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-red-600 transition"
        >
          <span>⎋</span>
          {isOpen && <span>Logout</span>}
        </button>
      </div>
    </motion.div>
  );
}
