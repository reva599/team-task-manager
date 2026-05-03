import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { projectAPI, taskAPI } from '../services/api';
import TaskCard from '../components/TaskCard';
import { Plus, FolderGit2, FolderOpen, AlertCircle, Loader2, Users, Calendar, UserCheck } from 'lucide-react';

const Projects = () => {
  const { user } = useAuth();
  const [projects, setProjects] = useState([]);
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [selectedProject, setSelectedProject] = useState(null);
  const [showCreateProject, setShowCreateProject] = useState(false);
  const [showCreateTask, setShowCreateTask] = useState(false);
  const [projectForm, setProjectForm] = useState({ name: '', description: '' });
  const [taskForm, setTaskForm] = useState({ title: '', description: '', deadline: '', assignedTo: '' });

  useEffect(() => {
    fetchProjects();
  }, []);

  useEffect(() => {
    if (selectedProject) {
      fetchProjectTasks(selectedProject);
    }
  }, [selectedProject]);

  const fetchProjects = async () => {
    try {
      setLoading(true);
      setError('');
      const { data } = await projectAPI.getAllProjects();
      setProjects(data.projects);
    } catch (err) {
      setError('Failed to fetch projects');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const fetchProjectTasks = async (projectId) => {
    try {
      const { data } = await taskAPI.getProjectTasks(projectId);
      setTasks(data.tasks);
    } catch (err) {
      setError('Failed to fetch tasks');
    }
  };

  const handleCreateProject = async (e) => {
    e.preventDefault();
    try {
      const { data } = await projectAPI.createProject(projectForm);
      setProjects([...projects, data.project]);
      setProjectForm({ name: '', description: '' });
      setShowCreateProject(false);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to create project');
    }
  };

  const handleCreateTask = async (e) => {
    e.preventDefault();
    try {
      const { data } = await taskAPI.createTask({
        ...taskForm,
        projectId: selectedProject,
      });
      setTasks([...tasks, data.task]);
      setTaskForm({ title: '', description: '', deadline: '', assignedTo: '' });
      setShowCreateTask(false);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to create task');
    }
  };

  const handleDeleteProject = async (projectId) => {
    if (window.confirm('Are you sure you want to delete this project?')) {
      try {
        await projectAPI.deleteProject(projectId);
        setProjects(projects.filter(p => p._id !== projectId));
        if (selectedProject === projectId) {
          setSelectedProject(null);
        }
      } catch (err) {
        setError('Failed to delete project');
      }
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

  return (
    <div className="min-h-screen bg-slate-950 p-4 sm:p-6 lg:p-8 relative">
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-indigo-600/10 blur-[120px] pointer-events-none rounded-full"></div>
      
      <div className="max-w-7xl mx-auto relative z-10 animate-fade-in">
        <header className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8 md:mb-12">
          <div>
            <h1 className="text-3xl md:text-4xl font-display font-bold text-white mb-2">Projects</h1>
            <p className="text-slate-400">Manage your team's projects and tasks.</p>
          </div>
          
          {user?.role === 'Admin' && (
            <button
              onClick={() => setShowCreateProject(!showCreateProject)}
              className="bg-brand-600 hover:bg-brand-500 text-white px-5 py-2.5 rounded-xl transition-all shadow-lg shadow-brand-500/25 flex items-center gap-2 font-medium"
            >
              <Plus className="w-5 h-5" />
              New Project
            </button>
          )}
        </header>

        {error && (
          <div className="bg-red-500/10 border border-red-500/20 text-red-400 p-4 rounded-xl mb-8 flex items-center gap-3">
            <AlertCircle className="w-5 h-5 shrink-0" />
            <p>{error}</p>
          </div>
        )}

        {/* Create Project Form */}
        {showCreateProject && (
          <div className="glass-panel rounded-2xl p-6 sm:p-8 mb-8 animate-slide-up border-brand-500/30">
            <h2 className="text-xl font-display font-bold text-white mb-6 flex items-center gap-2">
              <FolderGit2 className="w-5 h-5 text-brand-400" />
              Create New Project
            </h2>
            <form onSubmit={handleCreateProject} className="space-y-5">
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-1.5">Project Name</label>
                <input
                  type="text"
                  value={projectForm.name}
                  onChange={(e) => setProjectForm({ ...projectForm, name: e.target.value })}
                  className="w-full px-4 py-3 bg-slate-900/50 border border-slate-700 rounded-xl text-white placeholder-slate-500 focus:ring-2 focus:ring-brand-500/50 focus:border-brand-500 transition-all"
                  placeholder="e.g. Website Redesign"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-1.5">Description</label>
                <textarea
                  value={projectForm.description}
                  onChange={(e) => setProjectForm({ ...projectForm, description: e.target.value })}
                  className="w-full px-4 py-3 bg-slate-900/50 border border-slate-700 rounded-xl text-white placeholder-slate-500 focus:ring-2 focus:ring-brand-500/50 focus:border-brand-500 transition-all"
                  placeholder="What is this project about?"
                  rows="3"
                />
              </div>
              <div className="flex flex-col sm:flex-row gap-3 pt-2">
                <button
                  type="submit"
                  className="bg-brand-600 hover:bg-brand-500 text-white px-6 py-2.5 rounded-xl font-medium transition-all shadow-lg shadow-brand-500/25"
                >
                  Create Project
                </button>
                <button
                  type="button"
                  onClick={() => setShowCreateProject(false)}
                  className="bg-slate-800 hover:bg-slate-700 text-slate-300 px-6 py-2.5 rounded-xl font-medium transition-all"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Projects List Sidebar */}
          <div className="lg:col-span-4 xl:col-span-3 flex flex-col gap-4">
            <h2 className="text-lg font-bold text-white flex items-center gap-2 mb-2">
              <FolderOpen className="w-5 h-5 text-slate-400" />
              Your Projects
            </h2>
            
            {loading ? (
              <div className="flex items-center justify-center py-8">
                <Loader2 className="w-6 h-6 text-brand-500 animate-spin" />
              </div>
            ) : projects.length === 0 ? (
              <div className="glass-card rounded-2xl p-6 text-center border-dashed">
                <p className="text-slate-400 text-sm">No projects yet</p>
              </div>
            ) : (
              <div className="space-y-3 max-h-[calc(100vh-250px)] overflow-y-auto pr-2 custom-scrollbar">
                {projects.map((project, idx) => (
                  <button
                    key={project._id}
                    onClick={() => setSelectedProject(project._id)}
                    className={`w-full text-left p-4 rounded-xl border transition-all duration-300 animate-slide-up group ${
                      selectedProject === project._id
                        ? 'bg-brand-500/10 border-brand-500/50 shadow-lg shadow-brand-500/10'
                        : 'glass-card hover:border-slate-600'
                    }`}
                    style={{ animationDelay: `${idx * 0.05}s` }}
                  >
                    <p className={`font-semibold mb-1 ${selectedProject === project._id ? 'text-brand-400' : 'text-white group-hover:text-brand-300 transition-colors'}`}>
                      {project.name}
                    </p>
                    <div className="flex items-center gap-1.5 text-xs text-slate-400">
                      <Users className="w-3.5 h-3.5" />
                      {project.members?.length || 0} members
                    </div>
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Project Details & Tasks */}
          <div className="lg:col-span-8 xl:col-span-9">
            {selectedProject ? (
              <div className="animate-fade-in">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8 bg-slate-900/40 p-4 sm:p-6 rounded-2xl border border-white/5">
                  <div>
                    <h2 className="text-2xl font-display font-bold text-white mb-1">
                      {projects.find(p => p._id === selectedProject)?.name}
                    </h2>
                    <p className="text-slate-400 text-sm">Manage tasks for this project</p>
                  </div>
                  
                  <button
                    onClick={() => setShowCreateTask(!showCreateTask)}
                    className="bg-emerald-600 hover:bg-emerald-500 text-white px-5 py-2.5 rounded-xl transition-all shadow-lg shadow-emerald-500/25 flex items-center justify-center gap-2 font-medium shrink-0"
                  >
                    <Plus className="w-5 h-5" />
                    New Task
                  </button>
                </div>

                {/* Create Task Form */}
                {showCreateTask && (
                  <div className="glass-panel rounded-2xl p-6 sm:p-8 mb-8 animate-slide-up border-emerald-500/30">
                    <h3 className="text-lg font-bold text-white mb-6 flex items-center gap-2">
                      <Plus className="w-5 h-5 text-emerald-400" />
                      Create New Task
                    </h3>
                    <form onSubmit={handleCreateTask} className="space-y-5">
                      <div>
                        <label className="block text-sm font-medium text-slate-300 mb-1.5">Task Title</label>
                        <input
                          type="text"
                          value={taskForm.title}
                          onChange={(e) => setTaskForm({ ...taskForm, title: e.target.value })}
                          className="w-full px-4 py-3 bg-slate-900/50 border border-slate-700 rounded-xl text-white placeholder-slate-500 focus:ring-2 focus:ring-emerald-500/50 focus:border-emerald-500 transition-all"
                          placeholder="What needs to be done?"
                          required
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-slate-300 mb-1.5">Description</label>
                        <textarea
                          value={taskForm.description}
                          onChange={(e) => setTaskForm({ ...taskForm, description: e.target.value })}
                          className="w-full px-4 py-3 bg-slate-900/50 border border-slate-700 rounded-xl text-white placeholder-slate-500 focus:ring-2 focus:ring-emerald-500/50 focus:border-emerald-500 transition-all"
                          placeholder="Add details about this task..."
                          rows="2"
                        />
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                        <div>
                          <label className="block text-sm font-medium text-slate-300 mb-1.5 flex items-center gap-2">
                            <Calendar className="w-4 h-4 text-slate-400" />
                            Deadline
                          </label>
                          <input
                            type="date"
                            value={taskForm.deadline}
                            onChange={(e) => setTaskForm({ ...taskForm, deadline: e.target.value })}
                            className="w-full px-4 py-3 bg-slate-900/50 border border-slate-700 rounded-xl text-white focus:ring-2 focus:ring-emerald-500/50 focus:border-emerald-500 transition-all [color-scheme:dark]"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-slate-300 mb-1.5 flex items-center gap-2">
                            <UserCheck className="w-4 h-4 text-slate-400" />
                            Assign To
                          </label>
                          <select
                            value={taskForm.assignedTo}
                            onChange={(e) => setTaskForm({ ...taskForm, assignedTo: e.target.value })}
                            className="w-full px-4 py-3 bg-slate-900/50 border border-slate-700 rounded-xl text-white focus:ring-2 focus:ring-emerald-500/50 focus:border-emerald-500 transition-all appearance-none"
                            required
                          >
                            <option value="" className="bg-slate-900">Select team member</option>
                            {projects.find(p => p._id === selectedProject)?.members?.map(member => (
                              <option key={member._id} value={member._id} className="bg-slate-900">
                                {member.name}
                              </option>
                            ))}
                          </select>
                        </div>
                      </div>
                      <div className="flex gap-3 pt-2">
                        <button
                          type="submit"
                          className="bg-emerald-600 hover:bg-emerald-500 text-white px-6 py-2.5 rounded-xl font-medium transition-all shadow-lg shadow-emerald-500/25"
                        >
                          Create Task
                        </button>
                        <button
                          type="button"
                          onClick={() => setShowCreateTask(false)}
                          className="bg-slate-800 hover:bg-slate-700 text-slate-300 px-6 py-2.5 rounded-xl font-medium transition-all"
                        >
                          Cancel
                        </button>
                      </div>
                    </form>
                  </div>
                )}

                {/* Tasks Grid */}
                {tasks.length === 0 ? (
                  <div className="glass-card rounded-2xl border-dashed p-16 text-center">
                    <p className="text-slate-400">No tasks in this project yet.</p>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                    {tasks.map((task, index) => (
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
            ) : (
              <div className="glass-card rounded-2xl border-dashed h-full min-h-[400px] flex flex-col items-center justify-center text-center p-8">
                <div className="w-16 h-16 rounded-full bg-slate-800/50 flex items-center justify-center mb-4">
                  <FolderOpen className="w-8 h-8 text-slate-500" />
                </div>
                <h3 className="text-xl font-display font-bold text-white mb-2">No Project Selected</h3>
                <p className="text-slate-400 max-w-sm">Choose a project from the sidebar to view its tasks or create a new project.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Projects;
