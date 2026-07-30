import React from 'react';
import { Link } from 'react-router-dom';
import { Mic } from 'lucide-react';
import { Button } from '@/components/ui/button.jsx';
import { useAuth } from '@/context/AuthContext.jsx';

const links = [
  { href: '#features', label: 'Features' },
  { href: '#demo', label: 'Live Demo' },
  { href: '#faq', label: 'FAQ' },
];

export default function Navbar() {
  const { user } = useAuth();
  const displayName = user?.restaurantName || user?.name;

  return (
    <header className="sticky top-4 z-40 mx-auto w-full max-w-5xl px-4 sm:px-6">
      <div className="flex h-16 items-center justify-between gap-4 rounded-full border border-white/60 bg-white/65 px-4 shadow-lg shadow-slate-900/5 backdrop-blur-xl">
        <Link to="/" className="flex shrink-0 items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-[#e879f9] to-[rgb(214,68,239,0.78)] text-white shadow-md shadow-fuchsia-500/30">
            <Mic className="h-4 w-4" />
          </div>
          <span className="text-base font-semibold text-slate-900">VOZ AI</span>
        </Link>

        <nav className="hidden items-center gap-1 text-sm font-medium text-slate-600 md:flex">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="rounded-full px-3.5 py-1.5 transition-colors hover:bg-black/5 hover:text-slate-900"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-2">
          {user ? (
            <Link
              to="/dashboard"
              className="flex items-center gap-2 rounded-full py-1 pl-1 pr-3 transition-colors hover:bg-black/5"
              title="Open your dashboard"
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-[#e879f9] to-[rgb(214,68,239,0.78)] text-xs font-semibold text-white">
                {displayName?.[0]?.toUpperCase() ?? 'V'}
              </span>
              <span className="max-w-[10rem] truncate text-sm font-medium text-slate-900">
                {displayName}
              </span>
            </Link>
          ) : (
            <>
              <Link to="/login">
                <Button variant="ghost" size="sm">Sign in</Button>
              </Link>
              <Link to="/register">
                <Button size="sm">Register Restaurant</Button>
              </Link>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
