import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import { 
  Flame, 
  RefreshCw, 
  Hourglass, 
  ListChecks, 
  CalendarDays, 
  AlertTriangle, 
  FileText, 
  ArrowRight, 
  Plus, 
  ChevronRight,
  TrendingUp
} from 'lucide-react';

const Dashboard = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [tasks, setTasks] = useState([]);
  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fetch Dashboard Stats
  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const [tasksRes, notesRes] = await Promise.all([
          axios.get('/api/tasks'),
          axios.get('/api/notes')
        ]);
        setTasks(tasksRes.data);
        setNotes(notesRes.data);
      } catch (err) {
        console.error('Error fetching dashboard data:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchDashboardData();
  }, []);

  const pendingTasks = tasks.filter(t => t.status === 'pending');
  const completedTasks = tasks.filter(t => t.status === 'completed');
  const overdueTasks = tasks.filter(t => t.status === 'overdue');
  const totalNotesCount = notes.length;

  // Study Hours Mock / Session count
  const studyHours = 12.5;

  // Format today's date nicely
  const getFormattedDate = () => {
    const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    return new Date().toLocaleDateString('en-US', options).toUpperCase();
  };

  const toggleTaskStatus = async (task) => {
    const updatedStatus = task.status === 'completed' ? 'pending' : 'completed';
    try {
      const res = await axios.put(`/api/tasks/${task._id}`, { status: updatedStatus });
      setTasks(tasks.map(t => t._id === task._id ? res.data : t));
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="flex-1 p-8 overflow-y-auto max-w-7xl mx-auto space-y-8">
      {/* Header section */}
      <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <span className="text-xs font-semibold tracking-wider text-accentBlue uppercase">
            {getFormattedDate()}
          </span>
          <h1 className="text-3xl font-bold tracking-tight text-white mt-1">
            Good morning, {user?.name?.split(' ')[0] || 'S.BARATH'} 👋
          </h1>
          <p className="text-sm text-textMuted mt-0.5">Here is an overview of your academic and study goals.</p>
        </div>

        <div className="flex items-center space-x-3">
          <div className="flex items-center space-x-1.5 px-4 py-2 bg-accentOrange/10 border border-accentOrange/20 rounded-xl text-accentOrange text-sm font-semibold shadow-sm">
            <Flame className="w-4 h-4 fill-accentOrange" />
            <span>{user?.streak || 4} Day Streak</span>
          </div>

          <div className="flex items-center space-x-1 px-3 py-2 bg-darkCard border border-darkBorder rounded-xl text-xs text-textMuted">
            <span className="w-1.5 h-1.5 rounded-full bg-accentGreen"></span>
            <span>Synced</span>
          </div>
        </div>
      </header>

      {/* Grid of stats */}
      <section className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
        {[
          { label: 'STUDY HOURS', value: studyHours, icon: Hourglass, color: 'text-accentBlue bg-accentBlue/10 border-accentBlue/20' },
          { label: 'PENDING TASKS', value: pendingTasks.length, icon: RefreshCw, color: 'text-accentOrange bg-accentOrange/10 border-accentOrange/20' },
          { label: 'COMPLETED', value: completedTasks.length, icon: ListChecks, color: 'text-accentGreen bg-accentGreen/10 border-accentGreen/20' },
          { label: 'DUE TODAY', value: tasks.filter(t => new Date(t.dueDate).toDateString() === new Date().toDateString() && t.status !== 'completed').length, icon: CalendarDays, color: 'text-accentPurple bg-accentPurple/10 border-accentPurple/20' },
          { label: 'OVERDUE', value: overdueTasks.length, icon: AlertTriangle, color: 'text-accentRed bg-accentRed/10 border-accentRed/20' },
          { label: 'RESOURCES', value: 3, icon: FileText, color: 'text-accentGold bg-accentGold/10 border-accentGold/20' }
        ].map((stat, idx) => (
          <div key={idx} className={`p-5 rounded-2xl bg-darkCard/50 border flex flex-col justify-between ${stat.color} transition hover:-translate-y-0.5`}>
            <div className="flex justify-between items-start">
              <span className="text-[10px] font-bold tracking-wider opacity-80">{stat.label}</span>
              <stat.icon className="w-4 h-4 opacity-75" />
            </div>
            <h3 className="text-2xl font-bold mt-4 tracking-tight text-white">{stat.value}</h3>
          </div>
        ))}
      </section>

      {/* Main Content Layout splits */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Action Required: Tasks list (Left 2 cols on desktop) */}
        <div className="lg:col-span-2 space-y-6">
          <div className="p-6 rounded-2xl bg-darkCard border border-darkBorder flex flex-col justify-between min-h-[320px] relative overflow-hidden">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-lg font-bold text-white tracking-tight">Action Required</h2>
              <button 
                onClick={() => navigate('/tasks')} 
                className="text-xs font-semibold text-accentBlue flex items-center space-x-1 hover:underline"
              >
                <span>View All Tasks</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>

            {loading ? (
              <div className="flex-1 flex items-center justify-center">
                <div className="w-8 h-8 border-2 border-accentBlue border-t-transparent rounded-full animate-spin"></div>
              </div>
            ) : pendingTasks.length === 0 && overdueTasks.length === 0 ? (
              <div className="flex-1 flex flex-col items-center justify-center text-center p-6 space-y-4">
                <div className="w-14 h-14 rounded-full bg-zinc-900 border border-darkBorder flex items-center justify-center text-2xl">
                  🎉
                </div>
                <div>
                  <h4 className="text-white font-medium">You are all caught up!</h4>
                  <p className="text-xs text-textMuted mt-1">No pending academic tasks require immediate action.</p>
                </div>
                <button 
                  onClick={() => navigate('/tasks')}
                  className="px-4 py-2 bg-white hover:bg-zinc-200 text-black font-semibold text-xs rounded-lg transition shadow-md"
                >
                  Create Task
                </button>
              </div>
            ) : (
              <div className="flex-grow space-y-3">
                {/* List some urgent tasks (max 3) */}
                {[...overdueTasks, ...pendingTasks].slice(0, 3).map((task) => (
                  <div 
                    key={task._id}
                    className="flex items-center justify-between p-3.5 bg-zinc-950/40 border border-darkBorder/60 rounded-xl hover:border-zinc-800 transition"
                  >
                    <div className="flex items-center space-x-3.5">
                      <input 
                        type="checkbox"
                        checked={task.status === 'completed'}
                        onChange={() => toggleTaskStatus(task)}
                        className="w-4 h-4 rounded border-darkBorder bg-zinc-900 text-accentBlue focus:ring-accentBlue focus:ring-offset-0 focus:outline-none transition cursor-pointer"
                      />
                      <div>
                        <span className={`text-sm font-medium ${task.status === 'overdue' ? 'text-accentRed' : 'text-white'}`}>
                          {task.title}
                        </span>
                        <div className="flex items-center space-x-2 mt-1">
                          <span className="text-[10px] text-textMuted">
                            Due {new Date(task.dueDate).toLocaleDateString()}
                          </span>
                          <span className="text-[10px] px-1.5 py-0.5 rounded bg-zinc-900 text-textMuted uppercase font-semibold">
                            {task.priority}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Recent Notes grid */}
          <div className="p-6 rounded-2xl bg-darkCard border border-darkBorder">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-lg font-bold text-white tracking-tight">Recent Notes</h2>
              <button 
                onClick={() => navigate('/notes')}
                className="text-xs font-semibold text-accentBlue flex items-center space-x-1 hover:underline"
              >
                <span>View All Notes</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>

            {loading ? (
              <div className="flex items-center justify-center py-12">
                <div className="w-8 h-8 border-2 border-accentBlue border-t-transparent rounded-full animate-spin"></div>
              </div>
            ) : notes.length === 0 ? (
              <div className="text-center py-12 text-xs text-textMuted">
                No notes created yet. Start typing lectures in your Notes Hub.
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {notes.slice(0, 2).map((note) => (
                  <div 
                    key={note._id}
                    onClick={() => navigate('/notes')}
                    className="p-4 bg-zinc-950/40 border border-darkBorder hover:border-zinc-800 rounded-xl cursor-pointer transition flex flex-col justify-between space-y-4"
                  >
                    <div>
                      <h4 className="font-semibold text-sm text-white line-clamp-1">{note.title}</h4>
                      <p className="text-xs text-textMuted mt-1.5 line-clamp-2 leading-relaxed">{note.content}</p>
                    </div>
                    {note.tags && note.tags.length > 0 && (
                      <div className="flex flex-wrap gap-1">
                        {note.tags.slice(0, 2).map((tag, idx) => (
                          <span key={idx} className="text-[10px] px-2 py-0.5 rounded-full bg-accentBlue/10 text-accentBlue font-medium">
                            #{tag}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Right Sidebar Column (Dashboard Insights & Quick Access) */}
        <div className="space-y-6">
          {/* Productivity Insights */}
          <div className="p-6 rounded-2xl bg-darkCard border border-darkBorder space-y-6">
            <h2 className="text-lg font-bold text-white tracking-tight">Productivity Insights</h2>
            
            {/* Completion rates */}
            <div className="p-4 bg-zinc-950/30 border border-darkBorder/60 rounded-xl space-y-4">
              <div className="flex justify-between items-center">
                <div>
                  <h4 className="text-sm font-semibold text-white">Status Insight</h4>
                  <p className="text-[10px] text-textMuted mt-0.5">Tasks complete ratio</p>
                </div>
                <div className="text-lg font-extrabold text-accentGreen">
                  {tasks.length > 0 ? Math.round((completedTasks.length / tasks.length) * 100) : 0}%
                </div>
              </div>
              <div className="w-full bg-zinc-900 rounded-full h-2">
                <div 
                  className="bg-accentGreen h-2 rounded-full transition-all duration-500" 
                  style={{ width: `${tasks.length > 0 ? (completedTasks.length / tasks.length) * 100 : 0}%` }}
                ></div>
              </div>
            </div>

            {/* Priority Distribution */}
            <div className="space-y-3">
              <h4 className="text-xs font-bold text-textMuted uppercase tracking-wider">Priority Distribution</h4>
              
              <div className="space-y-2">
                {[
                  { label: 'High Priority', count: tasks.filter(t => t.priority === 'high' && t.status !== 'completed').length, color: 'bg-accentRed' },
                  { label: 'Medium Priority', count: tasks.filter(t => t.priority === 'medium' && t.status !== 'completed').length, color: 'bg-accentOrange' },
                  { label: 'Low Priority', count: tasks.filter(t => t.priority === 'low' && t.status !== 'completed').length, color: 'bg-accentBlue' }
                ].map((item, idx) => (
                  <div key={idx} className="flex justify-between items-center text-xs p-1">
                    <div className="flex items-center space-x-2">
                      <span className={`w-2 h-2 rounded-full ${item.color}`}></span>
                      <span className="text-textMuted">{item.label}</span>
                    </div>
                    <span className="font-semibold text-white">{item.count} tasks</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Quick Access links */}
          <div className="p-6 rounded-2xl bg-darkCard border border-darkBorder space-y-4">
            <h2 className="text-sm font-bold text-textMuted uppercase tracking-wider">Quick Access</h2>
            
            <div className="grid grid-cols-2 gap-3">
              <button 
                onClick={() => navigate('/notes')}
                className="p-4 bg-zinc-950/40 hover:bg-zinc-900 border border-darkBorder hover:border-zinc-800 rounded-xl text-center space-y-2.5 transition group"
              >
                <div className="w-10 h-10 rounded-lg bg-accentPurple/10 border border-accentPurple/20 flex items-center justify-center mx-auto text-accentPurple group-hover:scale-105 transition duration-200">
                  <FileText className="w-5 h-5" />
                </div>
                <div className="font-medium text-xs text-white">Notes Hub</div>
              </button>

              <button 
                onClick={() => navigate('/tasks')}
                className="p-4 bg-zinc-950/40 hover:bg-zinc-900 border border-darkBorder hover:border-zinc-800 rounded-xl text-center space-y-2.5 transition group"
              >
                <div className="w-10 h-10 rounded-lg bg-accentBlue/10 border border-accentBlue/20 flex items-center justify-center mx-auto text-accentBlue group-hover:scale-105 transition duration-200">
                  <ListChecks className="w-5 h-5" />
                </div>
                <div className="font-medium text-xs text-white">Task Hub</div>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
