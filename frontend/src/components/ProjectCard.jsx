import React from 'react';
import { Users, UserCircle2, ArrowRight, Trash2, FolderGit2 } from 'lucide-react';

const ProjectCard = ({ project, onViewTasks, onDeleteProject }) => {
  const memberCount = project.members?.length || 0;

  return (
    <div className="glass-card rounded-2xl p-5 group hover:-translate-y-1 transition-all duration-300">
      <div className="flex items-start justify-between mb-4">
        <div className="bg-brand-500/10 p-2.5 rounded-xl border border-brand-500/20 text-brand-400">
          <FolderGit2 className="w-6 h-6" />
        </div>
        <button
          onClick={() => onDeleteProject(project._id)}
          className="p-2 text-slate-500 hover:text-rose-400 hover:bg-rose-500/10 rounded-lg transition-colors group/btn"
          title="Delete Project"
        >
          <Trash2 className="w-4 h-4 group-hover/btn:scale-110 transition-transform" />
        </button>
      </div>

      <h3 className="font-display font-bold text-xl text-white mb-2 group-hover:text-brand-300 transition-colors line-clamp-1">
        {project.name}
      </h3>
      <p className="text-slate-400 text-sm mb-6 line-clamp-2 min-h-[2.5rem]">
        {project.description || 'No description provided.'}
      </p>

      <div className="flex items-center justify-between mb-6 pt-4 border-t border-slate-700/50">
        <div className="flex items-center gap-1.5 text-xs font-medium text-slate-400 bg-slate-800/50 px-2.5 py-1 rounded-lg border border-slate-700/50">
          <Users className="w-3.5 h-3.5 text-slate-500" />
          {memberCount} Members
        </div>
        <div className="flex items-center gap-1.5 text-xs text-slate-500">
          <UserCircle2 className="w-3.5 h-3.5" />
          {project.createdBy?.name?.split(' ')[0] || 'Unknown'}
        </div>
      </div>

      <button
        onClick={() => onViewTasks(project._id)}
        className="w-full flex items-center justify-center gap-2 bg-slate-800/80 hover:bg-brand-600 text-white px-4 py-2.5 rounded-xl font-medium transition-all duration-300 group/view"
      >
        View Tasks
        <ArrowRight className="w-4 h-4 group-hover/view:translate-x-1 transition-transform" />
      </button>
    </div>
  );
};

export default ProjectCard;
