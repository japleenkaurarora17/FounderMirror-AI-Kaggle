import React from 'react';
import { NavLink } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Terminal, 
  BrainCircuit, 
  History, 
  Database, 
  Settings, 
  Compass, 
  LogOut 
} from 'lucide-react';

export default function Sidebar({ className = '' }) {
  const menuItems = [
    { name: 'Dashboard', path: '/dashboard', icon: LayoutDashboard },
    { name: 'Agent Workspace', path: '/workspace', icon: Terminal, badge: 'DEMO' },
    { name: 'Decision Coach', path: '/decision', icon: BrainCircuit },
    { name: 'Decision Journal', path: '/journal', icon: History },
    { name: 'Startup Memory', path: '/startup', icon: Database },
    { name: 'Settings', path: '/settings', icon: Settings }
  ];

  return (
    <aside className={`w-64 border-r border-border-dark/50 bg-[#0A0E1C] flex flex-col h-screen shrink-0 ${className}`}>
      {/* Branding Header */}
      <div className="h-16 flex items-center gap-3 px-6 border-b border-border-dark/50">
        <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-primary to-secondary flex items-center justify-center font-bold text-white shadow-lg shadow-primary/20">
          FM
        </div>
        <div>
          <h1 className="text-sm font-bold font-display text-white tracking-wide m-0">FounderMirror</h1>
          <span className="text-[10px] text-gray-500 font-mono tracking-wider">AI CO-FOUNDER</span>
        </div>
      </div>

      {/* Navigation list */}
      <nav className="flex-1 px-4 py-6 space-y-1.5 overflow-y-auto">
        {menuItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              `flex items-center justify-between px-4 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 group ${
                isActive
                  ? 'bg-primary/10 text-secondary border border-primary/20 shadow-inner'
                  : 'text-gray-400 hover:text-white hover:bg-card-dark/40 border border-transparent'
              }`
            }
          >
            <div className="flex items-center gap-3.5">
              <item.icon size={18} className="shrink-0 transition-colors group-hover:text-white" />
              <span>{item.name}</span>
            </div>
            {item.badge && (
              <span className="text-[8px] font-bold px-1.5 py-0.5 rounded bg-secondary/15 text-secondary border border-secondary/20 tracking-wider">
                {item.badge}
              </span>
            )}
          </NavLink>
        ))}
      </nav>

      {/* Footer Branding or Profile */}
      <div className="p-4 border-t border-border-dark/50 bg-[#080B15]">
        <NavLink 
          to="/"
          className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-gray-400 hover:text-white hover:bg-card-dark/50 transition-all duration-200"
        >
          <Compass size={18} />
          <span>Exit Workspace</span>
        </NavLink>
      </div>
    </aside>
  );
}
