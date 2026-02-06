import React from 'react';
import { Users, Smartphone, Heart, Share2 } from 'lucide-react';
import WhyDifferent from './WhyDifferent';

const About: React.FC = () => {
  return (
    <>
      <WhyDifferent />

      {/* Our Commitment */}
      <section className="py-24 bg-brand-dark">
        <div className="container mx-auto px-6 max-w-4xl text-center">
            <h2 className="font-display font-bold text-3xl md:text-4xl text-white mb-6 uppercase">
                Our <span className="text-brand-accent">Commitment</span>
            </h2>
            <p className="text-brand-muted text-lg leading-relaxed">
                We believe that true wellness should be accessible, empowering, and sustainable. Our commitment extends beyond the gym floor; we are dedicated to fostering a culture where inclusivity is the standard and every member is supported on their journey to long-term vitality. We pledge to provide the tools, knowledge, and environment you need to reset your potential.
            </p>
        </div>
      </section>

      {/* What We Offer */}
      <section className="py-24 bg-brand-card border-y border-white/5">
        <div className="container mx-auto px-6">
            <div className="mb-16 md:text-center">
                <h2 className="font-display font-bold text-3xl md:text-4xl text-white mb-6 uppercase">
                    What We <span className="text-brand-accent">Offer</span>
                </h2>
                <p className="text-brand-muted max-w-2xl mx-auto text-lg">
                    A comprehensive ecosystem designed to support your growth, accountability, and connection.
                </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                <div className="bg-brand-dark border border-white/5 p-8 rounded-2xl hover:border-brand-accent/30 transition-all duration-300 group">
                    <div className="w-14 h-14 bg-brand-accent/10 rounded-xl flex items-center justify-center mb-6 group-hover:bg-brand-accent transition-colors">
                      <Users className="w-6 h-6 text-brand-accent group-hover:text-brand-dark" />
                    </div>
                    <h3 className="font-display font-bold text-xl text-white mb-3">Accountability Circle</h3>
                    <p className="text-brand-muted text-sm leading-relaxed">
                        A dedicated group of peers and mentors ensuring you stay honest with your goals. We turn solitary struggle into shared success.
                    </p>
                </div>

                <div className="bg-brand-dark border border-white/5 p-8 rounded-2xl hover:border-brand-accent/30 transition-all duration-300 group">
                    <div className="w-14 h-14 bg-brand-accent/10 rounded-xl flex items-center justify-center mb-6 group-hover:bg-brand-accent transition-colors">
                      <Smartphone className="w-6 h-6 text-brand-accent group-hover:text-brand-dark" />
                    </div>
                    <h3 className="font-display font-bold text-xl text-white mb-3">Habit Tracker App</h3>
                    <p className="text-brand-muted text-sm leading-relaxed">
                        Seamlessly log your daily activities. Receive personalized reports and data-driven insights to visualize your consistency and progress.
                    </p>
                </div>

                <div className="bg-brand-dark border border-white/5 p-8 rounded-2xl hover:border-brand-accent/30 transition-all duration-300 group">
                    <div className="w-14 h-14 bg-brand-accent/10 rounded-xl flex items-center justify-center mb-6 group-hover:bg-brand-accent transition-colors">
                      <Heart className="w-6 h-6 text-brand-accent group-hover:text-brand-dark" />
                    </div>
                    <h3 className="font-display font-bold text-xl text-white mb-3">Wellness Activities</h3>
                    <p className="text-brand-muted text-sm leading-relaxed">
                        Exclusive access to curated wellness sessions that prioritize mental clarity, physical recovery, and holistic balance.
                    </p>
                </div>

                 <div className="bg-brand-dark border border-white/5 p-8 rounded-2xl hover:border-brand-accent/30 transition-all duration-300 group">
                    <div className="w-14 h-14 bg-brand-accent/10 rounded-xl flex items-center justify-center mb-6 group-hover:bg-brand-accent transition-colors">
                      <Share2 className="w-6 h-6 text-brand-accent group-hover:text-brand-dark" />
                    </div>
                    <h3 className="font-display font-bold text-xl text-white mb-3">Networking</h3>
                    <p className="text-brand-muted text-sm leading-relaxed">
                        Connect with like-minded individuals. Our community thrives on the exchange of ideas, professional support, and lifelong bonds.
                    </p>
                </div>
            </div>
        </div>
      </section>

      {/* Our Approach */}
       <section className="py-24 bg-brand-dark relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-brand-accent/5 rounded-full blur-3xl pointer-events-none translate-x-1/2 -translate-y-1/2" />
        
        <div className="container mx-auto px-6 relative z-10 grid md:grid-cols-2 gap-16 items-center">
            <div className="order-2 md:order-1">
                 <h2 className="font-display font-bold text-3xl md:text-4xl text-white mb-6 uppercase">
                    Our <span className="text-brand-accent">Approach</span>
                </h2>
                <div className="space-y-6">
                  <p className="text-brand-muted text-lg leading-relaxed">
                      We don't believe in one-size-fits-all solutions. Our philosophy is rooted in community-based growth. We understand that while the journey is personal, the strength to continue often comes from the collective energy of those around us.
                  </p>
                  <p className="text-brand-muted text-lg leading-relaxed">
                      By combining real-world experiences with digital tools, we create a hybrid environment where you can thrive. From local meetups to daily digital check-ins, our approach is holistic, inclusive, and grounded in the reality of your daily life.
                  </p>
                </div>
            </div>
             <div className="order-1 md:order-2 relative">
                 <div className="aspect-square rounded-2xl overflow-hidden grayscale hover:grayscale-0 transition-all duration-700 border border-white/10 relative z-10">
                     <img 
                        src="https://images.unsplash.com/photo-1529156069898-49953e39b3ac?q=80&w=1932&auto=format&fit=crop" 
                        alt="Community support" 
                        className="w-full h-full object-cover"
                     />
                 </div>
                 {/* Decorative border offset */}
                 <div className="absolute inset-0 border-2 border-brand-accent/20 rounded-2xl translate-x-4 translate-y-4 -z-0"></div>
            </div>
        </div>
      </section>
    </>
  );
};

export default About;