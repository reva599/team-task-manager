import React from 'react';
import { Clock, Calendar, CheckCircle2, MoreHorizontal, Trash2, Zap, AlertCircle } from 'lucide-react';

const TaskCard = ({ task, onStatusChange, onDelete }) => {
  const getStatusColor = (status) => {
    switch (status) {
      case 'Completed':
        return { bg: 'bg-emerald-500/10', text: 'text-emerald-400', border: 'border-emerald-500/20', icon: CheckCircle2 };
      case 'In Progress':
        return { bg: 'bg-blue-500/10', text: 'text-blue-400', border: 'border-blue-500/20', icon: Zap };
      case 'Pending':
        return { bg: 'bg-amber-500/10', text: 'text-amber-400', border: 'border-amber-500/20', icon: Clock };
      default:
        return { bg: 'bg-slate-500/10', text: 'text-slate-400', border: 'border-slate-500/20', icon: MoreHorizontal };
    }
  };

  const isOverdue = task.deadline && new Date(task.deadline) < new Date() && task.status !== 'Completed';
  const statusStyles = getStatusColor(task.status);
  const StatusIcon = statusStyles.icon;

  return (
    <div className={`glass-card rounded-2xl p-5 group relative overflow-hidden ${isOverdue ? 'border-rose-500/30' : ''}`}>
      {isOverdue && (
        <div className="absolute top-0 left-0 w-1 h-full bg-rose-500 shadow-[0_0_10px_rgba(244,63,94,0.5)]"></div>
      )}
      
      <div className="flex justify-between items-start mb-3 gap-2">
        <h3 className="font-display font-bold text-white text-lg leading-tight line-clamp-1">{task.title}</h3>
        {isOverdue && (
          <div className="flex items-center gap-1 bg-rose-500/10 text-rose-400 border border-rose-500/20 px-2 py-0.5 rounded-md text-[10px] font-bold uppercase tracking-wider shrink-0">
            <AlertCircle className="w-3 h-3" />
            Overdue
          </div>
        )}
      </div>

      <p className="text-slate-400 text-sm mb-5 line-clamp-2 min-h-[2.5rem]">{task.description}</p>

      <div className="flex items-center justify-between mb-5">
        <div className={`flex items-center gap-1.5 px-2.5 py-1 rounded-lg border ${statusStyles.bg} ${statusStyles.border} ${statusStyles.text} text-xs font-semibold`}>
          <StatusIcon className="w-3.5 h-3.5" />
          {task.status}
        </div>
        
        {task.deadline && (
          <div className="flex items-center gap-1.5 text-xs font-medium text-slate-500 bg-slate-800/50 px-2.5 py-1 rounded-lg border border-slate-700/50">
            <Calendar className="w-3.5 h-3.5" />
            {new Date(task.deadline).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}
          </div>
        )}
      </div>

      <div className="flex items-center gap-2 pt-4 border-t border-slate-700/50">
        <div className="relative flex-1">
          <select
            value={task.status}
            onChange={(e) => onStatusChange(task._id, e.target.value)}
            className="w-full bg-slate-900/50 text-slate-300 border border-slate-700 rounded-xl px-3 py-2 text-sm focus:ring-2 focus:ring-brand-500/50 focus:border-brand-500 transition-all appearance-none outline-none font-medium"
          >
            <option value="Pending" className="bg-slate-900">Pending</option>
            <option value="In Progress" className="bg-slate-900">In Progress</option>
            <option value="Completed" className="bg-slate-900">Completed</option>
          </select>
          <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none text-slate-500">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
          </div>
        </div>
        <button
          onClick={() => onDelete(task._id)}
          className="bg-slate-800/50 hover:bg-rose-500/10 text-slate-400 hover:text-rose-400 border border-slate-700 hover:border-rose-500/30 p-2 rounded-xl transition-all group/btn"
          title="Delete Task"
        >
          <Trash2 className="w-4 h-4 group-hover/btn:scale-110 transition-transform" />
        </button>
      </div>
    </div>
  );
};

export default TaskCard;
