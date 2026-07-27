import React from 'react';
import { Link } from 'react-router-dom';
import { Mic } from 'lucide-react';
import { Button } from '@/components/ui/button.jsx';

export default function Navbar() {
  return (
    <header className="sticky top-0 z-40 border-b border-border/60 bg-base/70 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <Link to="/" className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-accent/10 text-accent">
            <Mic className="h-4 w-4" />
          </div>
          <span className="text-base font-semibold text-stone-100">VOZ AI</span>
        </Link>

        <nav className="hidden items-center gap-8 text-sm text-stone-400 md:flex">
          <a href="#features" className="hover:text-stone-100">Features</a>
          <a href="#demo" className="hover:text-stone-100">Live Demo</a>
          <a href="#faq" className="hover:text-stone-100">FAQ</a>
        </nav>

        <div className="flex items-center gap-2">
          <Link to="/login">
            <Button variant="ghost" size="sm">Sign in</Button>
          </Link>
          <Link to="/register">
            <Button size="sm">Register Restaurant</Button>
          </Link>
        </div>
      </div>
    </header>
  );
}
