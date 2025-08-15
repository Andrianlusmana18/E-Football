import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Moon, Sun, Trophy, Calendar } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface LayoutProps {
  children: React.ReactNode;
}

export const Layout = ({ children }: LayoutProps) => {
  const [isDark, setIsDark] = useState(false);
  const location = useLocation();

  const toggleDarkMode = () => {
    setIsDark(!isDark);
    document.documentElement.classList.toggle('dark');
  };

  const isActive = (path: string) => location.pathname === path;

  return (
    <div className={`min-h-screen flex bg-gradient-sky ${isDark ? 'dark' : ''}`}>
      {/* Sidebar */}
      <aside className="flex flex-col bg-gradient-field text-primary-foreground w-64 p-6 justify-between shadow-2xl">
        <nav className="space-y-8 flex flex-col">
          <div className="flex items-center gap-3">
            <Trophy className="h-8 w-8 text-trophy" />
            <span className="font-bold text-xl select-none cursor-default">Liga E-football</span>
          </div>
          
          <ul className="space-y-4">
            <li>
              <Link
                to="/"
                className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-all hover:bg-white/10 ${
                  isActive('/') ? 'bg-white/20 shadow-lg' : ''
                }`}
              >
                <Trophy className="h-5 w-5" />
                Klasemen
              </Link>
            </li>
            <li>
              <Link
                to="/matches"
                className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-all hover:bg-white/10 ${
                  isActive('/matches') ? 'bg-white/20 shadow-lg' : ''
                }`}
              >
                <Calendar className="h-5 w-5" />
                Pertandingan
              </Link>
            </li>
          </ul>
        </nav>

        {/* Dark Mode Toggle */}
        <Button
          onClick={toggleDarkMode}
          variant="secondary"
          className="flex items-center gap-3 justify-start w-full"
        >
          {isDark ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
          {isDark ? 'Mode Terang' : 'Mode Gelap'}
        </Button>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-8 max-w-7xl">
        {children}
      </main>
    </div>
  );
};