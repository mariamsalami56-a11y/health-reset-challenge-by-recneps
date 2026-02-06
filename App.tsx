import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Services from './components/Services';
import About from './components/About';
import Contact from './components/Contact';
import Shop from './components/Shop';
import Events from './components/Events';
import Footer from './components/Footer';
import Waitlist from './components/Waitlist';
import WhyDifferent from './components/WhyDifferent';
import { Page } from './types';

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<Page>(Page.HOME);

  const renderPage = () => {
    switch (currentPage) {
      case Page.HOME:
        return (
          <>
            <Hero onCtaClick={() => setCurrentPage(Page.CONTACT)} />
            <Services />
            <WhyDifferent />
            <Waitlist />
          </>
        );
      case Page.ABOUT:
        return (
          <>
            <div className="pt-24 pb-12 bg-brand-dark container mx-auto px-6">
                <h1 className="text-5xl font-display font-bold text-white mb-4">About Us</h1>
                <div className="h-1 w-20 bg-brand-accent"></div>
            </div>
            <About />
          </>
        );
      case Page.SHOP:
        return (
          <>
            <div className="pt-24 pb-12 bg-brand-dark container mx-auto px-6">
                <h1 className="text-5xl font-display font-bold text-white mb-4">The Shop</h1>
                <div className="h-1 w-20 bg-brand-accent"></div>
            </div>
            <Shop onNavigate={setCurrentPage} />
          </>
        );
      case Page.EVENTS:
        return (
          <>
            <div className="pt-24 pb-12 bg-brand-dark container mx-auto px-6">
                <h1 className="text-5xl font-display font-bold text-white mb-4">Events</h1>
                <div className="h-1 w-20 bg-brand-accent"></div>
            </div>
            <Events />
          </>
        );
      case Page.CONTACT:
        return (
          <>
             <div className="pt-24 bg-brand-dark container mx-auto px-6">
                <h1 className="text-5xl font-display font-bold text-white mb-4">Contact</h1>
                <div className="h-1 w-20 bg-brand-accent"></div>
            </div>
            <Contact />
          </>
        );
      default:
        return <Hero onCtaClick={() => setCurrentPage(Page.CONTACT)} />;
    }
  };

  return (
    <div className="min-h-screen bg-brand-dark font-sans text-white selection:bg-brand-accent selection:text-brand-dark flex flex-col">
      <Navbar currentPage={currentPage} onNavigate={setCurrentPage} />
      
      <main className="flex-grow">
        {renderPage()}
      </main>

      <Footer onNavigate={setCurrentPage} />
    </div>
  );
};

export default App;