import React, { useState, useEffect } from 'react';
import { Menu, X, Dumbbell } from 'lucide-react';
import { Page, NavItem } from '../types';

interface NavbarProps {
  currentPage: Page;
  onNavigate: (page: Page) => void;
}

const NAV_ITEMS: NavItem[] = [
  { label: 'HOME', page: Page.HOME },
  { label: 'ABOUT US', page: Page.ABOUT },
  { label: 'SHOP', page: Page.SHOP },
  { label: 'EVENTS', page: Page.EVENTS },
  { label: 'CONTACT', page: Page.CONTACT },
];

const Navbar: React.FC<NavbarProps> = ({ currentPage, onNavigate }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-brand-dark/90 backdrop-blur-md py-4 shadow-lg' : 'bg-transparent py-6'
      }`}
    >
      <div className="container mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
        <div 
          className="flex items-center gap-2 cursor-pointer group" 
          onClick={() => onNavigate(Page.HOME)}
        >
          <div className="w-10 h-10 bg-brand-accent rounded-lg flex items-center justify-center transform group-hover:rotate-12 transition-transform">
            <Dumbbell className="text-brand-dark w-6 h-6" />
          </div>
          <div className="flex flex-col">
            <span className="font-display font-bold text-xl leading-none tracking-wider">HEALTH RESET</span>
            <span className="text-[10px] text-brand-muted tracking-[0.2em] leading-none">BY RECNEPS GROUP</span>
          </div>
        </div>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.label}
              onClick={() => onNavigate(item.page)}
              className={`text-sm font-semibold tracking-widest hover:text-brand-accent transition-colors ${
                currentPage === item.page ? 'text-brand-accent' : 'text-white'
              }`}
            >
              {item.label}
            </button>
          ))}
          <a 
             href="https://forms.gle/YZxK8vhVe5Ltfjp49"
             target="_blank"
             rel="noopener noreferrer"
             className="bg-white text-brand-dark px-6 py-2.5 font-bold text-sm tracking-wide rounded hover:bg-brand-accent transition-colors"
          >
            JOIN NOW
          </a>
        </div>

        {/* Mobile Toggle */}
        <button 
          className="md:hidden text-white"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="absolute top-full left-0 right-0 bg-brand-dark border-t border-brand-card p-6 md:hidden flex flex-col gap-4 shadow-2xl">
           {NAV_ITEMS.map((item) => (
            <button
              key={item.label}
              onClick={() => {
                onNavigate(item.page);
                setIsMobileMenuOpen(false);
              }}
              className={`text-left text-lg font-display font-bold ${
                currentPage === item.page ? 'text-brand-accent' : 'text-white'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      )}
    </nav>
  );
};

export default Navbar;