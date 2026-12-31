import React, { useState } from 'react';
import { NavLink, Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import PrepNexLogo, { PrepNexMark } from './PrepNexLogo';
import { motion, AnimatePresence } from 'framer-motion';
import {
  LayoutDashboard, Code, BookOpen, MessageSquare, FileText,
  LogOut, ShieldCheck, Menu, X, User, Globe, Home,
  Building2, Bookmark, PanelLeftClose, PanelLeftOpen
} from 'lucide-react';

const NAV_SECTIONS = [
  {
    label: 'Workspace',
    items: [
      { name: 'Dashboard', path: '/dashboard', icon: LayoutDashboard },
      { name: 'Course Library', path: '/hub', icon: Globe },
      { name: 'Company Packs', path: '/hub/companies', icon: Building2 },
      { name: 'Saved Questions', path: '/saved', icon: Bookmark },
    ],
  },
  {
    label: 'Preparation',
    items: [
      { name: 'Aptitude', path: '/aptitude', icon: BookOpen },
      { name: 'Coding Arena', path: '/coding', icon: Code },
      { name: 'Resume Review', path: '/resume', icon: FileText },
      { name: 'Interview Prep', path: '/interview', icon: MessageSquare },
    ],
  },
  {
    label: 'Account',
    items: [
      { name: 'My Profile', path: '/profile', icon: User },
      { name: 'Landing Page', path: '/', icon: Home },
    ],
  },
];

const SidebarNav = ({ collapsed, onNavigate }) => (
  <nav className="flex-1 px-2.5 py-3 overflow-y-auto overflow-x-hidden space-y-5">
    {NAV_SECTIONS.map((section) => (
      <div key={section.label}>
        {!collapsed && (
          <p className="px-2.5 mb-1.5 text-[11px] font-medium text-zinc-500">
            {section.label}
          </p>
        )}
        <div className="space-y-0.5">
          {section.items.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.path === '/'}
                onClick={onNavigate}
                title={collapsed ? item.name : undefined}
                className={({ isActive }) =>
                  `relative flex items-center gap-2.5 px-2.5 py-1.5 rounded-md text-[13px] font-medium transition-colors duration-150 ${
                    isActive
                      ? 'bg-blue-500/[0.09] text-zinc-50'
                      : 'text-zinc-400 hover:text-zinc-100 hover:bg-white/[0.04]'
                  } ${collapsed ? 'justify-center px-0' : ''}`
                }
              >
                {({ isActive }) => (
                  <>
                    {isActive && !collapsed && (
                      <span className="absolute left-0 top-1.5 bottom-1.5 w-[2px] rounded-full bg-sky-400" />
                    )}
                    <Icon
                      className={`h-4 w-4 shrink-0 ${
                        isActive ? 'text-sky-400' : 'text-zinc-500'
                      }`}
                      strokeWidth={1.75}
                    />
                    {!collapsed && <span className="truncate">{item.name}</span>}
                  </>
                )}
              </NavLink>
            );
          })}
        </div>
      </div>
    ))}
  </nav>
);

const AVATAR_COLORS = [
  'bg-blue-600',
  'bg-emerald-600',
  'bg-indigo-600',
  'bg-teal-600',
  'bg-rose-600',
  'bg-amber-600',
  'bg-sky-600',
  'bg-violet-600',
];

const getAvatarColor = (seed = '') => {
  const str = String(seed || 'U');
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    hash = str.charCodeAt(i) + ((hash << 5) - hash);
  }
  return AVATAR_COLORS[Math.abs(hash) % AVATAR_COLORS.length];
};

const UserAvatar = ({ user }) => {
  const [imgError, setImgError] = useState(false);
  const photoUrl = user?.profilePhoto || user?.profilePic || user?.avatar || user?.picture;
  const initial = (user?.name || user?.email || 'U').charAt(0).toUpperCase();
  const bgClass = getAvatarColor(user?.email || user?.name || initial);

  if (photoUrl && !imgError) {
    return (
      <img
        src={photoUrl}
        alt={user?.name || 'User'}
        onError={() => setImgError(true)}
        className="w-7 h-7 rounded-full object-cover border border-white/[0.14] shrink-0"
      />
    );
  }

  return (
    <div
      className={`w-7 h-7 rounded-full ${bgClass} flex items-center justify-center text-[12px] font-semibold text-white shrink-0 ring-1 ring-white/15`}
    >
      {initial}
    </div>
  );
};

const Sidebar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <>
      {/* Desktop Sidebar */}
      <aside
        className={`hidden lg:flex fixed inset-y-0 left-0 z-30 flex-col bg-[#0E0F12] border-r border-white/[0.06] transition-[width] duration-200 ease-out ${
          collapsed ? 'w-[60px]' : 'w-60'
        }`}
      >
        {/* Brand */}
        <div
          className={`flex items-center h-14 border-b border-white/[0.06] shrink-0 ${
            collapsed ? 'justify-center px-2' : 'justify-between px-4'
          }`}
        >
          <Link to="/" className="min-w-0">
            {collapsed ? (
              <PrepNexMark className="w-6 h-6 rounded-[6px]" svgClassName="w-4 h-4" />
            ) : (
              <PrepNexLogo size="sm" />
            )}
          </Link>
          {!collapsed && (
            <button
              type="button"
              onClick={() => setCollapsed(true)}
              aria-label="Collapse sidebar"
              className="p-1 rounded-md text-zinc-500 hover:text-zinc-200 hover:bg-white/[0.05] transition-colors"
            >
              <PanelLeftClose className="h-3.5 w-3.5" />
            </button>
          )}
        </div>

        {collapsed && (
          <div className="flex justify-center pt-2">
            <button
              type="button"
              onClick={() => setCollapsed(false)}
              aria-label="Expand sidebar"
              className="p-1.5 rounded-md text-zinc-500 hover:text-zinc-200 hover:bg-white/[0.05] transition-colors"
            >
              <PanelLeftOpen className="h-3.5 w-3.5" />
            </button>
          </div>
        )}

        <SidebarNav collapsed={collapsed} />

        {user?.role === 'admin' && (
          <div className="px-2.5 pb-2">
            <NavLink
              to="/admin"
              className={({ isActive }) =>
                `flex items-center gap-2.5 px-2.5 py-1.5 rounded-md text-[13px] font-medium transition-colors ${
                  isActive
                    ? 'bg-white/[0.08] text-zinc-50'
                    : 'text-zinc-400 hover:text-zinc-100 hover:bg-white/[0.04]'
                } ${collapsed ? 'justify-center px-0' : ''}`
              }
            >
              <ShieldCheck className="h-4 w-4 shrink-0 text-blue-400" strokeWidth={1.75} />
              {!collapsed && <span>Admin</span>}
            </NavLink>
          </div>
        )}

        {/* User Footer */}
        <div className="border-t border-white/[0.06] p-2.5 shrink-0">
          {!collapsed && (
            <Link
              to="/profile"
              className="flex items-center gap-2.5 px-2 py-1.5 mb-1 rounded-md hover:bg-white/[0.04] transition-colors"
            >
              <UserAvatar user={user} />
              <div className="flex-1 min-w-0">
                <p className="text-[12px] font-medium text-zinc-200 truncate leading-tight">
                  {user?.name || 'Student'}
                </p>
                <p className="text-[11px] text-zinc-500 truncate leading-tight">
                  {user?.email}
                </p>
              </div>
            </Link>
          )}
          <button
            type="button"
            onClick={handleLogout}
            title="Sign out"
            className={`flex items-center gap-2 py-1.5 px-2.5 rounded-md text-[12px] font-medium text-zinc-400 hover:text-zinc-100 hover:bg-white/[0.05] transition-colors w-full ${
              collapsed ? 'justify-center px-0' : ''
            }`}
          >
            <LogOut className="h-3.5 w-3.5 shrink-0" strokeWidth={1.75} />
            {!collapsed && <span>Sign out</span>}
          </button>
        </div>
      </aside>

      {/* Mobile Menu Trigger */}
      <button
        type="button"
        onClick={() => setMobileOpen(true)}
        aria-label="Open navigation"
        className="lg:hidden fixed top-2.5 left-3 z-40 p-2 rounded-md bg-[#111216] border border-white/[0.08] text-zinc-300 hover:text-zinc-50 transition-colors"
      >
        <Menu className="h-4 w-4" />
      </button>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.15 }}
              className="lg:hidden fixed inset-0 z-40 bg-black/70"
              onClick={() => setMobileOpen(false)}
            />
            <motion.aside
              initial={{ x: -272 }}
              animate={{ x: 0 }}
              exit={{ x: -272 }}
              transition={{ duration: 0.2, ease: [0.2, 0, 0, 1] }}
              className="lg:hidden fixed inset-y-0 left-0 z-50 w-64 bg-[#0E0F12] border-r border-white/[0.08] flex flex-col"
            >
              <div className="flex items-center justify-between h-14 px-4 border-b border-white/[0.06]">
                <Link to="/" onClick={() => setMobileOpen(false)}>
                  <PrepNexLogo size="sm" />
                </Link>
                <button
                  type="button"
                  onClick={() => setMobileOpen(false)}
                  aria-label="Close navigation"
                  className="p-1.5 rounded-md text-zinc-400 hover:text-zinc-100 hover:bg-white/[0.05]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <SidebarNav collapsed={false} onNavigate={() => setMobileOpen(false)} />
              <div className="p-3 border-t border-white/[0.06]">
                <div className="flex items-center gap-2.5 px-2 py-1.5 mb-1.5">
                  <UserAvatar user={user} />
                  <div className="flex-1 min-w-0">
                    <p className="text-[12px] font-medium text-zinc-200 truncate">{user?.name}</p>
                    <p className="text-[11px] text-zinc-500 truncate">{user?.email}</p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={handleLogout}
                  className="flex items-center gap-2 w-full py-1.5 px-2.5 rounded-md text-[12px] font-medium text-zinc-400 hover:text-zinc-100 hover:bg-white/[0.05] transition-colors"
                >
                  <LogOut className="h-3.5 w-3.5" /> Sign out
                </button>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
};

export default Sidebar;
