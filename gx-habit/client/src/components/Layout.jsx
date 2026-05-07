import { useState, useEffect } from 'react';
import { Outlet, NavLink, useNavigate } from 'react-router-dom';
import { Home, MessageSquare, ShieldCheck, Trophy, Sun, Moon } from 'lucide-react';
import clsx from 'clsx';

export default function Layout() {
  const navigate = useNavigate();
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem('theme') || 'dark';
  });

  useEffect(() => {
    if (theme === 'light') {
      document.documentElement.setAttribute('data-theme', 'light');
    } else {
      document.documentElement.removeAttribute('data-theme');
    }
    localStorage.setItem('theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => prev === 'dark' ? 'light' : 'dark');
  };

  const navItems = [
    { to: '/dashboard', icon: Home, label: 'Home' },
    { to: '/coach', icon: MessageSquare, label: 'AI Coach' },
    { to: '/autoshield', icon: ShieldCheck, label: 'AutoShield' },
    { to: '/gamification', icon: Trophy, label: 'Streaks' },
  ];

  return (
    <div className="flex flex-col h-screen max-w-md mx-auto relative bg-[var(--color-gx-bg)] shadow-2xl overflow-hidden transition-colors duration-300">
      {/* Top Header - Mock Status Bar */}
      <div className="h-14 flex items-center justify-between px-6 bg-[var(--color-gx-bg)]/80 backdrop-blur-md z-20 border-b border-[var(--color-gx-border)]">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-full bg-[var(--color-gx-purple)] flex items-center justify-center font-bold text-white shadow-lg">
            GX
          </div>
          <span className="font-semibold tracking-wide">GX Habit</span>
        </div>
        <div className="flex items-center gap-3">
          <button 
            onClick={toggleTheme} 
            className="p-1.5 rounded-full hover:bg-[var(--color-gx-card)] text-[var(--color-gx-text)] transition-colors"
          >
            {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
          </button>
          <div className="w-8 h-8 rounded-full bg-[var(--color-gx-card)] border border-[var(--color-gx-border)] flex items-center justify-center text-sm shadow-sm">
            SJ
          </div>
        </div>
      </div>

      {/* Main Content Area */}
      <main className="flex-1 overflow-y-auto hide-scrollbar relative z-10 pb-20">
        <Outlet />
      </main>

      {/* Add Transaction FAB */}
      <button 
        onClick={() => navigate('/add-transaction')}
        className="absolute bottom-24 right-6 w-14 h-14 bg-gradient-to-br from-[var(--color-gx-purple-light)] to-[var(--color-gx-purple-dark)] rounded-full flex items-center justify-center text-white shadow-lg shadow-[var(--color-gx-purple)]/40 z-30 hover:scale-105 active:scale-95 transition-transform"
      >
        <span className="text-3xl font-light mb-1">+</span>
      </button>

      {/* Bottom Navigation */}
      <nav className="absolute bottom-0 w-full h-20 bg-[var(--color-gx-card)]/90 backdrop-blur-xl border-t border-[var(--color-gx-border)] z-20 px-6 flex justify-between items-center rounded-t-3xl shadow-[0_-10px_40px_rgba(0,0,0,0.3)]">
        {navItems.map(({ to, icon: Icon, label }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) =>
              clsx(
                'flex flex-col items-center justify-center gap-1 w-16 transition-all duration-300',
                isActive ? 'text-[var(--color-gx-purple-light)] translate-y-[-4px]' : 'text-[var(--color-gx-muted)] hover:text-[var(--color-gx-text)]'
              )
            }
          >
            {({ isActive }) => (
              <>
                <div className={clsx(
                  'p-2 rounded-xl transition-all duration-300',
                  isActive ? 'bg-[var(--color-gx-purple)]/20 shadow-[0_0_15px_rgba(139,92,246,0.3)]' : 'bg-transparent'
                )}>
                  <Icon size={22} strokeWidth={isActive ? 2.5 : 2} />
                </div>
                <span className={clsx("text-[10px] font-medium transition-opacity", isActive ? "opacity-100" : "opacity-70")}>
                  {label}
                </span>
              </>
            )}
          </NavLink>
        ))}
      </nav>
    </div>
  );
}
