import React from 'react';
import { CheckCircle2 } from 'lucide-react';

const WhyDifferent: React.FC = () => {
  // Alphabetically sorted list
  const differentPoints = [
    "Daily Support Groups that keep you motivated and connected",
    "Focus and Accountability through structured challenges and coaching",
    "Lifestyle Reset Protocols to eliminate bad habits and reinforce lasting change",
    "Personalized Nutrition Plans to fuel your body the right way",
  ];

  return (
    <section className="py-24 bg-brand-card border-y border-white/5">
        <div className="container mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">
          <div className="relative">
            <div className="absolute -inset-4 bg-brand-accent rounded-lg opacity-20 blur-xl"></div>
            <img 
              src="https://images.unsplash.com/photo-1599058945522-28d584b6f0ff?q=80&w=2938&auto=format&fit=crop" 
              alt="Trainer guiding member" 
              className="relative rounded-lg shadow-2xl grayscale hover:grayscale-0 transition-all duration-700"
            />
            <div className="absolute -bottom-8 -right-8 bg-brand-dark p-6 rounded-lg border border-white/10 max-w-[200px]">
              <p className="font-display font-bold text-4xl text-brand-accent mb-1">100%</p>
              <p className="text-white text-xs font-bold tracking-widest">COMMITMENT TO YOUR RESULTS</p>
            </div>
          </div>

          <div>
            <h2 className="font-display font-bold text-4xl md:text-5xl text-white mb-6 uppercase">
              Why We Are <br/> <span className="text-brand-accent">Different</span>
            </h2>
            <p className="text-white text-lg font-medium mb-6">
              The Health Reset Challenge by RECNEPS Group was founded on a simple principle:
              True fitness is a holistic journey that resets body, mind, and daily habits.
            </p>
            <p className="text-brand-muted mb-8 leading-relaxed">
              This is a challenge built around discipline, accountability, and transformation. With expert guides fueled by a supportive community, the Reset Challenge is designed to rebuild a stronger foundation for lasting change.
            </p>

            <div className="space-y-4">
              {differentPoints.map((item, i) => (
                <div key={i} className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-brand-accent flex-shrink-0 mt-0.5" />
                  <span className="text-white font-medium">{item}</span>
                </div>
              ))}
            </div>

            <div className="mt-10 pt-10 border-t border-white/10">
              <div className="flex items-center gap-4">
                 <div className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center text-xl font-display font-bold">R</div>
                 <div>
                   <p className="text-sm font-bold text-white">RECNEPS GROUP</p>
                   <p className="text-xs text-brand-muted">EST. 2024</p>
                 </div>
              </div>
            </div>
          </div>
        </div>
      </section>
  );
};

export default WhyDifferent;