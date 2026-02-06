import React, { useState } from 'react';
import { Sparkles, Send, CheckCircle } from 'lucide-react';
import { generateHealthTip } from '../services/gemini';

const Contact: React.FC = () => {
  const [goal, setGoal] = useState('');
  const [aiTip, setAiTip] = useState<string | null>(null);
  const [loadingAi, setLoadingAi] = useState(false);

  // Contact Form State
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    message: ''
  });
  const [formStatus, setFormStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');

  const handleAiGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!goal.trim()) return;

    setLoadingAi(true);
    setAiTip(null);
    
    // Simulate slight network delay for UX if key is missing/fast
    const tip = await generateHealthTip(goal);
    setAiTip(tip);
    setLoadingAi(false);
  };

  const handleContactSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormStatus('loading');

    try {
      const data = new FormData();
      data.append('form_type', 'contact_form');
      data.append('first_name', formData.firstName);
      data.append('last_name', formData.lastName);
      data.append('email', formData.email);
      data.append('message', formData.message);

      const response = await fetch('https://hook.eu1.make.com/c4iofu2umyc229lqlfxrubpy3r1brlwh', {
        method: 'POST',
        body: data,
      });

      if (response.ok) {
        setFormStatus('success');
        setFormData({ firstName: '', lastName: '', email: '', message: '' });
      } else {
        setFormStatus('error');
      }
    } catch (error) {
      console.error('Contact form error:', error);
      setFormStatus('error');
    }
  };

  return (
    <section className="py-24 bg-brand-dark relative overflow-hidden">
      {/* Background blobs */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-brand-accent/5 rounded-full blur-3xl pointer-events-none" />
      
      <div className="container mx-auto px-6 grid lg:grid-cols-2 gap-16">
        
        {/* Contact Form & Info */}
        <div className="space-y-12">
          <div>
            <h2 className="font-display font-bold text-4xl md:text-5xl text-white mb-4 uppercase">
              Get In <span className="text-brand-accent">Touch</span>
            </h2>
            <p className="text-brand-muted text-lg">
              Ready to reset? Drop a message to join the challenge or ask a question.
            </p>
          </div>

          {formStatus === 'success' ? (
             <div className="bg-white/5 border border-brand-accent rounded-xl p-8 text-center animate-in fade-in">
                <div className="w-16 h-16 bg-brand-accent/20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <CheckCircle className="w-8 h-8 text-brand-accent" />
                </div>
                <h3 className="font-display font-bold text-2xl text-white mb-2">Message Received</h3>
                <p className="text-brand-muted">We'll be in touch shortly.</p>
                <button 
                  onClick={() => setFormStatus('idle')} 
                  className="mt-6 text-sm text-brand-accent hover:text-white underline"
                >
                  Send another message
                </button>
             </div>
          ) : (
            <form onSubmit={handleContactSubmit} className="space-y-4 max-w-md">
              <input type="hidden" name="form_type" value="contact_form" />
              <div className="grid grid-cols-2 gap-4">
                <input 
                  type="text" 
                  placeholder="First Name" 
                  required
                  value={formData.firstName}
                  onChange={(e) => setFormData({...formData, firstName: e.target.value})}
                  className="w-full bg-brand-card border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-brand-accent transition-colors" 
                />
                <input 
                  type="text" 
                  placeholder="Last Name" 
                  required
                  value={formData.lastName}
                  onChange={(e) => setFormData({...formData, lastName: e.target.value})}
                  className="w-full bg-brand-card border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-brand-accent transition-colors" 
                />
              </div>
              <input 
                type="email" 
                placeholder="Email Address" 
                required
                value={formData.email}
                onChange={(e) => setFormData({...formData, email: e.target.value})}
                className="w-full bg-brand-card border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-brand-accent transition-colors" 
              />
              <textarea 
                placeholder="Message" 
                rows={4} 
                required
                value={formData.message}
                onChange={(e) => setFormData({...formData, message: e.target.value})}
                className="w-full bg-brand-card border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-brand-accent transition-colors"
              ></textarea>
              <button 
                type="submit"
                disabled={formStatus === 'loading'}
                className="w-full bg-white text-brand-dark font-bold py-4 rounded-lg hover:bg-brand-accent transition-colors uppercase tracking-widest disabled:opacity-50"
              >
                {formStatus === 'loading' ? 'Sending...' : 'Send Message'}
              </button>
              {formStatus === 'error' && (
                <p className="text-red-500 text-sm mt-2 text-center">Something went wrong. Please try again.</p>
              )}
            </form>
          )}
        </div>

        {/* AI Feature Section */}
        <div className="relative">
           <div className="bg-brand-card border border-brand-accent/20 rounded-2xl p-8 md:p-12 relative overflow-hidden">
             <div className="absolute top-0 right-0 p-4 opacity-10">
                <Sparkles className="w-32 h-32 text-brand-accent" />
             </div>
             
             <div className="relative z-10">
               <div className="inline-flex items-center gap-2 mb-6 text-brand-accent">
                 <Sparkles className="w-5 h-5 animate-pulse" />
                 <span className="font-bold tracking-widest text-sm">QUICK COACH ASSISTANT</span>
               </div>
               
               <h3 className="font-display font-bold text-3xl text-white mb-4">
                 Need a Quick Push?
               </h3>
               <p className="text-brand-muted mb-8">
                 Tell our Gemini-powered AI your main fitness goal, and get a personalized motivation tip instantly.
               </p>

               <div className="space-y-4">
                 <div>
                   <label className="text-xs text-brand-muted uppercase tracking-wider font-bold mb-2 block">Your Main Goal</label>
                   <div className="flex gap-2">
                     <input 
                        type="text" 
                        value={goal}
                        onChange={(e) => setGoal(e.target.value)}
                        placeholder="e.g. Run a marathon, Lose 10lbs..." 
                        className="flex-1 bg-brand-dark/50 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-brand-accent transition-colors"
                     />
                     <button 
                        onClick={handleAiGenerate}
                        disabled={loadingAi || !goal}
                        className="bg-brand-accent text-brand-dark px-4 rounded-lg font-bold hover:bg-white disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                     >
                       {loadingAi ? <div className="w-5 h-5 border-2 border-brand-dark border-t-transparent rounded-full animate-spin"/> : <Send className="w-5 h-5" />}
                     </button>
                   </div>
                 </div>

                 {aiTip && (
                   <div className="bg-brand-dark/50 border border-brand-accent/30 rounded-lg p-6 mt-6 animate-in fade-in slide-in-from-bottom-4">
                     <p className="text-brand-accent font-display text-xl italic leading-relaxed">
                       "{aiTip}"
                     </p>
                   </div>
                 )}
               </div>
             </div>
           </div>

           {/* Location Map Placeholder */}
           <div className="mt-8 h-64 rounded-2xl overflow-hidden grayscale hover:grayscale-0 transition-all duration-500 border border-white/10">
              <img 
                src="https://images.unsplash.com/photo-1524661135-423995f22d0b?q=80&w=2948&auto=format&fit=crop" 
                alt="Map location" 
                className="w-full h-full object-cover"
              />
           </div>
        </div>

      </div>
    </section>
  );
};

export default Contact;