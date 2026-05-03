import React from 'react';
import { useAuth } from '../context/AuthContext';
import { NavLink, useLocation } from 'react-router-dom';
import { Layout, CheckSquare, FolderGit2, LogOut, UserCircle2 } from 'lucide-react';

const Navbar = ({ onLogout }) => {
  const { user } = useAuth();
  const location = useLocation();

  const navLinks = [
    { name: 'Dashboard', path: '/dashboard', icon: Layout },
    { name: 'Projects', path: '/projects', icon: FolderGit2 },
  ];

  return (
    <nav className="sticky top-0 z-50 glass-card border-b border-slate-700/50 backdrop-blur-xl bg-slate-950/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          
          {/* Logo & Brand */}
          <div className="flex items-center gap-8">
            <div className="flex items-center gap-3">
              <div className="bg-brand-500 p-1.5 rounded-lg shadow-lg shadow-brand-500/20">
                <CheckSquare className="w-6 h-6 text-white" />
              </div>
              <h1 className="text-xl font-display font-bold text-white hidden sm:block">
                Task<span className="text-brand-400">Manager</span>
              </h1>
            </div>

            {/* Nav Links */}
            {user && (
              <div className="hidden md:flex items-center gap-1">
                {navLinks.map((link) => {
                  const Icon = link.icon;
                  const isActive = location.pathname === link.path;
                  return (
                    <NavLink
                      key={link.name}
                      to={link.path}
                      className={`flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium transition-all ${
                        isActive
                          ? 'bg-brand-500/10 text-brand-400'
                          : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
                      }`}
                    >
                      <Icon className="w-4 h-4" />
                      {link.name}
                    </NavLink>
                  );
                })}
              </div>
            )}
          </div>

          {/* User & Actions */}
          <div className="flex items-center gap-4 md:gap-6">
            {user && (
              <>
                <div className="flex items-center gap-3">
                  <div className="hidden md:block text-right">
                    <p className="text-sm font-medium text-slate-200">{user.name}</p>
                    <p className="text-xs text-brand-400 uppercase tracking-wider font-semibold">{user.role}</p>
                  </div>
                  <div className="bg-slate-800 p-1.5 rounded-full border border-slate-700">
                    <UserCircle2 className="w-7 h-7 text-slate-300" />
                  </div>
                </div>
                
                <div className="h-6 w-px bg-slate-700 hidden md:block"></div>
                
                <button
                  onClick={onLogout}
                  className="flex items-center gap-2 px-3 py-2 text-sm font-medium text-slate-400 hover:text-red-400 hover:bg-red-400/10 rounded-lg transition-all group"
                >
                  <span className="hidden sm:inline">Logout</span>
                  <LogOut className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
