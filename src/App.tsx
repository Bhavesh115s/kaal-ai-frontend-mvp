import { useState, useEffect } from 'react';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import Header from './components/Header';
import Home from './pages/Home';
import Chat from './pages/Chat';
import Meditation from './pages/Meditation';
import Events from './pages/Events';
import Donate from './pages/Donate';
import Login from './pages/Login';
import Signup from './pages/Signup';
import Profile from './pages/Profile';
import Psychologist from './pages/Psychologist';
import Quiz from './pages/Quiz';

function AppContent() {
  const [currentPage, setCurrentPage] = useState('home');
  const { user, loading } = useAuth();

  useEffect(() => {
    const protectedPages = ['chat', 'profile', 'psychologist', 'quiz'];
    if (!loading && !user && protectedPages.includes(currentPage)) {
      setCurrentPage('login');
    }
  }, [user, loading, currentPage]);

  const renderPage = () => {
    if (loading) {
      return (
        <div className="min-h-screen bg-white flex items-center justify-center">
          <p className="text-gray-500">Loading...</p>
        </div>
      );
    }

    switch (currentPage) {
      case 'home':
        return <Home onNavigate={setCurrentPage} />;
      case 'chat':
        return user ? <Chat /> : <Login onNavigate={setCurrentPage} />;
      case 'meditation':
        return <Meditation />;
      case 'events':
        return <Events />;
      case 'donate':
        return <Donate />;
      case 'login':
        return <Login onNavigate={setCurrentPage} />;
      case 'signup':
        return <Signup onNavigate={setCurrentPage} />;
      case 'profile':
        return user ? <Profile onNavigate={setCurrentPage} /> : <Login onNavigate={setCurrentPage} />;
      case 'psychologist':
        return user ? <Psychologist onNavigate={setCurrentPage} /> : <Login onNavigate={setCurrentPage} />;
      case 'quiz':
        return user ? <Quiz onNavigate={setCurrentPage} /> : <Login onNavigate={setCurrentPage} />;
      default:
        return <Home onNavigate={setCurrentPage} />;
    }
  };

  const showHeader = currentPage !== 'login' && currentPage !== 'signup';

  return (
    <div className="min-h-screen bg-white">
      {showHeader && <Header currentPage={currentPage} onNavigate={setCurrentPage} />}
      {renderPage()}
    </div>
  );
}

function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}

export default App;
