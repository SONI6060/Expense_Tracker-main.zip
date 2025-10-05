import {FaSearch,
   FaCalendarAlt, 
   FaDollarSign,
    FaRupeeSign}from
    "react-icons/fa";
 
import axios from "axios";
import DailyTasks from "./components/DailyTasks";




function ExpenseChart({ expenses }) {
  const categoryTotals = {};
  expenses.forEach((expense) => {
    if (categoryTotals[expense.category]) {
      categoryTotals[expense.category] += expense.amount;
    } else {
      categoryTotals[expense.category] = expense.amount;
    }
  });

  const total = Object.values(categoryTotals).reduce(
    (sum, val) => sum + val,
    0
  );
  // Enhanced premium colors with more luxurious gradients
  const colors = [
    "from-indigo-500 via-purple-600 to-pink-600",
    "from-emerald-500 via-teal-600 to-cyan-600",
    "from-amber-500 via-orange-600 to-red-600",
    "from-rose-500 via-pink-600 to-fuchsia-600",
    "from-violet-500 via-indigo-600 to-blue-600",
  ];
  fetch('https://localhost:5173/api/some-endpoint')
  .then(response => response.json())
  .then(data => console.log(data));

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      {Object.entries(categoryTotals).map(([category, amount], index) => {
        const percentage = ((amount / total) * 100).toFixed(1);
        return (
          <motion.div
            key={category}
            className={`relative bg-gradient-to-br ${
              colors[index % colors.length]
            } rounded-3xl p-6 border border-white/30 overflow-hidden shadow-2xl`}
            initial={{ opacity: 0, scale: 0.9, rotateX: -10 }}
            animate={{ opacity: 1, scale: 1, rotateX: 0 }}
            transition={{ delay: index * 0.15, type: "spring", stiffness: 100 }}
            whileHover={{
              scale: 1.05,
              rotateX: 5,
              boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.25)",
            }}
          >
            {/* Premium shine effect */}
            <div className="absolute inset-0 bg-gradient-to-t from-white/10 to-transparent rounded-3xl"></div>
            <div className="relative z-10">
              <div className="flex items-center justify-between mb-4">
                <span className="text-white font-bold text-lg tracking-wide">
                  {category}
                </span>
                <motion.span
                  className="text-white text-2xl"
                  animate={{ rotate: 360 }}
                  transition={{
                    duration: 20,
                    repeat: Infinity,
                    ease: "linear",
                  }}
                >
                  <FaTag />
                </motion.span>
              </div>
              <div className="text-4xl font-extrabold text-white mb-2 relative">
                <FaDollarSign className="inline-block mr-1 text-sm -mt-1" />
                {amount.toFixed(0)}
              </div>
              <div className="text-sm text-white/80 font-medium bg-white/10 px-3 py-1 rounded-full inline-block">
                {percentage}% of total
              </div>
              {/* Progress bar for visual appeal */}
              <div className="w-full bg-white/20 rounded-full h-2 mt-4">
                <motion.div
                  className="bg-white h-2 rounded-full"
                  initial={{ width: 0 }}
                  animate={{ width: `${percentage}%` }}
                  transition={{ duration: 1.5, delay: index * 0.2 }}
                ></motion.div>
              </div>
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}

export default function App() {
  const [expenses, setExpenses] = useState([]);
  const [categories, setCategories] = useState([]);
  const [description, setDescription] = useState("");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("");
  const [newCategory, setNewCategory] = useState("");
  const [filter, setFilter] = useState("");
  const [activeView, setActiveView] = useState("tracker");

  useEffect(() => {
    fetchExpenses();
    fetchCategories();
  }, []);

  const fetchExpenses = async () => {
    const response = await axios.get("/api/expenses");
    setExpenses(response.data);
  };

  const fetchCategories = async () => {
    const response = await axios.get("/api/categories");
    setCategories(response.data);
  };

  const addExpense = async () => {
    if (!description || !amount || !category) return;
    const newExpense = {
      description,
      amount: parseFloat(amount),
      category,
    };
    await axios.post("/api/expenses", newExpense);
    fetchExpenses();
    setDescription("");
    setAmount("");
    setCategory("");
  };

  const deleteExpense = async (id) => {
    await axios.delete(`/api/expenses/${id}`);
    fetchExpenses();
  };

  const addCategory = async () => {
    if (!newCategory) return;
    const newCat = { name: newCategory };
    await axios.post("/api/categories", newCat);
    fetchCategories();
    setNewCategory("");
  };

  const deleteCategory = async (id) => {
    await axios.delete(`/api/categories/${id}`);
    fetchCategories();
  };

  const filteredExpenses = filter
    ? expenses.filter((expense) => expense.category === filter)
    : expenses;
  const totalExpenses = filteredExpenses.reduce(
    (total, expense) => total + expense.amount,
    0
  );
  const monthlyExpenses = expenses
    .filter((expense) => {
      const expenseDate = new Date(expense.date);
      const currentDate = new Date();
      return (
        expenseDate.getMonth() === currentDate.getMonth() &&
        expenseDate.getFullYear() === currentDate.getFullYear()
      );
    })
    .reduce((total, expense) => total + expense.amount, 0);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-indigo-900 p-4 md:p-8 text-white flex flex-col items-center relative overflow-hidden">


      {/* Header with enhanced premium styling */}
      <motion.div
        className="text-center mb-12 relative z-10"
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h1 className="text-6xl md:text-7xl font-black mb-4 bg-gradient-to-r from-white via-purple-200 to-pink-200 bg-clip-text text-transparent">
          <FaWallet className="inline-block mr-4 text-amber-400" />
          Tracker
        </h1>
        <p className="text-xl text-purple-200 font-light tracking-wide">
          Elevate your journey with sophistication
        </p>
      </motion.div>

      <div className="flex justify-center mb-8 relative z-10">
        <div className="bg-white/10 rounded-full p-2 flex gap-2">
          <motion.button
            onClick={() => setActiveView("tracker")}
            className={`px-6 py-3 rounded-full font-bold ${
              activeView === "tracker" ? "bg-purple-600" : ""
            }`}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Expense Trackers
          </motion.button>
          <motion.button
            onClick={() => setActiveView("tasks")}
            className={`px-6 py-3 rounded-full font-bold ${
              activeView === "tasks" ? "bg-purple-600" : ""
            }`}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Daily Tasks
          </motion.button>
        </div>
      </div>

      <div className="max-w-7xl mx-auto w-full relative z-10">
        {activeView === 'tracker' ? (
          <>
            {/* Enhanced Stats Row with icons and better gradients */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
              <motion.div
                className="group relative bg-gradient-to-br from-purple-600/90 via-indigo-600/90 to-blue-600/90 backdrop-blur-xl rounded-3xl p-8 shadow-2xl border border-white/20 overflow-hidden"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1, type: 'spring', stiffness: 100 }}
                whileHover={{ y: -10, scale: 1.02 }}
              >
                <div className="absolute inset-0 bg-gradient-to-t from-white/5 to-transparent"></div>
                <div className="relative z-10">
                  <div className="flex items-center justify-center mb-4">
                    <FaRupeeSign className="text-3xl text-amber-300 mr-3" />
                    <div className="text-purple-100 text-sm font-medium uppercase tracking-wider">Total Spent</div>
                  </div>
                  <div className="text-5xl font-black text-white text-center">₹{totalExpenses.toFixed(2)}</div>
                </div>
              </motion.div>

              <motion.div
                className="group relative bg-gradient-to-br from-pink-600/90 via-rose-600/90 to-red-600/90 backdrop-blur-xl rounded-3xl p-8 shadow-2xl border border-white/20 overflow-hidden"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2, type: 'spring', stiffness: 100 }}
                whileHover={{ y: -10, scale: 1.02 }}
              >
                <div className="absolute inset-0 bg-gradient-to-t from-white/5 to-transparent"></div>
                <div className="relative z-10">
                  <div className="flex items-center justify-center mb-4">
                    <FaCalendarAlt className="text-3xl text-amber-300 mr-3" />
                    <div className="text-pink-100 text-sm font-medium uppercase tracking-wider">This Month</div>
                  </div>
                  <div className="text-5xl font-black text-white text-center">₹{monthlyExpenses.toFixed(2)}</div>
                </div>
              </motion.div>

              <motion.div
                className="group relative bg-gradient-to-br from-emerald-600/90 via-teal-600/90 to-cyan-600/90 backdrop-blur-xl rounded-3xl p-8 shadow-2xl border border-white/20 overflow-hidden"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3, type: 'spring', stiffness: 100 }}
                whileHover={{ y: -10, scale: 1.02 }}
              >
                <div className="absolute inset-0 bg-gradient-to-t from-white/5 to-transparent"></div>
                <div className="relative z-10">
                  <div className="flex items-center justify-center mb-4">
                    <FaList className="text-3xl text-amber-300 mr-3" />
                    <div className="text-emerald-100 text-sm font-medium uppercase tracking-wider">Total Items</div>
                  </div>
                  <div className="text-5xl font-black text-white text-center">{expenses.length}</div>
                </div>
              </motion.div>
            </div>

            {/* Main Content Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Left Sidebar - Forms with enhanced inputs */}
              <div className="lg:col-span-1 space-y-8">
                {/* Add Expense Card */}
                <motion.div
                  className="group relative bg-white/5 backdrop-blur-3xl rounded-3xl p-8 border border-white/20 shadow-2xl overflow-hidden"
                  initial={{ opacity: 0, x: -60 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.4, type: 'spring', stiffness: 100 }}
                  whileHover={{ scale: 1.01 }}
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-purple-500/10 to-pink-500/10 -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
                  <h2 className="text-3xl font-black mb-6 flex items-center text-white relative z-10">
                    <FaPlus className="mr-3 text-amber-400" /> Add Expense
                  </h2>
                  <div className="space-y-5 relative z-10">
                    <div className="relative">
                      <FaSearch className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" />
                      <input
                        type="text"
                        placeholder="Description"
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                        className="w-full pl-12 pr-4 py-4 bg-white/10 border border-white/30 rounded-2xl placeholder-white/50 focus:outline-none focus:ring-4 focus:ring-purple-500/30 transition-all text-white font-medium"
                      />
                    </div>
                    <div className="relative">
                      <FaDollarSign className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" />
                      <input
                        type="number"
                        placeholder="Amount"
                        value={amount}
                        onChange={(e) => setAmount(e.target.value)}
                        className="w-full pl-12 pr-4 py-4 bg-white/10 border border-white/30 rounded-2xl placeholder-white/50 focus:outline-none focus:ring-4 focus:ring-purple-500/30 transition-all text-white font-medium"
                      />
                    </div>
                    <select
                      value={category}
                      onChange={(e) => setCategory(e.target.value)}
                      className="w-full px-12 py-4 bg-white/10 border border-white/30 rounded-2xl focus:outline-none focus:ring-4 focus:ring-purple-500/30 transition-all text-white font-medium appearance-none bg-no-repeat bg-right"
                    >
                      <option value="" className="bg-slate-800">
                        Select Category
                      </option>
                      {categories.map((cat) => (
                        <option
                          key={cat._id}
                          value={cat.name}
                          className="bg-slate-800"
                        >
                          {cat.name}
                        </option>
                      ))}
                    </select>
                    <motion.button
                      onClick={addExpense}
                      className="w-full py-4 bg-gradient-to-r from-purple-600 to-pink-600 rounded-2xl font-black shadow-xl text-white relative overflow-hidden group/button"
                      whileHover={{
                        scale: 1.05,
                        boxShadow: '0 10px 25px rgba(168, 85, 247, 0.4)',
                      }}
                      whileTap={{ scale: 0.98 }}
                    >
                      <div className="absolute inset-0 bg-white/20 transform -skew-x-12 -translate-x-20 group-hover/button:translate-x-24 transition-transform duration-700"></div>
                      <span className="relative z-10 flex items-center justify-center">
                        <FaPlus className="mr-2" /> Add Premium Expense
                      </span>
                    </motion.button>
                  </div>
                </motion.div>

                {/* Add Category Card */}
                <motion.div
                  className="group relative bg-white/5 backdrop-blur-3xl rounded-3xl p-8 border border-white/20 shadow-2xl overflow-hidden"
                  initial={{ opacity: 0, x: -60 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.5, type: 'spring', stiffness: 100 }}
                  whileHover={{ scale: 1.01 }}
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-blue-500/10 to-cyan-500/10 -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
                  <h2 className="text-3xl font-black mb-6 flex items-center text-white relative z-10">
                    <FaTag className="mr-3 text-amber-400" /> Manage Categories
                  </h2>
                  <div className="space-y-5 relative z-10">
                    <div className="relative">
                      <FaTag className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" />
                      <input
                        type="text"
                        placeholder="New Category Name"
                        value={newCategory}
                        onChange={(e) => setNewCategory(e.target.value)}
                        className="w-full pl-12 pr-4 py-4 bg-white/10 border border-white/30 rounded-2xl placeholder-white/50 focus:outline-none focus:ring-4 focus:ring-blue-500/30 transition-all text-white font-medium"
                      />
                    </div>
                    <motion.button
                      onClick={addCategory}
                      className="w-full py-4 bg-gradient-to-r from-blue-600 to-cyan-600 rounded-2xl font-black shadow-xl text-white relative overflow-hidden group/button"
                      whileHover={{
                        scale: 1.05,
                        boxShadow: '0 10px 25px rgba(59, 130, 246, 0.4)',
                      }}
                      whileTap={{ scale: 0.98 }}
                    >
                      <div className="absolute inset-0 bg-white/20 transform -skew-x-12 -translate-x-20 group-hover/button:translate-x-24 transition-transform duration-700"></div>
                      <span className="relative z-10 flex items-center justify-center">
                        <FaTag className="mr-2" /> Create Category
                      </span>
                    </motion.button>
                  </div>

                  {/* Enhanced Categories List */}
                  <div className="mt-6 space-y-3 max-h-60 overflow-y-auto">
                    {categories.map((cat, index) => (
                      <motion.div
                        key={cat._id}
                        className="flex items-center justify-between p-4 bg-white/10 rounded-2xl border border-white/20 relative overflow-hidden"
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.1 }}
                        whileHover={{
                          scale: 1.02,
                          backgroundColor: 'rgba(255,255,255,0.15)',
                          x: 5,
                        }}
                      >
                        <div className="absolute inset-0 bg-gradient-to-r from-white/5 to-transparent"></div>
                        <span className="font-semibold text-white relative z-10">
                          {cat.name}
                        </span>
                        <motion.button
                          onClick={() => deleteCategory(cat._id)}
                          className="text-red-400 hover:text-red-300 relative z-10"
                          whileHover={{ scale: 1.3 }}
                          whileTap={{ scale: 0.9 }}
                        >
                          <FaTrash />
                        </motion.button>
                      </motion.div>
                    ))}
                  </div>
                </motion.div>
              </div>
              {/* Right Content - Chart and List */}
              <div className="lg:col-span-2 space-y-8 w-full">
                {/* Chart Card */}
                <motion.div
                  className="group relative bg-white/5 backdrop-blur-3xl rounded-3xl p-8 border border-white/20 shadow-2xl overflow-hidden"
                  initial={{ opacity: 0, y: 60 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.6, type: 'spring', stiffness: 100 }}
                  whileHover={{ scale: 1.01 }}
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-purple-500/5 to-pink-500/5 -translate-y-full group-hover:translate-y-full transition-transform duration-1000"></div>
                  <h2 className="text-3xl font-black mb-8 flex items-center text-white relative z-10">
                    <FaChartPie className="mr-3 text-amber-400" /> Expense Analytics
                  </h2>
                  <div className="relative z-10">
                    <ExpenseChart expenses={expenses} />
                  </div>
                </motion.div>

                {/* Expenses List Card */}
                <motion.div
                  className="group relative bg-white/5 backdrop-blur-3xl rounded-3xl p-8 border border-white/20 shadow-2xl overflow-hidden"
                  initial={{ opacity: 0, y: 60 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.7, type: 'spring', stiffness: 100 }}
                  whileHover={{ scale: 1.01 }}
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-blue-500/5 to-cyan-500/5 -translate-y-full group-hover:translate-y-full transition-transform duration-1000"></div>
                  <div className="flex flex-wrap items-center justify-between gap-4 mb-8 relative z-10">
                    <h2 className="text-3xl font-black flex items-center text-white">
                      <FaList className="mr-3 text-amber-400" /> Transaction History
                    </h2>
                    <select
                      value={filter}
                      onChange={(e) => setFilter(e.target.value)}
                      className="px-6 py-3 bg-white/10 border border-white/30 rounded-2xl focus:outline-none focus:ring-4 focus:ring-purple-500/30 transition-all text-white font-medium appearance-none"
                    >
                      <option value="" className="bg-slate-800">
                        All Categories
                      </option>
                      {categories.map((cat) => (
                        <option
                          key={cat._id}
                          value={cat.name}
                          className="bg-slate-800"
                        >
                          {cat.name}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="space-y-4 max-h-96 overflow-y-auto relative z-10">
                    <AnimatePresence>
                      {filteredExpenses.map((expense, index) => (
                        <motion.div
                          key={expense._id}
                          className="group/item flex items-center justify-between p-6 bg-white/10 rounded-2xl border border-white/20 relative overflow-hidden"
                          initial={{ opacity: 0, x: -30, rotateY: -10 }}
                          animate={{ opacity: 1, x: 0, rotateY: 0 }}
                          exit={{ opacity: 0, x: 30, rotateY: 10 }}
                          transition={{
                            delay: index * 0.08,
                            type: 'spring',
                            stiffness: 100,
                          }}
                          whileHover={{
                            scale: 1.03,
                            backgroundColor: 'rgba(255,255,255,0.15)',
                            rotateY: 5,
                          }}
                        >
                          <div className="absolute inset-0 bg-gradient-to-r from-white/5 to-transparent transform -skew-x-6 -translate-x-full group-hover/item:translate-x-full transition-transform duration-500"></div>
                          <div className="flex flex-col sm:flex-row sm:items-center justify-between relative z-10 w-full">
                            {/* Left side: Description, Category, Date */}
                            <div className="flex-1 mb-2 sm:mb-0">
                              <h3 className="font-black text-xl text-white">
                                {expense.description}
                              </h3>
                              <div className="flex items-center gap-3 mt-1 text-sm text-gray-300">
                                <span className="px-3 py-1 bg-purple-500/20 rounded-full text-white font-semibold">
                                  {expense.category}
                                </span>
                                <span>
                                  {new Date(expense.date).toLocaleDateString()}
                                </span>
                              </div>
                            </div>

                            {/* Right side: Amount, Delete Button */}
                            <div className="flex items-center gap-4">
                              <div className="text-3xl font-black text-amber-400">
                                ₹{expense.amount.toFixed(2)}
                              </div>
                              <motion.button
                                onClick={() => deleteExpense(expense._id)}
                                className="text-red-400 hover:text-red-300"
                                whileHover={{ scale: 1.3, rotate: 90 }}
                                whileTap={{ scale: 0.9 }}
                              >
                                <FaTrash />
                              </motion.button>
                            </div>
                          </div>
                        </motion.div>
                      ))}
                    </AnimatePresence>
                  </div>
                </motion.div>
              </div>
            </div>
          </>
        ) : (
          <DailyTasks />
        )}
      </div>
    </div>
  );
}


