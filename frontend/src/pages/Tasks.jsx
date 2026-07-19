import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { 
  Plus, 
  Trash2, 
  CheckSquare, 
  Square, 
  Calendar, 
  AlertTriangle,
  Clock,
  ChevronDown
} from 'lucide-react';

const Tasks = () => {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);

  // Form states
  const [title, setTitle] = useState('');
  const [dueDate, setDueDate] = useState('');
  const [priority, setPriority] = useState('medium');

  const fetchTasks = async () => {
    setLoading(true);
    try {
      const res = await axios.get('/api/tasks');
      setTasks(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const handleCreateTask = async (e) => {
    e.preventDefault();
    if (!title || !dueDate) return;

    try {
      const res = await axios.post('/api/tasks', { title, dueDate, priority });
      setTasks([res.data, ...tasks]);
      setTitle('');
      setDueDate('');
      setPriority('medium');
    } catch (err) {
      console.error(err);
    }
  };

  const handleToggleComplete = async (task) => {
    const updatedStatus = task.status === 'completed' ? 'pending' : 'completed';
    try {
      const res = await axios.put(`/api/tasks/${task._id}`, { status: updatedStatus });
      setTasks(tasks.map(t => t._id === task._id ? res.data : t));
    } catch (err) {
      console.error(err);
    }
  };

  const handleDeleteTask = async (id) => {
    if (!window.confirm('Delete this task?')) return;
    try {
      await axios.delete(`/api/tasks/${id}`);
      setTasks(tasks.filter(t => t._id !== id));
    } catch (err) {
      console.error(err);
    }
  };

  const pendingTasks = tasks.filter(t => t.status === 'pending');
  const overdueTasks = tasks.filter(t => t.status === 'overdue');
  const completedTasks = tasks.filter(t => t.status === 'completed');

  return (
    <div className="flex-1 p-8 overflow-y-auto max-w-7xl mx-auto space-y-8">
      {/* Top Header */}
      <header>
        <span className="text-xs font-semibold text-textMuted tracking-wider uppercase">← Back to Dashboard</span>
        <h1 className="text-3xl font-bold tracking-tight text-white mt-1">Task Hub 📝</h1>
        <p className="text-sm text-textMuted mt-0.5">Organize assignments, study schedules, and exams.</p>
      </header>

      {/* Task Creation Panel */}
      <section className="p-6 bg-darkCard border border-darkBorder rounded-2xl">
        <h3 className="text-sm font-bold text-white uppercase tracking-wider mb-4">Add Academic Task</h3>
        <form onSubmit={handleCreateTask} className="grid grid-cols-1 md:grid-cols-4 gap-4 items-end">
          <div className="md:col-span-2">
            <label className="block text-[10px] font-bold text-textMuted uppercase mb-1.5">Task Title</label>
            <input 
              type="text" 
              placeholder="e.g. Finish database normalization project"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full bg-zinc-950 border border-darkBorder focus:border-accentBlue rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none placeholder-zinc-700 transition"
              required
            />
          </div>

          <div>
            <label className="block text-[10px] font-bold text-textMuted uppercase mb-1.5">Due Date</label>
            <input 
              type="date"
              value={dueDate}
              onChange={(e) => setDueDate(e.target.value)}
              className="w-full bg-zinc-950 border border-darkBorder focus:border-accentBlue rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none placeholder-zinc-700 transition"
              required
            />
          </div>

          <div className="flex gap-3">
            <div className="flex-1">
              <label className="block text-[10px] font-bold text-textMuted uppercase mb-1.5">Priority</label>
              <select
                value={priority}
                onChange={(e) => setPriority(e.target.value)}
                className="w-full bg-zinc-950 border border-darkBorder focus:border-accentBlue rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none transition cursor-pointer appearance-none"
              >
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
              </select>
            </div>
            
            <button 
              type="submit" 
              className="px-5 py-2.5 bg-white hover:bg-zinc-200 text-black font-semibold rounded-xl text-xs transition shadow-md flex items-center justify-center space-x-1.5"
            >
              <Plus className="w-4 h-4" />
              <span>Add</span>
            </button>
          </div>
        </form>
      </section>

      {/* Task Sections Area */}
      {loading ? (
        <div className="flex justify-center items-center py-24">
          <div className="w-10 h-10 border-4 border-accentBlue border-t-transparent rounded-full animate-spin"></div>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Overdue Section */}
          <div className="space-y-4">
            <div className="flex items-center justify-between border-b border-darkBorder pb-2">
              <h3 className="font-bold text-sm text-accentRed flex items-center space-x-2">
                <AlertTriangle className="w-4 h-4" />
                <span>Overdue ({overdueTasks.length})</span>
              </h3>
            </div>
            <div className="space-y-3">
              {overdueTasks.length === 0 ? (
                <p className="text-xs text-zinc-600 italic">No overdue tasks.</p>
              ) : (
                overdueTasks.map(task => (
                  <TaskCard key={task._id} task={task} onToggle={handleToggleComplete} onDelete={handleDeleteTask} />
                ))
              )}
            </div>
          </div>

          {/* Pending Section */}
          <div className="space-y-4">
            <div className="flex items-center justify-between border-b border-darkBorder pb-2">
              <h3 className="font-bold text-sm text-accentOrange flex items-center space-x-2">
                <Clock className="w-4 h-4" />
                <span>Pending ({pendingTasks.length})</span>
              </h3>
            </div>
            <div className="space-y-3">
              {pendingTasks.length === 0 ? (
                <p className="text-xs text-zinc-600 italic">No pending tasks.</p>
              ) : (
                pendingTasks.map(task => (
                  <TaskCard key={task._id} task={task} onToggle={handleToggleComplete} onDelete={handleDeleteTask} />
                ))
              )}
            </div>
          </div>

          {/* Completed Section */}
          <div className="space-y-4">
            <div className="flex items-center justify-between border-b border-darkBorder pb-2">
              <h3 className="font-bold text-sm text-accentGreen flex items-center space-x-2">
                <CheckSquare className="w-4 h-4" />
                <span>Completed ({completedTasks.length})</span>
              </h3>
            </div>
            <div className="space-y-3">
              {completedTasks.length === 0 ? (
                <p className="text-xs text-zinc-600 italic">No completed tasks.</p>
              ) : (
                completedTasks.map(task => (
                  <TaskCard key={task._id} task={task} onToggle={handleToggleComplete} onDelete={handleDeleteTask} />
                ))
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

// Sub-component: TaskCard
const TaskCard = ({ task, onToggle, onDelete }) => {
  const getPriorityColor = (p) => {
    switch (p) {
      case 'high': return 'bg-accentRed/10 border-accentRed/30 text-accentRed';
      case 'medium': return 'bg-accentOrange/10 border-accentOrange/30 text-accentOrange';
      default: return 'bg-accentBlue/10 border-accentBlue/30 text-accentBlue';
    }
  };

  return (
    <div className="p-4 bg-darkCard/50 border border-darkBorder hover:border-zinc-800 rounded-2xl flex items-center justify-between transition group">
      <div className="flex items-center space-x-3.5 flex-1 min-w-0">
        <button 
          onClick={() => onToggle(task)}
          className="text-zinc-500 hover:text-white transition flex-shrink-0"
        >
          {task.status === 'completed' 
            ? <CheckSquare className="w-5 h-5 text-accentGreen fill-accentGreen/10" /> 
            : <Square className="w-5 h-5 border-zinc-700 text-zinc-800" />
          }
        </button>

        <div className="min-w-0">
          <h4 className={`text-xs font-semibold truncate ${
            task.status === 'completed' ? 'text-zinc-500 line-through' : 'text-white'
          }`}>
            {task.title}
          </h4>
          
          <div className="flex items-center space-x-2 mt-1.5 flex-wrap gap-y-1">
            <span className="text-[9px] text-textMuted flex items-center space-x-1 bg-zinc-950 px-2 py-0.5 rounded">
              <Calendar className="w-2.5 h-2.5" />
              <span>{new Date(task.dueDate).toLocaleDateString()}</span>
            </span>
            <span className={`text-[9px] px-2 py-0.5 rounded font-bold uppercase ${getPriorityColor(task.priority)}`}>
              {task.priority}
            </span>
          </div>
        </div>
      </div>

      <button 
        onClick={() => onDelete(task._id)}
        className="p-1.5 text-zinc-600 hover:text-accentRed hover:bg-accentRed/10 rounded-lg opacity-0 group-hover:opacity-100 transition flex-shrink-0"
      >
        <Trash2 className="w-4 h-4" />
      </button>
    </div>
  );
};

export default Tasks;
