import React, { useState } from 'react';
import { Outlet, NavLink, Link, useNavigate, Navigate } from 'react-router-dom';
import {
  LayoutDashboard,
  Inbox,
  Briefcase,
  MessageSquareQuote,
  Settings,
  LogOut,
  ExternalLink,
  Menu,
  X,
  User,
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

export default function AdminLayout() {
  const { adminUser, isAuthenticated, loading, logout } = useAuth();
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  if (loading) {
    return (
      <div className="min-h-screen bg-navy-900 flex items-center justify-center text-white text-sm font-medium">
        Validating administrative session...
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Navigate to="/admin/login" replace />;
  }

  const handleLogout = async () => {
    await logout();
    navigate('/admin/login');
  };

  const navItems = [
    { name: 'Dashboard Overview', path: '/admin', icon: LayoutDashboard, exact: true },
    { name: 'Inquiries & Calls', path: '/admin/inquiries', icon: Inbox },
    { name: 'Portfolio Projects', path: '/admin/portfolio', icon: Briefcase },
    { name: 'Client Reviews', path: '/admin/reviews', icon: MessageSquareQuote },
    { name: 'Site Settings', path: '/admin/settings', icon: Settings },
  ];

  return (
    <div className="min-h-screen bg-[#0a0a0e] text-gray-100 flex flex-col lg:flex-row">
      {/* Mobile Top Bar */}
      <div className="lg:hidden bg-[#070709] text-white px-4 py-3 flex items-center justify-between border-b border-white/10 z-30">
        <div className="flex items-center gap-2.5">
          <img src="/logo.png" alt="AJDesigners" className="w-8 h-8 object-contain drop-shadow-md" />
          <span className="font-display font-bold text-sm">AJDesigners Admin</span>
        </div>
        <button
          onClick={() => setSidebarOpen(!sidebarOpen)}
          className="p-1.5 rounded-lg text-gray-300 hover:text-white"
        >
          {sidebarOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-40 w-64 bg-[#070709] text-white flex flex-col justify-between border-r border-white/[0.08] transition-transform duration-300 lg:static lg:translate-x-0 ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div>
          {/* Logo Header */}
          <div className="p-6 border-b border-white/10 flex items-center justify-between">
            <Link to="/admin" className="flex items-center gap-3">
              <img src="/logo.png" alt="AJDesigners" className="w-10 h-10 object-contain drop-shadow-[0_0_10px_rgba(198,147,65,0.3)]" />
              <div>
                <span className="font-display font-bold text-base block text-white">AJDesigners</span>
                <span className="text-[10px] text-[#F5D791] uppercase tracking-widest block">Staff Console</span>
              </div>
            </Link>
          </div>

          {/* Nav Links */}
          <nav className="p-4 space-y-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <NavLink
                  key={item.name}
                  to={item.path}
                  end={item.exact}
                  onClick={() => setSidebarOpen(false)}
                  className={({ isActive }) =>
                    `flex items-center gap-3 px-4 py-3 rounded-xl text-xs font-semibold transition-colors ${
                      isActive
                        ? 'bg-gradient-to-r from-[#FFF1D2] via-[#F5D791] to-[#C69341] text-black font-bold shadow-sm'
                        : 'text-gray-400 hover:text-white hover:bg-white/5'
                    }`
                  }
                >
                  <Icon className="w-4 h-4 shrink-0" />
                  <span>{item.name}</span>
                </NavLink>
              );
            })}
          </nav>
        </div>

        {/* User Info & Actions */}
        <div className="p-4 border-t border-white/10 space-y-2">
          <div className="p-3 rounded-xl bg-[#111116] border border-white/[0.08] flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-full bg-[#C69341]/20 text-[#F5D791] flex items-center justify-center font-bold text-xs shrink-0">
              <User className="w-4 h-4" />
            </div>
            <div className="overflow-hidden">
              <div className="text-xs font-bold text-white truncate">
                {adminUser?.name && !adminUser.name.includes('Yashwa')
                  ? adminUser.name
                  : 'Joshua (Founder)'}
              </div>
              <div className="text-[10px] text-gray-400 truncate">{adminUser?.email}</div>
            </div>
          </div>

          <Link
            to="/"
            target="_blank"
            className="w-full flex items-center justify-between px-4 py-2.5 rounded-xl text-xs text-gray-300 hover:text-white hover:bg-white/5 transition-colors"
          >
            <span className="flex items-center gap-2">
              <ExternalLink className="w-3.5 h-3.5" />
              <span>View Public Website</span>
            </span>
            <span className="text-[10px] font-mono text-[#F5D791]">live</span>
          </Link>

          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs text-red-400 hover:text-red-300 hover:bg-red-500/10 transition-colors font-medium"
          >
            <LogOut className="w-4 h-4" />
            <span>Sign Out</span>
          </button>
        </div>
      </aside>

      {/* Main Content Pane */}
      <main className="flex-1 flex flex-col min-w-0 overflow-y-auto bg-[#0a0a0e]">
        <header className="hidden lg:flex items-center justify-between bg-[#070709] border-b border-white/[0.08] px-8 py-4">
          <div className="text-xs text-gray-400">
            AJDesigners Staff Console • <span className="text-[#F5D791]">Live Studio Sync</span>
          </div>
          <div className="flex items-center gap-3">
            <Link
              to="/"
              target="_blank"
              className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-semibold text-black bg-gradient-to-r from-[#FFF1D2] via-[#F5D791] to-[#C69341] hover:opacity-95 transition-opacity"
            >
              <span>View Public Portal</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </Link>
          </div>
        </header>

        <div className="p-4 sm:p-6 lg:p-8 flex-1">
          <Outlet />
        </div>
      </main>
    </div>
  );
}

