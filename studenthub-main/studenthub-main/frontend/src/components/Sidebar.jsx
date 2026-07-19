import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { 
  LayoutDashboard, 
  FileText, 
  CheckSquare, 
  FolderOpen, 
  Calendar, 
  Clock, 
  Bot, 
  Layers, 
  Trophy, 
  FileBadge, 
  User, 
  LogOut, 
  Sun, 
  Moon 
} from 'lucide-react';

const Sidebar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const navItems = [
    { name: 'Dashboard', icon: LayoutDashboard, path: '/' },
    { name: 'Notes', icon: FileText, path: '/notes' },
    { name: 'Tasks', icon: CheckSquare, path: '/tasks' },
    { name: 'Resources', icon: FolderOpen, path: '/resources' },
    { name: 'Study Planner', icon: Calendar, path: '/planner' },
    { name: 'Pomodoro', icon: Clock, path: '/pomodoro' },
    { name: 'Jarvis AI', icon: Bot, path: '/jarvis' },
    { name: 'Flashcards', icon: Layers, path: '/flashcards' },
    { name: 'Quiz Arena', icon: Trophy, path: '/quiz' },
    { name: 'Resume AI', icon: FileBadge, path: '/resume' },
    { name: 'Profile', icon: User, path: '/profile' }
  ];

  // Helper to extract first name initial or abbreviation
  const getInitials = (name) => {
    if (!name) return 'SK';
    const parts = name.split(' ');
    if (parts.length >= 2) {
      return (parts[0][0] + parts[1][0]).toUpperCase();
    }
    return name.slice(0, 2).toUpperCase();
  };

  return (
    <aside className="w-64 bg-darkSidebar border-r border-darkBorder flex flex-col justify-between min-h-screen sticky top-0">
      {/* Brand Logo */}
      <div className="p-6">
        <div className="flex items-center space-x-3 cursor-pointer" onClick={() => navigate('/')}>
          <div className="bg-accentBlue/20 p-2 rounded-lg text-accentBlue">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-6 h-6">
              <path strokeLinecap="round" strokeLinejoin="round" d="M4.26 10.147a60.436 60.436 0 00-.491 6.347A48.62 48.62 0 0112 20.9c4.756 0 8.773-2.73 10.731-6.703a60.371 60.371 0 00-.49-6.347m-18 0A48.536 48.536 0 0112 3c2.2 0 4.32.146 6.4.43m-18 6.717L12 13.5l9.789-4.223M11.977 21.084V13.5m0 0L22 10.25" />
            </svg>
          </div>
          <span className="text-xl font-bold tracking-tight text-white">StudentHub</span>
        </div>
      </div>

      {/* Nav List */}
      <nav className="flex-1 px-4 space-y-1 overflow-y-auto">
        {navItems.map((item) => (
          <NavLink
            key={item.name}
            to={item.path}
            className={({ isActive }) => `
              flex items-center space-x-3 px-4 py-2.5 rounded-lg text-sm font-medium transition-all duration-200
              ${isActive 
                ? 'bg-accentBlue/10 text-white border-l-2 border-accentBlue pl-3.5 shadow-sm' 
                : 'text-textMuted hover:bg-darkCard hover:text-white'
              }
            `}
          >
            <item.icon className="w-5 h-5" />
            <span>{item.name}</span>
          </NavLink>
        ))}
      </nav>

      {/* Footer Profile */}
      <div className="p-4 border-t border-darkBorder bg-darkSidebar/50">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-full bg-accentPurple/20 border border-accentPurple/30 flex items-center justify-center font-bold text-accentPurple">
              {getInitials(user?.name)}
            </div>
            <div>
              <h4 className="text-sm font-semibold text-white leading-tight truncate w-32">
                {user?.name || 'S.BARATH KUMAR'}
              </h4>
              <span className="text-[10px] text-accentGreen flex items-center space-x-1 mt-0.5">
                <span className="w-1.5 h-1.5 rounded-full bg-accentGreen animate-pulse"></span>
                <span>{user?.role || 'Active Student'}</span>
              </span>
            </div>
          </div>
        </div>

        {/* Action Controls */}
        <div className="flex items-center justify-between pt-2 border-t border-darkBorder/40">
          {/* Mock Theme Toggle */}
          <button className="p-2 text-textMuted hover:text-white rounded-md hover:bg-darkCard transition">
            <Moon className="w-4 h-4" />
          </button>
          
          <button 
            onClick={handleLogout} 
            className="flex items-center space-x-1.5 px-3 py-1.5 text-xs text-accentRed bg-accentRed/10 hover:bg-accentRed/20 rounded-lg transition font-medium"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Sign out</span>
          </button>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
