import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaPlus, FaTrash, FaTasks, FaEdit, FaSave } from 'react-icons/fa';

export default function DailyTasks() {
  const [tasks, setTasks] = useState(() => {
    const savedTasks = localStorage.getItem('tasks');
    return savedTasks ? JSON.parse(savedTasks) : [];
  });
  const [newTask, setNewTask] = useState('');
  const [isOpen, setIsOpen] = useState(true);
  const [editingTaskId, setEditingTaskId] = useState(null);
  const [editingTaskText, setEditingTaskText] = useState('');
  const [filter, setFilter] = useState('all');
  const [tasksCompletedThisWeek, setTasksCompletedThisWeek] = useState(0);
  const [tasksCompletedThisMonth, setTasksCompletedThisMonth] = useState(0);

  useEffect(() => {
    localStorage.setItem('tasks', JSON.stringify(tasks));

    const today = new Date();
    const currentMonth = today.getMonth();
    const currentYear = today.getFullYear();

    // Calculate tasks completed this month
    const monthlyCompleted = tasks.filter(task => {
      if (!task.completed || !task.completedAt) return false;
      const taskDate = new Date(task.completedAt);
      return taskDate.getMonth() === currentMonth && taskDate.getFullYear() === currentYear;
    });
    setTasksCompletedThisMonth(monthlyCompleted.length);

    // Calculate tasks completed this week
    const startOfWeek = new Date(today);
    startOfWeek.setDate(today.getDate() - today.getDay() + (today.getDay() === 0 ? -6 : 1)); // Monday as start of week
    startOfWeek.setHours(0, 0, 0, 0);

    const endOfWeek = new Date(startOfWeek);
    endOfWeek.setDate(startOfWeek.getDate() + 6); // Sunday as end of week
    endOfWeek.setHours(23, 59, 59, 999);

    const weeklyCompleted = tasks.filter(task => {
      if (!task.completed || !task.completedAt) return false;
      const taskDate = new Date(task.completedAt);
      return taskDate >= startOfWeek && taskDate <= endOfWeek;
    });
    setTasksCompletedThisWeek(weeklyCompleted.length);

  }, [tasks]);

  const addTask = () => {
    if (!newTask.trim()) return;
    setTasks([...tasks, { id: Date.now(), text: newTask, completed: false, completedAt: null }]);
    setNewTask('');
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter(task => task.id !== id));
  };

  const toggleTask = (id) => {
    setTasks(tasks.map(task => 
      task.id === id ? { ...task, completed: !task.completed, completedAt: task.completed ? null : new Date() } : task
    ));
  };

  const startEditing = (task) => {
    setEditingTaskId(task.id);
    setEditingTaskText(task.text);
  };

  const saveTask = (id) => {
    setTasks(tasks.map(task => 
      task.id === id ? { ...task, text: editingTaskText } : task
    ));
    setEditingTaskId(null);
    setEditingTaskText('');
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      if (editingTaskId !== null) {
        saveTask(editingTaskId);
      } else {
        addTask();
      }
    }
  };

  const filteredTasks = tasks.filter(task => {
    if (filter === 'active') return !task.completed;
    if (filter === 'completed') return task.completed;
    return true;
  });

  const completedCount = tasks.filter(t => t.completed).length;
  const totalTasks = tasks.length;
  const completionPercentage = totalTasks > 0 ? (completedCount / totalTasks) * 100 : 0;

  return (
    <motion.div
      className="group relative bg-white/5 backdrop-blur-3xl rounded-3xl p-8 border border-white/20 shadow-2xl overflow-hidden"
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.2, type: 'spring', stiffness: 100 }}
    >
      <div className="absolute inset-0 bg-gradient-to-r from-green-500/10 to-teal-500/10 -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
      <div className="flex justify-between items-center mb-6 relative z-10">
        <h2 className="text-3xl font-black flex items-center text-white">
          <FaTasks className="mr-3 text-amber-400" /> Daily Tasks
        </h2>
        <motion.button
          onClick={() => setIsOpen(!isOpen)}
          className="text-amber-400 text-2xl"
          whileHover={{ scale: 1.2 }}
          whileTap={{ scale: 0.9 }}
        >
          {isOpen ? '-' : '+'}
        </motion.button>
      </div>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.4, ease: "easeInOut" }}
            className="relative z-10"
          >
            {/* Progress Bar */}
            <div className="mb-6">
              <div className="flex justify-between items-center mb-2">
                <span className="text-white/80 font-medium">Progress</span>
                <span className="text-amber-400 font-bold">{completionPercentage.toFixed(0)}%</span>
              </div>
              <div className="w-full bg-white/20 rounded-full h-2.5">
                <motion.div
                  className="bg-gradient-to-r from-green-400 to-teal-500 h-2.5 rounded-full"
                  initial={{ width: 0 }}
                  animate={{ width: `${completionPercentage}%` }}
                  transition={{ duration: 1, ease: "easeInOut" }}
                ></motion.div>
              </div>
            </div>

            {/* Stats Row */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
              {/* Completed This Week */}
              <motion.div className="bg-white/10 p-4 rounded-xl flex items-center justify-between">
                <span className="text-white/80 font-medium">This Week</span>
                <span className="text-amber-400 font-bold">{tasksCompletedThisWeek}</span>
              </motion.div>
              {/* Completed This Month */}
              <motion.div className="bg-white/10 p-4 rounded-xl flex items-center justify-between">
                <span className="text-white/80 font-medium">This Month</span>
                <span className="text-amber-400 font-bold">{tasksCompletedThisMonth}</span>
              </motion.div>
            </div>

            {/* Add Task Input */}
            <div className="space-y-5 mt-6">
              <div className="relative">
                <FaPlus className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" />
                <input
                  type="text"
                  placeholder="Add a new task..."
                  value={newTask}
                  onChange={(e) => setNewTask(e.target.value)}
                  onKeyPress={handleKeyPress}
                  className="w-full pl-12 pr-4 py-4 bg-white/10 border border-white/30 rounded-2xl placeholder-white/50 focus:outline-none focus:ring-4 focus:ring-green-500/30 transition-all text-white font-medium"
                />
              </div>
              <motion.button
                onClick={addTask}
                className="w-full py-4 bg-gradient-to-r from-green-600 to-teal-600 rounded-2xl font-black shadow-xl text-white relative overflow-hidden group/button"
                whileHover={{ scale: 1.05, boxShadow: '0 10px 25px rgba(22, 163, 74, 0.4)' }}
                whileTap={{ scale: 0.98 }}
              >
                <div className="absolute inset-0 bg-white/20 transform -skew-x-12 -translate-x-20 group-hover/button:translate-x-24 transition-transform duration-700"></div>
                <span className="relative z-10 flex items-center justify-center">
                  <FaPlus className="mr-2" /> Add Task
                </span>
              </motion.button>
            </div>

            {/* Filters */}
            <div className="flex justify-center gap-4 my-6">
              <motion.button onClick={() => setFilter('all')} className={`px-4 py-2 rounded-full font-semibold text-sm ${filter === 'all' ? 'bg-purple-600 text-white' : 'bg-white/10 text-white/70'}`} whileHover={{scale: 1.05}} whileTap={{scale: 0.95}}>All</motion.button>
              <motion.button onClick={() => setFilter('active')} className={`px-4 py-2 rounded-full font-semibold text-sm ${filter === 'active' ? 'bg-purple-600 text-white' : 'bg-white/10 text-white/70'}`} whileHover={{scale: 1.05}} whileTap={{scale: 0.95}}>Active</motion.button>
              <motion.button onClick={() => setFilter('completed')} className={`px-4 py-2 rounded-full font-semibold text-sm ${filter === 'completed' ? 'bg-purple-600 text-white' : 'bg-white/10 text-white/70'}`} whileHover={{scale: 1.05}} whileTap={{scale: 0.95}}>Completed</motion.button>
            </div>
            <p className="text-white text-center">Current Filter: {filter}</p>

            {/* Task List */}
            <div className="mt-6 space-y-3 max-h-60 overflow-y-auto pr-2">
              <AnimatePresence>
                {filteredTasks.map((task, index) => (
                  <motion.div
                    key={task.id}
                    layout
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, x: -30 }}
                    transition={{ delay: index * 0.05, type: 'spring', stiffness: 120 }}
                    className={`flex items-center justify-between p-4 bg-white/10 rounded-2xl border border-white/20 relative overflow-hidden ${task.completed ? 'opacity-60' : ''}`}
                  >
                    <div className="flex items-center flex-grow">
                      <input type="checkbox" checked={task.completed} onChange={() => toggleTask(task.id)} className="mr-4 h-5 w-5 rounded bg-white/20 border-white/30 text-green-500 focus:ring-green-500/50" />
                      {editingTaskId === task.id ? (
                        <input
                          type="text"
                          value={editingTaskText}
                          onChange={(e) => setEditingTaskText(e.target.value)}
                          onKeyPress={handleKeyPress}
                          autoFocus
                          className="w-full bg-transparent border-b-2 border-green-500 focus:outline-none text-white font-semibold"
                        />
                      ) : (
                        <span className={`font-semibold text-white relative z-10 ${task.completed ? 'line-through' : ''}`}>{task.text}</span>
                      )}
                    </div>
                    <div className="flex items-center gap-3 ml-4">
                      {editingTaskId === task.id ? (
                        <motion.button onClick={() => saveTask(task.id)} className="text-green-400 hover:text-green-300" whileHover={{ scale: 1.3 }} whileTap={{ scale: 0.9 }}>
                          <FaSave />
                        </motion.button>
                      ) : (
                        <motion.button onClick={() => startEditing(task)} className="text-blue-400 hover:text-blue-300" whileHover={{ scale: 1.3 }} whileTap={{ scale: 0.9 }}>
                          <FaEdit />
                        </motion.button>
                      )}
                      <motion.button onClick={() => deleteTask(task.id)} className="text-red-400 hover:text-red-300" whileHover={{ scale: 1.3 }} whileTap={{ scale: 0.9 }}>
                        <FaTrash />
                      </motion.button>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}