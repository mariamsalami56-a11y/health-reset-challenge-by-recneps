import React from 'react';
import { Dumbbell, Instagram, Twitter, Facebook } from 'lucide-react';
import { Page } from '../types';

interface FooterProps {
    onNavigate: (page: Page) => void;
}

const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  return (
    <footer className="bg-black border-t border-white/10 pt-20 pb-10">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-2 mb-6">
                <div className="w-8 h-8 bg-brand-accent rounded flex items-center justify-center">
                    <Dumbbell className="text-brand-dark w-5 h-5" />
                </div>
                <span className="font-display font-bold text-xl text-white tracking-wider">HEALTH RESET</span>
            </div>
            <p className="text-brand-muted max-w-sm mb-6">
                A community-driven fitness experience by RECNEPS Group designed to push boundaries and reset standards.
            </p>
            <div className="flex gap-4">
                {[Instagram, Twitter, Facebook].map((Icon, i) => (
                    <div key={i} className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-white cursor-default opacity-50">
                        <Icon className="w-5 h-5" />
                    </div>
                ))}
            </div>
          </div>

          <div>
            <h4 className="font-bold text-white mb-6 uppercase tracking-widest text-sm">Navigation</h4>
            <ul className="space-y-4">
                {Object.values(Page).map((page) => (
                    <li key={page}>
                        <button 
                            onClick={() => onNavigate(page)}
                            className="text-brand-muted hover:text-brand-accent transition-colors capitalize"
                        >
                            {page}
                        </button>
                    </li>
                ))}
            </ul>
          </div>

           <div>
            <h4 className="font-bold text-white mb-6 uppercase tracking-widest text-sm">Legal</h4>
            <ul className="space-y-4">
                <li><a href="#" className="text-brand-muted hover:text-brand-accent transition-colors">Privacy Policy</a></li>
                <li><a href="#" className="text-brand-muted hover:text-brand-accent transition-colors">Terms of Service</a></li>
                <li><a href="#" className="text-brand-muted hover:text-brand-accent transition-colors">Cookie Policy</a></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-brand-muted text-sm">
                &copy; {new Date().getFullYear()} RECNEPS Group. All rights reserved.
            </p>
            <p className="text-brand-muted text-xs">
                Designed with intensity.
            </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;