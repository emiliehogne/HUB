import { useState } from 'react';
import { Outlet } from 'react-router-dom';
import { Menu, X, Flame } from 'lucide-react';
import { Sidebar } from './Sidebar';

export function AppShell() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div className="min-h-screen flex bg-mist-50">
      <div className="hidden lg:block w-72 shrink-0">
        <div className="fixed inset-y-0 left-0 w-72">
          <Sidebar />
        </div>
      </div>

      {mobileOpen && (
        <div className="fixed inset-0 z-40 lg:hidden">
          <div className="absolute inset-0 bg-ocean-950/50 backdrop-blur-sm" onClick={() => setMobileOpen(false)} />
          <div className="absolute inset-y-0 left-0 w-80 max-w-[85%]">
            <Sidebar onNavigate={() => setMobileOpen(false)} />
          </div>
        </div>
      )}

      <div className="flex-1 min-w-0 flex flex-col">
        <header className="lg:hidden sticky top-0 z-30 flex items-center justify-between px-4 h-14 bg-white/90 backdrop-blur border-b border-mist-100">
          <button
            onClick={() => setMobileOpen((v) => !v)}
            className="p-2 -ml-2 rounded-lg hover:bg-mist-100"
            aria-label="Toggle navigation"
          >
            {mobileOpen ? <X className="w-5 h-5 text-ocean-900" /> : <Menu className="w-5 h-5 text-ocean-900" />}
          </button>
          <p className="font-display font-bold text-ocean-900 text-sm">HUB Ocean Academy</p>
          <div className="w-5" />
        </header>

        <header className="hidden lg:flex sticky top-0 z-20 items-center justify-end gap-4 px-8 h-16 bg-mist-50/80 backdrop-blur border-b border-mist-100/0">
          <div className="flex items-center gap-1.5 bg-white rounded-full px-3 py-1.5 shadow-soft border border-mist-100">
            <Flame className="w-3.5 h-3.5 text-coral-500" fill="currentColor" />
            <span className="text-xs font-bold text-ink-900">6 day streak</span>
          </div>
          <div className="w-9 h-9 rounded-full bg-gradient-to-br from-aqua-400 to-ocean-800 flex items-center justify-center text-white text-xs font-bold shadow-soft">
            YO
          </div>
        </header>

        <main className="flex-1 min-w-0">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
