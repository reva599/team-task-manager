import React, { useState, useEffect } from 'react';
import { taskAPI } from '../services/api';
import TaskCard from '../components/TaskCard';
import { LayoutDashboard, Clock, Zap, CheckCircle2, AlertCircle, ListFilter, Loader2 } from 'lucide-react';

const Dashboard = () => {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [filter, setFilter] = useState('All');

  useEffect(() => {
    fetchTasks();
  }, []);

  const fetchTasks = async () => {
    try {
      setLoading(true);
      setError('');
      const { data } = await taskAPI.getAllTasks();
      setTasks(data.tasks);
    } catch (err) {
      setError('Failed to fetch tasks');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleStatusChange = async (taskId, newStatus) => {
    try {
      const { data } = await taskAPI.updateTaskStatus(taskId, newStatus);
      setTasks(tasks.map(t => t._id === taskId ? data.task : t));
    } catch (err) {
      setError('Failed to update task status');
    }
  };

  const handleDeleteTask = async (taskId) => {
    if (window.confirm('Are you sure you want to delete this task?')) {
      try {
        await taskAPI.deleteTask(taskId);
        setTasks(tasks.filter(t => t._id !== taskId));
      } catch (err) {
        setError('Failed to delete task');
      }
    }
  };

  const filteredTasks = tasks.filter(task => {
    if (filter === 'All') return true;
    if (filter === 'Pending') return task.status === 'Pending';
    if (filter === 'In Progress') return task.status === 'In Progress';
    if (filter === 'Completed') return task.status === 'Completed';
    if (filter === 'Overdue') return task.deadline && new Date(task.deadline) < new Date() && task.status !== 'Completed';
    return true;
  });

  const stats = {
    total: tasks.length,
    pending: tasks.filter(t => t.status === 'Pending').length,
    inProgress: tasks.filter(t => t.status === 'In Progress').length,
    completed: tasks.filter(t => t.status === 'Completed').length,
    overdue: tasks.filter(t => t.deadline && new Date(t.deadline) < new Date() && t.status !== 'Completed').length,
  };

  const statCards = [
    { title: 'Total Tasks', value: stats.total, icon: LayoutDashboard, color: 'text-brand-400', bg: 'bg-brand-500/10', border: 'border-brand-500/20' },
    { title: 'Pending', value: stats.pending, icon: Clock, color: 'text-amber-400', bg: 'bg-amber-500/10', border: 'border-amber-500/20' },
    { title: 'In Progress', value: stats.inProgress, icon: Zap, color: 'text-blue-400', bg: 'bg-blue-500/10', border: 'border-blue-500/20' },
    { title: 'Completed', value: stats.completed, icon: CheckCircle2, color: 'text-emerald-400', bg: 'bg-emerald-500/10', border: 'border-emerald-500/20' },
    { title: 'Overdue', value: stats.overdue, icon: AlertCircle, color: 'text-rose-400', bg: 'bg-rose-500/10', border: 'border-rose-500/20' },
  ];

  const filters = ['All', 'Pending', 'In Progress', 'Completed', 'Overdue'];

  return (
    <div className="min-h-screen bg-slate-950 p-4 sm:p-6 lg:p-8 relative">
      {/* Background Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-3xl h-64 bg-brand-600/10 blur-[100px] pointer-events-none rounded-full"></div>
      
      <div className="max-w-7xl mx-auto relative z-10 animate-fade-in">
        <header className="mb-8 md:mb-12">
          <h1 className="text-3xl md:text-4xl font-display font-bold text-white mb-2">Dashboard</h1>
          <p className="text-slate-400">Here's what's happening with your projects today.</p>
        </header>

        {error && (
          <div className="bg-red-500/10 border border-red-500/20 text-red-400 p-4 rounded-xl mb-8 flex items-center gap-3">
            <AlertCircle className="w-5 h-5 shrink-0" />
            <p>{error}</p>
          </div>
        )}

        {/* Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 mb-10">
          {statCards.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <div 
                key={stat.title} 
                className="glass-card rounded-2xl p-5 hover:-translate-y-1 transition-all duration-300"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="flex flex-col gap-4">
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${stat.bg} ${stat.border} border`}>
                    <Icon className={`w-5 h-5 ${stat.color}`} />
                  </div>
                  <div>
                    <h3 className="text-3xl font-display font-bold text-white mb-1">{stat.value}</h3>
                    <p className="text-sm font-medium text-slate-400">{stat.title}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Filters */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
          <div className="flex items-center gap-2 overflow-x-auto pb-2 sm:pb-0 hide-scrollbar">
            <div className="bg-slate-800/50 p-1.5 rounded-xl border border-slate-700 flex items-center gap-1 min-w-max">
              <ListFilter className="w-4 h-4 text-slate-400 ml-2 mr-1" />
              {filters.map(f => (
                <button
                  key={f}
                  onClick={() => setFilter(f)}
                  className={`px-4 py-1.5 rounded-lg text-sm font-medium transition-all ${
                    filter === f
                      ? 'bg-brand-500 text-white shadow-lg shadow-brand-500/25'
                      : 'text-slate-400 hover:text-slate-200 hover:bg-slate-700/50'
                  }`}
                >
                  {f}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Tasks Grid */}
        {loading ? (
          <div className="flex flex-col justify-center items-center py-20 gap-4">
            <Loader2 className="w-8 h-8 text-brand-500 animate-spin" />
            <p className="text-slate-400 font-medium">Loading your tasks...</p>
          </div>
        ) : filteredTasks.length === 0 ? (
          <div className="glass-card rounded-2xl border-dashed p-16 text-center flex flex-col items-center justify-center gap-4">
            <div className="bg-slate-800/50 p-4 rounded-full">
              <CheckCircle2 className="w-8 h-8 text-slate-400" />
            </div>
            <div>
              <h3 className="text-xl font-display font-bold text-white mb-1">All caught up!</h3>
              <p className="text-slate-400 max-w-sm mx-auto">You don't have any tasks matching this filter at the moment.</p>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredTasks.map((task, index) => (
              <div 
                key={task._id} 
                className="animate-slide-up"
                style={{ animationDelay: `${index * 0.05}s` }}
              >
                <TaskCard
                  task={task}
                  onStatusChange={handleStatusChange}
                  onDelete={handleDeleteTask}
                />
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
