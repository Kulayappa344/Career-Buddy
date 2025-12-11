import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ExploreView from './components/ExploreView';
import ContactForm from './components/ContactForm';
import AdminPanel from './components/AdminPanel';
import Footer from './components/Footer';
import ChatBot from './components/ChatBot';
import { ViewState } from './types';

function App() {
  const [currentView, setCurrentView] = useState<ViewState>('HOME');

  const renderView = () => {
    switch (currentView) {
      case 'HOME':
        return <Hero onStart={() => setCurrentView('EXPLORE')} />;
      case 'EXPLORE':
      case 'DETAILS':
        return <ExploreView />;
      case 'CONTACT':
        return <ContactForm />;
      case 'ADMIN':
        return <AdminPanel />;
      default:
        return <Hero onStart={() => setCurrentView('EXPLORE')} />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col font-sans text-gray-900 relative">
      <Navbar currentView={currentView} setView={setCurrentView} />
      
      <main className="flex-grow">
        {renderView()}
      </main>

      <Footer />
      
      {/* Floating Chat Bot is always available */}
      <ChatBot />
    </div>
  );
}

export default App;
