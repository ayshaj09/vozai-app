import React, { useState } from 'react';
import { NavLink, Outlet, Link } from 'react-router-dom';
import {
  LayoutDashboard,
  UtensilsCrossed,
  ChefHat,
  PhoneCall,
  Settings as SettingsIcon,
  Mic,
  Menu as MenuIcon,
  X,
  LogOut,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { useAuth } from '@/context/AuthContext.jsx';

const navItems = [
  { to: '/dashboard', label: 'Overview', icon: LayoutDashboard, end: true },
  { to: '/dashboard/menu', label: 'Menu & Inventory', icon: UtensilsCrossed },
  { to: '/dashboard/kitchen', label: 'Kitchen Display', icon: ChefHat },
  { to: '/dashboard/calls', label: 'Call Logs', icon: PhoneCall },
  { to: '/dashboard/settings', label: 'AI Settings', icon: SettingsIcon },
];

function SidebarContent({ onNavigate }) {
  const { user, logout } = useAuth();

  return (
    <div className="flex h-full flex-col">
      <Link to="/" className="flex items-center gap-2 px-5 py-5">
        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-[#5aa5f2] to-[rgb(214,68,239,0.78)] text-white shadow-md shadow-[#2a5fc4]/25">
          <Mic className="h-4 w-4" />
        </div>
        <span className="text-base font-semibold text-slate-900">VOZ AI</span>
      </Link>

      <nav className="flex-1 space-y-1 px-3">
        {navItems.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.end}
            onClick={onNavigate}
            className={({ isActive }) =>
              cn(
                'flex items-center gap-3 rounded-full px-3 py-2.5 text-sm font-medium transition-colors',
                isActive
                  ? 'bg-accent/10 text-accent'
                  : 'text-slate-500 hover:bg-black/5 hover:text-slate-900'
              )
            }
          >
            <item.icon className="h-4 w-4 shrink-0" />
            {item.label}
          </NavLink>
        ))}
      </nav>

      <div className="border-t border-border p-3">
        <div className="flex items-center gap-3 rounded-full px-2 py-2">
          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-black/5 text-xs font-semibold text-slate-700">
            {user?.restaurantName?.[0] ?? 'V'}
          </div>
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-medium text-slate-900">{user?.restaurantName}</p>
            <p className="truncate text-xs text-muted-foreground">{user?.email}</p>
          </div>
          <button
            onClick={logout}
            className="rounded-full p-1.5 text-muted-foreground hover:bg-black/5 hover:text-slate-900"
            title="Log out"
          >
            <LogOut className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
}

export default function DashboardLayout() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div className="min-h-screen">
      {/* Desktop sidebar -- floating translucent glass panel */}
      <aside className="fixed inset-y-4 left-4 z-30 hidden w-64 rounded-3xl border border-white/60 bg-white/65 shadow-lg shadow-slate-900/5 backdrop-blur-xl lg:block">
        <SidebarContent />
      </aside>

      {/* Mobile sidebar */}
      {mobileOpen && (
        <div className="fixed inset-0 z-40 lg:hidden">
          <div className="absolute inset-0 bg-black/50" onClick={() => setMobileOpen(false)} />
          <aside className="absolute inset-y-0 left-0 w-64 border-r border-white/60 bg-white/80 backdrop-blur-xl">
            <button
              onClick={() => setMobileOpen(false)}
              className="absolute right-3 top-5 rounded-full p-1.5 text-muted-foreground hover:bg-black/5"
            >
              <X className="h-4 w-4" />
            </button>
            <SidebarContent onNavigate={() => setMobileOpen(false)} />
          </aside>
        </div>
      )}

      <div className="lg:pl-72">
        <header className="sticky top-0 z-20 flex h-14 items-center gap-3 border-b border-white/60 bg-white/70 px-4 backdrop-blur-xl lg:hidden">
          <button
            onClick={() => setMobileOpen(true)}
            className="rounded-full p-1.5 text-slate-600 hover:bg-black/5"
          >
            <MenuIcon className="h-5 w-5" />
          </button>
          <span className="text-sm font-medium text-slate-900">VOZ AI</span>
        </header>

        <main className="p-4 sm:p-6 lg:p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
