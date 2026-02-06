import React from 'react';
import { ShoppingBag, ArrowRight } from 'lucide-react';
import { Page } from '../types';

interface ShopProps {
  onNavigate: (page: Page) => void;
}

const Shop: React.FC<ShopProps> = ({ onNavigate }) => {
  return (
    <section className="py-24 bg-brand-dark">
      <div className="container mx-auto px-6">
        
        {/* Shop Header / Description */}
        <div className="mb-20 text-center max-w-3xl mx-auto">
            <p className="text-brand-muted text-lg leading-relaxed">
              Explore our exclusive collection of digital guides and premium performance gear. Designed to support your reset journey with quality, purpose, and the RECNEPS standard of excellence.
            </p>
        </div>

        {/* Digital Guides Section */}
        <div className="mb-32">
          <div className="flex items-end justify-between mb-12 border-b border-white/10 pb-6">
            <div>
              <span className="text-brand-accent text-sm font-bold tracking-widest uppercase mb-2 block">Knowledge Base</span>
              <h2 className="font-display font-bold text-4xl text-white uppercase">Digital Guides</h2>
            </div>
            <p className="text-brand-muted hidden md:block max-w-xs text-right text-sm">
              Expert led guides designed to reset your physiology and mindset.
            </p>
          </div>

          <div className="bg-brand-card border border-white/5 rounded-2xl overflow-hidden grid md:grid-cols-2">
            <div className="relative h-[400px] md:h-auto bg-white/5">
               <img 
                 src="/images/RECNEPS ebook cover.jpg" 
                 alt="The Health Reset Protocol Ebook"
                 className="absolute inset-0 w-full h-full object-cover md:object-contain p-8 hover:scale-105 transition-transform duration-700"
               />
            </div>
            <div className="p-12 flex flex-col justify-center">
              <h3 className="font-display font-bold text-3xl text-white mb-4">HEALTH RESET: 30-DAY ULTIMATE WORKOUT PROTOCOL</h3>
              <p className="text-brand-muted mb-8 leading-relaxed">
                The definitive guide to the RECNEPS methodology. Includes 4-week meal plans, structured daily workouts, and recovery science.
              </p>
              <div className="flex items-center justify-between mt-auto pt-8 border-t border-white/10">
                <span className="font-bold text-lg text-brand-muted uppercase tracking-wider">View Price</span>
                <button 
                  onClick={() => onNavigate(Page.HOME)}
                  className="bg-brand-accent text-brand-dark px-6 py-2 rounded-full text-sm font-bold tracking-widest hover:bg-white transition-colors flex items-center gap-2"
                >
                  SHOP NOW <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Premium Gear Section */}
        <div>
          <div className="flex items-end justify-between mb-12 border-b border-white/10 pb-6">
            <div>
              <span className="text-brand-accent text-sm font-bold tracking-widest uppercase mb-2 block">Performance Hardware</span>
              <h2 className="font-display font-bold text-4xl text-white uppercase">Premium Gear</h2>
            </div>
            <p className="text-brand-muted hidden md:block max-w-xs text-right text-sm">
              Engineered for the dedicated.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            
            {/* Athleisure */}
            <div className="group bg-brand-card border border-white/5 p-6 rounded-2xl hover:border-brand-accent/30 transition-all duration-300">
              <div className="aspect-[4/5] bg-black/50 rounded-lg mb-6 overflow-hidden relative">
                 <img 
                   src="/images/athleisure recneps.png" 
                   alt="Performance Athleisure"
                   className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                 />
                 <div className="absolute top-4 right-4 bg-brand-accent text-brand-dark text-xs font-bold px-3 py-1 rounded-full">
                    NEW ARRIVAL
                 </div>
              </div>
              <h3 className="font-display font-bold text-xl text-white mb-2">VELOCITY COMPRESSION SET</h3>
              <p className="text-brand-muted text-sm mb-6 line-clamp-3">
                Engineered with premium compression fabric and breathable tech-weave. Features muscle-fit tailoring for optimal range of motion during high-intensity sessions.
              </p>
              <div className="flex items-center justify-between">
                <span className="text-xs text-brand-muted font-bold tracking-widest uppercase">View Price</span>
                <button 
                  onClick={() => onNavigate(Page.HOME)}
                  className="text-sm font-bold text-brand-accent hover:text-white transition-colors flex items-center gap-1"
                >
                  SHOP NOW <ShoppingBag className="w-3 h-3" />
                </button>
              </div>
            </div>

            {/* Duffel */}
            <div className="group bg-brand-card border border-white/5 p-6 rounded-2xl hover:border-brand-accent/30 transition-all duration-300">
              <div className="aspect-[4/5] bg-black/50 rounded-lg mb-6 overflow-hidden relative flex items-center justify-center">
                 <img 
                   src="/images/Branded duffel bag recneps.png" 
                   alt="Premium Duffel"
                   className="w-full h-full object-contain p-4 group-hover:scale-110 transition-transform duration-700"
                 />
              </div>
              <h3 className="font-display font-bold text-xl text-white mb-2">TACTICAL DUFFEL</h3>
              <p className="text-brand-muted text-sm mb-6">
                Water-resistant ballistic fabric construction with ventilated shoe compartment. Minimalist branding for the understated athlete.
              </p>
              <div className="flex items-center justify-between">
                <span className="text-xs text-brand-muted font-bold tracking-widest uppercase">View Price</span>
                <button 
                  onClick={() => onNavigate(Page.HOME)}
                  className="text-sm font-bold text-brand-accent hover:text-white transition-colors flex items-center gap-1"
                >
                  SHOP NOW <ShoppingBag className="w-3 h-3" />
                </button>
              </div>
            </div>

            {/* Water Bottle */}
            <div className="group bg-brand-card border border-white/5 p-6 rounded-2xl hover:border-brand-accent/30 transition-all duration-300">
              <div className="aspect-[4/5] bg-black/50 rounded-lg mb-6 overflow-hidden relative flex items-center justify-center">
                 <img 
                   src="/images/Branded water bottle recneps.png" 
                   alt="Luxury Water Bottle"
                   className="w-full h-full object-contain p-8 group-hover:scale-110 transition-transform duration-700"
                 />
              </div>
              <h3 className="font-display font-bold text-xl text-white mb-2">THERMAL HYDRATION BOTTLE</h3>
              <p className="text-brand-muted text-sm mb-6">
                Double-walled stainless steel insulation keeps contents cold for 24 hours. Matte black finish with laser-etched logo.
              </p>
              <div className="flex items-center justify-between">
                <span className="text-xs text-brand-muted font-bold tracking-widest uppercase">View Price</span>
                 <button 
                  onClick={() => onNavigate(Page.HOME)}
                  className="text-sm font-bold text-brand-accent hover:text-white transition-colors flex items-center gap-1"
                >
                  SHOP NOW <ShoppingBag className="w-3 h-3" />
                </button>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
};

export default Shop;