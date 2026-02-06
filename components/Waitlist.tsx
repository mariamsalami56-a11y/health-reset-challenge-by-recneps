import React, { useState } from 'react';
import { Mail, ArrowRight, CheckCircle2, Dumbbell } from 'lucide-react';

const Waitlist: React.FC = () => {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setStatus('loading');

    try {
      const data = new FormData();
      data.append('form_type', 'waitlist_signup');
      data.append('email', email);

      const response = await fetch('https://hook.eu1.make.com/c4iofu2umyc229lqlfxrubpy3r1brlwh', {
        method: 'POST',
        body: data,
      });

      if (response.ok) {
        setStatus('success');
        setEmail('');
      } else {
        setStatus('error');
      }
    } catch (error) {
      console.error('Waitlist error:', error);
      setStatus('error');
    }
  };

  return (
    <section className="py-24 bg-brand-card relative overflow-hidden border-t border-white/5">
      {/* Background decoration */}
      <div className="absolute left-0 bottom-0 w-[400px] h-[400px] bg-brand-accent/5 rounded-full blur-3xl pointer-events-none translate-y-1/2 -translate-x-1/2" />
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-4xl mx-auto bg-brand-dark border border-white/10 rounded-3xl p-8 md:p-16 text-center shadow-2xl relative overflow-hidden">
          
          <div className="relative z-10 flex flex-col items-center">
            
            {/* Header Flex Container - Icon Left, Title Right, Same Line */}
            <div className="flex items-center justify-center gap-6 mb-8 w-full">
               <div className="w-14 h-14 md:w-16 md:h-16 bg-brand-accent/10 rounded-2xl flex items-center justify-center border border-brand-accent/20 flex-shrink-0">
                  <Dumbbell className="w-7 h-7 md:w-8 md:h-8 text-brand-accent" />
               </div>

               <h2 className="font-display font-bold text-3xl md:text-5xl text-white uppercase text-left">
                  Join The <span className="text-brand-accent">Waitlist</span>
               </h2>
            </div>

            <p className="text-brand-muted text-lg mb-8 max-w-lg mx-auto leading-relaxed">
              Be the first to know when spots open up for the next Health Reset cohort. Exclusive tips and early access inside.
            </p>

            {status === 'success' ? (
               <div className="bg-brand-accent/10 border border-brand-accent/30 rounded-xl p-6 inline-flex items-center gap-4 animate-in fade-in slide-in-from-bottom-2">
                  <CheckCircle2 className="w-8 h-8 text-brand-accent" />
                  <div className="text-left">
                    <p className="font-bold text-white text-lg">You're on the list.</p>
                    <p className="text-brand-muted text-sm">Keep an eye on your inbox.</p>
                  </div>
               </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col md:flex-row gap-4 max-w-lg mx-auto w-full">
                <input type="hidden" name="form_type" value="waitlist_signup" />
                <div className="relative flex-grow">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-brand-muted w-5 h-5" />
                  <input 
                    type="email" 
                    placeholder="Enter your email" 
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full bg-white/5 border border-white/10 rounded-lg pl-12 pr-4 py-4 text-white focus:outline-none focus:border-brand-accent focus:ring-1 focus:ring-brand-accent transition-all"
                  />
                </div>
                <button 
                  type="submit" 
                  disabled={status === 'loading'}
                  className="bg-brand-accent text-brand-dark font-bold px-8 py-4 rounded-lg hover:bg-white transition-colors flex items-center justify-center gap-2 whitespace-nowrap disabled:opacity-50"
                >
                  {status === 'loading' ? 'Joining...' : 'JOIN NOW'}
                  {!status && <ArrowRight className="w-4 h-4" />}
                </button>
              </form>
            )}

             {status === 'error' && (
                <p className="text-red-500 text-sm mt-4">Something went wrong. Please try again.</p>
              )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Waitlist;