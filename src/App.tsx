import { useState } from 'react';
import Header from './components/Header';
import Home from './pages/Home';
import Chat from './pages/Chat';
import Meditation from './pages/Meditation';
import Events from './pages/Events';
import Donate from './pages/Donate';

function App() {
  const [currentPage, setCurrentPage] = useState('home');

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <Home onNavigate={setCurrentPage} />;
      case 'chat':
        return <Chat />;
      case 'meditation':
        return <Meditation />;
      case 'events':
        return <Events />;
      case 'donate':
        return <Donate />;
      default:
        return <Home onNavigate={setCurrentPage} />;
    }
  };

  return (
    <div className="min-h-screen bg-white">
      <Header currentPage={currentPage} onNavigate={setCurrentPage} />
      {renderPage()}
    </div>
  );
}

export default App;
