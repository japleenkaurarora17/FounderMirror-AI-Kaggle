import React from 'react';
import { useLocation } from 'react-router-dom';
import { Bell, Sparkles, User, LogOut } from 'lucide-react';

export default function Navbar() {
  const location = useLocation();

  const businessName =
    localStorage.getItem("businessName") || "Solo Founder";

  const logout = () => {
    localStorage.removeItem("loggedIn");
    localStorage.removeItem("businessName");
    window.location.href = "/";
  };

  // Find page title depending on pathname
  const getPageTitle = (path) => {
    switch (path) {
      case '/dashboard':
        return 'Dashboard';
      case '/workspace':
        return 'Agent Workspace';
      case '/decision':
        return 'Decision Coach';
      case '/journal':
        return 'Decision Journal';
      case '/startup':
        return 'Startup Memory';
      case '/settings':
        return 'Settings';
      default:
        return 'Overview';
    }
  };

  return (
    <header className="h-16 border-b border-border-dark/50 bg-[#0B1020]/90 backdrop-blur-md flex items-center justify-between px-8 sticky top-0 z-30">

      {/* Page Title */}
      <div className="flex items-center gap-2">
        <span className="text-xs text-gray-500 font-mono tracking-wider">
          WORKSPACE
        </span>

        <span className="text-gray-600">/</span>

        <h2 className="text-sm font-semibold text-white uppercase tracking-wider">
          {getPageTitle(location.pathname)}
        </h2>
      </div>

      {/* Right Side */}
      <div className="flex items-center gap-4">

        {/* Agent Status */}
        <div className="hidden sm:flex items-center gap-2 px-3 py-1 rounded-xl bg-primary/10 border border-primary/20 text-xs text-secondary font-medium">
          <Sparkles size={13} className="animate-pulse text-secondary" />
          <span>Agent Core Active</span>
        </div>

        {/* Notifications */}
        <button className="p-2 text-gray-400 hover:text-white rounded-xl hover:bg-card-dark/60 border border-transparent hover:border-border-dark/40 transition-all duration-200 relative">
          <Bell size={16} />
          <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-secondary ring-2 ring-bg-dark animate-pulse" />
        </button>

        {/* User */}
        <div className="flex items-center gap-3 pl-4 border-l border-border-dark/60">

          <div className="p-2 bg-[#151B2F] border border-border-dark rounded-full">
            <User size={16} className="text-primary" />
          </div>

          <div className="hidden md:block">
            <div className="text-sm font-semibold text-white">
              {businessName}
            </div>

            <div className="text-[10px] text-green-400 font-mono">
              PRO DEMO
            </div>
          </div>

          <button
            onClick={logout}
            className="flex items-center gap-2 bg-red-500 hover:bg-red-600 text-white text-xs px-3 py-2 rounded-lg transition-all"
          >
            <LogOut size={14} />
            Logout
          </button>

        </div>

      </div>

    </header>
  );
}