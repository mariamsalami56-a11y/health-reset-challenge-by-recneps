import React from 'react';
import { ArrowRight, Play } from 'lucide-react';

interface HeroProps {
  onCtaClick: () => void;
}

const Hero: React.FC<HeroProps> = ({ onCtaClick }) => {
  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1461896836934-ffe607ba8211?q=80&w=2940&auto=format&fit=crop" 
          alt="Athlete training" 
          className="w-full h-full object-cover opacity-40 grayscale"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-brand-dark via-brand-dark/50 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-brand-dark via-transparent to-transparent" />
      </div>

      <div className="container mx-auto px-6 relative z-10 h-full flex items-center">
        <div className="max-w-3xl space-y-8">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-brand-accent/30 bg-brand-accent/10 text-brand-accent text-xs font-bold tracking-widest">
            <span className="w-2 h-2 rounded-full bg-brand-accent animate-pulse"></span>
            FITNESS COMMUNITY
          </div>
          
          <h1 className="font-display font-bold text-6xl md:text-8xl leading-tight text-white uppercase">
            Breathe. Reset. <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-accent to-white">Transform.</span>
          </h1>
          
          <p className="text-brand-muted text-lg md:text-xl max-w-lg leading-relaxed">
            Health Reset Challenge by RECNEPS Group.<br/>
            Step into a challenge designed to sharpen habits, build discipline, and drive real transformation.
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <a 
              href="https://forms.gle/YZxK8vhVe5Ltfjp49"
              target="_blank"
              rel="noopener noreferrer"
              className="group bg-brand-accent text-brand-dark px-8 py-4 font-bold text-sm tracking-widest flex items-center justify-center gap-2 hover:bg-white transition-all rounded-sm"
            >
              START YOUR JOURNEY
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </a>
            <button className="px-8 py-4 border border-white/20 text-white font-bold text-sm tracking-widest flex items-center justify-center gap-2 hover:bg-white/10 transition-all rounded-sm">
              <Play className="w-4 h-4 fill-current" />
              WATCH REEL
            </button>
          </div>

          <div className="grid grid-cols-3 gap-4 pt-8 max-w-lg">
            <div className="bg-white/5 p-4 rounded-lg border border-white/10 backdrop-blur-sm text-center">
              <p className="font-display font-bold text-3xl text-white">500+</p>
              <p className="text-brand-muted text-[10px] tracking-wider uppercase">Members</p>
            </div>
            <div className="bg-white/5 p-4 rounded-lg border border-white/10 backdrop-blur-sm text-center">
              <p className="font-display font-bold text-3xl text-white">5+</p>
              <p className="text-brand-muted text-[10px] tracking-wider uppercase">Expert Guide</p>
            </div>
            <div className="bg-white/5 p-4 rounded-lg border border-white/10 backdrop-blur-sm text-center">
              <p className="font-display font-bold text-3xl text-white">24/7</p>
              <p className="text-brand-muted text-[10px] tracking-wider uppercase">Access</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;