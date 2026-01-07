import { useState } from 'react';
import { Menu, X, User } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';

interface HeaderProps {
  currentPage: string;
  onNavigate: (page: string) => void;
}

export default function Header({ currentPage, onNavigate }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { user } = useAuth();

  const publicNavItems = [
    { id: 'home', label: 'Home' },
    { id: 'meditation', label: 'Meditation' },
    { id: 'events', label: 'Events' },
    { id: 'donate', label: 'Donate' },
  ];

  const authenticatedNavItems = [
    { id: 'home', label: 'Home' },
    { id: 'chat', label: 'Chat' },
    { id: 'meditation', label: 'Meditation' },
    { id: 'psychologist', label: 'Psychologist' },
    { id: 'events', label: 'Events' },
    { id: 'donate', label: 'Donate' },
  ];

  const navItems = user ? authenticatedNavItems : publicNavItems;

  const handleNavigate = (page: string) => {
    onNavigate(page);
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <button
            onClick={() => handleNavigate('home')}
            className="text-xl font-light text-gray-900 hover:text-gray-600 transition-colors tracking-tight"
          >
            काल AI
          </button>

          <div className="flex items-center gap-4">
            <nav className="hidden md:flex gap-8">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => handleNavigate(item.id)}
                  className={`text-sm font-medium transition-colors ${
                    currentPage === item.id
                      ? 'text-gray-900'
                      : 'text-gray-500 hover:text-gray-900'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </nav>

            {user ? (
              <button
                onClick={() => handleNavigate('profile')}
                className="hidden md:flex items-center justify-center w-8 h-8 rounded-full bg-gray-100 hover:bg-gray-200 transition-colors"
              >
                <User size={16} className="text-gray-600" />
              </button>
            ) : (
              <button
                onClick={() => handleNavigate('login')}
                className="hidden md:block text-sm font-medium text-gray-900 hover:text-gray-600 transition-colors"
              >
                Login
              </button>
            )}

            <button
              className="md:hidden p-2 text-gray-600 hover:text-gray-900"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <nav className="md:hidden py-4 border-t border-gray-100">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleNavigate(item.id)}
                className={`block w-full text-left px-4 py-3 text-sm font-medium transition-colors ${
                  currentPage === item.id
                    ? 'text-gray-900 bg-gray-50'
                    : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
                }`}
              >
                {item.label}
              </button>
            ))}
            {user ? (
              <button
                onClick={() => handleNavigate('profile')}
                className={`block w-full text-left px-4 py-3 text-sm font-medium transition-colors ${
                  currentPage === 'profile'
                    ? 'text-gray-900 bg-gray-50'
                    : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
                }`}
              >
                Profile
              </button>
            ) : (
              <button
                onClick={() => handleNavigate('login')}
                className={`block w-full text-left px-4 py-3 text-sm font-medium transition-colors ${
                  currentPage === 'login'
                    ? 'text-gray-900 bg-gray-50'
                    : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
                }`}
              >
                Login
              </button>
            )}
          </nav>
        )}
      </div>
    </header>
  );
}
